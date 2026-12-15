import assert from 'node:assert/strict'

export async function capturePrint(page) {
  // Capture only the trusted parent frames, at the exact print call.
  await page.evaluate(() => {
    window.printBatches = []
    const append = document.body.appendChild
    document.body.appendChild = function (child) {
      const node = append.call(this, child)
      if (
        node instanceof HTMLIFrameElement &&
        node.title === 'Extension print preview'
      ) {
        node.contentWindow.print = () => {
          window.printBatches.push(
            node.contentDocument.documentElement.outerHTML
          )
        }
      }
      return node
    }
  })
}

export async function verifyPrintBatches({
  browser,
  base,
  owner,
  reader,
  call,
  data
}) {
  const title = 'Batch verification'
  const batch = await call('/links', 'POST', {
    ...data,
    title,
    uses: 51,
    is_unique: true
  })
  const path = '/links/' + batch.id
  const context = await browser.newContext({
    viewport: {width: 1440, height: 960},
    deviceScaleFactor: 2
  })
  try {
    const {vouchers} = await call(path + '/vouchers')
    assert.equal(vouchers.length, 51)
    assert.equal(new Set(vouchers.map(v => v.lnurl)).size, 51)
    await context.addCookies([
      {name: 'cookie_access_token', value: owner, url: base},
      {name: 'is_lnbits_user_authorized', value: 'true', url: base}
    ])
    const page = await context.newPage()
    page.setDefaultTimeout(15000)
    const errors = []
    page.on('pageerror', () => errors.push('page exception'))
    page.on('console', m => {
      if (m.type() === 'error' || /content security policy/i.test(m.text()))
        errors.push('console or CSP error')
    })
    await page.addInitScript(() => {
      if (window === window.top && location.protocol === 'http:')
        localStorage.setItem('lnbits.disclaimerShown', 'true')
    })
    await page.goto(base + '/ext/withdrawlinks')
    const ui = page.frameLocator('iframe.wasm-extension-frame')
    await ui
      .getByRole('row')
      .filter({hasText: title})
      .locator('button')
      .filter({hasText: 'visibility'})
      .click()
    await ui.locator('.voucher-qr').first().waitFor()
    await capturePrint(page)
    const trigger = ui.locator('button').filter({hasText: 'print'}).first()
    const prompt = page.getByText('Print document?', {exact: true})
    await trigger.click()
    await prompt.waitFor()
    await page.getByRole('button', {name: 'Cancel'}).click()
    await prompt.waitFor({state: 'hidden'})
    assert.equal(await page.evaluate(() => window.printBatches.length), 0)
    await trigger.click()
    const counts = []
    let confirmed = 0
    while (confirmed < vouchers.length) {
      await prompt.waitFor()
      // Consecutive dialogs have identical titles while Quasar animates out.
      const current = await prompt.elementHandle()
      await page.getByRole('button', {name: 'OK', exact: true}).click()
      await page.waitForFunction(title => !title.isConnected, current)
      await current.dispose()
      await page.waitForFunction(
        n => window.printBatches.length === n,
        counts.length + 1
      )
      const count = await page.evaluate(() => {
        const html = window.printBatches.at(-1)
        return new DOMParser().parseFromString(html, 'text/html').images.length
      })
      assert.ok(count > 0 && count <= 50)
      counts.push(count)
      confirmed += count
    }
    const captured = await page.evaluate(() => window.printBatches)
    assert.equal(confirmed, 51)
    assert.ok(counts.length >= 2)
    assert.equal(captured.length, counts.length)
    // Render each unmodified document at a printable width. Nothing is written to disk.
    const preview = await context.newPage()
    await preview.setViewportSize({width: 794, height: 1123})
    let offset = 0
    for (const [index, markup] of captured.entries()) {
      await preview.setContent(markup)
      assert.equal(await preview.title(), title)
      const labels = preview.locator('body > div > div')
      assert.equal(await labels.count(), counts[index])
      assert.ok(
        await labels.evaluateAll(
          (rows, expected) =>
            rows.every(el => {
              const box = el.querySelector('img')?.getBoundingClientRect()
              return (
                el.firstElementChild.textContent === expected &&
                el.lastElementChild.textContent === '25 sat' &&
                el.style.width === '56mm' &&
                getComputedStyle(el).breakInside === 'avoid' &&
                el.querySelector('img')?.naturalWidth === 384 &&
                box?.width === 192 &&
                box?.height === 192
              )
            }),
          title
        )
      )
      for (let i = 0; i < counts[index]; i++) {
        const png = await labels.nth(i).locator('img').screenshot()
        const qr = await reader.readBarcodesFromImageFile(
          new Blob([png], {type: 'image/png'})
        )
        assert.equal(
          qr.length,
          1,
          'Expected one readable code on label ' + (offset + 1)
        )
        assert.ok(
          qr[0].text === vouchers[offset].lnurl,
          'Parent label does not match voucher ' + (offset + 1)
        )
        offset++
      }
    }
    assert.equal(offset, 51)
    assert.equal(
      await page.evaluate(() => window.printBatches.length),
      counts.length
    )
    assert.deepEqual(errors, [])
    console.log(
      'Verified cancel, parent print batches of ' +
        counts.join(' and ') +
        ', all 51 QR labels in order'
    )
  } finally {
    await context.close()
    await call(path, 'DELETE')
  }
}
