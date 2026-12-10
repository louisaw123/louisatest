import{B as e,H as t,O as n,S as r,X as i,_ as a,g as o,k as s,l as c,w as l,x as u}from"./solid-BHkv_d1K.js";import{$ as d,M as f,W as p,et as m,g as h,k as g,z as _}from"./web-BjTeafRi.js";import{Q as ee,n as te,ot as ne,tt as re}from"./icons-C5Weamtc.js";import{m as ie}from"./dialogConfirm-D7JBcpac.js";import{F as v,L as y,f as ae,p as oe,v as se}from"./intl-BawtISWA.js";import{t as ce}from"./Dialog-DktTMcJW.js";import{o as b,p as x,r as le,t as ue,u as S}from"./DataTable-NNq90Y7O.js";import{O as de,m as C,v as fe}from"./NumberField-Df8ZgsKL.js";import{t as w}from"./Button-DseRGWnB.js";import{c as T,d as pe,f as E,o as D,s as me,u as he}from"./MultiSelect-CSmm00ES.js";import{c as O,o as k}from"./tableConfig-0yjYjmzD.js";import{i as ge}from"./store-ChlGIn2I.js";import{t as _e}from"./Spinner-Ce8tKMAH.js";import{m as A,p as ve,t as j}from"./graphql-BpzR4omb.js";import{t as ye}from"./StandardButtons-V-3uJDPz.js";var be={query:`query patientSearch($storeId: String!, $input: PatientSearchInput!) {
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
}`},M={query:`query centralPatientSearch($storeId: String!, $input: CentralPatientSearchInput!) {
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
}`},xe={query:`mutation linkPatientToStore($storeId: String!, $nameId: String!) {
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
}`},Se=async(e,t)=>{let n=await j(be,{storeId:e,input:t});if(n.kind===`success`)return n.data.patientSearch.nodes.map(e=>e.patient)},N=async(e,t)=>{let n=await j(M,{storeId:e,input:t});if(n.kind!==`success`)return{kind:`failed`};let r=n.data.centralPatientSearch;return r.__typename===`CentralPatientSearchError`?r.error.__typename===`CentralServerNoAnswer`?{kind:`slow`}:{kind:`unreachable`,message:r.error.description}:{kind:`ok`,nodes:r.nodes}},Ce=async(e,t)=>{let n=await j(xe,{storeId:e,nameId:t});if(n.kind!==`success`)return{kind:`failed`};let r=n.data.linkPatientToStore;return r.__typename===`LinkPatientPatientToStoreError`?{kind:`unreachable`,message:r.error.description}:{kind:`ok`,nameId:r.nameId}},P=e=>{let t=`gender.${e.toLowerCase().replace(/_/g,`-`)}`;return v(t)?y(t):e.toLowerCase().replace(/_/g,` `).replace(/^./,e=>e.toUpperCase())},F=()=>A().genderOptions.map(e=>({value:e,label:P(e)})),we=e=>String(e).padStart(2,`0`),I=(e,t,n)=>`${e}-${we(t)}-${we(n)}`,Te=(e,t)=>new Date(e,t,0).getDate(),L=e=>e>=1880&&e<=2200,Ee=(e,t)=>{let n=e.trim();if(n===``)return;let r=n.split(/\D+/).filter(Boolean);if(r.some(e=>e.length>4))return`invalid`;let i=r.map(Number),a=/^\W*y/i.test(t);if(i.length===1){let[e]=i;return r[0].length!==4||!L(e)?`invalid`:{from:I(e,1,1),to:I(e,12,31),exact:!1}}if(i.length===2){let[e,t]=a?i:[i[1],i[0]];return(a?r[0]:r[1]).length!==4||!L(e)||t<1||t>12?`invalid`:{from:I(e,t,1),to:I(e,t,Te(e,t)),exact:!1}}if(i.length===3){let e=(t.match(/[dMy]/g)??[]).filter((e,t,n)=>n.indexOf(e)===t).join(``),n=t=>e.indexOf(t);if(e.length!==3)return`invalid`;let a=i[n(`d`)],o=i[n(`M`)],s=i[n(`y`)];if(r[n(`y`)].length!==4||!L(s)||o<1||o>12||a<1||a>Te(s,o))return`invalid`;let c=I(s,o,a);return{from:c,to:c,exact:!0}}return`invalid`},R={query:`query patientFind($storeId: String!, $filter: PatientFilterInput, $first: Int!, $offset: Int!) {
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
}`},z={query:`query recentPrescriptionPatients($storeId: String!, $first: Int!) {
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
}`},De=e=>e.lastName.trim()!==``||e.firstName.trim()!==``||e.id.trim()!==``||e.dob!==void 0,Oe=e=>{let t=e.lastName.trim(),n=e.firstName.trim(),r=e.dob;return{...t?{lastName:{startsWith:t}}:{},...n?{firstName:{startsWith:n}}:{},...r?{dateOfBirth:r.exact?{equalTo:r.from}:{afterOrEqualTo:r.from,beforeOrEqualTo:r.to}}:{}}},B=async(e,t,n,r)=>{let i=await j(R,{storeId:e,filter:t,first:n,offset:r});if(i.kind!==`success`)return;let a=i.data.patients;return a.__typename===`PatientConnector`?a.nodes:[]},V=(e,t)=>{let n=e.id.trim();return{...Oe(e),...n?{codeOrCode2:{startsWith:n}}:{},isVisible:t}},H=async(e,t,n,r)=>{let i=await B(e,V(t,r),51,n);if(i)return{rows:i.slice(0,50),more:i.length>50}},ke=(e,t,n=0)=>H(e,t,n,!0),U=(e,t)=>e.name.toLocaleLowerCase().localeCompare(t.name.toLocaleLowerCase())||(e.dateOfBirth??``).localeCompare(t.dateOfBirth??``)||e.id.localeCompare(t.id),W=1e3,Ae=async(e,t,{offset:n=0,skipCentral:r=!1,onSite:i}={})=>{if(D()){let r=await H(e,t,n,!1);return r?{kind:`ok`,...r}:{kind:`failed`}}let a=B(e,V(t,!1),W,0),o=e=>e&&{rows:e.slice(n,n+50),more:e.length>n+50};if(r)return{kind:`unreachable`,site:o(await a)};i&&n===0&&a.then(e=>{let t=o(e);t&&i(t)});let s=t.dob,c=+(n>0),[l,u]=await Promise.all([a,N(e,{lastName:t.lastName.trim()||null,firstName:t.firstName.trim()||null,code:t.id.trim()||null,dateOfBirth:s?.exact?s.from:null,dateOfBirthFrom:s&&!s.exact?s.from:null,dateOfBirthTo:s&&!s.exact?s.to:null,first:51+c,offset:n-c})]);if(u.kind===`unreachable`||u.kind===`slow`)return{kind:u.kind,site:o(l)};if(u.kind!==`ok`)return u;let d=u.nodes.map(e=>({...e,name:[e.lastName,e.firstName].filter(Boolean).join(`, `),address1:e.address1??null,phone:e.phone??null})),f=c?d[0]:void 0,p=d.slice(c),m=p.length>50,h=p.slice(0,50),g=new Set(d.map(e=>e.id)),_=m?h[h.length-1]:void 0,ee=(l??[]).filter(e=>!g.has(e.id)&&(!f||U(e,f)>0)&&(!_||U(e,_)<=0));return ee.length===0?{kind:`ok`,rows:h,more:m}:{kind:`ok`,rows:[...h,...ee].sort(U),more:m}},je=async(e,t)=>{let n=await j(z,{storeId:e,first:t*4},{returnGraphqlErrors:!0});if(n.kind!==`success`)return[];let r=n.data.invoices;if(r.__typename!==`InvoiceConnector`)return[];let i=new Set,a=[];for(let e of r.nodes){let n=e.patient;if(!(!n||i.has(n.id))&&(i.add(n.id),a.push(n),a.length===t))break}return a},Me=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLocaleLowerCase().trim(),G=e=>{if(!e)return;let t=se(e);if(!t)return;let n=new Date,r=n.getFullYear()-t.getFullYear(),i=n.getMonth()<t.getMonth()||n.getMonth()===t.getMonth()&&n.getDate()<t.getDate()?r-1:r;return i<0?void 0:i},Ne=e=>{let t=G(e);if(!(!e||t===void 0||t>=1))return ae(e)||void 0},Pe=e=>`${new Date().getFullYear()-e}-01-01`,Fe=()=>[{c:{key:`code`},header:()=>y(`label.patient-id`),...b(`code`,{headerPosition:`primary`})},{c:{key:`firstName`},header:()=>y(`label.first-name`),...b(`firstName`)},{c:{key:`lastName`},header:()=>y(`label.last-name`),...b(`lastName`)},{c:{key:`dateOfBirth`},header:()=>y(`label.date-of-birth`),...b(`dateOfBirth`)},{c:{accessor:e=>G(e.dateOfBirth)??``,id:`age`},header:()=>y(`label.age`),meta:{align:`right`},size:x(4)},{c:{key:`gender`},header:()=>y(`label.gender`),...b(`gender`),cell:e=>{let t=e.getValue();return t?P(t):``}},{c:{key:`address1`},header:()=>y(`label.address`),...b(`description`)},{c:{key:`phone`},header:()=>y(`label.phone`),...b(`phone`)},{c:{key:`isDeceased`},header:()=>y(`label.deceased`),...S(y(`label.deceased`)),size:x(5.5)}],Ie={searchGraphic:`_searchGraphic_ujfi2_8`},Le=d(`<div>`),Re=d(`<span>`),ze={lastName:``,firstName:``,dateOfBirth:``,id:``},Be=10,Ve=6e4,K=e=>e.kind===`done`?e:e.kind===`idle`?void 0:e.previous,q=e=>{let[r,i]=ge({...ze}),[o,s]=n({kind:`idle`}),[l,d]=n({kind:`idle`}),[p,h]=n({kind:`idle`}),[_,te]=n([]),[v,ae]=n(!1),[se,b]=n(),[x,S]=n(),D=0,k=0,A=0,j=0,be=!1,M=()=>Ee(r.dateOfBirth,oe()),xe=()=>M()===`invalid`?y(`error.date-of-birth-search`):void 0,Se=()=>{let e=M();return{lastName:r.lastName,firstName:r.firstName,dob:e&&e!==`invalid`?e:void 0,id:r.id}},N=()=>!!e.busy||v()||p().kind===`linking`,P=()=>!!e.busy||v(),F=async(t,n=0,r=!1)=>{let i=++k;d({kind:`searching`,previous:K(l())});let a=await Ae(e.storeId,t,{offset:n,skipCentral:r,onSite:e=>{i!==k||l().kind!==`searching`||e.rows.length!==0&&d({kind:`searching`,previous:{...e,offset:n}})}});if(i!==k)return;let o=a.kind===`unreachable`||a.kind===`slow`;r||(j=o?Date.now():0,be=a.kind===`slow`),a.kind===`ok`?d({kind:`done`,rows:a.rows,offset:n,more:a.more}):d(o?{kind:`unreachable`,previous:a.site?{...a.site,offset:n}:K(l()),skipped:r,slow:be}:{kind:`idle`})},we=(e,t)=>{let n=Me(t);if(!n)return;let r=e.filter(e=>Me(e.code)===n||e.code2&&Me(e.code2)===n),[i]=r;return r.length===1&&!i.isDeceased?i:void 0},I=async t=>{let n=Se(),r=++D;if(k++,b(void 0),!De(n)){S(void 0),s({kind:`idle`}),d({kind:`idle`});return}S(n),s({kind:`searching`,previous:K(o())});let i=await ke(e.storeId,n);if(r!==D)return;let a=i?.rows??[];if(s({kind:`done`,rows:a,offset:0,more:i?.more??!1}),a.length>0&&d({kind:`idle`}),t){let e=we(a,n.id);if(e)return void B(e)}if(a.length===0){let e=Date.now()-j<Ve;F(n,0,e)}},Te=async t=>{let n=x();if(!n)return;let r=++D;s({kind:`searching`,previous:K(o())});let i=await ke(e.storeId,n,t);r===D&&s({kind:`done`,rows:i?.rows??[],offset:t,more:i?.more??!1})},L=fe(()=>void I(!1),400),R=(e,t)=>{i(e,t),L()},z=e=>{e.key===`Enter`&&(e.preventDefault(),L.cancel(),I(!0))},Oe=async t=>{ae(!0),b(void 0);let n=await e.onChoose(t);ae(!1),n&&b(n)},B=async e=>{N()||(h({kind:`idle`}),await Oe(e))},V=async t=>{if(N())return;let n=++A;h({kind:`linking`,patient:t});let r=await Ce(e.storeId,t.id);if(n===A){if(r.kind===`ok`){await Oe(t),h({kind:`idle`});return}h(r.kind===`unreachable`?{kind:`failed`,patient:t,message:r.message||y(`messages.failed-to-reach-central`)}:{kind:`idle`})}};u(t(()=>e.open,t=>{t&&(D++,k++,A++,j=0,i({...ze}),S(void 0),s({kind:`idle`}),d({kind:`idle`}),h({kind:`idle`}),b(void 0),e.showRecent&&ve(`PRESCRIPTION_QUERY`)&&je(e.storeId,Be).then(te))}));let H=()=>{L.cancel(),D++,k++,A++,e.onClose()},U=()=>{let t=M();e.onCreatePatient?.({lastName:r.lastName.trim(),firstName:r.firstName.trim(),dateOfBirth:t&&t!==`invalid`&&t.exact?t.from:null})},W=()=>K(o())?.rows??[],G=()=>v()&&p().kind===`idle`,Ne=()=>{let e=p();return e.kind===`failed`?e:void 0},Pe=()=>{let e=l();return e.kind===`unreachable`?e.slow?e.skipped?y(`messages.other-stores-skipped-slow`):y(`messages.central-slow`):e.skipped?y(`messages.other-stores-skipped`):y(`messages.failed-to-reach-central`):``},q=()=>{let e=l();return e.kind===`unreachable`&&e.skipped===!0},He=()=>W().length>0&&l().kind===`idle`,J,Y,Ue=e=>e?.scrollIntoView(ie({block:`start`})),We=()=>{let e=K(o());return e?{offset:e.offset,pageSize:50,more:e.more,onOffsetChange:e=>{Ue(J),Te(e)}}:void 0},Ge=()=>{let e=K(l());return e?{offset:e.offset,pageSize:50,more:e.more,onOffsetChange:e=>{Ue(Y);let t=x();t&&F(t,e,q())}}:void 0},Ke=()=>{let e=new Set(W().map(e=>e.id));return(K(l())?.rows??[]).filter(t=>!e.has(t.id))},X=de(),Z=Fe(),Q=()=>ve(`PATIENT_MUTATE`),$=()=>a(c,{get when(){return e.onCreatePatient},get children(){return a(T,{gap:`sm`,get children(){return[a(w,{variant:`secondary`,get icon(){return a(ee,{})},get disabled(){return N()||!Q()},"data-testid":`create-patient-button`,onClick:U,get children(){return y(`button.new-patient`)}}),a(c,{get when(){return!Q()},get children(){return a(me,{get text(){return y(`messages.create-patient-not-allowed`)},get label(){return y(`messages.create-patient-not-allowed`)},triggerTestId:`create-patient-disabled-reason`})}})]}})}});return a(ce,{get open(){return e.open},get dismissable(){return!P()},onClose:H,size:`large`,get title(){return e.title},testId:`patient-search-dialog`,initialFocus:X,enterConfirms:!1,get headerActions(){return $()},get actionsLead(){return a(c,{get when(){return se()??e.error},children:e=>a(E,{severity:`error`,testId:`patient-search-error`,get children(){return e()}})})},get actions(){return a(ye,{"data-testid":`dialog-button-cancel`,get disabled(){return P()},onClick:H})},get children(){return a(he,{gap:`md`,get children(){return[a(c,{get when(){return e.changingFrom},children:e=>a(O,{variant:`body`,"data-testid":`patient-search-changing-from`,get children(){return y(`messages.changing-patient-from`,{name:e()})}})}),a(pe,{minItemWidth:`9rem`,get children(){return[a(C,{get label(){return y(`label.first-name`)},ref(e){var t=X.ref;typeof t==`function`?t(e):X.ref=e},"data-testid":`patient-search-first-name`,get value(){return r.firstName},onInput:e=>R(`firstName`,e.currentTarget.value),onKeyDown:z}),a(C,{get label(){return y(`label.last-name`)},"data-testid":`patient-search-last-name`,get value(){return r.lastName},onInput:e=>R(`lastName`,e.currentTarget.value),onKeyDown:z}),a(C,{get label(){return y(`label.date-of-birth`)},"data-testid":`patient-search-date-of-birth`,get placeholder(){return oe().toUpperCase()},get helperText(){return y(`messages.date-of-birth-search-hint`)},get error(){return xe()},get value(){return r.dateOfBirth},onInput:e=>R(`dateOfBirth`,e.currentTarget.value),onKeyDown:z}),a(C,{get label(){return y(`label.patient-id`)},"data-testid":`patient-search-code`,get value(){return r.id},onInput:e=>R(`id`,e.currentTarget.value),onKeyDown:z})]}}),a(c,{get when(){return p().kind!==`idle`},get children(){return a(c,{get when(){return Ne()},get fallback(){return a(E,{severity:`info`,testId:`patient-search-linking`,get children(){return a(T,{gap:`sm`,align:`center`,get children(){return[a(_e,{sizeRem:1}),f(()=>y(`messages.getting-patient`))]}})}})},children:e=>a(E,{severity:`warning`,testId:`patient-search-link-failed`,get children(){return a(T,{gap:`md`,align:`center`,wrap:!0,get children(){return[(()=>{var t=Re();return g(t,()=>e().message),t})(),a(w,{variant:`secondary`,size:`small`,get icon(){return a(re,{})},"data-testid":`patient-search-link-retry`,onClick:()=>{let e=Ne();e&&V(e.patient)},get children(){return y(`button.retry`)}}),a(w,{variant:`ghost`,size:`small`,"data-testid":`patient-search-link-cancel`,onClick:()=>h({kind:`idle`}),get children(){return y(`button.cancel`)}})]}})}})})}}),a(c,{get when(){return x()},get fallback(){return a(c,{get when(){return f(()=>!!e.showRecent)()&&_().length>0},get fallback(){return a(le,{"data-testid":`patient-search-prompt`,get illustration(){return a(ne,{get class(){return Ie.searchGraphic}})},get title(){return y(`heading.find-patient`)},get message(){return y(`messages.patient-search-hint`)}})},get children(){return a(he,{gap:`sm`,"data-testid":`patient-search-recent`,get children(){return[a(O,{variant:`subtitle`,get children(){return y(`heading.recent-patients`)}}),a(ue,{dialogTable:!0,columns:Z,get rows(){return _()},rowKey:e=>e.id,get loading(){return G()},onRowClick:e=>void B(e),showFullScreen:!1,get emptyMessage(){return y(`messages.no-matching-patients`)}})]}})}})},get children(){var t=Le(),n=J;return typeof n==`function`?m(n,t):J=t,g(t,a(ue,{dialogTable:!0,columns:Z,get rows(){return W()},rowKey:e=>e.id,get loading(){return o().kind===`searching`||G()},get pagination(){return We()},onRowClick:e=>void B(e),showFullScreen:!1,emptyGraphic:!1,get emptyMessage(){return y(`messages.no-matching-patients`)},get empty(){return a(c,{get when(){return e.onCreatePatient},get children(){return a(w,{variant:`ghost`,get disabled(){return N()||!Q()},"data-testid":`nothing-here-create-button`,onClick:U,get children(){return y(`button.create-a-new-one`)}})}})},get filters(){return f(()=>!!He())()?a(w,{variant:`ghost`,get icon(){return a(ne,{})},"data-testid":`search-other-facilities-button`,onClick:()=>{let e=x();e&&F(e)},get children(){return y(`button.search-other-stores`)}}):void 0}})),t}}),a(c,{get when(){return l().kind!==`idle`},get children(){return a(he,{gap:`sm`,ref(e){var t=Y;typeof t==`function`?t(e):Y=e},"data-testid":`other-facilities-results`,get children(){return[a(O,{variant:`subtitle`,get children(){return y(`heading.at-other-stores`)}}),a(c,{get when(){return l().kind===`unreachable`},get children(){return a(E,{severity:`warning`,testId:`central-search-error`,get children(){return a(T,{gap:`md`,align:`center`,wrap:!0,get children(){return[(()=>{var e=Re();return g(e,Pe),e})(),a(w,{variant:`secondary`,size:`small`,"data-testid":`central-search-retry`,get icon(){return f(()=>!!q())()?a(ne,{}):a(re,{})},onClick:()=>{let e=x();e&&F(e)},get children(){return f(()=>!!q())()?y(`button.search-other-stores`):y(`button.retry`)}})]}})}})}}),a(c,{get when(){return Ke().length>0},get children(){return a(O,{variant:`body`,get children(){return y(`messages.choosing-links-to-store`)}})}}),a(ue,{dialogTable:!0,columns:Z,get rows(){return Ke()},rowKey:e=>e.id,get loading(){return l().kind===`searching`},get pagination(){return Ge()},onRowClick:e=>void V(e),showFullScreen:!1,emptyGraphic:!1,get emptyMessage(){return f(()=>l().kind===`unreachable`)()?y(`messages.nothing-here`):y(`messages.no-matches-at-other-stores`)}})]}})}})]}})}})},He=e=>e.showOnSubmit??e.message===void 0,J=e=>{let[t,i]=n(!1),a=r(()=>e().filter(e=>e.failed&&(t()||!He(e))));return{arm:()=>i(!0),reset:()=>i(!1),armed:t,errorFor:e=>{let t=a().find(t=>t.id===e);return t?t.message??y(`error.field-required`):void 0},visible:a,valid:()=>e().every(e=>!e.failed)}},Y={field:`_field_92tir_10`,labelRow:`_labelRow_92tir_34`,label:`_label_92tir_34`,labelHidden:`_labelHidden_92tir_68`,required:`_required_92tir_80`,textarea:`_textarea_92tir_85`,helper:`_helper_92tir_144`,error:`_error_92tir_151`,errorIcon:`_errorIcon_92tir_165`},Ue=d(`<span aria-hidden=true>*`),We=d(`<label>`),Ge=d(`<span>`),Ke=d(`<p data-field-message=error>`),X=d(`<div><textarea>`),Z=d(`<p data-field-message=helper>`),Q=t=>{let[n,r]=i(t,[`label`,`helperText`,`error`,`errorTestId`,`required`,`rows`,`width`,`size`,`hideLabel`,`labelInfo`,`id`,`class`]),o=s(),u=()=>n.id??o,d=()=>`${u()}-message`,m=()=>(()=>{var e=We();return g(e,()=>n.label,null),g(e,a(c,{get when(){return n.required},get children(){var e=Ue();return l(()=>h(e,Y.required)),e}}),null),l(t=>{var r=n.hideLabel?Y.labelHidden:Y.label,i=u();return r!==t.e&&h(e,t.e=r),i!==t.t&&_(e,`for`,t.t=i),t},{e:void 0,t:void 0}),e})();return(()=>{var t=X(),i=t.firstChild;return g(t,a(c,{get when(){return f(()=>!!n.labelInfo)()&&!n.hideLabel},get fallback(){return a(m,{})},get children(){var e=Ge();return g(e,a(m,{}),null),g(e,()=>n.labelInfo,null),l(()=>h(e,Y.labelRow)),e}}),i),p(i,e({get id(){return u()},get class(){return Y.textarea},get"data-size"(){return n.size??`default`},get rows(){return n.rows??4},get"data-error"(){return n.error?``:void 0},get required(){return n.required},get"aria-invalid"(){return n.error?`true`:void 0},get"aria-describedby"(){return f(()=>!!(n.error||n.helperText))()?d():void 0}},r),!1,!1),g(t,a(c,{get when(){return n.error},get fallback(){return a(c,{get when(){return n.helperText},get children(){var e=Z();return g(e,()=>n.helperText),l(t=>{var n=d(),r=Y.helper;return n!==t.e&&_(e,`id`,t.e=n),r!==t.t&&h(e,t.t=r),t},{e:void 0,t:void 0}),e}})},get children(){var e=Ke();return g(e,a(te,{get class(){return Y.errorIcon}}),null),g(e,()=>n.error,null),l(t=>{var r=d(),i=Y.error,a=n.errorTestId;return r!==t.e&&_(e,`id`,t.e=r),i!==t.t&&h(e,t.t=i),a!==t.a&&_(e,`data-testid`,t.a=a),t},{e:void 0,t:void 0,a:void 0}),e}}),null),l(e=>{var r=n.class?`${Y.field} ${n.class}`:Y.field,i=n.width??`full`,a=n.size??`default`;return r!==e.e&&h(t,e.e=r),i!==e.t&&_(t,`data-width`,e.t=i),a!==e.a&&_(t,`data-size`,e.a=a),e},{e:void 0,t:void 0,a:void 0}),t})()},$={field:`_field_xtql3_8`,labelRow:`_labelRow_xtql3_18`,root:`_root_xtql3_23`,control:`_control_xtql3_42`,label:`_label_xtql3_18`,error:`_error_xtql3_66`,errorIcon:`_errorIcon_xtql3_80`},qe=d(`<label><span>`),Je=d(`<span>`),Ye=d(`<p data-field-message=error>`),Xe=d(`<div>`),Ze=e=>{let t=s(),n=()=>e.id??t,r=()=>`${n()}-message`,i=o(()=>e.labelInfo),u=()=>(()=>{var t=qe(),i=t.firstChild;return g(t,a(k,{get id(){return n()},get class(){return $.control},get checked(){return e.checked},get disabled(){return e.disabled},get error(){return!!e.error},get"data-testid"(){return e.testId},ref:t=>e.focusTarget?.ref(t),get"aria-invalid"(){return e.error?`true`:void 0},get"aria-describedby"(){return f(()=>!!e.error)()?r():void 0},onChange:t=>e.onChange?.(t.currentTarget.checked)}),i),g(i,()=>e.label),l(n=>{var r=$.root,a=e.disabled?``:void 0,o=$.label;return r!==n.e&&h(t,n.e=r),a!==n.t&&_(t,`data-disabled`,n.t=a),o!==n.a&&h(i,n.a=o),n},{e:void 0,t:void 0,a:void 0}),t})();return(()=>{var t=Xe();return g(t,a(c,{get when(){return i()},get fallback(){return a(u,{})},get children(){var e=Je();return g(e,a(u,{}),null),g(e,i,null),l(()=>h(e,$.labelRow)),e}}),null),g(t,a(c,{get when(){return e.error},get children(){var t=Ye();return g(t,a(te,{get class(){return $.errorIcon}}),null),g(t,()=>e.error,null),l(e=>{var n=r(),i=$.error;return n!==e.e&&_(t,`id`,e.e=n),i!==e.t&&h(t,e.t=i),e},{e:void 0,t:void 0}),t}}),null),l(()=>h(t,e.class?`${$.field} ${e.class}`:$.field)),t})()},Qe={action:`_action_6eryz_15`};export{q as a,Ne as c,P as d,F as f,J as i,Pe as l,Ze as n,Fe as o,Se as p,Q as r,G as s,Qe as t,Ee as u};