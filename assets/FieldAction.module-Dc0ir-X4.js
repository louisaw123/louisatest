import{B as e,H as t,O as n,S as r,X as i,_ as a,g as o,k as s,l as c,w as l,x as u}from"./solid-BHkv_d1K.js";import{$ as d,M as f,W as p,et as m,g as h,k as g,z as _}from"./web-BjTeafRi.js";import{$ as v,X as ee,it as te,n as ne}from"./icons-MT4tz23V.js";import{m as re}from"./dialogConfirm-Co64XB7q.js";import{F as y,L as b,f as ie,p as ae,v as oe}from"./intl-59EDW_02.js";import{t as se}from"./Dialog-Djad9HWL.js";import{o as x,p as S,r as ce,t as le,u as C}from"./DataTable-w8E2gJQU.js";import{O as ue,m as w,v as de}from"./NumberField-CC7VRpTd.js";import{t as T}from"./Button-CIcAJXIO.js";import{c as E,d as fe,f as D,o as O,s as pe,u as me}from"./MultiSelect-5snp-LWR.js";import{c as k,o as A}from"./tableConfig-BYFW7rKZ.js";import{i as he}from"./store-ChlGIn2I.js";import{t as ge}from"./Spinner-C1uTQwcc.js";import{m as j,p as _e,t as M}from"./graphql-BBTyUtpY.js";import{t as ve}from"./StandardButtons-D5C6sO6j.js";var ye={query:`query patientSearch($storeId: String!, $input: PatientSearchInput!) {
  patientSearch(storeId: $storeId, input: $input) {
    ... on PatientSearchConnector {
      __typename
      totalCount
      nodes {
        ...PatientSearch
      }
    }
  }
}

fragment PatientSearch on PatientSearchNode {
  patient {
    id
    code
    code2
    name
    firstName
    lastName
    gender
    dateOfBirth
    isDeceased
  }
  score
}`},N={query:`query centralPatientSearch($storeId: String!, $input: CentralPatientSearchInput!) {
  centralPatientSearch(storeId: $storeId, input: $input) {
    __typename
    ... on CentralPatientSearchConnector {
      totalCount
      nodes {
        id
        code
        code2
        firstName
        lastName
        gender
        dateOfBirth
        isDeceased
        address1
        phone
      }
    }
    ... on CentralPatientSearchError {
      error {
        __typename
        description
      }
    }
  }
}`},be={query:`mutation linkPatientToStore($storeId: String!, $nameId: String!) {
  linkPatientToStore(storeId: $storeId, nameId: $nameId) {
    __typename
    ... on NameStoreJoinNode {
      id
      nameId
      storeId
    }
    ... on LinkPatientPatientToStoreError {
      error {
        __typename
        description
      }
    }
  }
}`},xe=async(e,t)=>{let n=await M(ye,{storeId:e,input:t});if(n.kind===`success`)return n.data.patientSearch.nodes.map(e=>e.patient)},P=async(e,t)=>{let n=await M(N,{storeId:e,input:t});if(n.kind!==`success`)return{kind:`failed`};let r=n.data.centralPatientSearch;return r.__typename===`CentralPatientSearchError`?r.error.__typename===`CentralServerNoAnswer`?{kind:`slow`}:{kind:`unreachable`,message:r.error.description}:{kind:`ok`,nodes:r.nodes}},Se=async(e,t)=>{let n=await M(be,{storeId:e,nameId:t});if(n.kind!==`success`)return{kind:`failed`};let r=n.data.linkPatientToStore;return r.__typename===`LinkPatientPatientToStoreError`?{kind:`unreachable`,message:r.error.description}:{kind:`ok`,nameId:r.nameId}},F=e=>{let t=`gender.${e.toLowerCase().replace(/_/g,`-`)}`;return y(t)?b(t):e.toLowerCase().replace(/_/g,` `).replace(/^./,e=>e.toUpperCase())},I=()=>j().genderOptions.map(e=>({value:e,label:F(e)})),Ce=e=>String(e).padStart(2,`0`),L=(e,t,n)=>`${e}-${Ce(t)}-${Ce(n)}`,we=(e,t)=>new Date(e,t,0).getDate(),R=e=>e>=1880&&e<=2200,Te=(e,t)=>{let n=e.trim();if(n===``)return;let r=n.split(/\D+/).filter(Boolean);if(r.some(e=>e.length>4))return`invalid`;let i=r.map(Number),a=/^\W*y/i.test(t);if(i.length===1){let[e]=i;return r[0].length!==4||!R(e)?`invalid`:{from:L(e,1,1),to:L(e,12,31),exact:!1}}if(i.length===2){let[e,t]=a?i:[i[1],i[0]];return(a?r[0]:r[1]).length!==4||!R(e)||t<1||t>12?`invalid`:{from:L(e,t,1),to:L(e,t,we(e,t)),exact:!1}}if(i.length===3){let e=(t.match(/[dMy]/g)??[]).filter((e,t,n)=>n.indexOf(e)===t).join(``),n=t=>e.indexOf(t);if(e.length!==3)return`invalid`;let a=i[n(`d`)],o=i[n(`M`)],s=i[n(`y`)];if(r[n(`y`)].length!==4||!R(s)||o<1||o>12||a<1||a>we(s,o))return`invalid`;let c=L(s,o,a);return{from:c,to:c,exact:!0}}return`invalid`},z={query:`query patientFind($storeId: String!, $filter: PatientFilterInput, $first: Int!, $offset: Int!) {
  patients(
    storeId: $storeId
    filter: $filter
    sort: [{key: name}]
    page: {first: $first, offset: $offset}
    countLimit: 1
  ) {
    __typename
    ... on PatientConnector {
      nodes {
        ...PatientFindRow
      }
    }
  }
}

fragment PatientFindRow on PatientNode {
  id
  code
  code2
  name
  firstName
  lastName
  gender
  dateOfBirth
  isDeceased
  address1
  phone
}`},B={query:`query recentPrescriptionPatients($storeId: String!, $first: Int!) {
  invoices(
    storeId: $storeId
    sort: [{key: createdDatetime, desc: true}]
    page: {first: $first}
    type: [PRESCRIPTION]
    filter: {isForUnnamedPatient: false}
  ) {
    __typename
    ... on InvoiceConnector {
      nodes {
        id
        patient {
          ...PatientFindRow
        }
      }
    }
  }
}

fragment PatientFindRow on PatientNode {
  id
  code
  code2
  name
  firstName
  lastName
  gender
  dateOfBirth
  isDeceased
  address1
  phone
}`},Ee=e=>e.lastName.trim()!==``||e.firstName.trim()!==``||e.id.trim()!==``||e.dob!==void 0,De=e=>{let t=e.lastName.trim(),n=e.firstName.trim(),r=e.dob;return{...t?{lastName:{startsWith:t}}:{},...n?{firstName:{startsWith:n}}:{},...r?{dateOfBirth:r.exact?{equalTo:r.from}:{afterOrEqualTo:r.from,beforeOrEqualTo:r.to}}:{}}},V=async(e,t,n,r)=>{let i=await M(z,{storeId:e,filter:t,first:n,offset:r});if(i.kind!==`success`)return;let a=i.data.patients;return a.__typename===`PatientConnector`?a.nodes:[]},H=(e,t)=>{let n=e.id.trim();return{...De(e),...n?{codeOrCode2:{startsWith:n}}:{},isVisible:t}},U=async(e,t,n,r)=>{let i=await V(e,H(t,r),51,n);if(i)return{rows:i.slice(0,50),more:i.length>50}},Oe=(e,t,n=0)=>U(e,t,n,!0),W=(e,t)=>e.name.toLocaleLowerCase().localeCompare(t.name.toLocaleLowerCase())||(e.dateOfBirth??``).localeCompare(t.dateOfBirth??``)||e.id.localeCompare(t.id),G=1e3,ke=async(e,t,{offset:n=0,skipCentral:r=!1,onSite:i}={})=>{if(O()){let r=await U(e,t,n,!1);return r?{kind:`ok`,...r}:{kind:`failed`}}let a=V(e,H(t,!1),G,0),o=e=>e&&{rows:e.slice(n,n+50),more:e.length>n+50};if(r)return{kind:`unreachable`,site:o(await a)};i&&n===0&&a.then(e=>{let t=o(e);t&&i(t)});let s=t.dob,c=+(n>0),[l,u]=await Promise.all([a,P(e,{lastName:t.lastName.trim()||null,firstName:t.firstName.trim()||null,code:t.id.trim()||null,dateOfBirth:s?.exact?s.from:null,dateOfBirthFrom:s&&!s.exact?s.from:null,dateOfBirthTo:s&&!s.exact?s.to:null,first:51+c,offset:n-c})]);if(u.kind===`unreachable`||u.kind===`slow`)return{kind:u.kind,site:o(l)};if(u.kind!==`ok`)return u;let d=u.nodes.map(e=>({...e,name:[e.lastName,e.firstName].filter(Boolean).join(`, `),address1:e.address1??null,phone:e.phone??null})),f=c?d[0]:void 0,p=d.slice(c),m=p.length>50,h=p.slice(0,50),g=new Set(d.map(e=>e.id)),_=m?h[h.length-1]:void 0,v=(l??[]).filter(e=>!g.has(e.id)&&(!f||W(e,f)>0)&&(!_||W(e,_)<=0));return v.length===0?{kind:`ok`,rows:h,more:m}:{kind:`ok`,rows:[...h,...v].sort(W),more:m}},Ae=async(e,t)=>{let n=await M(B,{storeId:e,first:t*4},{returnGraphqlErrors:!0});if(n.kind!==`success`)return[];let r=n.data.invoices;if(r.__typename!==`InvoiceConnector`)return[];let i=new Set,a=[];for(let e of r.nodes){let n=e.patient;if(!(!n||i.has(n.id))&&(i.add(n.id),a.push(n),a.length===t))break}return a},je=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLocaleLowerCase().trim(),K=e=>{if(!e)return;let t=oe(e);if(!t)return;let n=new Date,r=n.getFullYear()-t.getFullYear(),i=n.getMonth()<t.getMonth()||n.getMonth()===t.getMonth()&&n.getDate()<t.getDate()?r-1:r;return i<0?void 0:i},Me=e=>{let t=K(e);if(!(!e||t===void 0||t>=1))return ie(e)||void 0},Ne=e=>`${new Date().getFullYear()-e}-01-01`,Pe=()=>[{c:{key:`code`},header:()=>b(`label.patient-id`),...x(`code`,{headerPosition:`primary`})},{c:{key:`firstName`},header:()=>b(`label.first-name`),...x(`firstName`)},{c:{key:`lastName`},header:()=>b(`label.last-name`),...x(`lastName`)},{c:{key:`dateOfBirth`},header:()=>b(`label.date-of-birth`),...x(`dateOfBirth`)},{c:{accessor:e=>K(e.dateOfBirth)??``,id:`age`},header:()=>b(`label.age`),meta:{align:`right`},size:S(4)},{c:{key:`gender`},header:()=>b(`label.gender`),...x(`gender`),cell:e=>{let t=e.getValue();return t?F(t):``}},{c:{key:`address1`},header:()=>b(`label.address`),...x(`description`)},{c:{key:`phone`},header:()=>b(`label.phone`),...x(`phone`)},{c:{key:`isDeceased`},header:()=>b(`label.deceased`),...C(b(`label.deceased`)),size:S(5.5)}],Fe={searchGraphic:`_searchGraphic_ujfi2_8`},Ie=d(`<div>`),Le=d(`<span>`),Re={lastName:``,firstName:``,dateOfBirth:``,id:``},ze=10,Be=6e4,q=e=>e.kind===`done`?e:e.kind===`idle`?void 0:e.previous,J=e=>{let[r,i]=he({...Re}),[o,s]=n({kind:`idle`}),[l,d]=n({kind:`idle`}),[p,h]=n({kind:`idle`}),[_,ne]=n([]),[y,ie]=n(!1),[oe,x]=n(),[S,C]=n(),O=0,A=0,j=0,M=0,ye=!1,N=()=>Te(r.dateOfBirth,ae()),be=()=>N()===`invalid`?b(`error.date-of-birth-search`):void 0,xe=()=>{let e=N();return{lastName:r.lastName,firstName:r.firstName,dob:e&&e!==`invalid`?e:void 0,id:r.id}},P=()=>!!e.busy||y()||p().kind===`linking`,F=()=>!!e.busy||y(),I=async(t,n=0,r=!1)=>{let i=++A;d({kind:`searching`,previous:q(l())});let a=await ke(e.storeId,t,{offset:n,skipCentral:r,onSite:e=>{i!==A||l().kind!==`searching`||e.rows.length!==0&&d({kind:`searching`,previous:{...e,offset:n}})}});if(i!==A)return;let o=a.kind===`unreachable`||a.kind===`slow`;r||(M=o?Date.now():0,ye=a.kind===`slow`),a.kind===`ok`?d({kind:`done`,rows:a.rows,offset:n,more:a.more}):d(o?{kind:`unreachable`,previous:a.site?{...a.site,offset:n}:q(l()),skipped:r,slow:ye}:{kind:`idle`})},Ce=(e,t)=>{let n=je(t);if(!n)return;let r=e.filter(e=>je(e.code)===n||e.code2&&je(e.code2)===n),[i]=r;return r.length===1&&!i.isDeceased?i:void 0},L=async t=>{let n=xe(),r=++O;if(A++,x(void 0),!Ee(n)){C(void 0),s({kind:`idle`}),d({kind:`idle`});return}C(n),s({kind:`searching`,previous:q(o())});let i=await Oe(e.storeId,n);if(r!==O)return;let a=i?.rows??[];if(s({kind:`done`,rows:a,offset:0,more:i?.more??!1}),a.length>0&&d({kind:`idle`}),t){let e=Ce(a,n.id);if(e)return void V(e)}if(a.length===0){let e=Date.now()-M<Be;I(n,0,e)}},we=async t=>{let n=S();if(!n)return;let r=++O;s({kind:`searching`,previous:q(o())});let i=await Oe(e.storeId,n,t);r===O&&s({kind:`done`,rows:i?.rows??[],offset:t,more:i?.more??!1})},R=de(()=>void L(!1),400),z=(e,t)=>{i(e,t),R()},B=e=>{e.key===`Enter`&&(e.preventDefault(),R.cancel(),L(!0))},De=async t=>{ie(!0),x(void 0);let n=await e.onChoose(t);ie(!1),n&&x(n)},V=async e=>{P()||(h({kind:`idle`}),await De(e))},H=async t=>{if(P())return;let n=++j;h({kind:`linking`,patient:t});let r=await Se(e.storeId,t.id);if(n===j){if(r.kind===`ok`){await De(t),h({kind:`idle`});return}h(r.kind===`unreachable`?{kind:`failed`,patient:t,message:r.message||b(`messages.failed-to-reach-central`)}:{kind:`idle`})}};u(t(()=>e.open,t=>{t&&(O++,A++,j++,M=0,i({...Re}),C(void 0),s({kind:`idle`}),d({kind:`idle`}),h({kind:`idle`}),x(void 0),e.showRecent&&_e(`PRESCRIPTION_QUERY`)&&Ae(e.storeId,ze).then(ne))}));let U=()=>{R.cancel(),O++,A++,j++,e.onClose()},W=()=>{let t=N();e.onCreatePatient?.({lastName:r.lastName.trim(),firstName:r.firstName.trim(),dateOfBirth:t&&t!==`invalid`&&t.exact?t.from:null})},G=()=>q(o())?.rows??[],K=()=>y()&&p().kind===`idle`,Me=()=>{let e=p();return e.kind===`failed`?e:void 0},Ne=()=>{let e=l();return e.kind===`unreachable`?e.slow?e.skipped?b(`messages.other-stores-skipped-slow`):b(`messages.central-slow`):e.skipped?b(`messages.other-stores-skipped`):b(`messages.failed-to-reach-central`):``},J=()=>{let e=l();return e.kind===`unreachable`&&e.skipped===!0},Ve=()=>G().length>0&&l().kind===`idle`,Y,X,He=e=>e?.scrollIntoView(re({block:`start`})),Ue=()=>{let e=q(o());return e?{offset:e.offset,pageSize:50,more:e.more,onOffsetChange:e=>{He(Y),we(e)}}:void 0},We=()=>{let e=q(l());return e?{offset:e.offset,pageSize:50,more:e.more,onOffsetChange:e=>{He(X);let t=S();t&&I(t,e,J())}}:void 0},Ge=()=>{let e=new Set(G().map(e=>e.id));return(q(l())?.rows??[]).filter(t=>!e.has(t.id))},Z=ue(),Ke=Pe(),Q=()=>_e(`PATIENT_MUTATE`),$=()=>a(c,{get when(){return e.onCreatePatient},get children(){return a(E,{gap:`sm`,get children(){return[a(T,{variant:`secondary`,get icon(){return a(ee,{})},get disabled(){return P()||!Q()},"data-testid":`create-patient-button`,onClick:W,get children(){return b(`button.new-patient`)}}),a(c,{get when(){return!Q()},get children(){return a(pe,{get text(){return b(`messages.create-patient-not-allowed`)},get label(){return b(`messages.create-patient-not-allowed`)},triggerTestId:`create-patient-disabled-reason`})}})]}})}});return a(se,{get open(){return e.open},get dismissable(){return!F()},onClose:U,size:`large`,get title(){return e.title},testId:`patient-search-dialog`,initialFocus:Z,enterConfirms:!1,get headerActions(){return $()},get actionsLead(){return a(c,{get when(){return oe()??e.error},children:e=>a(D,{severity:`error`,testId:`patient-search-error`,get children(){return e()}})})},get actions(){return a(ve,{"data-testid":`dialog-button-cancel`,get disabled(){return F()},onClick:U})},get children(){return a(me,{gap:`md`,get children(){return[a(c,{get when(){return e.changingFrom},children:e=>a(k,{variant:`body`,"data-testid":`patient-search-changing-from`,get children(){return b(`messages.changing-patient-from`,{name:e()})}})}),a(fe,{minItemWidth:`9rem`,get children(){return[a(w,{get label(){return b(`label.first-name`)},ref(e){var t=Z.ref;typeof t==`function`?t(e):Z.ref=e},"data-testid":`patient-search-first-name`,get value(){return r.firstName},onInput:e=>z(`firstName`,e.currentTarget.value),onKeyDown:B}),a(w,{get label(){return b(`label.last-name`)},"data-testid":`patient-search-last-name`,get value(){return r.lastName},onInput:e=>z(`lastName`,e.currentTarget.value),onKeyDown:B}),a(w,{get label(){return b(`label.date-of-birth`)},"data-testid":`patient-search-date-of-birth`,get placeholder(){return ae().toUpperCase()},get helperText(){return b(`messages.date-of-birth-search-hint`)},get error(){return be()},get value(){return r.dateOfBirth},onInput:e=>z(`dateOfBirth`,e.currentTarget.value),onKeyDown:B}),a(w,{get label(){return b(`label.patient-id`)},"data-testid":`patient-search-code`,get value(){return r.id},onInput:e=>z(`id`,e.currentTarget.value),onKeyDown:B})]}}),a(c,{get when(){return p().kind!==`idle`},get children(){return a(c,{get when(){return Me()},get fallback(){return a(D,{severity:`info`,testId:`patient-search-linking`,get children(){return a(E,{gap:`sm`,align:`center`,get children(){return[a(ge,{sizeRem:1}),f(()=>b(`messages.getting-patient`))]}})}})},children:e=>a(D,{severity:`warning`,testId:`patient-search-link-failed`,get children(){return a(E,{gap:`md`,align:`center`,wrap:!0,get children(){return[(()=>{var t=Le();return g(t,()=>e().message),t})(),a(T,{variant:`secondary`,size:`small`,get icon(){return a(v,{})},"data-testid":`patient-search-link-retry`,onClick:()=>{let e=Me();e&&H(e.patient)},get children(){return b(`button.retry`)}}),a(T,{variant:`ghost`,size:`small`,"data-testid":`patient-search-link-cancel`,onClick:()=>h({kind:`idle`}),get children(){return b(`button.cancel`)}})]}})}})})}}),a(c,{get when(){return S()},get fallback(){return a(c,{get when(){return f(()=>!!e.showRecent)()&&_().length>0},get fallback(){return a(ce,{"data-testid":`patient-search-prompt`,get illustration(){return a(te,{get class(){return Fe.searchGraphic}})},get title(){return b(`heading.find-patient`)},get message(){return b(`messages.patient-search-hint`)}})},get children(){return a(me,{gap:`sm`,"data-testid":`patient-search-recent`,get children(){return[a(k,{variant:`subtitle`,get children(){return b(`heading.recent-patients`)}}),a(le,{dialogTable:!0,columns:Ke,get rows(){return _()},rowKey:e=>e.id,get loading(){return K()},onRowClick:e=>void V(e),showFullScreen:!1,get emptyMessage(){return b(`messages.no-matching-patients`)}})]}})}})},get children(){var t=Ie(),n=Y;return typeof n==`function`?m(n,t):Y=t,g(t,a(le,{dialogTable:!0,columns:Ke,get rows(){return G()},rowKey:e=>e.id,get loading(){return o().kind===`searching`||K()},get pagination(){return Ue()},onRowClick:e=>void V(e),showFullScreen:!1,emptyGraphic:!1,get emptyMessage(){return b(`messages.no-matching-patients`)},get empty(){return a(c,{get when(){return e.onCreatePatient},get children(){return a(T,{variant:`ghost`,get disabled(){return P()||!Q()},"data-testid":`nothing-here-create-button`,onClick:W,get children(){return b(`button.create-a-new-one`)}})}})},get filters(){return f(()=>!!Ve())()?a(T,{variant:`ghost`,get icon(){return a(te,{})},"data-testid":`search-other-facilities-button`,onClick:()=>{let e=S();e&&I(e)},get children(){return b(`button.search-other-stores`)}}):void 0}})),t}}),a(c,{get when(){return l().kind!==`idle`},get children(){return a(me,{gap:`sm`,ref(e){var t=X;typeof t==`function`?t(e):X=e},"data-testid":`other-facilities-results`,get children(){return[a(k,{variant:`subtitle`,get children(){return b(`heading.at-other-stores`)}}),a(c,{get when(){return l().kind===`unreachable`},get children(){return a(D,{severity:`warning`,testId:`central-search-error`,get children(){return a(E,{gap:`md`,align:`center`,wrap:!0,get children(){return[(()=>{var e=Le();return g(e,Ne),e})(),a(T,{variant:`secondary`,size:`small`,"data-testid":`central-search-retry`,get icon(){return f(()=>!!J())()?a(te,{}):a(v,{})},onClick:()=>{let e=S();e&&I(e)},get children(){return f(()=>!!J())()?b(`button.search-other-stores`):b(`button.retry`)}})]}})}})}}),a(c,{get when(){return Ge().length>0},get children(){return a(k,{variant:`body`,get children(){return b(`messages.choosing-links-to-store`)}})}}),a(le,{dialogTable:!0,columns:Ke,get rows(){return Ge()},rowKey:e=>e.id,get loading(){return l().kind===`searching`},get pagination(){return We()},onRowClick:e=>void H(e),showFullScreen:!1,emptyGraphic:!1,get emptyMessage(){return f(()=>l().kind===`unreachable`)()?b(`messages.nothing-here`):b(`messages.no-matches-at-other-stores`)}})]}})}})]}})}})},Ve=e=>e.showOnSubmit??e.message===void 0,Y=e=>{let[t,i]=n(!1),a=r(()=>e().filter(e=>e.failed&&(t()||!Ve(e))));return{arm:()=>i(!0),reset:()=>i(!1),armed:t,errorFor:e=>{let t=a().find(t=>t.id===e);return t?t.message??b(`error.field-required`):void 0},visible:a,valid:()=>e().every(e=>!e.failed)}},X={field:`_field_92tir_10`,labelRow:`_labelRow_92tir_34`,label:`_label_92tir_34`,labelHidden:`_labelHidden_92tir_68`,required:`_required_92tir_80`,textarea:`_textarea_92tir_85`,helper:`_helper_92tir_144`,error:`_error_92tir_151`,errorIcon:`_errorIcon_92tir_165`},He=d(`<span aria-hidden=true>*`),Ue=d(`<label>`),We=d(`<span>`),Ge=d(`<p data-field-message=error>`),Z=d(`<div><textarea>`),Ke=d(`<p data-field-message=helper>`),Q=t=>{let[n,r]=i(t,[`label`,`helperText`,`error`,`errorTestId`,`required`,`rows`,`width`,`size`,`hideLabel`,`labelInfo`,`id`,`class`]),o=s(),u=()=>n.id??o,d=()=>`${u()}-message`,m=()=>(()=>{var e=Ue();return g(e,()=>n.label,null),g(e,a(c,{get when(){return n.required},get children(){var e=He();return l(()=>h(e,X.required)),e}}),null),l(t=>{var r=n.hideLabel?X.labelHidden:X.label,i=u();return r!==t.e&&h(e,t.e=r),i!==t.t&&_(e,`for`,t.t=i),t},{e:void 0,t:void 0}),e})();return(()=>{var t=Z(),i=t.firstChild;return g(t,a(c,{get when(){return f(()=>!!n.labelInfo)()&&!n.hideLabel},get fallback(){return a(m,{})},get children(){var e=We();return g(e,a(m,{}),null),g(e,()=>n.labelInfo,null),l(()=>h(e,X.labelRow)),e}}),i),p(i,e({get id(){return u()},get class(){return X.textarea},get"data-size"(){return n.size??`default`},get rows(){return n.rows??4},get"data-error"(){return n.error?``:void 0},get required(){return n.required},get"aria-invalid"(){return n.error?`true`:void 0},get"aria-describedby"(){return f(()=>!!(n.error||n.helperText))()?d():void 0}},r),!1,!1),g(t,a(c,{get when(){return n.error},get fallback(){return a(c,{get when(){return n.helperText},get children(){var e=Ke();return g(e,()=>n.helperText),l(t=>{var n=d(),r=X.helper;return n!==t.e&&_(e,`id`,t.e=n),r!==t.t&&h(e,t.t=r),t},{e:void 0,t:void 0}),e}})},get children(){var e=Ge();return g(e,a(ne,{get class(){return X.errorIcon}}),null),g(e,()=>n.error,null),l(t=>{var r=d(),i=X.error,a=n.errorTestId;return r!==t.e&&_(e,`id`,t.e=r),i!==t.t&&h(e,t.t=i),a!==t.a&&_(e,`data-testid`,t.a=a),t},{e:void 0,t:void 0,a:void 0}),e}}),null),l(e=>{var r=n.class?`${X.field} ${n.class}`:X.field,i=n.width??`full`,a=n.size??`default`;return r!==e.e&&h(t,e.e=r),i!==e.t&&_(t,`data-width`,e.t=i),a!==e.a&&_(t,`data-size`,e.a=a),e},{e:void 0,t:void 0,a:void 0}),t})()},$={field:`_field_xtql3_8`,labelRow:`_labelRow_xtql3_18`,root:`_root_xtql3_23`,control:`_control_xtql3_42`,label:`_label_xtql3_18`,error:`_error_xtql3_66`,errorIcon:`_errorIcon_xtql3_80`},qe=d(`<label><span>`),Je=d(`<span>`),Ye=d(`<p data-field-message=error>`),Xe=d(`<div>`),Ze=e=>{let t=s(),n=()=>e.id??t,r=()=>`${n()}-message`,i=o(()=>e.labelInfo),u=()=>(()=>{var t=qe(),i=t.firstChild;return g(t,a(A,{get id(){return n()},get class(){return $.control},get checked(){return e.checked},get disabled(){return e.disabled},get error(){return!!e.error},get"data-testid"(){return e.testId},ref:t=>e.focusTarget?.ref(t),get"aria-invalid"(){return e.error?`true`:void 0},get"aria-describedby"(){return f(()=>!!e.error)()?r():void 0},onChange:t=>e.onChange?.(t.currentTarget.checked)}),i),g(i,()=>e.label),l(n=>{var r=$.root,a=e.disabled?``:void 0,o=$.label;return r!==n.e&&h(t,n.e=r),a!==n.t&&_(t,`data-disabled`,n.t=a),o!==n.a&&h(i,n.a=o),n},{e:void 0,t:void 0,a:void 0}),t})();return(()=>{var t=Xe();return g(t,a(c,{get when(){return i()},get fallback(){return a(u,{})},get children(){var e=Je();return g(e,a(u,{}),null),g(e,i,null),l(()=>h(e,$.labelRow)),e}}),null),g(t,a(c,{get when(){return e.error},get children(){var t=Ye();return g(t,a(ne,{get class(){return $.errorIcon}}),null),g(t,()=>e.error,null),l(e=>{var n=r(),i=$.error;return n!==e.e&&_(t,`id`,e.e=n),i!==e.t&&h(t,e.t=i),e},{e:void 0,t:void 0}),t}}),null),l(()=>h(t,e.class?`${$.field} ${e.class}`:$.field)),t})()},Qe={action:`_action_6eryz_15`};export{J as a,Me as c,I as d,xe as f,Y as i,Ne as l,Ze as n,Pe as o,Q as r,K as s,Qe as t,F as u};