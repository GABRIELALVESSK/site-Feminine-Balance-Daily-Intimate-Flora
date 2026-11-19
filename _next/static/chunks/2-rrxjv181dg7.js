;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="b4b86ef1-709e-35fe-f6a8-3f0f008504a4")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,468988,(e,t,i)=>{let a="/account/subscriptions/[subscription_id]/srp";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(726741)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},75070,e=>{"use strict";var t=e.i(391398),i=e.i(80897),a=e.i(760814),n=e.i(148225),o=e.i(341949);let s=a.U.div.withConfig({displayName:"confirmation-modal-styles__ConfirmationModalContainer",componentId:"sc-fc1cfe9a-0"})`
  z-index: 1000;
  position: fixed;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur($blur);
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  animation: fadeIn 0.5s;
`,r=a.U.div.withConfig({displayName:"confirmation-modal-styles__ConfirmationModalWrapper",componentId:"sc-fc1cfe9a-1"})`
  background-color: rgb(255, 255, 255);
  margin: 0;
  max-width: 85%;
  position: absolute;
  top: 50%;
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
  text-align: center;
  padding: 24px;
  animation: popup 0.5s;

  @media ${o.o} {
    max-width: 645px;
    padding: 50px 40px;
  }
`,l=a.U.h1.withConfig({displayName:"confirmation-modal-styles__ModalHeader",componentId:"sc-fc1cfe9a-2"})`
  ${n.xj}
  margin: 0 0 24px;
`,d=a.U.p.withConfig({displayName:"confirmation-modal-styles__ModalSubtext",componentId:"sc-fc1cfe9a-3"})`
  ${n.n7}
  margin: 0 0 36px;
`,c=a.U.div.withConfig({displayName:"confirmation-modal-styles__ButtonWrapper",componentId:"sc-fc1cfe9a-4"})`
  display: flex;
  justify-content: center;
  padding: 0px 20px;
`;var p=e.i(720549),u=e.i(581056);e.s(["f",0,({isActive:e,imageURL:a,imageHeight:n,imageWidth:o,header:m,subtext:f,buttonText:h,onButtonClick:g})=>e&&(0,t.jsx)(s,{children:(0,t.jsxs)(r,{children:[(0,t.jsx)("div",{children:(0,t.jsx)(i.default,{src:a,width:n,height:o,loader:u.default,alt:""})}),(0,t.jsx)(l,{children:m}),f&&(0,t.jsx)(d,{children:f}),(0,t.jsx)(c,{children:(0,t.jsx)(p.f,{onClick:g,children:h})})]})})],75070)},726741,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(958678),n=e.i(203828),o=e.i(573099),s=e.i(888542),r=e.i(125296),l=e.i(897289),d=e.i(326829),c=e.i(847160),p=e.i(920243),u=e.i(426134),m=e.i(465186),f=e.i(75070),h=e.i(517577),g=e.i(604785),y=e.i(312895),x=e.i(605990),w=e.i(760814),_=e.i(341949),b=e.i(148225);let v=w.Q`
.s-srp-help {
  display: block;
  padding: 32px 0;
  @media ${_.o} {
    padding: 48px 0;
    margin: 0;
  }

  > .container {
    ${b.P0}
    align-items: flex-start;
    flex-wrap: wrap;
    display: flex;
    padding: 0 !important;
  }
  > .container > .col:first-child {
    width: 100%;
    @media ${_.o} {
      width: 40%;
    }
  }
  > .container > .col:last-child {
    width: 100%;
    margin-top: 50px;
    @media (min-width: 30em) {
      margin-top: 0;
    }
    @media ${_.o} {
      width: 60%;
    }
  }
  > .container > .col > .title {
    font-size: var(--font-size-1000);
    font-weight: 300;
    text-align: left;
    display: block;
    @media ${_.o} {
      font-size: var(--font-size-1200);
      margin: -#{var(--spacing-8)} 0 var(--spacing-8);
    }
  }
  > .container > .col > .blurb {
    font-size: var(--font-size-400);
    text-align: left;
    display: block;
    max-width: 100%;
    width: 400px;
  }

  .site-accordion {
    border-left: 0;
    border-right: 0;
  }
  .site-accordion .head {
    padding: var(--spacing-24) 0;
  }
  .site-accordion .head .title {
    font-size: var(--font-size-400);
    font-weight: 500;
  }
  .site-accordion .container {
    padding: var(--spacing-24) 0;
    background: transparent;
    margin-top: -1px;
  }
  .site-accordion ul {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    margin: 0 auto;
    padding: 0 0 var(--spacing-8);
  }
  .site-accordion li {
    padding: 0 var(--spacing-24);
    font-size: var(--font-size-350);
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    width: 100%;
    @media ${_.o} {
      width: calc(100% / 3);
    }
  }
  .site-accordion .container * {
    font-size: var(--font-size-400);
    padding: 0;
    width: 100%;
  }
}
`,j=({questions:e})=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(v,{}),(0,t.jsx)("section",{className:"s-srp-help",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"col",children:(0,t.jsx)("p",{className:"title",children:"Frequently asked questions"})}),(0,t.jsx)("div",{className:"col",children:e&&e.map((e,i)=>{let a=e.fields;return a&&(0,t.jsx)(x.f,{index:i,title:a.question,content:a.response},a.question)})})]})})]});var C=e.i(46586),S=e.i(596639),D=e.i(833874),P=e.i(74706),E=e.i(869436),N=e.i(690622),L=e.i(61572),R=e.i(216586);let M={page_type:"account",page_class:"page-account",page_name:s.default.page_name,page_title:s.default.page_title,page_description:s.default.page_desc},I=()=>(0,t.jsxs)(a.default,{children:[(0,t.jsx)("title",{children:`${o.default.brand} • ${M.page_title}`}),(0,t.jsx)("meta",{name:"description",content:M.page_description})]}),k={"syn-rf-3mo":{termLengthDays:"90",termLengthDesc:"Quarterly",title:"DS-01® Daily Synbiotic",description:"DS-01® Refill – Quarterly (90 day supply)"},"syn-rf-6mo":{termLengthDays:"180",termLengthDesc:"Semi-Annual",title:"DS-01® Daily Synbiotic",description:"DS-01® Refill – Semi-Annual (180 day supply)"},"vs-rf-3mo":{termLengthDays:"90",termLengthDesc:"3-Month",title:"VS-01™ Vaginal Synbiotic",description:"VS-01™ 3-Month Sustain"},[y.g.ENERGY_FOCUS_REFILL_3MO]:{termLengthDays:"90",termLengthDesc:"Quarterly",title:"AM-02® Energy + Focus",description:"AM-02® Refill – Quarterly (90 day supply)"},[y.g.DAILY_MULTIVITAMIN_REFILL_3MO]:{termLengthDays:"90",termLengthDesc:"Quarterly",title:"DM-02® Daily Multivitamin",description:"DM-02® Refill – Quarterly (90 day supply)"},[y.g.SLEEP_RESTORE_REFILL_3MO]:{termLengthDays:"90",termLengthDesc:"Quarterly",title:"PM-02® Sleep + Restore",description:"PM-02® Refill – Quarterly (90 day supply)"}},T=(0,r.f)(e=>{let{userState:a}=(0,i.useContext)(S.q),{featureFlags:o}=(0,P.X)(),r=(0,n.useRouter)(),[y,x]=(0,i.useState)(null),w=y&&"US"===y.shipping_address.country,{products:_,getProduct:b}=(0,i.useContext)(D.R),[v,T]=(0,i.useState)([]),[z,A]=(0,i.useState)([]),[$,Q]=(0,i.useState)(!0),[U,q]=(0,i.useState)({submissionError:null,selectedPlan:null,selectedPlanPageData:null,showConfirmationModal:!1,selectedPlanCoupon:null,selectedButton:"srpNow"}),F=a?.account?.total_credits,[B,O]=(0,i.useState)(1),Y=async()=>{let e=r.query?.subscription_id;x(await (0,l.g)(e))};(0,i.useEffect)(()=>{r.isReady&&(Y(),(0,R.f)(M),Q(!1))},[r.isReady]),(0,i.useEffect)(()=>{document.body.style.overflow="auto"},[]),(0,i.useEffect)(()=>{(async()=>{if(a&&y){let e=y.shipping_address,t=(0,N._)(_,y.product_plan.product.product_sku,e.country??"",o.srpCobioticsEnabled),i=t.map(t=>(0,N.h)({productId:t.id,productCode:t.code,couponCodes:w?[t.domesticAttributes.autoCouponCode]:[t.internationalAttributes.autoCouponCode],address:e,quantity:B,price:parseFloat(t.price)})),a=(await Promise.all(i.map(async e=>(0,l.n)(y.id,e)))).filter(e=>e.data?.plan).map(e=>({...e.data,discount:e.data.orderDiscount}));a.forEach(e=>{e.creditApplied=F,(e=>{let{creditApplied:t=0,orderTotal:i}=e;return t>i?(e.creditApplied=i,e.orderTotal=0):e.orderTotal=i-t})(e)}),T(t),A(a)}})()},[y,B,o.srpCobioticsEnabled]),(0,i.useEffect)(()=>{let e=y?.product_plan?.product?.product_sku?.split("-")[0],t=r.query?.plan,i=z.find(e=>e.plan.code===t)??z.find(t=>e.includes("syn")?"syn-rf-3mo"===t.plan.code:t.plan.code.startsWith(e));q({submissionError:null,selectedPlan:i,selectedPlanPageData:k[i?.plan.code],showConfirmationModal:!1,selectedPlanCoupon:i?.coupon_code,selectedButton:"srpNow"})},[z,r.query?.plan]);let V=async()=>{let{shipping_address:e}=y;Q(!0);let{selectedPlan:t,selectedPlanCoupon:i,selectedButton:a}=U,n=v.find(e=>e.code===t.plan.code);try{let{status:t,data:o}=await (0,l.e)(y.id,(0,N.h)({productId:n.id,productCode:n.code,couponCodes:[i],address:e,srpNow:"srpNow"===a,price:parseFloat(n.price),quantity:B}));200!==t?q({...U,submissionError:{type:"error",msg:(0,d.Z)(o.code),show:!0}}):q({...U,showConfirmationModal:!0}),Q(!1)}catch{q({...U,submissionError:{type:"error",msg:s.default.srp_enrollment_error,show:!0}}),Q(!1)}},W=async e=>{let t=z.find(t=>t.plan.code===e);q({...U,selectedPlan:t,selectedPlanPageData:k[t.plan?.code],selectedPlanCoupon:t.coupon_code})},{srpQuestions:X}=e,{selectedPlan:K,selectedPlanPageData:H,showConfirmationModal:G,submissionError:Z,selectedButton:J}=U;if(!H)return(0,t.jsx)("div",{children:(0,t.jsx)(g.f,{})});let ee={header:"Your enrollment was successful!",body:`An email confirmation of your enrollment to our ${H.termLengthDesc} Sustainable Refill Program has been sent to your inbox.`,button:"OK"},et=new Date(y.current_period_ends_at).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}),ei=[{value:"srpNow",heading:"Ship Now",secondaryText:"Estimated arrival 2-6 days"},{value:"srpLater",heading:"Ship with Next Refill ",secondaryText:`Estimated to ship ${et}`}];return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(L.default,{}),(0,t.jsx)(I,{}),$?(0,t.jsx)(g.f,{}):null,G?(0,t.jsx)(f.f,{isActive:G,imageURL:"https://res.cloudinary.com/dljz0lko8/image/upload/v1658435172/assets/circled-check.svg",imageHeight:100,imageWidth:100,header:ee.header,subtext:ee.body,buttonText:ee.button,onButtonClick:()=>{Q(!0),window.location.href="/account/subscriptions?srp=true"},"data-testid":"srp-enrollment-confirmation-modal"}):null,(0,t.jsxs)("div",{className:"container",children:[(0,t.jsxs)("div",{className:"content",children:[(0,t.jsx)(m.f,{children:"Sustainable Refill Program Enrollment"}),(0,t.jsxs)("div",{className:"content-wrapper",children:[(0,t.jsxs)(C.I,{children:[(0,t.jsx)(p.f,{products:v,previews:z,selectedPlanCode:K.plan.code,isDomestic:w,onClick:W}),Z?(0,t.jsx)(h.f,{msg:Z.msg,type:Z.type,show:Z.show}):null]}),(0,t.jsx)(c.f,{subscriptionQuantity:B,changeQuantity:e=>{let t=e?B+1:B-1;t<1&&(t=1);let i=b(K.plan.code).maxQuantity||3;return t>i?O(i):O(t)},selectedPlanPageData:H,selectedPlanPreviewInfo:K,confirmEnrollment:V,isDomestic:w,buttons:ei,selectedButton:J,onChange:e=>{let t=e.target.value;q({...U,selectedButton:t}),(0,E.t)(t,"SRP Now Radio Button",{})},canChooseShippingDate:!0})]})]}),(0,t.jsx)(u.f,{}),(0,t.jsx)(j,{questions:X})]})]})});e.s(["__N_SSP",0,!0,"default",0,T],726741)}]);

//# debugId=b4b86ef1-709e-35fe-f6a8-3f0f008504a4
//# sourceMappingURL=2vv7liap2gt-o.js.map