import{ay as A,az as C,aA as w,aB as m,r as b,e as f,$ as B,u as g,by as P,b$ as _,gn as E,ai as S,p as T,M as $,j as s,aJ as d,ae as l,ar as M,aQ as O,aL as I,aN as u,aO as p,a$ as L,b0 as Q,b1 as R,i as N}from"./bundle.BaJPLk1O.js";import{designPreviewPropertiesAtom as D}from"./Settings-BHub5Nc3.js";/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function F(){const o=A(),t=C(w);return async(n,i)=>(m.processing(),b("POST",f("/api/v1/designs/bulk"),{action:i,ids:n}).then(()=>{m.success(`${i}d_design`),B(["designs"]),t&&o.invalidateQueries([t])}))}/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function J(){const[o]=g();return t=>{const n=()=>{if(t){const i=new Blob([JSON.stringify(t.design)],{type:"text/plain"}),c=URL.createObjectURL(i),a=document.createElement("a");a.download=`${t.name}_${o("export").toLowerCase()}`,a.href=c,a.target="_blank",document.body.appendChild(a),a.click(),document.body.removeChild(a)}};if(!navigator.clipboard)return n();t&&navigator.clipboard.writeText(JSON.stringify(t.design)).then(()=>m.success(P("copied_to_clipboard",{value:o("design").toLowerCase()}))).catch(()=>n())}}function z({withoutExportAction:o=!1}={}){const[t]=g(),{id:n}=_(),i=E(),c=F(),a=S(),v=J(),[r,x]=T.useState(!1),y=$(D),j=e=>{r||(m.processing(),x(!0),b("POST",f("/api/v1/designs/bulk"),{ids:[e.id],action:"clone"}).then(h=>{m.success("design_cloned"),i(["designs"]),a(N("/settings/invoice_design/custom_designs/:id/edit",{id:h.data.data.id}))}).finally(()=>x(!1)))};return[e=>s.jsx(d,{onClick:()=>j(e),icon:s.jsx(l,{element:M}),disabled:r,children:t("clone")}),e=>!o&&s.jsx(d,{onClick:()=>v(e),icon:s.jsx(l,{element:O}),disabled:r,children:t("export")}),()=>!!n&&s.jsx(I,{withoutPadding:!0}),e=>!!(n&&u(e)===p.Active)&&s.jsx(d,{onClick:()=>c([e.id],"archive"),icon:s.jsx(l,{element:L}),disabled:r,children:t("archive")}),e=>!!(n&&(u(e)===p.Archived||u(e)===p.Deleted))&&s.jsx(d,{onClick:()=>c([e.id],"restore"),icon:s.jsx(l,{element:Q}),disabled:r,children:t("restore")}),e=>!!(n&&(u(e)===p.Active||u(e)===p.Archived))&&s.jsx(d,{onClick:()=>c([e.id],"delete").then(()=>{y(h=>h.filter(k=>k.design_id!==e.id))}),icon:s.jsx(l,{element:R}),disabled:r,children:t("delete")})]}export{z as u};
