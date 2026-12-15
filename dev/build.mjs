import {compile} from '@vue/compiler-dom'
import {readFileSync, writeFileSync} from 'node:fs'

const read = path => readFileSync(path, 'utf8')
let source = ''
for (const name of ['admin', 'public']) {
  const {code} = compile(read('dev/templates/' + name + '.html'), {
    mode: 'function',
    prefixIdentifiers: true,
    hoistStatic: true
  })
  source += 'const ' + name + 'View = (()=>{\n' + code + '\n})()\n'
}
const artwork = readFileSync('static/assets/default_voucher.png').toString('base64')
source += "const bundledVoucher = 'data:image/png;base64," + artwork + "'\n"
source += read('dev/print.js') + '\n' + read('dev/app.js')
writeFileSync('static/app.js', source.replace(/[ \t]+$/gm, ''))
