import{cP as m,ca as h,t as _,bu as i,cb as p,cc as y,cd as C}from"./bundle.BaJPLk1O.js";/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function I(){const v=m(),o=h(),r=_();return async l=>{const u=await v.find(l);return o(u.currency_id||r.settings.currency_id)}}/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function P({purchaseOrder:v,setPurchaseOrder:o,setInvoiceSum:r}){const l=_(),u=I(),d=(n,e)=>{o(c=>c&&{...c,[n]:e})};return{handleChange:d,handleInvitationChange:(n,e,c)=>{let t=[...n.invitations];const s=(t==null?void 0:t.find(a=>a.vendor_contact_id===e))||-1;if(s!==-1&&c===!1&&(t=t.filter(a=>a.vendor_contact_id!==e)),s===-1){const a={vendor_contact_id:"",client_contact_id:""};a.vendor_contact_id=e,t.push(a)}d("invitations",t)},calculateInvoiceSum:async n=>{const e=await u(n.vendor_id),c=l==null?void 0:l.settings.e_invoice_type,t=n.uses_inclusive_taxes?new y(n,e,c).build():new C(n,e,c).build();return r&&r(t),t.invoice},handleLineItemChange:(n,e,c)=>{const t=i.cloneDeep(n);i.set(t,`line_items.${e}`,c),o(t)},handleLineItemPropertyChange:(n,e,c,t)=>{const s=i.cloneDeep(n);s.line_items[t][e]!==c&&(i.set(s,`line_items.${t}.${e}`,c),o(s))},handleCreateLineItem:n=>{const e=i.cloneDeep(n);e.line_items.push({...p(),quantity:1}),o(e)},handleDeleteLineItem:(n,e)=>{const c=i.cloneDeep(n);c.line_items.splice(e,1),o(c)},handleProductChange:(n,e,c)=>{if(!n)return;const t=i.cloneDeep(n);i.set(t,`line_items.${e}`,c),o(t)}}}export{P as u};
