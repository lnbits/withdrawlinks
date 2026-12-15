// The extension runs in an opaque iframe. Embed the bundled art at build time
// so neither the extension nor the print preview needs network access.
async function voucherQr(value, rotated) {
  const mount = document.createElement('div')
  // Render the 192 CSS pixel label at twice its width, without resampling
  // its source bitmap or changing the module grid with devicePixelRatio.
  const size = (rotated ? 640 : 384) / (window.devicePixelRatio || 1)
  try {
    Vue.render(
      Vue.h(QrcodeVue.QrcodeCanvas, {value, size, margin: 4, level: 'M'}),
      mount
    )
    await Vue.nextTick()
    const canvas = mount.querySelector('canvas')
    if (!rotated) return canvas.toDataURL('image/png')
    const image = document.createElement('canvas')
    const width = 480
    image.width = image.height = width
    const ctx = image.getContext('2d')
    const side = width / Math.SQRT2
    ctx.imageSmoothingEnabled = false
    ctx.translate(width / 2, width / 2)
    // The host strips CSS transforms. Rotate only the local QR bitmap.
    ctx.rotate(-Math.PI / 4)
    ctx.drawImage(canvas, -side / 2, -side / 2, side, side)
    return image.toDataURL('image/png')
  } finally {
    Vue.render(null, mount)
  }
}

function printElement(tag, text, style) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (style) node.style.cssText = style
  return node
}

async function voucherLabel(item, row, artwork) {
  const qr = printElement('img')
  qr.src = await voucherQr(item.lnurl, Boolean(artwork))
  qr.alt = 'Withdrawal QR'
  const amount =
    row.max_withdrawable + ' ' + (row.currency || (artwork ? 'sats' : 'sat'))
  const expiry = row.expires_at
    ? 'Valid until ' + row.expires_at.slice(0, 10)
    : ''
  if (!artwork) {
    const label = printElement(
      'div',
      '',
      'display:inline-block;vertical-align:top;width:56mm;margin:3mm 1mm;break-inside:avoid;overflow-wrap:anywhere'
    )
    qr.width = qr.height = 192
    label.append(
      printElement('div', row.title),
      qr,
      printElement('div', [amount, expiry].filter(Boolean).join(' · '))
    )
    return label.outerHTML
  }
  const card = printElement(
    'div',
    '',
    'position:relative;width:187mm;max-width:100%;margin:3mm auto 0;break-inside:avoid'
  )
  const design = printElement(
    'img',
    '',
    'display:block;width:100%;max-height:132mm'
  )
  design.src = artwork
  design.alt = 'Voucher artwork'
  const caption = printElement(
    'div',
    amount,
    'position:absolute;top:1mm;right:4mm;text-align:right;font-size:0.8rem;color:white'
  )
  if (expiry) caption.append(printElement('br'), printElement('small', expiry))
  // Match the preview's 27 mm square, centered at (21.5, 16.5) mm.
  qr.style.cssText =
    'position:absolute;width:38.18mm;height:38.18mm;left:2.41mm;top:-2.59mm'
  card.append(design, caption, qr)
  return card.outerHTML
}

async function printBatch(row, vouchers, image) {
  const artwork =
    image === '/ext-assets/withdrawlinks/assets/default_voucher.png'
      ? bundledVoucher
      : image
  if (
    artwork &&
    !/^data:image\/(?:png|jpeg);base64,[a-z0-9+/]+={0,2}$/i.test(artwork)
  )
    throw new Error('Choose a PNG or JPEG design')
  const header = printElement('h1', row.title, 'display:none').outerHTML
  const wrapper = '<div style="text-align:center;font-family:sans-serif">'
  const encoder = new TextEncoder()
  const overhead = encoder.encode(header + wrapper + '</div>').length
  const send = labels =>
    request({
      action: 'ui.print_document',
      html: header + wrapper + labels.join('') + '</div>'
    })
  let bytes = overhead
  let labels = []
  for (const voucher of vouchers) {
    const label = await voucherLabel(voucher, row, artwork)
    const size = encoder.encode(label).length
    if (size + overhead > 1048576)
      throw new Error('Choose a smaller voucher design')
    if (labels.length === (artwork ? 2 : 50) || bytes + size > 1048576) {
      if ((await send(labels)).cancelled) return
      labels = []
      bytes = overhead
    }
    labels.push(label)
    bytes += size
  }
  if (labels.length) await send(labels)
}
