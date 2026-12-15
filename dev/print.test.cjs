const {readFileSync} = require('node:fs')
const {test} = require('node:test')
const {join} = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const context = {window: {}, TextEncoder}
vm.runInNewContext(
  readFileSync(
    join(
      process.env.LNBITS_CORE_PATH,
      'lnbits/static/js/wasm-extension-component.js'
    ),
    'utf8'
  ),
  context
)
const bridge = context.window.WasmExtensionComponent.methods
test('print bridge requires self-contained HTML and limits UTF-8 bytes', () => {
  const html = '<strong>Voucher</strong>'
  assert.equal(bridge.printDocument({html}), html)
  assert.equal(bridge.printDocument({html: 'é'.repeat(524288)}).length, 524288)
  assert.throws(() => bridge.printDocument({html: 'é'.repeat(524289)}))
  assert.throws(() =>
    bridge.printDocument({title: 'Voucher', labels: [{qr: 'LNURL1DEMO'}]})
  )
})
test('CSV keeps bearer URLs in a single cell and neutralizes spreadsheet formulas', () => {
  const csv = bridge.csvDocument({
    filename: 'vouchers.csv',
    columns: ['LNURL'],
    rows: [['LNURL1DEMO'], ['=unsafe']]
  })
  assert.match(csv.text, /"LNURL1DEMO"/)
  assert.match(csv.text, /"'=unsafe"/)
})
