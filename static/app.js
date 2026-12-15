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
            _cache[50] || (_cache[50] = _createElementVNode("p", null, "Keep these codes private. The LNbits print dialog supports plain QR labels only.", -1 /* CACHED */)),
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
