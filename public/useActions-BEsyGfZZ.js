import{u as p,ai as j,aE as k,cv as h,M as x,aj as y,j as i,aJ as t,ae as s,ar as b,g6 as f,aL as A,aN as a,aO as o,a$ as C,b0 as E,b1 as _,bu as g,cb as D}from"./bundle.BaJPLk1O.js";import{b as I,A as d}from"./transactions-CgGkYa4v.js";/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function L(){return n=>n.includes("\\n ")?n.replace("\\n",""):n.includes("\\n")?n.replace("\\n"," "):n}function S(){const[n]=p(),c=I(),u=j(),{isEditPage:r}=k({entity:"transaction"}),{data:l}=h(),v=x(y),m=e=>{l&&(v(g.cloneDeep({...l,line_items:[{...D(),notes:e.description,cost:e.amount,product_key:e.date,quantity:1}]})),u("/invoices/create?action=invoice_transaction"))};return[e=>e.base_type===d.Credit&&i.jsx(t,{onClick:()=>m(e),icon:i.jsx(s,{element:b}),children:n("create_invoice")}),e=>e.payment_id&&i.jsx(t,{onClick:()=>c([e.id],"unlink"),icon:i.jsx(s,{element:f}),children:n("unlink")}),e=>!!((e.payment_id||e.base_type===d.Credit)&&r)&&i.jsx(A,{withoutPadding:!0}),e=>a(e)===o.Active&&r&&i.jsx(t,{onClick:()=>c([e.id],"archive"),icon:i.jsx(s,{element:C}),children:n("archive")}),e=>(a(e)===o.Archived||a(e)===o.Deleted)&&r&&i.jsx(t,{onClick:()=>c([e.id],"restore"),icon:i.jsx(s,{element:E}),children:n("restore")}),e=>(a(e)===o.Active||a(e)===o.Archived)&&r&&i.jsx(t,{onClick:()=>c([e.id],"delete"),icon:i.jsx(s,{element:_}),children:n("delete")})]}export{S as a,L as u};
