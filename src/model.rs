use crate::Result;
use serde::{Deserialize,Serialize};
use serde_json::{Value,json};
use sha2::Sha256;
use hmac::{Hmac,Mac};
use url::Url;
use std::collections::BTreeMap;

#[derive(Clone,Serialize,Deserialize)]
pub struct Terms {
 pub title:String,
 pub wallet:String,
 pub origin:String,
 pub min_withdrawable: Value,
 pub max_withdrawable: Value,
 pub currency:Option<String>,
 pub uses:u16,
 pub wait_time:u64,
 #[serde(default)]
 pub expiry_seconds:u64,
 pub enabled:bool,
 pub is_unique:bool,
 pub custom_url:Option<String>,
 pub webhook_url:Option<String>,
 pub webhook_headers:Option<String>,
 pub webhook_body:Option<String>,
}

#[derive(Clone,Serialize,Deserialize)]
pub struct Link {
 pub id:String,
 pub created:u64,
 pub secret:String,
 pub terms:Terms,
 pub slots:Vec<u32>,
 pub issued:u32,
 pub used:u16,
 pub last:u64,
 pub pending:Option<String>,
 pub revision:u64,
}

#[derive(Clone,Serialize,Deserialize)]
pub struct Attempt {
 pub hash:String,
 pub invoice:String,
 pub amount:u64,
 pub link:String,
 pub slot:u32,
 pub checking:Option<String>,
 pub state:String,
 pub webhook:Option<String>,
}

impl Terms {
 pub fn validate(&self,wallets:&[Value],currencies:&[String])->Result<()> {
  let origin=Url::parse(&self.origin).map_err(|_|"Invalid origin")?;
  let local=matches!(origin.host_str(),Some("localhost"|"127.0.0.1"|"[::1]"))||origin.host_str().is_some_and(|s|s.ends_with(".onion"));
  if (origin.scheme()!="https"&&!(local&&origin.scheme()=="http"))||origin.origin().ascii_serialization()!=self.origin||self.origin.len()>180 {return Err("Use your HTTPS server origin")}
  if !wallets.iter().any(|w|w["value"]==self.wallet){return Err("Select an owned Lightning wallet")}
  if self.title.trim().is_empty()||self.title.len()>160||!(1..=250).contains(&self.uses)||self.wait_time==0||self.wait_time>u32::MAX.into()||self.expiry_seconds>u32::MAX.into(){return Err("Invalid title, use count, wait time or expiry")}
  if let Some(currency)=&self.currency && !currencies.contains(currency){return Err("Unsupported currency")}
  let (min,max)=self.units()?;
  if min>max{return Err("Maximum is below minimum")}
  for address in [&self.webhook_url,&self.custom_url].into_iter().flatten(){
   let url=Url::parse(address).map_err(|_|"Invalid URL")?;
   if url.scheme()!="https"||!url.username().is_empty()||url.password().is_some()||url.fragment().is_some()||address.len()>2048{return Err("A public HTTPS URL is required")}
  }
  self.headers()?;
  self.body()?;
  Ok(())
 }
 pub fn headers(&self)->Result<BTreeMap<String,String>>{
  let data=self.webhook_headers.as_deref().unwrap_or("{}");
  let headers:BTreeMap<String,String>=serde_json::from_str(data).map_err(|_|"Invalid webhook header JSON")?;
  if data.len()>4096 || headers.iter().any(|(k,v)|k.is_empty()||!k.bytes().all(|b|b.is_ascii_alphanumeric()||b==b'-')||v.contains(['\n','\r'])||matches!(k.to_ascii_lowercase().as_str(),"host"|"content-length"|"cookie"|"transfer-encoding"|"connection"|"content-type")){return Err("Invalid webhook headers")}
  Ok(headers)
 }
 pub fn body(&self)->Result {
  let body=self.webhook_body.as_deref().unwrap_or("\"\"");
  if body.len()>8192{return Err("Webhook data too large")}
  serde_json::from_str(body).map_err(|_|"Invalid webhook JSON")
 }
 pub fn limits(&self,rate:f64)->Result<(u64,u64)>{
  let (a,b)=self.units()?;
  let convert=|v:u64|->Result<u64>{
   let n=if self.currency.is_none(){v as f64}else{(v as f64 / 100.0 *rate).round_ties_even()};
   if !(1.0..=2_100_000_000_000_000.0).contains(&n){return Err("Unpayable amount")}
   Ok(n as u64*1000)
  };
  Ok((convert(a)?,convert(b)?))
 }
 fn units(&self)->Result<(u64,u64)>{
  let parse=|v:&Value|->Result<u64>{
   let s=v.to_string();
   let (whole,frac)=s.split_once('.').unwrap_or((&s,""));
   let scale=if self.currency.is_some(){2}else{0};
   let frac=frac.trim_end_matches('0');
   if frac.len()>scale||!whole.bytes().all(|b|b.is_ascii_digit())||!frac.bytes().all(|b|b.is_ascii_digit()){return Err("Invalid denomination precision")}
   format!("{whole}{frac:0<scale$}").parse::<u64>().ok().filter(|n|*n>0&&*n<=2_100_000_000_000_000).ok_or("Invalid amount")
  };
  Ok((parse(&self.min_withdrawable)?,parse(&self.max_withdrawable)?))
 }
}

