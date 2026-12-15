const adminView = (()=>{
const { createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, createBlock: _createBlock, createCommentVNode: _createCommentVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-7 q-gutter-y-md" }
const _hoisted_3 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_4 = { class: "col-auto" }
const _hoisted_5 = ["textContent"]
const _hoisted_6 = ["textContent"]
const _hoisted_7 = { class: "col-12 col-md-5 q-gutter-y-md" }
const _hoisted_8 = { class: "q-gutter-md" }
const _hoisted_9 = { class: "row q-col-gutter-none" }
const _hoisted_10 = { class: "col-8" }
const _hoisted_11 = { class: "col-4 q-pl-xs" }
const _hoisted_12 = { class: "row q-col-gutter-none" }
const _hoisted_13 = { class: "col-8" }
const _hoisted_14 = { class: "col-4 q-pl-xs" }
const _hoisted_15 = { class: "row q-mt-lg" }
const _hoisted_16 = { class: "q-gutter-md" }
const _hoisted_17 = { class: "row q-col-gutter-none" }
const _hoisted_18 = { class: "col-8" }
const _hoisted_19 = { class: "col-4 q-pl-xs" }
const _hoisted_20 = { class: "row q-mt-lg" }
const _hoisted_21 = {
  key: 0,
  class: "text-center q-mb-md"
}
const _hoisted_22 = { class: "break-all" }
const _hoisted_23 = ["textContent"]
const _hoisted_24 = ["textContent"]
const _hoisted_25 = {
  key: 0,
  class: "text-deep-purple"
}
const _hoisted_26 = ["textContent"]
const _hoisted_27 = ["textContent"]
const _hoisted_28 = ["textContent"]
const _hoisted_29 = ["textContent"]
const _hoisted_30 = ["textContent"]
const _hoisted_31 = { class: "row q-mt-lg q-gutter-sm" }
const _hoisted_32 = { class: "row items-center q-gutter-sm q-mb-md" }
const _hoisted_33 = { class: "scroll" }
const _hoisted_34 = ["src"]
const _hoisted_35 = { class: "design-amount" }
const _hoisted_36 = { key: 0 }

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_toggle = _resolveComponent("q-toggle")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_linear_progress = _resolveComponent("q-linear-progress")
  const _component_q_space = _resolveComponent("q-space")
  const _component_q_pagination = _resolveComponent("q-pagination")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                onClick: $event => (_ctx.simpleformDialog.show = true)
              }, {
                default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                  _createTextVNode("Quick vouchers", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"]),
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                onClick: $event => (_ctx.formDialog.show = true),
                class: "q-ml-md"
              }, {
                default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                  _createTextVNode("Advanced withdraw link(s)", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                _cache[3] || (_cache[3] = _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("h5", { class: "text-subtitle1 q-my-none" }, "Withdraw links")
                ], -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_4, [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    onClick: _ctx.exportCSV
                  }, {
                    default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                      _createTextVNode("Export to CSV", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.sortedWithdrawLinks,
                "row-key": "id",
                columns: _ctx.withdrawLinksTable.columns,
                "rows-per-page-options": [5,10,20,50,100],
                loading: _ctx.loading,
                pagination: _ctx.withdrawLinksTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.withdrawLinksTable.pagination) = $event),
                onRequest: _ctx.getWithdrawLinks
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props,
                          textContent: _toDisplayString(col.label)
                        }, null, 8 /* PROPS */, ["props", "textContent"]))
                      }), 128 /* KEYED_FRAGMENT */)),
                      _createVNode(_component_q_th, { "auto-width": "" })
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_icon, {
                            name: "power_settings_new",
                            color: props.row.enabled ? 'green' : 'red',
                            size: "xs"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(props.row.enabled ? 'Withdraw link is enabled' : 'Withdraw link is disabled')
                                  }, null, 8 /* PROPS */, _hoisted_5)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1024 /* DYNAMIC_SLOTS */)
                            ]),
                            _: 2 /* DYNAMIC */
                          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "launch",
                            onClick: $event => (_ctx.open(props.row.share))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                                  _createTextVNode("Shareable link", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "reorder",
                            onClick: $event => (_ctx.csvVouchers(props.row))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                                  _createTextVNode("CSV download", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "visibility",
                            onClick: $event => (_ctx.openQrCodeDialog(props.row.id))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                                  _createTextVNode("view LNURL", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.openUpdateDialog(props.row.id)),
                            icon: "edit",
                            color: "light-blue"
                          }, null, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.deleteWithdrawLink(props.row.id)),
                            icon: "cancel",
                            color: "pink"
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props,
                          textContent: _toDisplayString(col.value)
                        }, null, 8 /* PROPS */, ["props", "textContent"]))
                      }), 128 /* KEYED_FRAGMENT */)),
                      _createVNode(_component_q_td, null, {
                        default: _withCtx(() => [
                          (props.row.has_webhook)
                            ? (_openBlock(), _createBlock(_component_q_icon, {
                                key: 0,
                                size: "14px",
                                name: "http"
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_tooltip, null, {
                                    default: _withCtx(() => [
                                      _cache[7] || (_cache[7] = _createTextVNode("Webhook to ", -1 /* CACHED */)),
                                      _createElementVNode("span", {
                                        textContent: _toDisplayString(props.row.has_webhook)
                                      }, null, 8 /* PROPS */, _hoisted_6)
                                    ]),
                                    _: 2 /* DYNAMIC */
                                  }, 1024 /* DYNAMIC_SLOTS */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1024 /* DYNAMIC_SLOTS */))
                            : _createCommentVNode("v-if", true)
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */)
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "loading", "pagination", "onUpdate:pagination", "onRequest"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_7, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
              _createElementVNode("h6", { class: "text-subtitle1 q-my-none" }, " LNbits LNURL withdraw extension ", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "swap_vertical_circle",
                    label: "API info"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card_section, null, {
                        default: _withCtx(() => [
                          _cache[9] || (_cache[9] = _createElementVNode("code", null, "/api/v1/ext/withdrawlinks", -1 /* CACHED */)),
                          _cache[10] || (_cache[10] = _createElementVNode("p", null, "Use your LNbits account session to manage links. Voucher URLs are private bearer links.", -1 /* CACHED */)),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            label: "Swagger API",
                            onClick: $event => (_ctx.open(_ctx.origin+'/docs'))
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_separator),
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "info",
                    label: "Powered by LNURL"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _cache[11] || (_cache[11] = _createElementVNode("p", null, [
                                _createElementVNode("b", null, "WARNING: LNURL must be used over https or TOR"),
                                _createElementVNode("br"),
                                _createTextVNode(" LNURL is a range of lightning-network standards that allow us to use lightning-network differently. An LNURL withdraw is the permission for someone to pull a certain amount of funds from a lightning wallet. In this extension time is also added - an amount can be withdraw over a period of time. A typical use case for an LNURL withdraw is a faucet, although it is a very powerful technology, with much further reaching implications. For example, an LNURL withdraw could be minted to pay for a subscription service. ")
                              ], -1 /* CACHED */)),
                              _cache[12] || (_cache[12] = _createElementVNode("p", null, " Exploring LNURL and finding use cases, is really helping inform lightning protocol development, rather than the protocol dictating how lightning-network should be engaged with. ", -1 /* CACHED */)),
                              _createVNode(_component_q_btn, {
                                flat: "",
                                "no-caps": "",
                                label: "Awesome LNURL",
                                onClick: $event => (_ctx.open('https://github.com/fiatjaf/awesome-lnurl'))
                              }, null, 8 /* PROPS */, ["onClick"])
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.formDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.formDialog.show) = $event),
      position: "top",
      onHide: _ctx.closeFormDialog
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_8, [
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                "emit-value": "",
                modelValue: _ctx.formDialog.data.wallet,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.wallet) = $event),
                options: _ctx.wallets,
                label: "Wallet *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.title,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.title) = $event),
                modelModifiers: { trim: true },
                type: "text",
                label: "Link title *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                clearable: "",
                modelValue: _ctx.formDialog.data.currency,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.currency) = $event),
                options: _ctx.currencyOptions,
                label: "Currency (optional)",
                hint: "Leave blank for sats"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.min_withdrawable,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.min_withdrawable) = $event),
                modelModifiers: { number: true },
                type: "number",
                min: _ctx.formDialog.data.currency ? 0.01 : 10,
                step: _ctx.formDialog.data.currency ? 0.01 : 1,
                label: _ctx.formDialog.data.currency ? 'Min withdrawable (' + _ctx.formDialog.data.currency + ', at least 0.01) *' : 'Min withdrawable (sat, at least 10) *'
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "min", "step", "label"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.max_withdrawable,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.max_withdrawable) = $event),
                modelModifiers: { number: true },
                type: "number",
                min: _ctx.formDialog.data.currency ? 0.01 : 10,
                step: _ctx.formDialog.data.currency ? 0.01 : 1,
                label: _ctx.formDialog.data.currency ? 'Max withdrawable (' + _ctx.formDialog.data.currency + ', at least 0.01) *' : 'Max withdrawable (sat, at least 10) *'
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "min", "step", "label"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.uses,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.uses) = $event),
                modelModifiers: { number: true },
                type: "number",
                max: "250",
                default: 1,
                label: "Amount of uses *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createElementVNode("div", _hoisted_9, [
                _createElementVNode("div", _hoisted_10, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.wait_time,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.wait_time) = $event),
                    modelModifiers: { number: true },
                    type: "number",
                    default: 1,
                    label: "Time between withdrawals *"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_11, [
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.secondMultiplier,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.secondMultiplier) = $event),
                    options: _ctx.formDialog.secondMultiplierOptions
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                ])
              ]),
              _createElementVNode("div", _hoisted_12, [
                _createElementVNode("div", _hoisted_13, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.expiry_amount,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.expiry_amount) = $event),
                    modelModifiers: { number: true },
                    type: "number",
                    min: "0",
                    label: "Expiration time (optional)",
                    hint: "The expiration time counts from the created at date."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_14, [
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.expiryMultiplier,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.expiryMultiplier) = $event),
                    options: _ctx.formDialog.expiryMultiplierOptions
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                ])
              ]),
              _createVNode(_component_q_toggle, {
                label: "Webhook",
                color: "secondary",
                modelValue: _ctx.formDialog.data.has_webhook,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.has_webhook) = $event)
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              (_ctx.formDialog.data.has_webhook)
                ? (_openBlock(), _createBlock(_component_q_input, {
                    key: 0,
                    filled: "",
                    dense: "",
                    type: "password",
                    modelValue: _ctx.formDialog.data.webhook_url,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.webhook_url) = $event),
                    label: "HTTPS webhook URL",
                    hint: "Leave all fields blank to retain the saved webhook. Re-enter headers for a new URL."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                : _createCommentVNode("v-if", true),
              (_ctx.formDialog.data.has_webhook)
                ? (_openBlock(), _createBlock(_component_q_input, {
                    key: 1,
                    filled: "",
                    dense: "",
                    type: "password",
                    modelValue: _ctx.formDialog.data.webhook_headers,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.webhook_headers) = $event),
                    label: "Webhook Headers (optional)",
                    hint: "Custom data as JSON string, send headers along with the webhook."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                : _createCommentVNode("v-if", true),
              (_ctx.formDialog.data.has_webhook)
                ? (_openBlock(), _createBlock(_component_q_input, {
                    key: 2,
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.webhook_body,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.webhook_body) = $event),
                    type: "text",
                    label: "Webhook custom data (optional)",
                    hint: "Custom data as JSON string, will get posted along with webhook 'body' field."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                : _createCommentVNode("v-if", true),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_item, {
                    tag: "label",
                    class: "rounded-borders"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_checkbox, {
                            modelValue: _ctx.formDialog.data.enabled,
                            "onUpdate:modelValue": $event => ((_ctx.formDialog.data.enabled) = $event),
                            color: "primary"
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, null, {
                            default: _withCtx(() => [...(_cache[13] || (_cache[13] = [
                              _createTextVNode("Enable / Disable ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[14] || (_cache[14] = [
                              _createTextVNode("You can enable or disable these vouchers", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_item, {
                    tag: "label",
                    class: "rounded-borders"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_checkbox, {
                            modelValue: _ctx.formDialog.data.use_custom,
                            "onUpdate:modelValue": $event => ((_ctx.formDialog.data.use_custom) = $event),
                            color: "primary"
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, null, {
                            default: _withCtx(() => [...(_cache[15] || (_cache[15] = [
                              _createTextVNode("Use a custom voucher design ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[16] || (_cache[16] = [
                              _createTextVNode("You can use an LNbits voucher design or a custom one", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              (_ctx.formDialog.data.use_custom)
                ? (_openBlock(), _createBlock(_component_q_input, {
                    key: 3,
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.custom_url,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.custom_url) = $event),
                    type: "text",
                    label: "Custom design .png (optional)",
                    hint: "Leave blank for the LNbits design. Preview supports approved PNG or JPEG images. Printing uses plain QR labels."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                : _createCommentVNode("v-if", true),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_item, {
                    tag: "label",
                    class: "rounded-borders"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_checkbox, {
                            modelValue: _ctx.formDialog.data.is_unique,
                            "onUpdate:modelValue": $event => ((_ctx.formDialog.data.is_unique) = $event),
                            color: "primary"
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, null, {
                            default: _withCtx(() => [...(_cache[17] || (_cache[17] = [
                              _createTextVNode("Use unique withdraw QR codes to reduce `assmilking` ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[18] || (_cache[18] = [
                              _createTextVNode("This is recommended if you are sharing the links on social media or print QR codes.", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              _createElementVNode("div", _hoisted_15, [
                (_ctx.formDialog.data.id)
                  ? (_openBlock(), _createBlock(_component_q_btn, {
                      key: 0,
                      unelevated: "",
                      color: "primary",
                      type: "button",
                      loading: _ctx.saving,
                      onClick: $event => (_ctx.save(_ctx.formDialog))
                    }, {
                      default: _withCtx(() => [...(_cache[19] || (_cache[19] = [
                        _createTextVNode("Update withdraw link", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["loading", "onClick"]))
                  : (_openBlock(), _createBlock(_component_q_btn, {
                      key: 1,
                      unelevated: "",
                      color: "primary",
                      disable:
                _ctx.formDialog.data.wallet == null ||
                _ctx.formDialog.data.title == null ||
                !_ctx.assertMinimumWithdrawable ||
                !_ctx.assertMaximumWithdrawable ||
                _ctx.formDialog.data.uses == null ||
                _ctx.formDialog.data.wait_time == null,
                      type: "button",
                      loading: _ctx.saving,
                      onClick: $event => (_ctx.save(_ctx.formDialog))
                    }, {
                      default: _withCtx(() => [...(_cache[20] || (_cache[20] = [
                        _createTextVNode("Create withdraw link", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["disable", "loading", "onClick"])),
                _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                  flat: "",
                  color: "grey",
                  class: "q-ml-auto"
                }, {
                  default: _withCtx(() => [...(_cache[21] || (_cache[21] = [
                    _createTextVNode("Cancel", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                })), [
                  [_directive_close_popup]
                ])
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.simpleformDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.show) = $event),
      position: "top",
      onHide: _ctx.simplecloseFormDialog
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_16, [
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                "emit-value": "",
                modelValue: _ctx.simpleformDialog.data.wallet,
                "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.wallet) = $event),
                options: _ctx.wallets,
                label: "Wallet *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                clearable: "",
                modelValue: _ctx.simpleformDialog.data.currency,
                "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.currency) = $event),
                options: _ctx.currencyOptions,
                label: "Currency (optional)",
                hint: "Leave blank for sats"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.simpleformDialog.data.max_withdrawable,
                "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.max_withdrawable) = $event),
                modelModifiers: { number: true },
                type: "number",
                min: _ctx.simpleformDialog.data.currency ? 0.01 : 10,
                step: _ctx.simpleformDialog.data.currency ? 0.01 : 1,
                label: _ctx.simpleformDialog.data.currency ? 'Withdraw amount per voucher (' + _ctx.simpleformDialog.data.currency + ', at least 0.01)' : 'Withdraw amount per voucher (sat, at least 10)'
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "min", "step", "label"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.simpleformDialog.data.uses,
                "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.uses) = $event),
                modelModifiers: { number: true },
                type: "number",
                max: "250",
                default: 1,
                label: "Number of vouchers"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createElementVNode("div", _hoisted_17, [
                _createElementVNode("div", _hoisted_18, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.simpleformDialog.data.expiry_amount,
                    "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.expiry_amount) = $event),
                    modelModifiers: { number: true },
                    type: "number",
                    min: "0",
                    label: "Expiration time (optional)",
                    hint: "The expiration time counts from the created at date."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_19, [
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.simpleformDialog.expiryMultiplier,
                    "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.expiryMultiplier) = $event),
                    options: _ctx.simpleformDialog.expiryMultiplierOptions
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                ])
              ]),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_item, {
                    tag: "label",
                    class: "rounded-borders"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_checkbox, {
                            modelValue: _ctx.simpleformDialog.data.enabled,
                            "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.enabled) = $event),
                            color: "primary"
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, null, {
                            default: _withCtx(() => [...(_cache[22] || (_cache[22] = [
                              _createTextVNode("Enable / Disable ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[23] || (_cache[23] = [
                              _createTextVNode("You can enable or disable these vouchers", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_item, {
                    tag: "label",
                    class: "rounded-borders"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_checkbox, {
                            modelValue: _ctx.simpleformDialog.data.use_custom,
                            "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.use_custom) = $event),
                            color: "primary"
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, null, {
                            default: _withCtx(() => [...(_cache[24] || (_cache[24] = [
                              _createTextVNode("Use a custom voucher design ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[25] || (_cache[25] = [
                              _createTextVNode("You can use an LNbits voucher design or a custom one", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              (_ctx.simpleformDialog.data.use_custom)
                ? (_openBlock(), _createBlock(_component_q_input, {
                    key: 0,
                    filled: "",
                    dense: "",
                    modelValue: _ctx.simpleformDialog.data.custom_url,
                    "onUpdate:modelValue": $event => ((_ctx.simpleformDialog.data.custom_url) = $event),
                    type: "text",
                    label: "Custom design .png (optional)",
                    hint: "Leave blank for the LNbits design. Preview supports approved PNG or JPEG images. Printing uses plain QR labels."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_20, [
                _createVNode(_component_q_btn, {
                  unelevated: "",
                  color: "primary",
                  disable:
                _ctx.simpleformDialog.data.wallet == null ||
                _ctx.simpleformDialog.data.max_withdrawable == null ||
                !_ctx.assertMaximumWithdrawable ||
                _ctx.simpleformDialog.data.uses == null,
                  type: "button",
                  loading: _ctx.saving,
                  onClick: $event => (_ctx.save(_ctx.simpleformDialog))
                }, {
                  default: _withCtx(() => [...(_cache[26] || (_cache[26] = [
                    _createTextVNode("Create vouchers", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["disable", "loading", "onClick"]),
                _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                  flat: "",
                  color: "grey",
                  class: "q-ml-auto"
                }, {
                  default: _withCtx(() => [...(_cache[27] || (_cache[27] = [
                    _createTextVNode("Cancel", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                })), [
                  [_directive_close_popup]
                ])
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.qrCodeDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.qrCodeDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.qrCodeDialog.data)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg lnbits__dialog-card"
            }, {
              default: _withCtx(() => [
                (_ctx.lnurl)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_21, [
                      _createVNode(_component_qrcode_vue, {
                        class: "voucher-qr",
                        value: _ctx.lnurl,
                        size: 300,
                        level: "M",
                        margin: 4
                      }, null, 8 /* PROPS */, ["value"]),
                      _createVNode(_component_q_input, {
                        filled: "",
                        readonly: "",
                        dense: "",
                        "model-value": _ctx.lnurl,
                        onFocus: $event => ($event.target.select())
                      }, null, 8 /* PROPS */, ["model-value", "onFocus"])
                    ]))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("p", _hoisted_22, [
                  _cache[28] || (_cache[28] = _createElementVNode("strong", null, "ID:", -1 /* CACHED */)),
                  _cache[29] || (_cache[29] = _createTextVNode()),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.id)
                  }, null, 8 /* PROPS */, _hoisted_23),
                  _cache[30] || (_cache[30] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[31] || (_cache[31] = _createElementVNode("strong", null, "Unique:", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.is_unique)
                  }, null, 8 /* PROPS */, _hoisted_24),
                  (_ctx.qrCodeDialog.data.is_unique)
                    ? (_openBlock(), _createElementBlock("span", _hoisted_25, " (QR code will change after each withdrawal)"))
                    : _createCommentVNode("v-if", true),
                  _cache[32] || (_cache[32] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[33] || (_cache[33] = _createElementVNode("strong", null, "Max. withdrawable:", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.max_withdrawable)
                  }, null, 8 /* PROPS */, _hoisted_26),
                  _createTextVNode(" " + _toDisplayString(_ctx.qrCodeDialog.data.currency || "sat"), 1 /* TEXT */),
                  _cache[34] || (_cache[34] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[35] || (_cache[35] = _createElementVNode("strong", null, "Wait time:", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.wait_time)
                  }, null, 8 /* PROPS */, _hoisted_27),
                  _cache[36] || (_cache[36] = _createTextVNode(" seconds", -1 /* CACHED */)),
                  _cache[37] || (_cache[37] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[38] || (_cache[38] = _createElementVNode("strong", null, "Expires:", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.expires_at ? new Date(_ctx.qrCodeDialog.data.expires_at).toLocaleString() : 'Never')
                  }, null, 8 /* PROPS */, _hoisted_28),
                  _cache[39] || (_cache[39] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[40] || (_cache[40] = _createElementVNode("strong", null, "Withdraws:", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.used)
                  }, null, 8 /* PROPS */, _hoisted_29),
                  _cache[41] || (_cache[41] = _createTextVNode("/ ", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.qrCodeDialog.data.uses)
                  }, null, 8 /* PROPS */, _hoisted_30),
                  _cache[42] || (_cache[42] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _createVNode(_component_q_linear_progress, {
                    value: _ctx.qrCodeDialog.data.used / _ctx.qrCodeDialog.data.uses,
                    color: "primary",
                    class: "q-mt-sm"
                  }, null, 8 /* PROPS */, ["value"])
                ]),
                _createElementVNode("div", _hoisted_31, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    onClick: $event => (_ctx.copyText(_ctx.lnurl, 'LNURL copied to clipboard!')),
                    class: "q-ml-sm"
                  }, {
                    default: _withCtx(() => [...(_cache[43] || (_cache[43] = [
                      _createTextVNode("Copy LNURL", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    icon: "nfc",
                    onClick: $event => (_ctx.writeNfcTag(_ctx.lnurl)),
                    disable: _ctx.nfcTagWriting || !_ctx.nfc || !_ctx.lnurl
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[44] || (_cache[44] = [
                          _createTextVNode("Write to NFC when supported", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick", "disable"]),
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    icon: "link",
                    onClick: $event => (_ctx.open(_ctx.qrCodeDialog.data.share))
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[45] || (_cache[45] = [
                          _createTextVNode("Open sharable link", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    icon: "print",
                    onClick: $event => (_ctx.printVouchers(_ctx.qrCodeDialog.data))
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[46] || (_cache[46] = [
                          _createTextVNode("Print", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    flat: "",
                    label: "Preview vouchers",
                    onClick: $event => (_ctx.previewVouchers(_ctx.qrCodeDialog.data))
                  }, null, 8 /* PROPS */, ["onClick"]),
                  (_ctx.qrCodeDialog.data.pending)
                    ? (_openBlock(), _createBlock(_component_q_btn, {
                        key: 0,
                        label: "Reconcile",
                        onClick: _ctx.reconcile
                      }, null, 8 /* PROPS */, ["onClick"]))
                    : _createCommentVNode("v-if", true),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[47] || (_cache[47] = [
                      _createTextVNode("Close", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.preview.show,
      "onUpdate:modelValue": $event => ((_ctx.preview.show) = $event),
      onHide: $event => {_ctx.preview.items = []; _ctx.preview.artwork = null}
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "artwork-preview q-pa-md" }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card_section, { class: "q-pa-none row items-center q-gutter-sm" }, {
              default: _withCtx(() => [
                _cache[48] || (_cache[48] = _createElementVNode("span", { class: "text-h6" }, "Voucher preview", -1 /* CACHED */)),
                _createVNode(_component_q_space),
                _withDirectives(_createVNode(_component_q_btn, {
                  flat: "",
                  label: "Close preview"
                }, null, 512 /* NEED_PATCH */), [
                  [_directive_close_popup]
                ])
              ]),
              _: 1 /* STABLE */
            }),
            _cache[50] || (_cache[50] = _createElementVNode("p", null, "Keep these codes private. Confirm each sheet in the LNbits print dialog.", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_32, [
              (_ctx.preview.items.length > 2)
                ? (_openBlock(), _createBlock(_component_q_pagination, {
                    key: 0,
                    modelValue: _ctx.preview.page,
                    "onUpdate:modelValue": $event => ((_ctx.preview.page) = $event),
                    max: Math.ceil(_ctx.preview.items.length/2),
                    "max-pages": 4,
                    "direction-links": ""
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "max"]))
                : _createCommentVNode("v-if", true),
              _createVNode(_component_q_btn, {
                color: "primary",
                label: "Print vouchers",
                onClick: _ctx.printArtwork
              }, null, 8 /* PROPS */, ["onClick"]),
              _createVNode(_component_q_btn, {
                outline: "",
                label: "Print plain labels",
                onClick: $event => (_ctx.printVouchers(_ctx.qrCodeDialog.data,true))
              }, null, 8 /* PROPS */, ["onClick"])
            ]),
            _createElementVNode("div", _hoisted_33, [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.preview.items.slice((_ctx.preview.page-1)*2,_ctx.preview.page*2), (item) => {
                return (_openBlock(), _createElementBlock("div", {
                  class: "voucher-design",
                  key: item.lnurl
                }, [
                  _createElementVNode("img", {
                    src: _ctx.preview.artwork,
                    alt: "Voucher artwork"
                  }, null, 8 /* PROPS */, _hoisted_34),
                  _createElementVNode("span", _hoisted_35, [
                    _createTextVNode(_toDisplayString(_ctx.preview.amount), 1 /* TEXT */),
                    _cache[49] || (_cache[49] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    (_ctx.preview.expiry)
                      ? (_openBlock(), _createElementBlock("small", _hoisted_36, "Valid until " + _toDisplayString(_ctx.preview.expiry), 1 /* TEXT */))
                      : _createCommentVNode("v-if", true)
                  ]),
                  _createVNode(_component_qrcode_vue, {
                    class: "design-code",
                    value: item.lnurl,
                    size: 360,
                    level: "M",
                    margin: 4
                  }, null, 8 /* PROPS */, ["value"])
                ]))
              }), 128 /* KEYED_FRAGMENT */))
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"])
  ]))
}
})()
const publicView = (()=>{
const { toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, createVNode: _createVNode, createElementBlock: _createElementBlock, createElementVNode: _createElementVNode } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md justify-center" }
const _hoisted_2 = { class: "col-12 col-sm-6 col-md-5 col-lg-4" }
const _hoisted_3 = { class: "text-center" }
const _hoisted_4 = {
  key: 1,
  class: "text-center q-mb-md"
}
const _hoisted_5 = { class: "row q-mt-lg q-gutter-sm" }
const _hoisted_6 = { class: "col-12 col-sm-6 col-md-5 col-lg-4 q-gutter-y-md" }

return function render(_ctx, _cache) {
  const _component_q_badge = _resolveComponent("q-badge")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, { class: "q-pa-lg" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                (_ctx.message)
                  ? (_openBlock(), _createBlock(_component_q_badge, {
                      key: 0,
                      color: "red",
                      class: "q-mb-md"
                    }, {
                      default: _withCtx(() => [
                        _createTextVNode(_toDisplayString(_ctx.message), 1 /* TEXT */)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                (_ctx.lnurl)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_4, [
                      _createVNode(_component_qrcode_vue, {
                        class: "voucher-qr",
                        value: _ctx.lnurl,
                        size: 300,
                        level: "M",
                        margin: 4
                      }, null, 8 /* PROPS */, ["value"]),
                      _createVNode(_component_q_input, {
                        filled: "",
                        readonly: "",
                        dense: "",
                        "model-value": _ctx.lnurl,
                        onFocus: $event => ($event.target.select())
                      }, null, 8 /* PROPS */, ["model-value", "onFocus"])
                    ]))
                  : _createCommentVNode("v-if", true)
              ]),
              _createElementVNode("div", _hoisted_5, [
                _createVNode(_component_q_btn, {
                  outline: "",
                  color: "grey",
                  onClick: $event => (_ctx.copyText(_ctx.lnurl))
                }, {
                  default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                    _createTextVNode("Copy LNURL", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["onClick"]),
                _createVNode(_component_q_btn, {
                  outline: "",
                  color: "grey",
                  icon: "nfc",
                  onClick: $event => (_ctx.writeNfcTag(_ctx.lnurl)),
                  disable: _ctx.nfcTagWriting || !_ctx.nfc || !_ctx.lnurl
                }, null, 8 /* PROPS */, ["onClick", "disable"])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_6, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
              _createElementVNode("h6", { class: "text-subtitle1 q-mb-sm q-mt-none" }, " LNbits LNURL-withdraw link ", -1 /* CACHED */),
              _createElementVNode("p", { class: "q-my-none" }, " Use a LNURL compatible bitcoin wallet to claim the sats. ", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "info",
                    label: "Powered by LNURL"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _cache[2] || (_cache[2] = _createElementVNode("p", null, [
                                _createElementVNode("b", null, "WARNING: LNURL must be used over https or TOR"),
                                _createElementVNode("br"),
                                _createTextVNode(" LNURL is a range of lightning-network standards that allow us to use lightning-network differently. An LNURL withdraw is the permission for someone to pull a certain amount of funds from a lightning wallet. In this extension time is also added - an amount can be withdraw over a period of time. A typical use case for an LNURL withdraw is a faucet, although it is a very powerful technology, with much further reaching implications. For example, an LNURL withdraw could be minted to pay for a subscription service. ")
                              ], -1 /* CACHED */)),
                              _cache[3] || (_cache[3] = _createElementVNode("p", null, " Exploring LNURL and finding use cases, is really helping inform lightning protocol development, rather than the protocol dictating how lightning-network should be engaged with. ", -1 /* CACHED */)),
                              _createVNode(_component_q_btn, {
                                flat: "",
                                "no-caps": "",
                                label: "Awesome LNURL",
                                onClick: $event => (_ctx.open('https://github.com/fiatjaf/awesome-lnurl'))
                              }, null, 8 /* PROPS */, ["onClick"])
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ])
  ]))
}
})()
const bundledVoucher = 'data:image/png;base64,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'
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
   await printBatch(row,vouchers)
  },
  async printArtwork(){
   const row=this.qrCodeDialog.data
   const preview=this.preview
   if(!preview.show || !preview.items.length || !preview.artwork)return
   await printBatch(row,preview.items,preview.artwork)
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
