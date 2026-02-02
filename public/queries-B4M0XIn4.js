import{b as t,a1 as r,r as u,e as s}from"./bundle.BaJPLk1O.js";/**
 * Invoice Ninja (https://invoiceninja.com).
 *
 * @link https://github.com/invoiceninja/invoiceninja source repository
 *
 * @copyright Copyright (c) 2022. Invoice Ninja LLC (https://invoiceninja.com)
 *
 * @license https://www.elastic.co/licensing/elastic-license
 */function l(e){const a=r();return t(["/api/v1/quotes","create"],()=>u("GET",s("/api/v1/quotes/create")).then(n=>n.data.data),{...e,staleTime:1/0,enabled:a("create_quote")?(e==null?void 0:e.enabled)??!0:!1})}function c({id:e}){return t(["/api/v1/quotes",e],()=>u("GET",s("/api/v1/quotes/:id?include=client",{id:e})).then(a=>a.data.data),{staleTime:1/0,enabled:!!e})}export{l as a,c as u};