impl Link {
 pub fn resize(&mut self,terms:Terms)->Result<()> {
  if self.pending.is_some()||terms.wallet!=self.terms.wallet||terms.origin!=self.terms.origin||terms.uses<self.used{return Err("Cannot change wallet, origin, pending link or consumed uses")}
  let size=usize::from(terms.uses-self.used);
  self.slots.truncate(size);
  while self.slots.len()<size {
   self.issued=self.issued.checked_add(1).ok_or("Voucher limit reached")?;
   self.slots.push(self.issued);
  }
  self.terms=terms;
  self.revision+=1;
  Ok(())
 }
 pub fn active(&self,now:u64)->Result<()>{
  if !self.terms.enabled{return Err("Withdraw link is disabled")}
  if self.terms.expiry_seconds>0 && now>=self.created.saturating_add(self.terms.expiry_seconds){return Err("Withdraw link has expired")}
  if self.slots.is_empty(){return Err("Withdraw is spent")}
  if self.pending.is_some(){return Err("Withdrawal pending reconciliation")}
  Ok(())
 }
 pub fn ticket(&self,slot:u32)->String{
  let n=if self.terms.is_unique{slot}else{0};
  format!("{n}-{}",self.mac(&format!("voucher/{n}")))
 }
 pub fn challenge(&self,ticket:&str)->String{self.mac(&format!("challenge/{ticket}/{}",self.revision))}
 pub fn slot(&self,ticket:&str,now:u64)->Result<u32>{
  self.active(now)?;
  let slot=if self.terms.is_unique{ticket.split_once('-').and_then(|(n,_)|n.parse().ok()).ok_or("Invalid voucher")?}else{self.slots[0]};
  if !self.slots.contains(&slot)||ticket!=self.ticket(slot){return Err("Invalid or spent voucher")}
  Ok(slot)
 }
 pub fn reserve(&mut self,ticket:&str,k1:&str,attempt:&Attempt,limits:(u64,u64),now:u64)->Result<()>{
  let slot=self.slot(ticket,now)?;
  if k1!=self.challenge(ticket)||attempt.slot!=slot||attempt.link!=self.id||attempt.hash.len()!=64||!(limits.0..=limits.1).contains(&attempt.amount){return Err("Invalid challenge, invoice or amount")}
  if self.last!=0 && now<self.last.saturating_add(self.terms.wait_time){return Err("Wait before withdrawing again")}
  self.pending=Some(attempt.hash.clone());
  self.revision+=1;
  Ok(())
 }
 pub fn finish(&mut self,a:&Attempt,now:u64)->Result<()> {
  if self.pending.as_ref()!=Some(&a.hash)||a.link!=self.id||!self.slots.contains(&a.slot){return Err("Claim mismatch")}
  match a.state.as_str(){
    "paid"=>{self.used+=1;self.last=now;self.slots.retain(|n|*n!=a.slot);}
    "failed"=>{},
    _=>return Err("Uncertain outcome")
  }
  self.pending=None;
  Ok(())
 }
 pub fn code(&self,slot:u32)->Result{
  let url=format!("{}/api/v1/ext/withdrawlinks/lnurl/{}/{}",self.terms.origin,self.id,self.ticket(slot));
  let lnurl=bech32::encode::<bech32::Bech32>(bech32::Hrp::parse("lnurl").map_err(|_|"Invalid prefix")?,url.as_bytes()).map_err(|_|"Invalid LNURL")?.to_uppercase();
  Ok(json!({"lnurl":lnurl,"lnurl_url":url}))
 }
 pub fn share(&self)->String{self.mac("display")}
 pub fn summary(&self,now:u64)->Result {
  let mut v=serde_json::to_value(&self.terms).map_err(|_|"Invalid terms")?;
  let public=v.as_object_mut().ok_or("Invalid terms")?;
  for secret in ["webhook_headers","webhook_body","webhook_url","custom_url"] {public.remove(secret);}
  v["has_webhook"]=json!(self.terms.webhook_url.is_some());
  v["use_custom"]=json!(self.terms.custom_url.is_some());
  v["id"]=json!(self.id);
  v["created_at"]=json!(self.created*1000);
  v["used"]=json!(self.used);
  v["revision"]=json!(self.revision);
  v["pending"]=json!(self.pending.is_some());
  v["share"]=json!(format!("{}/ext/withdrawlinks/{}/{}",self.terms.origin,self.id,self.share()));
  if self.active(now).is_ok(){let code=self.code(self.slots[0])?;v["lnurl"]=code["lnurl"].clone();v["lnurl_url"]=code["lnurl_url"].clone();}
  Ok(v)
 }
 fn mac(&self,action:&str)->String{
  let mut mac=Hmac::<Sha256>::new_from_slice(self.secret.as_bytes()).expect("HMAC accepts keys of every length");
  mac.update(self.id.as_bytes());
  mac.update(action.as_bytes());
  format!("{:x}",mac.finalize().into_bytes())
 }
}
