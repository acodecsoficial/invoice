import{a2 as m,aj as _,c9 as h,t as d,ca as C,cb as g,cc as f,cd as L}from"./bundle.BaJPLk1O.js";/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function D(u){const[i,l]=m(_),[,r]=m(h),a=d(),I=C(),o=(t,n)=>{l(e=>e&&{...e,[t]:n})};return{handleChange:o,handleInvitationChange:(t,n)=>{let e=[...i.invitations];const s=(e==null?void 0:e.find(c=>c.client_contact_id===t))||-1;if(s!==-1&&n===!1&&(e=e.filter(c=>c.client_contact_id!==t)),s===-1){const c={client_contact_id:t};e.push(c)}o("invitations",e)},calculateInvoiceSum:t=>{var e;const n=I(((e=u.client)==null?void 0:e.settings.currency_id)||(a==null?void 0:a.settings.currency_id));if(n&&t){const s=a==null?void 0:a.settings.e_invoice_type,c=t.uses_inclusive_taxes?new f(t,n,s).build():new L(t,n,s).build();r(c)}},handleLineItemChange:(t,n)=>{const e=(i==null?void 0:i.line_items)||[];e[t]=n,l(s=>s&&{...s,line_items:e})},handleLineItemPropertyChange:(t,n,e)=>{const s=(i==null?void 0:i.line_items)||[];s[e][t]!==n&&(s[e][t]=n,l(c=>c&&{...c,line_items:s}))},handleCreateLineItem:t=>{l(n=>n&&{...n,line_items:[...n.line_items,{...g(),type_id:t,quantity:1}]})},handleDeleteLineItem:t=>{const n=(i==null?void 0:i.line_items)||[];n.splice(t,1),l(e=>e&&{...e,line_items:n})}}}export{D as u};
