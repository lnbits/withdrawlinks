import {capturePrint, verifyPrintBatches} from './print-batches.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'
const {BASE_URL: base, ADMIN_TOKEN: owner, LNBITS_CORE_PATH: core} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
async function http(path, method = 'GET', body, token = owner, key = null) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  assert.ok(res.ok, method + ' ' + path + ' ' + res.status)
  return res.json()
}
const endpoint = '/api/v1/ext/withdrawlinks'
const {chromium} = createRequire(core+'/package.json')('playwright')
const reader=createRequire(core+'/package.json')('zxing-wasm/reader')
reader.setZXingModuleOverrides({wasmBinary:readFileSync(core+'/node_modules/zxing-wasm/dist/reader/zxing_reader.wasm')})
const call=(path,method,body,token)=>http(endpoint+path,method,body,token)
async function denied(path, method, body, token){
 const result=await fetch(base+endpoint+path,{method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(body)})
 assert.ok([400,401,403,404].includes(result.status),'Authorization or validation failure expected')
}
const password=randomUUID()
await http('/users/api/v1/user','POST',{username:'recipient',password,password_repeat:password})
const {access_token:visitor}=await http('/api/v1/auth','POST',{username:'recipient',password},null)
await http('/api/v1/extension/withdrawlinks/enable','PUT',undefined,visitor)
const guest=(await http('/api/v1/auth','GET',undefined,visitor)).wallets[0]
const admin=(await http('/api/v1/auth')).wallets[0]
await http('/users/api/v1/balance','PUT',{id:admin.id,amount:20000})
await http('/api/v1/extension/withdrawlinks/permissions/background-payment','POST',{
 wallet_id:admin.id,max_amount:500,destination_policy:'external_allowed'
})
const data={wallet:admin.id,origin:base,title:'Coffee vouchers',min_withdrawable:25,max_withdrawable:25,uses:2,wait_time:1,enabled:true,is_unique:true,expiry_seconds:0}
assert.ok((await call('/options')).wallets.some(w=>w.value===admin.id))
await denied('/links','POST',data,visitor)
await denied('/links','POST',{...data,uses:251},owner)
const first=await call('/links','POST',{...data,webhook_url:'https://hooks.example.org/paid',webhook_headers:JSON.stringify({'X-Fixture':'local-only'}),webhook_body:JSON.stringify({event:'voucher'})})
assert.ok(!JSON.stringify(first).includes('local-only'))
assert.equal(first.webhook_url,undefined)
const path='/links/'+first.id
await denied(path,'GET',undefined,visitor)
await denied(path,'DELETE',undefined,visitor)
assert.equal((await call('/links','GET',undefined,visitor)).total,0)
const vouchers=(await call(path+'/vouchers')).vouchers
assert.equal(vouchers.length,2)
assert.notEqual(vouchers[0].lnurl,vouchers[1].lnurl)
const csvPath=path+'/vouchers.csv'
await denied(csvPath,'GET',undefined,visitor)
const csv=await fetch(base+endpoint+csvPath,{headers:{Authorization:'Bearer '+owner}})
assert.equal(csv.status,200)
assert.match(csv.headers.get('content-disposition'),/^attachment; filename="withdraw-links\.csv"$/)
assert.match(csv.headers.get('content-type'),/^text\/csv/)
assert.equal(csv.headers.get('cache-control'),'private, no-store')
assert.equal(await csv.text(),['LNURL',...vouchers.map(v=>v.lnurl)].join('\r\n'))
const pub=async url=>{
 assert.equal(new URL(url).origin,base)
 const response=await fetch(url)
 assert.equal(response.status,200)
 return response.json()
}
const display=await pub(first.share.replace('/ext/withdrawlinks/','/api/v1/ext/withdrawlinks/display/'))
assert.deepEqual(Object.keys(display).sort(),['lnurl','lnurl_url'])
assert.equal(display.lnurl,first.lnurl)
const artwork=await call('/links','POST',{...data,uses:3,title:'Three designs',custom_url:'https://hooks.example.org/design'})
assert.equal(artwork.use_custom,true)
assert.ok(!artwork.custom_url)
const preview='/links/'+artwork.id+'/vouchers?artwork=1'
await denied(preview,'GET',undefined,visitor)
const custom=await call(preview)
assert.equal(custom.vouchers.length,3)
assert.equal(custom.artwork,'data:image/png;base64,'+readFileSync('static/assets/default_voucher.png').toString('base64'))
await call('/links/'+artwork.id,'DELETE')
const original=Boolean(process.env.PYTHON_SOURCE)
if(original)await http('/withdraw/api/v1/links','POST',data,null,admin.adminkey)
const browser=await chromium.launch()
try{
 await verifyPrintBatches({browser, base, owner, reader, call, data})
 for(const [width,height] of [[1440,960],[390,844]]){
  for(const dark of [false,true]){
   for(const legacy of original?[true,false]:[false]){
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,timezoneId:'UTC'})
    await context.addCookies([{name:'cookie_access_token',value:owner,url:base},{name:'is_lnbits_user_authorized',value:'true',url:base}])
    const page=await context.newPage()
    page.setDefaultTimeout(15000)
    const errors=[]
    page.on('pageerror',()=>errors.push('page exception'))
    page.on('console',m=>{if(m.type()==='error'||/content security policy/i.test(m.text()))errors.push('console or CSP error')})
    await page.addInitScript(()=>{if(window===window.top&&location.protocol==='http:')localStorage.setItem('lnbits.disclaimerShown','true')})
    const prefix='dist/'+(legacy?'python':'wasm')+'-'+width+'-'+(dark?'dark':'light')
    await page.goto(base+(legacy?'/withdraw/':'/ext/withdrawlinks')+'?dark='+dark)
    const ui=legacy?page:page.frameLocator('iframe.wasm-extension-frame')
    await ui.getByText('Coffee vouchers',{exact:true}).first().waitFor()
    await ui.locator(dark?'body.body--dark':'body.body--light').waitFor()
    await page.screenshot({path:prefix+'.png'})
    await ui.getByRole('button',{name:'Quick vouchers'}).click()
    await ui.getByText('Number of vouchers',{exact:true}).first().waitFor()
    await page.waitForTimeout(350)
    await page.screenshot({path:prefix+'-quick.png'})
    await ui.getByRole('button',{name:'Cancel'}).first().click()
    if(!legacy){
     await ui.getByRole('button',{name:'Advanced withdraw link(s)'}).click()
     await ui.getByText('Link title *',{exact:true}).first().waitFor()
     await ui.getByRole('button',{name:'Cancel'}).first().click()
     await ui.locator('button').filter({hasText:'visibility'}).first().click()
     await ui.locator('.voucher-qr').first().waitFor()
     await ui.locator('button').filter({hasText:'print'}).first().click()
     await page.getByText('Print document?',{exact:true}).waitFor()
     await page.getByRole('button',{name:'Cancel'}).click()
     await ui.getByText('Preview vouchers',{exact:true}).click()
     await ui.locator('.voucher-design img').first().evaluate(async img=>img.decode())
     await page.waitForTimeout(300)
     assert.equal(await ui.locator('.design-code').count(),2)
     if(width===1440 && !dark){
       const design=ui.locator('.voucher-design').first()
       const image=await design.screenshot()
       const box=await design.locator('canvas').boundingBox()
       assert.ok(box.width>=143 && box.width<=146,'Fit QR to the artwork cutout')
       const decoded=await reader.readBarcodesFromImageFile(new Blob([image],{type:'image/png'}))
       assert.ok(decoded.some(r=>r.text===vouchers[0].lnurl),'Artwork overlay must decode')
       await capturePrint(page)
       await ui.getByRole('button',{name:'Print vouchers',exact:true}).click()
       await page.getByText('Print document?',{exact:true}).waitFor()
       await page.getByRole('button',{name:'OK',exact:true}).last().click()
       await page.waitForFunction(()=>window.printBatches.length===1)
       const sheet=await context.newPage()
       await sheet.setViewportSize({width:794,height:1123})
       await sheet.setContent(await page.evaluate(()=>window.printBatches[0]))
       const cards=sheet.locator('body > div > div')
       assert.equal(await cards.count(),2)
       assert.equal(await sheet.locator('img').count(),4)
       for(let i=0;i<2;i++){
         const card=cards.nth(i)
         assert.equal(await card.locator('img').first().getAttribute('src'),custom.artwork)
         assert.ok((await card.textContent()).includes('25 sats'))
         const box=await card.boundingBox()
         assert.ok(box.y+box.height<=1123,'Artwork must fit the A4 sheet')
         const printed=await card.screenshot()
         const codes=await reader.readBarcodesFromImageFile(new Blob([printed],{type:'image/png'}))
         assert.ok(codes.some(r=>r.text===vouchers[i].lnurl),'Printed QR must match issued voucher')
       }
       await sheet.close()
       console.log('Verified approved raster, preview and both parent-printed artwork QR codes')
     }
     await ui.getByText('Close preview',{exact:true}).click()
     await page.goto(first.share+'?dark='+dark)
     await ui.locator('.voucher-qr').first().waitFor()
     assert.equal(await ui.locator('input[readonly]').first().inputValue(),first.lnurl)
     const img=await ui.locator('.voucher-qr').first().screenshot()
     const decoded=await reader.readBarcodesFromImageFile(new Blob([img],{type:'image/png'}))
     assert.ok(decoded.some(r=>r.text===first.lnurl),'QR must decode to the issued voucher')
     assert.deepEqual(errors,[])
    }
    await context.close()
    console.log('Verified',prefix)
   }
  }
 }
}finally{await browser.close()}
const offer=await http('/api/v1/lnurlscan','POST',{lnurl:first.lnurl},null,guest.inkey)
assert.equal(offer.tag,'withdrawRequest')
assert.equal(offer.minWithdrawable,25000)
assert.equal(offer.maxWithdrawable,25000)
const invoice=async amount=>(await http('/api/v1/payments','POST',{out:false,amount,memo:'voucher test'},null,guest.inkey)).bolt11
const redeem=(offer,pr,k1=offer.k1)=>pub(offer.callback+'?'+new URLSearchParams({k1,pr}))
assert.equal((await redeem(offer,'bad')).status,'ERROR')
assert.equal((await redeem(offer,await invoice(26))).status,'ERROR')
assert.equal((await redeem(offer,await invoice(25),'wrong')).status,'ERROR')
// Redeem through the wallet so both local LNURL routes are checked by core.
const balance=async()=>(await http('/api/v1/wallet','GET',undefined,null,guest.inkey)).balance
const before=await balance()
const withdraw=()=>http('/api/v1/payments','POST',{
 out:false,amount:25,memo:offer.defaultDescription,lnurl_withdraw:offer
},null,guest.inkey)
const race=await Promise.all([withdraw(),withdraw()])
assert.equal(race.filter(r=>r.extra.lnurl_response===true).length,1)
assert.equal((await balance())-before,25000)
assert.equal((await pub(first.lnurl_url)).status,'ERROR')
assert.equal((await call(path)).used,1)
assert.equal((await call(path+'/status')).data[0].state,'paid')
assert.equal((await call(path+'/status')).data[0].webhook,'delivered')
await denied(path,'PUT',{...data,revision:first.revision},owner)
const next=await call(path)
await call(path,'PUT',{...data,revision:next.revision,enabled:false})
assert.equal((await pub(next.lnurl_url)).status,'ERROR')
await call(path,'DELETE')
assert.equal((await call('/links')).total,0)
// A rejected payment must release the voucher but burn its invoice hash.
const over=await call('/links','POST',{...data,min_withdrawable:501,max_withdrawable:501})
const overPath='/links/'+over.id
const deniedInvoice=await invoice(501)
assert.equal((await redeem(await pub(over.lnurl_url),deniedInvoice)).status,'ERROR')
assert.equal((await call(overPath)).pending,false)
assert.equal((await call(overPath)).used,0)
assert.equal((await call(overPath+'/status')).data[0].state,'failed')
assert.equal((await redeem(await pub(over.lnurl_url),deniedInvoice)).status,'ERROR')
await call(overPath,'DELETE')
// Lose the host reply only after FakeWallet pays. Never send this payment twice.
const lost=await call('/links','POST',{...data,title:'Lost reply fixture'})
const lostPath='/links/'+lost.id
assert.equal((await redeem(await pub(lost.lnurl_url),await invoice(25))).status,'ERROR')
if ((await call(lostPath)).pending) {
  await call(lostPath+'/reconcile','POST',{})
}
assert.equal((await call(lostPath)).used,1)
assert.equal((await call(lostPath+'/status')).data[0].state,'paid')
await denied(lostPath+'/reconcile','POST',{},owner)
await call(lostPath,'DELETE')
const fiat=await call('/links','POST',{...data,currency:'USD',min_withdrawable:0.01,max_withdrawable:0.02})
const rate=await pub(fiat.lnurl_url)
assert.deepEqual([rate.minWithdrawable,rate.maxWithdrawable],[10000,20000])
console.log('Verified FakeWallet payout, concurrency, replay, account boundaries, editing, revocation and fiat limits')
