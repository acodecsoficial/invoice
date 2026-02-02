import{ay as r,p as o,r as v,e as f,bu as E}from"./bundle.BaJPLk1O.js";/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function m(c){const{resource:t,entity:l="invoice",enableQuery:n,onFinished:i}=c,p=r(),[y,d]=o.useState(),u=async()=>{const e=await p.fetchQuery(["/api/v1/einvoice/validateEntity",t==null?void 0:t.id],()=>v("POST",f("/api/v1/einvoice/validateEntity"),{entity:`${l}s`,entity_id:t==null?void 0:t.id}).then(a=>a).catch(a=>a.response),{staleTime:1/0});let s={client:[],company:[],invoice:[],passes:!0};(e==null?void 0:e.status)===422&&(s={company:e.data.company??[],client:e.data.client??[],invoice:e.data.invoice??[],passes:!1}),d(E.cloneDeep(s)),i==null||i()};return o.useEffect(()=>{n&&t&&u()},[n,t]),{validationResponse:y}}export{m as u};
