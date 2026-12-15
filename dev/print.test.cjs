const {readFileSync} = require('node:fs')
const {test} = require('node:test')
const {join} = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const context = {window:{}, TextEncoder}
vm.runInNewContext(readFileSync(join(process.env.LNBITS_CORE_PATH, 'lnbits/static/js/wasm-extension-component.js'), 'utf8'),context)
const bridge=context.window.WasmExtensionComponent.methods
test('QR print layout uses bounded chunks, and ignores extension-supplied artwork',()=>{
  const label={qr:'LNURL1DEMO',title:'Vouchers',caption:'25 sat',image:'data:image/png;base64,AA==',artwork:'https://example.invalid/voucher.png'}
  const batch=n=>bridge.printDocument({title:'Vouchers',labels:Array(n).fill(label),html:'<strong>voucher</strong>'})
  const result=batch(50)
  assert.equal(result.labels.length,50)
  assert.equal(result.labels[0].qr,label.qr)
  assert.deepEqual(Object.keys(result.labels[0]).sort(),['caption','qr','title'])
  assert.equal(result.html,undefined)
  assert.throws(()=>batch(51))
})
test('CSV keeps bearer URLs in a single cell and neutralizes spreadsheet formulas',()=>{
  const csv=bridge.csvDocument({filename:'vouchers.csv',columns:['LNURL'],rows:[['LNURL1DEMO'],['=unsafe']]})
  assert.match(csv.text,/"LNURL1DEMO"/)
  assert.match(csv.text,/"'=unsafe"/)
})
