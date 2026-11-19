;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="e74a1bdb-9293-a516-4fc9-600dcbbc78f8")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,24023,(e,t,s)=>{let i="/account/subscriptions";(window.__NEXT_P=window.__NEXT_P||[]).push([i,()=>e.r(454544)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([i])})},454544,e=>{"use strict";var t=e.i(391398),s=e.i(191788),i=e.i(760814),a=e.i(148225),n=e.i(341949),r=e.i(470071),l=e.i(125296),o=e.i(435187),d=e.i(596639),c=e.i(74706),u=e.i(840290),p=e.i(298227),h=e.i(855938),m=e.i(583611),g=e.i(312895),x=e.i(924848),f=e.i(233267),y=e.i(833874),b=e.i(115669),C=e.i(820874),w=e.i(546868),v=e.i(363131),j=e.i(207203),_=e.i(869436),S=e.i(440884),N=e.i(114307);let I=i.U.div.withConfig({displayName:"upsell-card__FloatingLabel",componentId:"sc-fda94d77-0"})`
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 1;
`,U=(0,i.U)(f.f).withConfig({displayName:"upsell-card__LinkContainer",componentId:"sc-fda94d77-1"})`
  text-decoration: none;
`,R=i.U.div.withConfig({displayName:"upsell-card__CardContainer",componentId:"sc-fda94d77-2"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  position: relative;
  width: 100%;
  padding: 16px;
  background-color: var(--fill-primary);
  border-radius: 16px;

  @media ${n.v} {
    gap: 12px;
    max-width: 240px;
  }

  @media ${n.I} {
    gap: 12px;
    max-width: 240px;
  }

  @media ${n.L} {
    max-width: 240px;
  }

  @media ${n.o} {
    flex-direction: column;
    max-width: 440px;
    gap: 20px;
  }
`,$=i.U.span.withConfig({displayName:"upsell-card__StrikeThroughGrey",componentId:"sc-fda94d77-3"})`
  text-decoration: line-through;
  color: #8c8c8c;
  font-weight: 400 !important;
`,D=i.U.div.withConfig({displayName:"upsell-card__ImageContainer",componentId:"sc-fda94d77-4"})`
  display: flex;
  width: 120px;
  height: 120px;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-shrink: 0;
  margin: auto;

  @media ${n.o} {
    width: 140px;
    height: 140px;
  }
`,M=i.U.img.withConfig({displayName:"upsell-card__ProductImage",componentId:"sc-fda94d77-5"})`
  width: 100%;
  height: 100%;
  object-fit: contain;
`,A=i.U.div.withConfig({displayName:"upsell-card__ContentSection",componentId:"sc-fda94d77-6"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: 100%;
  text-align: center;

  @media ${n.o} {
    gap: 12px;
    padding-top: 8px;
  }

  @media ${n.o} {
    align-items: flex-start;
    flex: 1;
    justify-content: space-between;
    height: 140px;
  }
`,E=i.U.div.withConfig({displayName:"upsell-card__ProductInfo",componentId:"sc-fda94d77-7"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  margin-right: auto;
  cursor: pointer;
`,k=i.U.h3.withConfig({displayName:"upsell-card__ProductTitle",componentId:"sc-fda94d77-8"})`
  color: var(--text-primary);
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  margin: 0;
  margin: auto;
`,L=i.U.div.withConfig({displayName:"upsell-card__PriceAndButtonRow",componentId:"sc-fda94d77-9"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 12px;

  @media ${n.o} {
    gap: 16px;
  }
`,T=i.U.div.withConfig({displayName:"upsell-card__ProductPrice",componentId:"sc-fda94d77-10"})`
  color: var(--text-primary);
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;

  @media ${n.o} {
    font-size: 18px;
    line-height: 26px;
  }
`,P=i.U.button.withConfig({displayName:"upsell-card__AddButton",componentId:"sc-fda94d77-11"})`
  color: var(--text-primary);
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  padding: 8px 24px;
  border-radius: 50px;
  border: 1px solid var(--outline-primary);
  background-color: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--fill-brand);
    color: white;
  }
`,F=({product:e,onAddClick:i,location:a,label:n})=>{let r,{currencyCode:l}=(0,s.useContext)(y.R),o=j.U[e.code],d=o.upsell.title,c=o.upsell.imageAlt||d,u=(0,C.f)(e)??"",p=e.code.includes("vs")?u.split(".")[0]:u;switch(a){case"cart":r=o.upsell?.discountAmt??0;break;case"Account Dashboard":r=o.upsell?.accountDiscountAmt??0;break;default:r=0}let h=0!==(r=(0,w.f)(r,l)??0)?(0,t.jsxs)(v.U,{children:[(0,b.i)(Number(u)-r,l)," ",(0,t.jsx)($,{children:(0,b.i)(u,l)})]}):(0,t.jsx)(v.U,{children:(0,b.o)(p,l)}),m=o.upsell.cartImageUrl,g=o.pdpUrl,x=d.split(" "),[F,V]=[x[0],x.slice(1).join(" ")],q=()=>{(0,_.t)("Cross-sell card PDP click",a,{product:e.code})};return(0,t.jsxs)(R,{"data-testid":`upsell-card-${e.code}`,children:[n?(0,t.jsx)(I,{children:(0,t.jsx)(N.f,{padding:"4px 8px",size:"small",children:n})}):null,(0,t.jsx)(f.f,{onClick:q,href:g,children:(0,t.jsx)(D,{children:(0,t.jsx)(M,{src:m,alt:c})})},`${e.code}-${g}-image`),(0,t.jsxs)(A,{children:[(0,t.jsx)(E,{children:(0,t.jsxs)(U,{onClick:q,href:g,children:[(0,t.jsx)(k,{children:(0,S.D)(F)}),(0,t.jsx)(k,{children:(0,S.D)(V)})]},`${e.code}-${g}-title`)}),(0,t.jsxs)(L,{children:[(0,t.jsx)(T,{children:h}),(0,t.jsx)(P,{"data-testid":`upsell-add-button-${e.code}`,onClick:i,children:"Add"})]})]})]},d)},V=i.U.div.withConfig({displayName:"cart-upsell__ExternalContainer",componentId:"sc-22f526b5-0"})`
  width: 100%;
  @media ${n.o} {
    width: ${({numItems:e})=>1===e?"240px":`${244*e}px`};
  }
`,q=i.U.div.withConfig({displayName:"cart-upsell__StyledUpsellContainer",componentId:"sc-22f526b5-1"})`
  width: 100%;
  overflow-x: hidden;

  @media ${n.v} {
    margin-top: 0px;
  }
`,B=i.U.p.withConfig({displayName:"cart-upsell__UpsellHeading",componentId:"sc-22f526b5-2"})`
  ${a.mJ};
  ${({$location:e})=>"Account Dashboard"===e&&a.yI};
  margin-bottom: 8px;
`,O=({id:e,redirectToCart:i=!1,overrideProducts:a=[],location:n="cart"})=>{let{userCart:r,openCart:l}=(0,s.useContext)(h.$),{trackAdditionToCart:o}=(0,m.f)(),d=0===a.length?"cart"===n.toLowerCase()?r.upsellItems.slice(0,3):r.upsellItems:a;return d.length?(0,t.jsx)(V,{numItems:d.length,children:(0,t.jsxs)(q,{id:e,children:[(0,t.jsx)(B,{$location:n,children:"You Might Also Like:"}),(0,t.jsx)(x.f,{desktopSlidesToShow:d.length,hideDots:!0,desktopGap:"8px",slideGap:"8px",children:d.map((e,s)=>(0,t.jsx)(F,{product:e,onAddClick:()=>(e=>{if("Account Dashboard"===n){let t=[g.g.DAILY_MULTIVITAMIN,g.g.ENERGY_FOCUS,g.g.SLEEP_RESTORE].includes(e.code)?"MEMBER25":void 0;(0,_.t)("Add to Cart",n,{product_sku:e.code}),l({skus:[e.code],promoCode:t})}else{let t;o(e,i,n),t=/iPad|iPhone|iPod/.test(navigator.userAgent),window.scrollTo({top:0,behavior:t?"auto":"smooth"})}})(e),location:n},`upsell-card-${e.code}-${s}`))})]})}):(0,t.jsx)("div",{})};var H=e.i(905729),Q=e.i(203828),Z=e.i(455468),K=e.i(816416),z=e.i(468406);let Y=i.U.div.withConfig({displayName:"MessagingBanner__BannerContainer",componentId:"sc-bbb0831-0"})`
  margin-bottom: ${e=>e.marginBottom?e.marginBottom:"52px"};
  background-color: var(--guidance-secondary);
  display: flex;
  justify-content: center;
  padding: 12px 24px;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  text-align: center;

  @media ${n.o} {
    padding: 12px 0;
  }
`,G=i.U.div.withConfig({displayName:"MessagingBanner__Text",componentId:"sc-bbb0831-1"})`
  ${a.bg};
`,W=({messages:e,marginBottom:i,subscriptions:a})=>{let{userState:n}=(0,s.useContext)(d.q),r=(0,z.f)(n,a),l="string"==typeof e?e:(0,Z.documentToHtmlString)(e[0].fields.content).replace(/\n/g,"</br>");return(0,t.jsx)(t.Fragment,{children:!r&&(0,t.jsx)(Y,{"data-testid":"Messaging-Banner",..."string"!=typeof e?{onClick:()=>{(0,_.t)("Message Banner",window.location.href,{})}}:{},marginBottom:i,children:(0,t.jsx)(G,{dangerouslySetInnerHTML:(0,K.f)(l)})})})};var X=e.i(690622),J=e.i(833021),ee=e.i(46480),et=e.i(41158),es=e.i(206427),ei=e.i(153867),ea=e.i(469519);let en=e=>e.active||e.isSubPaused?"inherit":"var(--outline-neutral)",er=i.U.div.withConfig({displayName:"table-cell-styles__OuterDiv",componentId:"sc-42fc551-0"})`
  display: flex;
  justify-content: space-between;
  height: ${e=>e.isDelayed||!e.active?"auto":"176px"};
  max-width: 500px;
  position: relative;
  padding: 24px;
`,el=i.U.p.withConfig({displayName:"table-cell-styles__CellTitle",componentId:"sc-42fc551-1"})`
  ${a.bg};
  margin-bottom: 8px;
`,eo=i.U.div.withConfig({displayName:"table-cell-styles__ValueDiv",componentId:"sc-42fc551-2"})`
  margin-bottom: auto;
  ${a.n7}
`,ed=i.U.a.withConfig({displayName:"table-cell-styles__TableLink",componentId:"sc-42fc551-3"})`
  ${a.l6}
  text-decoration-line: underline;
  position: absolute;
  bottom: 24px;
  &:hover {
    cursor: pointer;
  }
`,ec=i.U.p.withConfig({displayName:"table-cell-styles__CellSubTitle",componentId:"sc-42fc551-4"})`
  ${a.l6}
  color: ${e=>en(e)};
`,eu=i.U.div.withConfig({displayName:"table-cell-styles__Container",componentId:"sc-42fc551-5"})`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0 0 32px 0;
  margin-top: ${e=>e.mostRecentInvoice?"0":"32px"};
  border: 1px solid #efefef;
  border-radius: ${e=>e.mostRecentInvoice?"0 0 8px 8px":"8px"};

  @media (min-width: 769px) {
    flex-direction: row;
    > * {
      // Applies to all direct children of the Container
      flex: 1; // Make all children the same width
    }
  }
`;var ep=e.i(417532),eh=e.i(715367),em=e.i(200638);let eg=(0,i.U)(er).withConfig({displayName:"next-shipment__OuterDiv",componentId:"sc-fd72347d-0"})`
  background-color: var(--fill-primary);
  border-radius: ${e=>e.mostRecentInvoice?"0 0 0 8px":"8px 0 0 8px"};
  max-width: 100%;
  height: ${e=>e.active?"200px":"auto"};
`,ex=i.U.div.withConfig({displayName:"next-shipment__ImageDiv",componentId:"sc-fd72347d-1"})`
  flex: 0.3;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: ${e=>e.active?"1":"0.25"};
`,ef=(0,i.U)(eo).withConfig({displayName:"next-shipment__ValueDiv",componentId:"sc-fd72347d-2"})`
  ${a.yI}
  margin-bottom: ${e=>e.isDelayed?"0":"16px"};
`,ey=i.U.img.withConfig({displayName:"next-shipment__Image",componentId:"sc-fd72347d-3"})`
  width: auto;
  height: auto;
  max-height: 114px;
  max-width: ${e=>e.name.includes("VS")?"30px":"86px"};
  object-fit: contain;
`,eb=i.U.div.withConfig({displayName:"next-shipment__InfoDivActive",componentId:"sc-fd72347d-4"})`
  flex: 0.7;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 10px;

  @media ${n.w} {
    min-width: 210px;
  }
`,eC=(0,i.U)(eb).withConfig({displayName:"next-shipment__InfoDivInactive",componentId:"sc-fd72347d-5"})`
  color: var(--text-inverse-primary);
`,ew=i.U.p.withConfig({displayName:"next-shipment__P2",componentId:"sc-fd72347d-6"})`
  ${a.wW}
  margin-bottom: 16px;
`,ev=i.U.button.withConfig({displayName:"next-shipment__ButtonReactivate",componentId:"sc-fd72347d-7"})`
  gap: 8px;
  height: 40px;
  color: var(--text-primary);
  background-color: transparent;
  border: 1px solid var(--outline-primary);
  padding: 12px;
  margin-bottom: 24px;
  width: 100%;

  &:hover {
    cursor: pointer;
  }
`,ej=i.U.div.withConfig({displayName:"next-shipment__ButtonContainer",componentId:"sc-fd72347d-8"})`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;

  @media ${n.o} {
    flex-direction: row;
    margin-top: 0;
  }
`,e_=i.U.a.withConfig({displayName:"next-shipment__StyledAnchor",componentId:"sc-fd72347d-9"})`
  text-decoration: none;
  cursor: pointer;
  display: block;

  &:focus,
  &:hover,
  &:visited,
  &:link,
  &:active {
    text-decoration: none;
  }
`,eS=({active:e,dateState:i,editable:a,formatDate:n,isFirst:l,mostRecentInvoice:o,paymentFailed:d,productPlanDetail:c,reactivationEnabled:u,rescheduleID:p,shipAsap:h,setResultMessage:m,setResultMessageSuccess:g,setResultMessageType:x,setShowResultMessage:f,sub:y,user:b,isNYUser:C})=>{let[w,v]=(0,s.useState)(!1),[j,S]=(0,s.useState)(null),[N,I]=(0,s.useState)(!1),[U,R]=(0,s.useState)(!1),[$,D]=(0,s.useState)(!1),{reactivate:M,isReactivating:A,error:E}=(0,em.s)();(0,s.useEffect)(()=>{d&&(x("warning"),f(!0),m('Payment failed - Please update payment method. <a href="/account">Update Now</a>'),g(!0))},[d,m,g,x,f]),(0,s.useEffect)(()=>{h&&D(!0),p===y.id&&I(!0)},[]);let k=()=>{(0,_.t)("Manage Shipment Date","Account Dashboard",{}),N?document.body.style.overflow="auto":document.body.style.overflow="hidden",D(!1),I(!N),R(!1)},L=async()=>{(0,eh.f)("Reactivate Now","Account Dashboard"),await M(y)||(x("error"),f(!0),m(em.o))};return(0,s.useEffect)(()=>{E&&(x("error"),f(!0),m(E))},[E,m,x,f]),(0,s.useEffect)(()=>{N?v(!1):v(!0)},[N]),(0,t.jsxs)(eg,{"data-testid":"sub-table-nextshipment-container-div",mostRecentInvoice:o,isFirst:l,active:e&&a,children:[(0,t.jsx)(ex,{active:e,children:(0,t.jsx)(ey,{src:c?.image||"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1693447403/3DRender_Seed_DS-01_Capsule_Solo_Straight_Alpha_JamesKittel_1.png",active:e,name:c?.shortName??"",alt:c?.shortName})}),e?(0,t.jsxs)(eb,{children:[(0,t.jsx)(el,{children:y.isDelayed?"Estimated Shipping":r.default.next_shipment2}),(0,t.jsx)(ef,{isDelayed:y.isDelayed||!a,children:n(j||i)}),(0,t.jsx)(ej,{children:(0,t.jsx)(ep.f,{outline:!0,size:"sm",onClick:k,children:"Manage Subscription"})})]}):d?(0,t.jsxs)(eC,{children:[(0,t.jsx)(ew,{children:"Payment Failed"}),(0,t.jsx)(et.default,{href:"/account/",passHref:!0,legacyBehavior:!0,children:(0,t.jsx)(e_,{onClick:()=>(0,eh.f)("Payment failed CTA","Account Dashboard"),children:(0,t.jsx)(ev,{type:"button",children:"Update Payment"})})})]}):(0,t.jsxs)(eC,{children:[(0,t.jsx)(ew,{children:"Cancelled"}),!e&&u&&(0,t.jsx)(e_,{onClick:L,children:(0,t.jsx)(ev,{type:"button",disabled:A,children:"Reactivate"})})]}),(0,t.jsx)(es.f,{show:N,onClose:k,children:e=>U?(0,t.jsx)(ea.f,{planCode:y.planCode,onClose:k,setShowSpinner:e,setShowRescheduleReasons:R,subscription:y}):(0,t.jsx)(ei.f,{showDrawer:N,shipNow:$,setShipNow:D,currentSub:y,onClose:k,setNewDate:S,setShowSpinner:e,setResultMessage:m,setResultMessageSuccess:g,setShowResultMessage:f,setShowRescheduleReasons:R,resetState:w,user:b,isNYUser:C})})]})};var eN=e.i(720549),eI=e.i(68506),eU=e.i(285700),eR=e.i(52266),e$=e.i(710760);let eD=({handleChange:e,index:s,value:i,"aria-label":a,isSingleLimit:n,productCode:r,productMaxLimit:l})=>(0,t.jsxs)("div",{className:"counter","data-id":s,id:r,children:[(0,t.jsx)("input",{onChange:e,name:eR.default.counter,className:"field",value:i,type:"number","aria-label":a,disabled:n}),n?(0,t.jsx)("span",{className:"singleLimitSubheader",children:"Limited to 1"}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("i",{"data-testid":"counter-decrement-button",dangerouslySetInnerHTML:(0,K.f)(e$.default.minus),onClick:e,className:"less","data-role":"less","aria-hidden":!0}),i<l?(0,t.jsx)("i",{"data-testid":"counter-increment-button",dangerouslySetInnerHTML:(0,K.f)(e$.default.plus),onClick:e,className:"more","data-role":"more","aria-hidden":!0}):null]})]});var eM=e.i(897289),eA=e.i(326829);let eE=({subscriptionId:e,onClose:i,setNewQuantity:a,setShowSpinner:n,setResultMessage:r,setResultMessageSuccess:l,setShowResultMessage:o,quantity:d,setQuantity:c,maxQuantity:p=3})=>{let h=(0,eU.d)(),[m,g]=(0,s.useState)(!1),[x,f]=(0,s.useState)(""),[y,b]=(0,s.useState)(d),C=()=>{i&&(c(d),i())},w=async t=>{if(t.preventDefault(),d>p)g(!0),f(`Error—The maximum quantity allowed is ${p}.`);else if(d<1)g(!0),f("Error—The minimum quantity allowed is 1.");else try{n(!0);let t=await (0,eM.w)({id:e,quantity:d});if(200===t.status)c(d),n(!1),r("Success—your subscription details were updated and will take effect on your next billing cycle."),a(d),(0,_.z)("Quantity Changed",{previousQuantity:y,newQuantity:d,subscriptionId:e,sku:t.data.product_plan.plan.plan_code}),b(d),l(!0),o(!0),C();else n(!1),console.error("Unable to update quantity. Please try again.",t),g(!0),f((0,eA.Z)(t.data?.msg));h.invalidateQueries({queryKey:["subscriptions"]})}catch(e){console.error("Unable to update quantity. Please try again.",e),h.invalidateQueries({queryKey:["invoices"]}),h.invalidateQueries({queryKey:["subscriptions"]})}};return(0,t.jsxs)(eI.n,{onSubmit:w,children:[(0,t.jsxs)(eI.e,{children:[(0,t.jsx)(eI.a,{"data-testid":"quantity-form-element-title",children:"Edit Quantity"}),m&&(0,t.jsx)(eI.Q,{children:(0,t.jsx)(u.f,{message:x||"Error—Unable to update the Quantity. Please try again later",isSuccess:!1,maxWidth:"100%",messageType:"error"})})]}),(0,t.jsx)(eI.z,{quantity:!0,children:(0,t.jsx)(eI.l,{children:(0,t.jsx)(eD,{handleChange:e=>{let t=e.currentTarget.getAttribute("data-role");"less"===t?d>1&&c(d-1):"more"===t?d<p&&c(d+1):e.target.value<=p&&c(e.target.value)},value:d,index:"i","aria-label":"Quantity",productMaxLimit:p,isSingleLimit:1===p})})}),(0,t.jsxs)(eI.y,{children:[(0,t.jsx)(eN.f,{"data-testid":"quantityform-save-button",type:"submit",children:"Save"}),(0,t.jsx)(eI.g,{onClick:C,children:"Discard Changes"})]})]})},ek=(0,i.U)(er).withConfig({displayName:"sub-details__OuterDiv",componentId:"sc-5d79bafd-0"})`
  flex-direction: column;
  background-color: var(--color-primary-white);
  height: ${e=>e.editable?"176px":"auto"};
`,eL=(0,i.U)(eo).withConfig({displayName:"sub-details__PlanInfo",componentId:"sc-5d79bafd-1"})`
  margin-bottom: auto;
`,eT=i.U.p.withConfig({displayName:"sub-details__PlanName",componentId:"sc-5d79bafd-2"})`
  ${a.l6}
`,eP=i.U.span.withConfig({displayName:"sub-details__Quantity",componentId:"sc-5d79bafd-3"})`
  ${a.l6}
`,eF=({sub:e,editable:i,active:a,setResultMessage:n,setResultMessageSuccess:r,setShowResultMessage:l})=>{let{getProduct:o}=(0,s.useContext)(y.R),[d,c]=(0,s.useState)(!1),[u,p]=(0,s.useState)(null),[h,m]=(0,s.useState)(u||e.quantity),x=o("vs-rf-3mo"===e.productSku?g.g.VAGINAL_SYNBIOTIC_SUSTAIN:e.productSku)??{},f=x?.name,b=f?.split(" ")[0]??f,C=f?.split(" ").slice(1).join(" ")??f,w=()=>{(0,_.t)("Manage Subscription","Account Dashboard",{}),d?document.body.style.overflow="auto":document.body.style.overflow="hidden",c(!d)};return(0,t.jsxs)(ek,{"data-testid":"sub-table-subdetails-container-div",isDelayed:e.isDelayed,active:a,editable:i,children:[(0,t.jsx)(el,{children:"Details"}),(0,t.jsxs)(eL,{children:[(0,t.jsx)(eT,{children:b}),(0,t.jsxs)(eT,{children:[C,(0,t.jsxs)(eP,{children:[" x",u||e.quantity]})]})]}),i&&a&&(0,t.jsx)(ed,{onClick:w,type:"button",children:"Edit Quantity"}),(0,t.jsx)(es.f,{show:d,onClose:w,children:s=>(0,t.jsx)(eE,{subscriptionId:e.id,onClose:w,setNewQuantity:p,setShowSpinner:s,setResultMessage:n,setResultMessageSuccess:r,setShowResultMessage:l,quantity:h,setQuantity:m,maxQuantity:x.maxQuantity||3})})]})};var eV=e.i(573099),eq=e.i(830188),eB=e.i(498206),eO=e.i(376515),eH=e.i(964717),eQ=e.i(971026),eZ=e.i(329452);let eK=({state:e,setState:i,addressSuggestions:a,setAddressSuggestions:n,userInput:r,setUserInput:l,runSelectAddress:o,setRunSelectAddress:d,setShowComponent:c})=>{let[u,p]=(0,s.useState)(0),h=t=>{let{street1:s,street2:a,city:r,region:l,postalCode:o,country:u,suiteCount:p,suiteList:h}=t;if(p>1)n(h?.map(e=>({street1:s,street2:e,city:r,region:l,postalCode:o,country:u})));else{n([]);let t={street1:s,street2:a,city:r,region:l,postalCode:o,country:u};1===p&&(t.street2=h[0]),d(!1),c(!1),i({...e,address1:t.street1,street1:t.street1,street2:t.street2,city:t.city,state:t.region,region:t.region,postalCode:t.postalCode,country:t.country})}},m=async t=>{let s=e.country||"US",i="US"===s,a=await eO.f.get(i?"https://expressentry.melissadata.net/web/ExpressFreeForm":"https://expressentry.melissadata.net/web/GlobalExpressFreeForm",{params:{id:"WW8AjFwn0vYMJcIxdoNpGY**",maxrecords:15,format:"JSON",country:s,opt:"poboxes:true",ff:t}});n(a?.data?.Results?.map(e=>((e,t)=>{let{Address1:s,AddressLine1:i,AddressLine2:a,PostBox:n,SuiteList:r,SuiteCount:l,City:o,Locality:d,State:c,SuperAdministrativeArea:u,AdministrativeArea:p,SubAdministrativeArea:h,PostalCode:m,PlusFour:g,ISO3166_2:x,AddressKey:f,MAK:y}=e,b=(t?i:s)||"",C=n?`${n}, ${b}`:b,w=m||"";return 1===l&&(w+=`-${g[0]}`),{street1:C,street2:a||"",city:(t?o:d)||"",region:c||u||p||h||"",suiteList:r||[],postalCode:w,postal_code:w,country:x||"US",suiteCount:l||0,addressKey:f||y||(Math.random()+1).toString(36).substring(2)||""}})(e.Address,i))),p(0)},g=(e,t)=>{"Tab"!==e.code&&(n([]),h(t))},x=(0,s.useRef)(void 0);return(0,s.useEffect)(()=>{function e(e){x.current&&!x.current.contains(e.target)&&(n([]),c(!1),l(""))}return document.addEventListener("mousedown",e),()=>{document.removeEventListener("mousedown",e)}},[x]),(0,s.useEffect)(()=>{r.length>2&&m(r)},[r]),o&&h(a[0]),(0,t.jsxs)(eQ.B,{ref:x,children:[(0,t.jsxs)(eZ.f,{theme:{padding:"1rem 1rem .5rem 1rem;",justify:"space-between;"},children:[(0,t.jsx)("b",{children:"Suggestions"}),(0,t.jsx)("span",{onClick:()=>{n([]),l(""),c(!1)},tabIndex:0,children:(0,t.jsx)(eH.f,{name:"close",size:"lg"})})]}),a?.map((e,s)=>{let{street1:i,street2:a,city:n,region:r,postalCode:l,addressKey:o,suiteCount:d}=e,c=a?`${i} (${a}) `:i;c+=` ${n}, ${r} ${l}`;let h=(0,t.jsx)("span",{children:c});return d>1&&(h=(0,t.jsxs)("span",{children:[c," ",(0,t.jsx)(eQ.u,{children:` (${d}) more entries`})]})),(0,t.jsx)(eZ.f,{tabIndex:0,className:"addressSuggestion",theme:{padding:".5rem 1rem .5rem 1rem;",background:u===s?"var(--fill-secondary)":"#fff;"},onClick:t=>g(t,e),onMouseEnter:()=>p(s),onFocus:()=>p(s),onKeyDown:t=>{p(0),g(t,e)},children:h},o?.slice(0,20)||s)}),(0,t.jsx)(eZ.f,{tabIndex:0,theme:{padding:".5rem 1rem 1rem 1rem;"},onClick:()=>{n([]),c(!1)},onKeyDown:()=>n([]),onFocus:()=>p(null),children:(0,t.jsx)("u",{children:"Enter Address Manually"})})]})};e.i(939600);var ez=e.i(620018),eY=e.i(682237),eG=e.i(823504),eW=e.i(763650);let eX=e=>{let{subscription:i,onClose:a,setNewAddress:n,setShowSpinner:l,setResultMessage:o,setResultMessageSuccess:d,setShowResultMessage:c,setState:p,state:h,DefaultState:m}=e,g="shipping",x=(0,eU.d)(),{data:f}=(0,eG.f)(g),{data:y}=(0,eW.f)(h?.country||"US",g),[b,C]=(0,s.useState)(!1),[w,v]=(0,s.useState)(""),[j,_]=(0,s.useState)([]),[S,N]=(0,s.useState)(""),[I,U]=(0,s.useState)(!1),[R,$]=(0,s.useState)(!1),D=f.map(e=>({id:e.code,option:e.name})),M=y.map(e=>({id:e.code,option:e.name})),A=async e=>{if(!e)return void p({...h,country:null,region:null});let t=e.id;p({...h,country:t})},E=async e=>{e.preventDefault(),l(!0);let{hasAlert:t}=h;t.show=!1;let s={firstName:null,lastName:null,street1:null,city:null,postalCode:null};if(p(e=>({...e,errors:s,hasAlert:t})),!h.loading)if(p({...h,loading:!0}),await (()=>{let{firstName:e,lastName:t,street1:s,city:i,postalCode:a}=h,n=!1,r={firstName:null,lastName:null,street1:null,city:null,postalCode:null,country:null,region:null};return e.length||(r.firstName=eq.default.error_first_name,n=!0),t.length||(r.lastName=eq.default.error_last_name,n=!0),s.length||(r.street1=eV.default.error_address_required,n=!0),i.length||(r.city=eV.default.error_city_required,n=!0),a.length||(r.postalCode=eV.default.error_postalCode_required,n=!0),h.country||(r.country=eV.default.error_country_required,n=!0),h.region||(r.region=eV.default.error_region_required,n=!0),p(e=>({...e,errors:r})),n})()){let e={msg:"Please fill out all required fields",type:"error",show:!0};l(!1),p(t=>({...t,hasAlert:e,loading:!1}))}else{let{lastName:e,firstName:t,street1:s,street2:u,region:m,country:g,city:f,postalCode:y,phone:b}=h,w=await (0,eM.M)({id:i.id,address:{postalCode:y,firstName:t,lastName:e,street1:s,street2:u,country:g,region:m,city:f,phone:b}}),j={msg:200===w.status?r.default.success_subscription_ship_saved:"err",type:200===w.status?"success":"error",show:!0};p({...h,hasAlert:j,loading:!1}),200===w.status&&(n({firstName:t,lastName:e,street1:s,street2:u,postalCode:y,city:f,country:g,region:m,phone:b}),o("Success—your subscription details were updated and will take effect on your next billing cycle."),d(!0),c(!0),C(!1),v(""),a()),200!==w.status&&(p({...h}),console.error("Unable to update Shipping Address. Please try again.",w),C(!0),v((0,eA.Z)(w.data?.errorCode)||"Error—Unable to update shipping address. Please try again later")),x.invalidateQueries({queryKey:["invoices"]}),x.invalidateQueries({queryKey:["subscriptions"]}),l(!1);let _=setTimeout(()=>{p({...h,hasAlert:{msg:null,type:null,show:!1}}),clearTimeout(_)},5e3)}},k=async e=>{let{id:t,value:s}=e.target;p({...h,[t]:s})};return(0,t.jsxs)(eI.n,{onSubmit:E,children:[(0,t.jsxs)(eI.e,{children:[(0,t.jsx)(eI.a,{children:"Change Shipping Address"}),b&&(0,t.jsx)(eI.Q,{children:(0,t.jsx)(u.f,{message:w,isSuccess:!1,maxWidth:"100%",messageType:"error"})})]}),(0,t.jsxs)(eI.z,{shipping:!0,children:[(0,t.jsxs)(eI.L,{children:[(0,t.jsx)(eI.d,{children:(0,t.jsx)(eY.f,{hasError:h.errors.firstName,errorMessage:h.errors.firstName,label:"First Name",dataTestid:"shipping-form-first-name-input","data-recurly":"firstName",id:"firstName",value:h.firstName,onChange:k})}),(0,t.jsx)(eI.d,{children:(0,t.jsx)(eY.f,{hasError:h.errors.lastName,errorMessage:h.errors.lastName,label:"Last Name",dataTestid:"shipping-form-last-name-input","data-recurly":"lastName",id:"lastName",value:h.lastName,onChange:k})})]}),(0,t.jsxs)(eI.b,{children:[(0,t.jsxs)(eI.d,{children:[(0,t.jsx)(eY.f,{hasError:h.errors.street1,errorMessage:h.errors.street1,onChange:k,value:h.street1,label:"Address",dataTestid:"shipping-form-street1-input",id:"street1",onKeyUp:e=>{let{target:{value:t},code:s}=e;if("Enter"===s&&j.length>1){U(!0),$(!1),N("");return}["Backspace","MetaLeft"].includes(s)&&!t?_([]):eB.f.includes(s)&&t.trim().length>3&&(N(t),$(!0)),p({...h,address1:t})},maxLength:128}),R?(0,t.jsx)(eK,{state:h,setState:p,addressSuggestions:j,setAddressSuggestions:_,userInput:S,setUserInput:N,runSelectAddress:I,setRunSelectAddress:U,setShowComponent:$}):null]}),(0,t.jsx)(eI.d,{children:(0,t.jsx)(eY.f,{onChange:k,value:h.street2,label:"Address Line 2",dataTestid:"shipping-form-street2-input",id:"street2",maxLength:128})})]}),(0,t.jsxs)(eI.L,{style:{height:"53px"},children:[(0,t.jsx)(eI.d,{children:(0,t.jsx)(eY.f,{hasError:h.errors.city,errorMessage:h.errors.city,onChange:k,value:h.city,label:"City","data-testid":"shipping-form-city-input",id:"city"})}),(0,t.jsx)(eI.d,{children:(0,t.jsx)(ez.f,{hasError:h.errors.country,errorMessage:h.errors.country,id:"country","data-testid":"country",theme:{height:"53px"},options:D,selectedOption:{id:h.country},onSelect:A,label:"Country"})})]}),(0,t.jsxs)(eI.L,{children:[(0,t.jsx)(eI.d,{children:(0,t.jsx)(ez.f,{id:"region","data-testid":"region",theme:{height:"53px"},options:M,selectedOption:{id:h.region},onSelect:e=>{if(!e)return void p({...h,region:null});let t=e.id;p({...h,region:t})},label:"State",hasError:h.errors.region,errorMessage:h.errors.region})}),(0,t.jsx)(eI.d,{children:(0,t.jsx)(eY.f,{onChange:k,value:h.postalCode,label:"Zip Code",dataTestid:"shipping-form-postal-code-input",id:"postalCode"})})]})]}),(0,t.jsxs)(eI.y,{children:[(0,t.jsx)(eN.f,{"data-testid":"change-address-from-subscription",type:"submit",value:"Submit",onClick:E,children:"Save"}),(0,t.jsx)(eI.c,{children:(0,t.jsx)(eI.g,{href:"#",onClick:()=>{a&&(C(!1),v(""),p({...m}),a())},children:"Discard Changes"})})]})]})},eJ=(0,i.U)(er).withConfig({displayName:"sub-shipping-address__OuterDiv",componentId:"sc-122a8c4a-0"})`
  flex-direction: column;
  color: ${e=>en(e)};
  height: ${e=>e.editable?"176px":"auto"};
`,e0=(0,i.U)(el).withConfig({displayName:"sub-shipping-address__ShippingAddress",componentId:"sc-122a8c4a-1"})`
  text-align: left;
  margin-bottom: 8px;
  color: ${e=>en(e)};
`,e1=(0,i.U)(eo).withConfig({displayName:"sub-shipping-address__ValueDiv",componentId:"sc-122a8c4a-2"})`
  ${a.l6}
  letter-spacing: 0em;
  text-align: left;
  margin-bottom: auto;
  color: ${e=>en(e)};
`,e3=({sub:e,address:i,editable:a,active:n,setResultMessage:r,setResultMessageSuccess:l,setShowResultMessage:o})=>{let[d]=(0,s.useState)(i?.country||"US"),[c,u]=(0,s.useState)(!1),[p,h]=(0,s.useState)(),m={firstName:i?.firstName||"",lastName:i?.lastName||"",street1:i?.street1||"",street2:i?.street2||"",country:i?.country||"",region:i?.region||"",postalCode:i?.postalCode||"",city:i?.city||"",phone:i?.phone||"",edit:!1,loading:!1,hasError:!1,hasAlert:{msg:null,type:null,show:!1},errors:{firstName:null,lastName:null,street1:null,city:null,postalCode:null}},[g,x]=(0,s.useState)(m),{data:f}=(0,eW.f)(g.country,"shipping"),y=()=>{c?document.body.style.overflow="auto":document.body.style.overflow="hidden",u(!c)};return(0,t.jsxs)(eJ,{"data-testid":"sub-table-address-container-div",active:n,isDelayed:e.isDelayed,editable:a,children:[(0,t.jsx)(e0,{active:n,children:"Shipping Address"}),(0,t.jsx)(e1,{active:n,dangerouslySetInnerHTML:(0,K.f)((e=>{if(!d||0===f.length||!e)return"";let t="";return t+`${e.firstName} ${e.lastName}<br />${e.street1}${e.street2?` ${e.street2}`:""}<br />`})(p||i))}),a&&n&&(0,t.jsx)(ed,{onClick:y,children:"Change Address"}),(0,t.jsx)(es.f,{show:c,onClose:y,children:s=>(0,t.jsx)(eX,{address:p||i,subscription:e,index:0,onClose:y,setNewAddress:h,setShowSpinner:s,setResultMessage:r,setResultMessageSuccess:l,setShowResultMessage:o,setState:x,state:g,DefaultState:m})})]})},e2=({subscription:e,onClose:i,setShowSpinner:a,setUpdatedSubSRP:n})=>{let{products:r}=(0,s.useContext)(y.R),l=(0,eU.d)(),o=async e=>{let t=e.productSku.split("-")[0]||"syn",s=r.find(e=>e.code===`${t}-rf`),i=(0,X.h)({productId:s.id,productCode:s.code,couponCodes:[],address:e.shippingAddress,srpNow:!1,price:parseFloat(s.price)}),a=await (0,eM.e)(e.id,i);return 200===a.status?(n(!0),!0):(console.log("Failed to change subscription back",JSON.stringify(a.data)),!1)},[d,c]=(0,s.useState)(!1),p=async t=>{t.preventDefault(),a(!0);let s=await o(e);l.invalidateQueries({queryKey:["invoices"]}),l.invalidateQueries({queryKey:["subscriptions"]}),a(!1),s?(c(!1),i()):c(!0)};return(0,t.jsxs)(eI.G,{children:[(0,t.jsxs)(eI.e,{children:[(0,t.jsx)(eI.a,{children:"Unenroll from Sustainable Refills"}),d&&(0,t.jsx)(eI.Q,{children:(0,t.jsx)(u.f,{message:"Error—Unable to unenroll from SRP. Please try again later",isSuccess:!1,maxWidth:"100%",messageType:"error"})})]}),(0,t.jsx)(eI.z,{children:(0,t.jsx)(eI._,{children:"Are you sure you no longer want to receive refills in bulk? You will no longer receive a discount on future shipments."})}),(0,t.jsxs)(eI.y,{children:[(0,t.jsx)(eN.f,{onClick:p,"data-testid":"unenroll-from-srp-submit",children:"Unenroll"}),(0,t.jsx)(eI.g,{onClick:i,children:"Nevermind, I’ll Keep My Sustainable Refill Plan"})]})]})};var e6=e.i(433950);let e4=(0,i.U)(er).withConfig({displayName:"sub-refill-plan__OuterDiv",componentId:"sc-3ad5cbdd-0"})`
  flex-direction: column;
  color: ${e=>en(e)};
  height: ${e=>e.isSRPEnabled?"176px":"auto"};
`,e8=(0,i.U)(el).withConfig({displayName:"sub-refill-plan__CellTitle",componentId:"sc-3ad5cbdd-1"})`
  color: ${e=>en(e)};
`,e7=(0,i.U)(eo).withConfig({displayName:"sub-refill-plan__ValueDiv",componentId:"sc-3ad5cbdd-2"})`
  margin-bottom: auto;
  color: ${e=>en(e)};
`,e5=({sub:e,isInSRP:i,productPlanDetail:a,isSRPEnabled:n,isEligibleForSRP:l,active:o})=>{let[d,c]=(0,s.useState)(!1),[u,p]=(0,s.useState)(null),h=()=>{d?document.body.style.overflow="auto":document.body.style.overflow="hidden",c(!d)},m=(0,Q.useRouter)(),g=async()=>{(0,_.t)("SRPAccountButton","Subscription",{subscriptionId:e.id}),m.push(`/account/subscriptions/${e.id}/srp`)},x=(0,e6.a)(e.renewalPreview);return(0,t.jsxs)(e4,{active:o,isDelayed:e.isDelayed,isSRPEnabled:n,children:[(0,t.jsx)(e8,{active:o,children:"Plan Summary"}),(0,t.jsxs)(e7,{active:o,children:[o&&x&&(0,t.jsx)(H.f,{text:x,theme:{padding:"4px 12px;",margin:"0;"}}),(0,t.jsxs)(ec,{active:o,children:["Refills ",a?.termLengthDesc]})]}),o&&n&&(i||l)&&(0,t.jsx)("div",{className:"row",children:(0,t.jsx)("div",{className:"td",children:!u&&i&&(0,t.jsx)(ed,{"data-testid":"unenroll-from-savings",onClick:h,children:(0,t.jsx)(ec,{active:o,children:r.default.srp_unenroll_cta})})||(0,t.jsx)("button",{className:"button","data-testid":"srp-enroll-link",onClick:g,style:{color:"white",height:"36px",minWidth:"188px"},type:"button",children:r.default.srp_enroll_cta2})})})||(0,t.jsx)("div",{}),(0,t.jsx)(es.f,{show:d,onClose:h,children:s=>(0,t.jsx)(e2,{subscription:e,onClose:h,setShowSpinner:s,setUpdatedSubSRP:p})})]})},e9=e=>{let{sub:s,active:i,isSRPEnabled:a,reactivationEnabled:n,setResultMessage:r,setResultMessageSuccess:l,setShowResultMessage:o,setResultMessageType:d,mostRecentInvoice:u,isFirst:p,rescheduleID:h,shipAsap:m,user:g,editingDisabled:x,isNYUser:f}=e,{featureFlags:y}=(0,c.X)(),b=!i&&(0,ee.r)(s.shippingAddress.country),C=(0,X.R)(s),w=(0,X.a)(s,y.srpCobioticsEnabled),{currentPeriodEndsAt:v}=s,{shippingAddress:j}=s,_=s.mostRecentInvoice,S=_?.payment_state==="failed"||"failed"===s.state,N=(0,e6.h)(s.planCode),I=!s.isDelayed&&!x;return(0,t.jsxs)(eu,{mostRecentInvoice:u,isFirst:p,children:[(0,t.jsx)(eS,{sub:s,dateState:new Date(v),formatDate:e=>{let t;if("string"==typeof e)t=e.split("T")[0];else{if(isNaN(e.getTime()))return"N/A";t=e.toISOString().split("T")[0]}if(!/^\d{4}-\d{2}-\d{2}$/.test(t)){let t=new Date(e);return isNaN(t.getTime())?"N/A":t.toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})}let[s,i,a]=t.split("-").map(Number);return new Date(s,i-1,a).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})},editable:!b&&I,productPlanDetail:N,active:i&&!S,reactivationEnabled:n,setResultMessage:r,setResultMessageSuccess:l,setShowResultMessage:o,setResultMessageType:d,mostRecentInvoice:u,isFirst:p,rescheduleID:h,shipAsap:m,user:g,paymentFailed:S,isNYUser:f}),(0,t.jsx)(eF,{sub:s,editable:I,active:i&&!S,setResultMessage:r,setResultMessageSuccess:l,setShowResultMessage:o}),(0,t.jsx)(e3,{sub:s,address:j,editable:I,active:i&&!S,setResultMessage:r,setResultMessageSuccess:l,setShowResultMessage:o}),(0,t.jsx)(e5,{sub:s,productPlanDetail:N,active:i&&!S,isInSRP:C,isSRPEnabled:!!I&&a,isEligibleForSRP:w})]})};var te=e.i(401856);let tt=()=>(0,t.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none","aria-hidden":!0,children:(0,t.jsx)("path",{d:"M13.8002 4.53345V11.4668C13.8002 11.7557 13.7058 11.9946 13.5169 12.1834C13.328 12.3723 13.0891 12.4668 12.8002 12.4668H3.2002C2.91131 12.4668 2.67242 12.3723 2.48353 12.1834C2.29464 11.9946 2.2002 11.7557 2.2002 11.4668V4.53345C2.2002 4.24456 2.29464 4.00567 2.48353 3.81678C2.67242 3.62789 2.91131 3.53345 3.2002 3.53345H12.8002C13.0891 3.53345 13.328 3.62789 13.5169 3.81678C13.7058 4.00567 13.8002 4.24456 13.8002 4.53345ZM2.66686 6.03345H13.3335V4.53345C13.3335 4.40011 13.278 4.27789 13.1669 4.16678C13.0557 4.05567 12.9335 4.00011 12.8002 4.00011H3.2002C3.06686 4.00011 2.94464 4.05567 2.83353 4.16678C2.72242 4.27789 2.66686 4.40011 2.66686 4.53345V6.03345ZM2.66686 7.30011V11.4668C2.66686 11.6001 2.72242 11.7223 2.83353 11.8334C2.94464 11.9446 3.06686 12.0001 3.2002 12.0001H12.8002C12.9335 12.0001 13.0557 11.9446 13.1669 11.8334C13.278 11.7223 13.3335 11.6001 13.3335 11.4668V7.30011H2.66686Z",fill:"currentColor"})}),ts=()=>(0,t.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none","aria-hidden":!0,children:(0,t.jsx)("path",{d:"M7.7667 13.2001V8.13345L3.33337 5.56678V10.3334C3.33337 10.4223 3.35559 10.5057 3.40003 10.5834C3.44448 10.6612 3.51114 10.7279 3.60003 10.7834L7.7667 13.2001ZM8.23337 13.2001L12.4 10.7834C12.4889 10.7279 12.5556 10.6612 12.6 10.5834C12.6445 10.5057 12.6667 10.4223 12.6667 10.3334V5.56678L8.23337 8.13345V13.2001ZM7.50003 13.5834L3.3667 11.2001C3.21114 11.1112 3.08892 10.989 3.00003 10.8334C2.91114 10.6779 2.8667 10.5112 2.8667 10.3334V5.66678C2.8667 5.489 2.91114 5.32234 3.00003 5.16678C3.08892 5.01123 3.21114 4.889 3.3667 4.80011L7.50003 2.41678C7.65559 2.32789 7.82226 2.28345 8.00003 2.28345C8.17781 2.28345 8.34448 2.32789 8.50003 2.41678L12.6334 4.80011C12.7889 4.889 12.9111 5.01123 13 5.16678C13.0889 5.32234 13.1334 5.489 13.1334 5.66678V10.3334C13.1334 10.5112 13.0889 10.6779 13 10.8334C12.9111 10.989 12.7889 11.1112 12.6334 11.2001L8.50003 13.5834C8.34448 13.6723 8.17781 13.7168 8.00003 13.7168C7.82226 13.7168 7.65559 13.6723 7.50003 13.5834ZM10.4167 6.33345L12.3834 5.20011L8.2667 2.81678C8.17781 2.76123 8.08892 2.73345 8.00003 2.73345C7.91114 2.73345 7.82226 2.76123 7.73337 2.81678L6.05003 3.78345L10.4167 6.33345ZM8.00003 7.73345L9.95003 6.60011L5.5667 4.06678L3.6167 5.20011L8.00003 7.73345Z",fill:"currentColor"})}),ti=()=>(0,t.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none","aria-hidden":!0,children:(0,t.jsx)("path",{d:"M3.72935 12.5668C3.2653 12.5668 2.87216 12.4047 2.54994 12.0807C2.22771 11.7566 2.0666 11.3631 2.0666 10.9001H1.2666V4.53345C1.2666 4.24456 1.36105 4.00567 1.54993 3.81678C1.73882 3.62789 1.97771 3.53345 2.2666 3.53345H10.9333V5.86678H12.3333L14.7333 9.10011V10.9001H13.7333C13.7333 11.3631 13.5709 11.7566 13.246 12.0807C12.9212 12.4047 12.5267 12.5668 12.0627 12.5668C11.5986 12.5668 11.2055 12.4047 10.8833 12.0807C10.561 11.7566 10.3999 11.3631 10.3999 10.9001H5.39994C5.39994 11.3668 5.23752 11.7612 4.91269 12.0834C4.58784 12.4057 4.1934 12.5668 3.72935 12.5668ZM3.73327 12.1001C4.0666 12.1001 4.34994 11.9834 4.58327 11.7501C4.8166 11.5168 4.93327 11.2334 4.93327 10.9001C4.93327 10.5668 4.8166 10.2834 4.58327 10.0501C4.34994 9.81678 4.0666 9.70011 3.73327 9.70011C3.39994 9.70011 3.1166 9.81678 2.88327 10.0501C2.64994 10.2834 2.53327 10.5668 2.53327 10.9001C2.53327 11.2334 2.64994 11.5168 2.88327 11.7501C3.1166 11.9834 3.39994 12.1001 3.73327 12.1001ZM1.73327 10.4334H2.13327C2.19994 10.1112 2.38605 9.83067 2.6916 9.59178C2.99716 9.35289 3.34438 9.23345 3.73327 9.23345C4.09994 9.23345 4.4416 9.35011 4.75827 9.58345C5.07494 9.81678 5.2666 10.1001 5.33327 10.4334H10.4666V4.00011H2.2666C2.13327 4.00011 2.01105 4.05567 1.89994 4.16678C1.78882 4.27789 1.73327 4.40011 1.73327 4.53345V10.4334ZM12.0666 12.1001C12.3999 12.1001 12.6833 11.9834 12.9166 11.7501C13.1499 11.5168 13.2666 11.2334 13.2666 10.9001C13.2666 10.5668 13.1499 10.2834 12.9166 10.0501C12.6833 9.81678 12.3999 9.70011 12.0666 9.70011C11.7333 9.70011 11.4499 9.81678 11.2166 10.0501C10.9833 10.2834 10.8666 10.5668 10.8666 10.9001C10.8666 11.2334 10.9833 11.5168 11.2166 11.7501C11.4499 11.9834 11.7333 12.1001 12.0666 12.1001ZM10.9333 9.10011H14.1666L12.0666 6.33345H10.9333V9.10011Z",fill:"currentColor"})}),ta={month:"short",day:"2-digit",year:"numeric"},tn=i.U.div.withConfig({displayName:"MostRecentOrder__Container",componentId:"sc-a4132e87-0"})`
  ${te.u}
  display: flex;
  align-items: center;
  gap: var(--spacing-24);
  height: 48px;
  margin-top: var(--spacing-32);
  padding: 12px;
  color: var(--text-inverse-primary);
  background-color: var(--fill-neutral-light);
  border: 1px solid var(--outline-neutral);
  border-bottom-width: 0;
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  white-space: nowrap;
`,tr=i.U.div.withConfig({displayName:"MostRecentOrder__StatusPill",componentId:"sc-a4132e87-1"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  max-height: 24px;
  padding: var(--spacing-4) var(--spacing-8);
  background: var(--fill-brand);
  border: 1px solid var(--outline-neutral);
  border-radius: var(--radius-full);

  svg {
    width: 24px;
    height: 24px;
    color: var(--fill-primary);
  }
`,tl=i.U.span.withConfig({displayName:"MostRecentOrder__StatusDate",componentId:"sc-a4132e87-2"})`
  ${te.N}
`,to=i.U.a.withConfig({displayName:"MostRecentOrder__ViewOrder",componentId:"sc-a4132e87-3"})`
  margin-left: auto;
  color: var(--text-primary);
  text-decoration: underline;

  &:hover {
    color: var(--text-inverse-primary);
  }
`,td=({orderNumber:e,lastOrder:s})=>{let i=s&&(s.deliveredAt?{label:"Delivered",Icon:ts,date:s.deliveredAt}:s.shippedAt?{label:"Shipped",Icon:ti,date:s.shippedAt}:s.orderDate?{label:"Billed",Icon:tt,date:s.orderDate}:null);if(!i)return null;let{label:a,Icon:n,date:r}=i;return(0,t.jsxs)(tn,{children:[(0,t.jsxs)(tr,{children:[(0,t.jsx)(n,{}),a,(0,t.jsx)(tl,{children:new Date(r).toLocaleDateString("en-US",ta)})]}),(0,t.jsx)(et.default,{href:{pathname:"/account/orders",query:{orderNumber:e}},passHref:!0,legacyBehavior:!0,children:(0,t.jsx)(to,{children:"View Order"})})]})},tc=({subscriptions:e,active:s,isSRPEnabled:i,reactivationEnabled:a=!0,setResultMessage:n,setResultMessageSuccess:r,setShowResultMessage:l,setResultMessageType:o,rescheduleID:d,shipAsap:c,user:u,editingDisabled:p,isNYUser:h})=>(0,t.jsx)(t.Fragment,{children:e.map((e,m)=>(0,t.jsxs)(t.Fragment,{children:[e.mostRecentInvoice&&"paid"==e.mostRecentInvoice.payment_state&&(0,t.jsx)(td,{orderNumber:e.mostRecentInvoice.invoice_number,lastOrder:e.lastOrder}),(0,t.jsx)(e9,{sub:e,active:s,isSRPEnabled:i,reactivationEnabled:a,setResultMessage:n,setResultMessageSuccess:r,setResultMessageType:o,setShowResultMessage:l,mostRecentInvoice:e.mostRecentInvoice,isFirst:0===m,rescheduleID:d,shipAsap:c,user:u,editingDisabled:p,isNYUser:h},e.id)]}))});var tu=e.i(766033),tp=e.i(127195),th=e.i(282295),tm=e.i(687653),tg=e.i(447096),tx=e.i(917968),tf=e.i(885197);let ty=e=>{let t=(e.shippingAddress?.region??null)?.trim().toUpperCase();return"NY"===t||"NEW YORK"===t},tb={page_type:"account",page_class:"page-account",page_name:"Subscriptions",page_title:"Subscriptions",page_description:r.default.page_desc},tC=i.U.h1.withConfig({displayName:"subscriptions__SubscritionTitle",componentId:"sc-dc8aae7a-0"})`
  ${a.pt}
  @media ${n.L} {
    margin-bottom: 8px;
  }
`,tw=i.U.div.withConfig({displayName:"subscriptions__TitleContainer",componentId:"sc-dc8aae7a-1"})`
  display: flex;
  margin-top: 32px;
  flex-direction: column;

  @media ${n.I} {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`,tv=i.U.section.withConfig({displayName:"subscriptions__SubscriptionsSection",componentId:"sc-dc8aae7a-2"})`
  margin-bottom: 64px;
`,tj=i.U.div.withConfig({displayName:"subscriptions__EmptySubscriptions",componentId:"sc-dc8aae7a-3"})`
  margin: 32px 0;
`,t_=({user:e,subscriptions:i})=>{let a;i=i||[];let{featureFlags:n}=(0,c.X)(),{data:l}=(0,th.f)(),[o,d]=(0,s.useState)(!1),[p,h]=(0,s.useState)(""),[m,g]=(0,s.useState)("success"),[x,f]=(0,s.useState)(!1),y=(0,Q.useRouter)().query,b=(0,Q.useRouter)(),C=y.hasOwnProperty("reschedule"),w=y.hasOwnProperty("shipNow"),v=null,j=new Date(Date.now()-12096e5),_=l?.filter(e=>new Date(e.closedAt)>=j)?.sort((e,t)=>{let s=new Date(e.closedAt).getTime();return new Date(t.closedAt).getTime()-s})||[],S=i.filter(e=>!!(0,J.l)(e)&&(e.mostRecentInvoice=_.find(t=>t.orders.length>0&&t.orders[0].user_subscription_id===e.id),!0)),N=S.filter(ty),I=i.filter(e=>!(0,J.l)(e)).sort((e,t)=>("failed"!==e.state)-("failed"!==t.state));if(C){let e=y.reschedule;v=e&&""!==e?e:i&&0!==i.length?S.reduce((e,t)=>{let s=new Date(e.currentPeriodEndsAt);return new Date(t.currentPeriodEndsAt)<s?t:e}).id:null}let U=(0,X.n)(S,n.srpCobioticsEnabled),R=i.some(e=>(0,X.J)(e,n.srpCobioticsEnabled)),{count:$,gatewayTypes:D}=i?(0,tg.f)(i):{count:0,gatewayTypes:[]},M=1===$&&"recurly"===D[0].toLowerCase()&&i.some(e=>(0,J.l)(e));return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(tv,{className:"s-account-subscriptions",children:[(0,t.jsxs)(tw,{children:[(0,t.jsx)(tC,{children:r.default.subscriptions}),e&&e.account&&parseFloat(e.account.total_credits)>0&&(0,t.jsx)(H.f,{className:"credit-pill",text:`${(a=e.account.total_credits,`$${Math.abs(parseFloat(a)).toFixed(2)}`)} credit off your next order`,theme:{padding:"8px 32px;",margin:"0;"}})]}),!M&&R&&(0,t.jsx)(tf.f,{analyticsLocation:"Account Dashboard",mediaPlaybackId:"VxsES8YF1XaX5XEzhJCVZETmBs5V1LI6yyLn1hLG70000"}),M&&(0,t.jsx)(tm.f,{maxWidth:"100%",message:"Please update your payment information through the payment portal.",onClick:()=>{M&&b.push("/account#billing")}}),0===i.length&&(0,t.jsx)(tj,{className:"no-subscriptions",children:r.default.no_subscription_title}),o&&(0,t.jsx)(u.f,{message:p,isSuccess:x,maxWidth:"100%",messageType:m}),i.length>0&&(0,t.jsxs)(t.Fragment,{children:[S.length>0&&(0,t.jsx)(tc,{active:!0,user:e,rescheduleID:Number(v),shipAsap:w,reactivationEnabled:!1,subscriptions:S,isSRPEnabled:U,setResultMessage:h,setResultMessageSuccess:f,setShowResultMessage:d,setResultMessageType:g,editingDisabled:M,isNYUser:N.length>0}),I.length>0&&(0,t.jsx)(tc,{active:!1,reactivationEnabled:!0,subscriptions:I,isSRPEnabled:U,setResultMessage:h,setResultMessageSuccess:f,setShowResultMessage:d,setResultMessageType:g,user:e,editingDisabled:M})]})]}),!M&&(0,t.jsx)(O,{redirectToCart:!0,location:"Account Dashboard"})]})},tS=(0,l.f)(e=>{let{userState:i}=(0,s.useContext)(d.q),{data:a,isPending:n}=(0,o.X)(),{questions:r,messages:l}=e,[c,u]=(0,s.useState)(l);return(0,s.useEffect)(()=>{if(!n){if(0===a.length)return;let e=a.map(e=>e.planCode.toLowerCase());u(((e,t,s=e.length)=>{let i=e.filter(e=>e.fields.tags.includes("override")).slice(0,s);if(i.length<s){let a=e.filter(e=>!e.fields.tags.includes("override")&&e.fields.tags.some(e=>t==e.toLowerCase()));if((i=i.concat(a.slice(0,s-i.length))).length<s){let t=e.filter(e=>!i.includes(e));i=i.concat(t.slice(0,s-i.length))}}return i})(l,(0,tp.f)(e),1))}},[a,l]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(tx.default,{}),(0,t.jsx)(tu.f,{pageData:tb,questions:r,adjustMainPadding:!0,children:n?(0,t.jsx)(p.f,{withContainer:!1}):(0,t.jsxs)(t.Fragment,{children:[l.length?(0,t.jsx)(W,{messages:c,subscriptions:a}):null,(0,t.jsx)(t_,{user:i,subscriptions:a})]})})]})});e.s(["__N_SSG",0,!0,"default",0,tS],454544)}]);

//# debugId=e74a1bdb-9293-a516-4fc9-600dcbbc78f8
//# sourceMappingURL=1e26iunzq6zy8.js.map