const mapWithdrawLink = function (obj) {
  obj._data = {...obj,keepDesign:obj.use_custom}
  obj.uses_left = obj.uses - obj.used

  obj.expires_at = obj.expiry_seconds
    ? new Date(
        new Date(obj.created_at).getTime() + obj.expiry_seconds * 1000
      ).toISOString()
    : null
  obj.is_expired = obj.expires_at
    ? new Date(obj.expires_at) < new Date()
    : false
  obj._data.expiry_multiplier = 'days'
  obj._data.expiry_amount = null
  if (obj.expiry_seconds) {
    if (obj.expiry_seconds % 2592000 === 0) {
      obj._data.expiry_multiplier = 'months'
      obj._data.expiry_amount = obj.expiry_seconds / 2592000
    } else if (obj.expiry_seconds % 604800 === 0) {
      obj._data.expiry_multiplier = 'weeks'
      obj._data.expiry_amount = obj.expiry_seconds / 604800
    } else {
      obj._data.expiry_amount = obj.expiry_seconds / 86400
    }
  }
  return obj
}
const {request,call,followTheme}=window.withdrawlinksBridge
const notify=(message,type='positive')=>Quasar.Notify.create({type,message})
const report=error=>notify(error.message||'Unable to complete operation','negative')
const common={
 data(){return {origin:new URL(window.location.href).origin,nfc:'NDEFReader' in window}},
 methods:{
  open(url){return request({action:'navigation.open_new_tab',url})},
  async copyText(text){if(text){await Quasar.copyToClipboard(text);notify('LNURL copied to clipboard!')}},
  async writeNfcTag(text){if(!this.nfc || !text)return;this.nfcTagWriting=true;try{await new NDEFReader().write({records:[{recordType:'url',data:'lightning:'+text}]});notify('Tag written')}finally{this.nfcTagWriting=false}}
 }
}
const admin={mixins:[common], render:adminView,
  data() {
    return {preview:{show:false,page:1,items:[]},wallets:[], loading:true, saving:false,
      checker: null,
      withdrawLinks: [],
      currencyOptions: [],
      lnurl: '',
      withdrawLinksTable: {
        columns: [
          {name: 'title', align: 'left', label: 'Title', field: 'title'},
          {
            name: 'created_at',
            align: 'left',
            label: 'Created At',
            field: 'created_at',
            sortable: true,
            format: function (val) {
              return new Date(val).toLocaleString()
            }
          },
          {
            name: 'wait_time',
            align: 'right',
            label: 'Wait',
            field: 'wait_time'
          },
          {
            name: 'expires_at',
            align: 'left',
            label: 'Expires',
            field: 'expires_at',
            format: function (val) {
              return val ? new Date(val).toLocaleString() : 'Never'
            }
          },
          {
            name: 'uses',
            align: 'right',
            label: 'Uses',
            field: 'uses'
          },
          {
            name: 'uses_left',
            align: 'right',
            label: 'Uses left',
            field: 'uses_left'
          },
          {
            name: 'currency',
            align: 'right',
            label: 'Currency',
            field: 'currency',
            format: function (val) {
              return val ? val.toUpperCase() : 'sat'
            }
          },
          {
            name: 'max_withdrawable',
            align: 'right',
            label: `Max`,
            field: 'max_withdrawable',
            format: (val, row) =>
              row.currency
                ? new Intl.NumberFormat(undefined,{style:'currency',currency:row.currency}).format(val)
                : val
          }
        ],
        pagination: {
          page: 1,
          rowsPerPage: 10,
          rowsNumber: 0
        }
      },
      nfcTagWriting: false,
      formDialog: {
        show: false,
        secondMultiplier: 'seconds',
        secondMultiplierOptions: ['seconds', 'minutes', 'hours'],
        expiryMultiplier: 'days',
        expiryMultiplierOptions: ['days', 'weeks', 'months'],
        data: {
          is_unique: false,
          use_custom: false,
          has_webhook: false,
          enabled: true
        }
      },
      simpleformDialog: {
        show: false,
        expiryMultiplier: 'days',
        expiryMultiplierOptions: ['days', 'weeks', 'months'],
        data: {
          is_unique: true,
          use_custom: false,
          title: 'Vouchers',
          min_withdrawable: 0,
          wait_time: 1,
          enabled: true
        }
      },
      qrCodeDialog: {
        show: false,
        data: null
      }
    }
  },
  computed: {
    sortedWithdrawLinks() {
      return this.withdrawLinks.sort(function (a, b) {
        return b.uses_left - a.uses_left
      })
    },
    assertMinimumWithdrawable() {
      const dialog = this.formDialog.show
        ? this.formDialog
        : this.simpleformDialog
      return dialog.data.currency
        ? dialog.data.min_withdrawable >= 0.01
        : dialog.data.min_withdrawable >= 1
    },
    assertMaximumWithdrawable() {
      const dialog = this.formDialog.show
        ? this.formDialog
        : this.simpleformDialog
      return dialog.data.currency
        ? dialog.data.max_withdrawable >= 0.01 &&
            dialog.data.max_withdrawable >= dialog.data.min_withdrawable
        : dialog.data.max_withdrawable >= 1 &&
            dialog.data.max_withdrawable >= dialog.data.min_withdrawable
    },
  },
 async mounted(){
  const data=await call('/options')
  this.wallets=data.wallets
  this.currencyOptions=data.currencies
  await this.getWithdrawLinks()
  this.checker=setInterval(()=>this.refreshQr().catch(report),4000)
 },
 beforeUnmount(){clearInterval(this.checker)},
 methods:{
  async getWithdrawLinks(props){
   if(props)this.withdrawLinksTable.pagination=props.pagination
   const p=this.withdrawLinksTable.pagination
   this.loading=true
   try{
    const rows=await call('/links?limit='+p.rowsPerPage+'&offset='+(p.page-1)*p.rowsPerPage)
    this.withdrawLinks=rows.data.map(mapWithdrawLink)
    p.rowsNumber=rows.total
   }finally{this.loading=false}
  },
  closeFormDialog(){this.formDialog.data={is_unique:false,enabled:true};this.formDialog.secondMultiplier='seconds';this.formDialog.expiryMultiplier='days'},
  simplecloseFormDialog(){this.simpleformDialog.data={is_unique:true,enabled:true,title:'Vouchers',wait_time:1};this.simpleformDialog.expiryMultiplier='days'},
  async openUpdateDialog(id){
   const data=mapWithdrawLink(await call('/links/'+id))._data
   this.formDialog.expiryMultiplier=data.expiry_multiplier
   this.formDialog.data=data
   this.formDialog.show=true
  },
  async save(dialog){
   if(this.saving)return
   this.saving=true
   try{
    const d=dialog.data
    const terms={title:d.title,wallet:d.wallet,origin:this.origin,currency:d.currency||null,
     min_withdrawable:dialog===this.simpleformDialog?d.max_withdrawable:d.min_withdrawable,
     max_withdrawable:d.max_withdrawable,uses:d.uses,
     wait_time:d.wait_time*({minutes:60,hours:3600}[dialog.secondMultiplier]||1),
     expiry_seconds:Math.round((d.expiry_amount||0)*({weeks:604800,months:2592000}[dialog.expiryMultiplier]||86400)),
     is_unique:!!d.is_unique,enabled:!!d.enabled,revision:d.revision,
     custom_url:d.use_custom?(d.custom_url||(!d.keepDesign?'/static/images/default_voucher.png':null)):null,
     keep_custom:!!(d.use_custom&&!d.custom_url&&d.keepDesign&&d.id)}
    if(d.has_webhook){
     if(!d.webhook_url&&d.id&&!d.webhook_headers&&!d.webhook_body)terms.keep_webhook=true
     else if(!d.webhook_url)throw new Error('Provide an approved HTTPS webhook URL.')
     else Object.assign(terms,{webhook_url:d.webhook_url,webhook_body:d.webhook_body||null,webhook_headers:d.webhook_headers||null})
    }
    const grant=await request({action:'permissions.request_background_payment',grant:{
      walletId:d.wallet,destinationPolicy:'external_allowed',maxAmount:d.currency?undefined:d.max_withdrawable}})
    if(!grant.approved || grant.grant.destination_policy!=='external_allowed')throw new Error('Approve a wallet payout limit before saving.')
    const result=await call('/links'+(d.id?'/'+d.id:''),d.id?'PUT':'POST',terms)
    dialog.show=false
    await this.getWithdrawLinks()
    notify('Withdraw link saved')
    if(!d.id)await this.openQrCodeDialog(result.id)
   }finally{this.saving=false}
  },
  async openQrCodeDialog(id){
   const d=mapWithdrawLink(await call('/links/'+id))
   this.qrCodeDialog.data=d
   this.lnurl=d.lnurl||''
   this.qrCodeDialog.show=true
  },
  async refreshQr(){
   if(!this.qrCodeDialog.show)return
   const prev=this.qrCodeDialog.data
   const d=mapWithdrawLink(await call('/links/'+prev.id))
   if(this.qrCodeDialog.data!==prev)return
   this.lnurl=d.lnurl||''
   this.qrCodeDialog.data=d
   if(prev.revision!==d.revision && this.preview.show)this.preview.show=false
   if(prev.used!==d.used)await this.getWithdrawLinks()
  },
  async reconcile(){await call('/links/'+this.qrCodeDialog.data.id+'/reconcile','POST',{});await this.refreshQr()},
  deleteWithdrawLink(id){
   Quasar.Dialog.create({title:'Delete withdraw link?',message:'All remaining vouchers will stop working.',cancel:true})
   .onOk(()=>call('/links/'+id,'DELETE').then(()=>this.getWithdrawLinks()).catch(report))
  },
  async exportCSV(){
   const columns=this.withdrawLinksTable.columns
   const rows=[]
   do{
    const page=await call('/links?limit=100&offset='+rows.length)
    for(const row of page.data){const d=mapWithdrawLink(row);rows.push(columns.map(c=>d[c.field]??''))}
    if(rows.length>=page.total)break
    if(!page.data.length||page.total>10000)throw new Error('Export exceeds the LNbits limit')
   }while(rows.length<=10000)
   await request({action:'ui.download_csv',filename:'withdraw-links.csv',columns:columns.map(c=>c.label),rows})
  },
  async csvVouchers(row){
   const {vouchers}=await call('/links/'+row.id+'/vouchers')
   await request({action:'ui.download_csv',filename:'withdraw-links-'+row.id+'.csv',columns:['LNURL'],rows:vouchers.map(v=>[v.lnurl])})
  },
  async previewVouchers(row){
   const data=await call('/links/'+row.id+'/vouchers?artwork=1')
   this.preview={show:true,page:1,items:data.vouchers,artwork:data.artwork,
     amount:row.max_withdrawable+' '+(row.currency||'sats'),expiry:row.expires_at?.slice(0,10)}
  },
  async printVouchers(row,labelsOnly=false){
   if(row.use_custom&&!labelsOnly)return this.previewVouchers(row)
   const {vouchers}=await call('/links/'+row.id+'/vouchers')
   const caption=row.max_withdrawable+' '+(row.currency||'sat')+(row.expires_at?' · Valid until '+row.expires_at.slice(0,10):'')
   for(let i=0;i<vouchers.length;i+=50){
    const labels=vouchers.slice(i,i+50).map(v=>({title:row.title,qr:v.lnurl,caption}))
    if ((await request({action:'ui.print_document',title:row.title,labels})).cancelled) break
   }
  }
 }
}
async function start(){
 const context=await request({action:'context'})
 const page=context.public?{
  render:publicView,mixins:[common],
  data(){return {lnurl:'',message:'Loading…',nfcTagWriting:false}},
  async mounted(){
   const refresh=async()=>{
    const r=await call('/display/'+context.routeParams.id+'/'+context.routeParams.key)
    this.lnurl=r.lnurl||''
    this.message=r.message||''
   }
   await refresh()
   this.timer=setInterval(()=>refresh().catch(report),4000)
  },beforeUnmount(){clearInterval(this.timer)}
 }:admin
 const app=Vue.createApp(page)
 app.use(Quasar,{plugins:{Notify:Quasar.Notify,Dialog:Quasar.Dialog}})
 app.component('qrcode-vue',QrcodeVue.default)
 app.config.errorHandler=report
 await followTheme()
 app.mount('#withdrawlinks')
}
start().catch(e=>{document.querySelector('#withdrawlinks').textContent=e.message})
