mod api;
mod host;
mod model;
use serde_json::{Value, json};

wit_bindgen::generate!({path:"wasm/withdrawlinks.wit",world:"withdrawlinks",generate_all});
struct WithdrawLinks;
type Result<T = Value> = std::result::Result<T, &'static str>;

fn run(input: String, action: fn(Value) -> Result, lnurl: bool) -> String {
    let result = serde_json::from_str(&input)
        .map_err(|_| "Invalid request")
        .and_then(action);
    let (status, body) = match result {
        Ok(value) if value.get("download").is_some() => return value.to_string(),
        Ok(value) => (200, value),
        Err(reason) if lnurl => (200, json!({"status":"ERROR","reason":reason})),
        Err(reason) => (400, json!({"detail":reason})),
    };
    json!({"status":status,"headers":{"cache-control":"private, no-store"},"body":body}).to_string()
}

macro_rules! routes{
 ($($name:ident),*)=>{impl Guest for WithdrawLinks {
 $(fn $name(input:String)->String {run(input,api::$name,matches!(stringify!($name),"offer"|"redeem"))})*
 }};
}
routes!(
    options,
    links,
    create,
    get_link,
    update,
    delete_link,
    vouchers,
    download_vouchers,
    status,
    check,
    display,
    offer,
    redeem,
    reconcile
);
export!(WithdrawLinks);
