import{t as e}from"./uuid-CBgdkQGR.js";import{O as t,S as n,T as r,U as i,_ as a,w as o}from"./solid-BHkv_d1K.js";import{$ as s,et as c,g as l,k as u,z as d}from"./web-BjTeafRi.js";import{F as f,_ as p}from"./intl-yRoJGbFt.js";import{_ as m,g as h,h as ee,n as g}from"./NumberField-Dw6341OZ.js";import{h as _,i as te,n as ne,r as re,t as v,u as y}from"./graphql-BHX2ypTe.js";var b={wrap:`_wrap_xpelj_7`,table:`_table_xpelj_25`},x=s(`<div><table>`),S=e=>{let t=t=>{if(!e.onReachEnd)return;let n=new ResizeObserver(()=>{t.scrollHeight<=t.clientHeight+1&&e.onReachEnd?.()});n.observe(t);let r=t.querySelector(`table`);r&&n.observe(r),i(()=>n.disconnect())};return(()=>{var n=x(),r=n.firstChild;return n.addEventListener(`scroll`,t=>{e.onReachEnd&&m(t.currentTarget)&&e.onReachEnd()}),c(e=>t(e),n),u(r,()=>e.children),o(t=>{var i=b.wrap,a=e.fill?``:void 0,o=b.table,s=e.label,c=e.density??`compact`;return i!==t.e&&l(n,t.e=i),a!==t.t&&d(n,`data-fill`,t.t=a),o!==t.a&&l(r,t.a=o),s!==t.o&&d(r,`aria-label`,t.o=s),c!==t.i&&d(r,`data-density`,t.i=c),t},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),n})()},C=e=>{let r=h({fetchPage:(t,n)=>e.fetchPage(t,n),eager:!1}),[i,o]=t(``),s=n(()=>{if(!r.pending())return r.items();let t=i().toLocaleLowerCase();return t?r.items().filter(n=>e.itemToString(n).toLocaleLowerCase().includes(t)):r.items()}),c=n(()=>{let t=e.selected;if(!t)return s();let n=e.itemToValue(t),r=s().filter(t=>e.itemToValue(t)!==n),a=s().find(t=>e.itemToValue(t)===n);if(a)return[a,...r];let o=i().toLocaleLowerCase(),c=!o||e.itemToString(t).toLocaleLowerCase().includes(o),l=e.value!==void 0&&e.value===n;return!c&&!l?s():[t,...r]}),l=()=>e.value??(e.selected?e.itemToValue(e.selected):void 0),u=()=>r.pending()&&s().length===0;return a(ee,{get label(){return e.label},get hideLabel(){return e.hideLabel},get labelInfo(){return e.labelInfo},get endAction(){return e.endAction},get class(){return e.class},get disabled(){return e.disabled},get error(){return e.error},get required(){return e.required},get helperText(){return e.helperText},get clearable(){return e.clearable},get size(){return e.size},get width(){return e.width},get matchTriggerWidth(){return e.matchTriggerWidth},get placeholder(){return e.placeholder},get inputTestId(){return e.inputTestId},get focusTarget(){return e.focusTarget},get noResultsMessage(){return e.noResultsMessage},get emptyQueryMessage(){return e.emptyQueryMessage},get listboxFooter(){return e.listboxFooter?.(i)},get items(){return c()},get loading(){return u()},get loadingMore(){return r.loadingMore()},get value(){return l()},get itemToString(){return e.itemToString},get itemToValue(){return e.itemToValue},get itemDisabled(){return e.itemDisabled},get renderItem(){return e.renderItem},onInputChange:e=>{e!==i()&&(o(e),r.setSearch(e))},onOpenChange:e=>{if(e)return r.ensure();o(``),r.reset()},onReachEnd:()=>r.loadMore(),onChange:t=>e.onSelect(t)})},w=30,T=(e,t)=>!t||Object.keys(t).length===0?e:`${e}?query=${encodeURIComponent(JSON.stringify({filter:t}))}`,E=(e,t)=>({...e?{afterOrEqualTo:p(e)}:{},...t?{beforeOrEqualTo:p(t)}:{}}),D=()=>`replenishment/inbound-shipment`,O=()=>`distribution/outbound-shipment`,k=()=>`replenishment/internal-order`,A=e=>`${k()}/${e}`,j=()=>`dispensary/dispensing`,M=j,N=e=>`${j()}/${encodeURIComponent(e)}`,P=()=>`inventory/stocktakes`,F=e=>`${P()}/${encodeURIComponent(e)}`,I=()=>`inventory/stock`,L=e=>T(I(),{expiryDate:E(null,g(e,-1))}),R=e=>T(I(),{expiryDate:E(e,g(e,30))}),z=e=>T(I(),{expiryDate:E(g(e,30),g(e,89))}),B=(e,t,n)=>T(I(),{expiryDate:E(g(e,t),g(e,n))}),V=()=>`catalogue/items`,H=()=>T(V(),{lens:`out-of-stock`}),U=e=>T(V(),{monthsOfStock:{to:e}}),W=new Set([`__proto__`,`constructor`,`prototype`]),G=e=>{let t=e.split(`.`);return t.some(e=>W.has(e))?void 0:t},ie=(e,t)=>{let n=G(t);if(!n)return;let r=e;for(let e of n){if(typeof r!=`object`||!r)return;r=r[e]}return r},K=e=>typeof e==`object`&&!!e&&!Array.isArray(e),q=e=>/^\d+$/.test(e),J=e=>Array.isArray(e)?e.length===0:Object.keys(e).length===0,Y=(e,t,n)=>{let r=G(t);if(!r)return;let i=r.pop(),a=[e],o=e;for(let[e,t]of r.entries()){let s=o[t],c=q(r[e+1]??i);if(c?!Array.isArray(s):!K(s)){if(n===void 0)return;o[t]=c?[]:{}}o=o[t],a.push(o)}if(n!==void 0){o[i]=n;return}Array.isArray(o)?q(i)&&o.splice(Number(i),1):delete o[i];for(let e=r.length-1;e>=0;e--){let t=a[e];if(!J(a[e+1]))break;if(!Array.isArray(t))delete t[r[e]];else if(Number(r[e])===t.length-1)t.pop();else break}},ae=e=>e.split(`/`).slice(1).map(e=>e.replace(/~1/g,`/`).replace(/~0/g,`~`)).join(`.`),oe=(e,t,n)=>e.slice(0,10)<p(g(n,t)),se=(e,t,n=new Date)=>{let r=[],i=(e.numberOfPacks??0)>0&&(e.availablePacks??0)>0;return(e.stockLineOnHold||e.location?.onHold)&&!i&&r.push(`on-hold`),t.expiredStockPreventIssue&&e.expiryDate&&oe(e.expiryDate,t.expiredStockIssueThreshold,n)&&r.push(`expired`),e.vvmStatus?.unusable&&t.manageVvmStatusForStock&&(e.isVaccineItem??!0)&&r.push(`unusable-vvm`),r},ce=(e,t)=>e.expiryDate?t.expiryDate?e.expiryDate<t.expiryDate?-1:+(e.expiryDate>t.expiryDate):-1:+!!t.expiryDate,le=(e,t,n)=>{if(n.sortByVvmStatusThenExpiry){let n=e.vvmStatus?.priority,r=t.vvmStatus?.priority;if(n!=null||r!=null){if(n==null)return 1;if(r==null)return-1;if(n!==r)return n-r}}return ce(e,t)},ue={query:`query sdkItemBatches($storeId: String!, $itemId: String!) {
  historicalStockLines(storeId: $storeId, itemId: $itemId) {
    ... on StockLineConnector {
      __typename
      nodes {
        __typename
        id
        batch
        expiryDate
        packSize
        availableNumberOfPacks
        onHold
        location {
          __typename
          onHold
        }
        vvmStatus {
          __typename
          unusable
          priority
        }
      }
    }
  }
}`},de={query:`query sdkPrescriptionSummary($storeId: String!, $id: String!) {
  invoice(storeId: $storeId, id: $id) {
    __typename
    ... on InvoiceNode {
      id
      invoiceNumber
      status
      createdDatetime
      pickedDatetime
      lines {
        __typename
        nodes {
          __typename
          itemId
          itemName
          numberOfPacks
          packSize
        }
      }
    }
  }
}`},fe={query:`mutation sdkInsertPrescription($storeId: String!, $input: InsertPrescriptionInput!) {
  insertPrescription(storeId: $storeId, input: $input) {
    __typename
    ... on InvoiceNode {
      id
      invoiceNumber
    }
  }
}`},pe={query:`mutation sdkSavePrescriptionItemLines($storeId: String!, $input: SavePrescriptionLinesInput!) {
  savePrescriptionItemLines(storeId: $storeId, input: $input) {
    __typename
    id
  }
}`},X={query:`mutation sdkPickPrescription($storeId: String!, $id: String!) {
  updatePrescription(storeId: $storeId, input: {id: $id, status: PICKED}) {
    __typename
    ... on InvoiceNode {
      id
    }
    ... on UpdatePrescriptionError {
      error {
        __typename
        description
      }
    }
    ... on NodeError {
      error {
        __typename
        description
      }
    }
  }
}`},me=e=>{let[t]=r(n(()=>{let t=y(),n=e();return t&&n?`${t}|${n}`:void 0}),async e=>{let[t=``,n=``]=e.split(`|`),r=await v(ue,{storeId:t,itemId:n});return r.kind===`success`?r.data.historicalStockLines.nodes:void 0});return{data:n(()=>{let e=t.state===`ready`||t.state===`refreshing`?t.latest:void 0;return e&&he(e,_())}),loading:()=>t.loading}},he=(e,t,n=new Date)=>e.filter(e=>e.availableNumberOfPacks>0&&se({...e,stockLineOnHold:e.onHold},t,n).length===0).sort((e,n)=>le(e,n,t)).map(e=>({id:e.id,batch:e.batch??void 0,expiryDate:e.expiryDate??void 0,packSize:e.packSize,availablePacks:e.availableNumberOfPacks})),Z=async(e,t)=>{let n=await v(de,{storeId:e,id:t});if(n.kind!==`success`)return{kind:`unreadable`};let r=n.data.invoice;return r.__typename===`InvoiceNode`?{kind:`found`,invoice:r}:{kind:`not-found`}},ge=e=>{let t=new Map;for(let n of e.lines.nodes){let e=n.numberOfPacks*n.packSize,r=t.get(n.itemId);r?r.units+=e:t.set(n.itemId,{itemId:n.itemId,itemName:n.itemName,units:e})}return{id:e.id,invoiceNumber:e.invoiceNumber,createdDatetime:e.createdDatetime,lines:[...t.values()]}},_e=e=>{let t=n(()=>{let t=y(),n=e();return t&&n?`${t}|${n}`:void 0}),[i,{refetch:a}]=r(t,async e=>{let[t=``,n=``]=e.split(`|`),r=await Z(t,n);return r.kind===`found`?{kind:r.kind,view:ge(r.invoice)}:{kind:r.kind}}),o=()=>t()!==void 0&&(i.state===`ready`||i.state===`refreshing`)?i.latest:void 0;return{data:()=>o()?.view,outcome:()=>o()?.kind,loading:()=>i.loading,refetch:()=>void a()}},Q=e=>({kind:`failed`,message:e??f(`error.prescription-not-created`)}),$=e=>e.kind===`graphqlError`?ne(e.errors)?(te(re(e.errors)),Q()):Q(e.message):Q(),ve=async t=>{let n=y();if(!n)return Q();let r=t.lines.filter(e=>e.numberOfPacks>0),i=await Z(n,t.id);if(i.kind===`unreadable`)return Q();let a=i.kind===`found`?i.invoice:void 0;if(a&&a.status!==`NEW`)return{kind:`created`,invoiceNumber:a.invoiceNumber};let o=a?.invoiceNumber;if(!a){let e=await v(fe,{storeId:n,input:{id:t.id,patientId:t.patientId}},{returnGraphqlErrors:!0});if(e.kind!==`success`)return $(e);o=e.data.insertPrescription.invoiceNumber}let s=await v(pe,{storeId:n,input:{invoiceId:t.id,itemId:t.itemId,lines:r.map(t=>({id:e(),stockLineId:t.stockLineId,numberOfPacks:t.numberOfPacks})),...t.prescribedQuantity!==void 0&&t.prescribedQuantity>0?{prescribedQuantity:t.prescribedQuantity}:{}}},{returnGraphqlErrors:!0});if(s.kind!==`success`)return $(s);let c=await v(X,{storeId:n,id:t.id},{returnGraphqlErrors:!0});if(c.kind!==`success`)return $(c);let l=c.data.updatePrescription;return l.__typename===`InvoiceNode`?{kind:`created`,invoiceNumber:o??0}:Q(l.error.description)};export{P as C,F as S,S as T,H as _,ae as a,M as b,j as c,z as d,R as f,U as g,A as h,ie as i,L as l,k as m,me as n,Y as o,D as p,_e as r,w as s,ve as t,B as u,O as v,C as w,I as x,N as y};