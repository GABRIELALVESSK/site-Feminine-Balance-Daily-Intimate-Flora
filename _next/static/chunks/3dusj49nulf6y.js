;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="fba55573-831c-b5b3-4d7e-e1d841e4a3de")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,3527,190431,976045,633819,453211,824789,910654,714863,728858,e=>{"use strict";var i=e.i(391398),t=e.i(191788),n=e.i(710760),r=e.i(720549),o=e.i(816416),a=e.i(341949),s=e.i(760814);let l=s.U.div.withConfig({displayName:"modal-with-button__ModalWithButtonContainer",componentId:"sc-ea47e05a-0"})`
  z-index: 1000;
  position: fixed;
  background: rgba(0, 0, 0, 0.55);
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
`,d=s.U.div.withConfig({displayName:"modal-with-button__ModalWithButtonWrapper",componentId:"sc-ea47e05a-1"})`
  background-color: rgb(255, 255, 255);
  border-radius: 8px;
  margin: 0;
  max-width: 85%;
  position: absolute;
  top: 50%;
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
  text-align: center;
  padding: 0px 24px 24px 24px;
  animation: popup 0.5s;

  .close {
    position: absolute;
    right: 0;
    top: 0;
    transform: scale(0.75);
    margin: 16px;
    cursor: pointer;
  }

  @media ${a.o} {
    max-width: 645px;
  }
`,c=s.U.h1.withConfig({displayName:"modal-with-button__ModalHeader",componentId:"sc-ea47e05a-2"})`
  display: flex;
  align-items: center;
  flex-direction: row;
  padding: 24px 0;
  justify-content: space-between;
  border-bottom: 1px solid var(--outline-neutral);
`,p=s.U.div.withConfig({displayName:"modal-with-button__ModalSubtext",componentId:"sc-ea47e05a-3"})`
  margin: 24px 0;
`,m=s.U.div.withConfig({displayName:"modal-with-button__ButtonWrapper",componentId:"sc-ea47e05a-4"})`
  display: flex;
  flex-direction: column;
  margin: auto;
`,u=({isActive:e,header:t,subtext:a,buttonText:s,onButtonClick:u,handleCloseModal:g})=>e&&(0,i.jsx)(l,{onClick:g,children:(0,i.jsxs)(d,{onClick:e=>e.stopPropagation(),children:[(0,i.jsxs)(c,{children:[t," ",(0,i.jsx)("div",{role:"button",style:{transform:"scale(0.75)"},tabIndex:0,"aria-labelledby":"close-modal-button",onClick:g,onKeyDown:g,dangerouslySetInnerHTML:(0,o.f)(n.default.exit)})]}),(0,i.jsx)(p,{children:a}),(0,i.jsx)(m,{children:(0,i.jsx)(r.f,{onClick:u,children:s})})]})});var g=e.i(74706),h=e.i(908178),f=e.i(869436);let x={MX:{name:"Mexico",currency:"Mexican Pesos"},CA:{name:"Canada",currency:"Canadian Dollars"},SG:{name:"Singapore",currency:"Singaporean Dollars"},AU:{name:"Australia",currency:"Australian Dollars"},GB:{name:"United Kingdom",currency:"British Pounds"},IT:{name:"Italy",currency:"Euros"},FR:{name:"France",currency:"Euros"},DE:{name:"Germany",currency:"Euros"},ES:{name:"Spain",currency:"Euros"},AT:{name:"Austria",currency:"Euros"},NL:{name:"Netherlands",currency:"Euros"},BE:{name:"Belgium",currency:"Euros"},CY:{name:"Cyprus",currency:"Euros"},LV:{name:"Latvia",currency:"Euros"},LT:{name:"Lithuania",currency:"Euros"},IE:{name:"Ireland",currency:"Euros"},PT:{name:"Portugal",currency:"Euros"},SI:{name:"Slovenia",currency:"Euros"},SK:{name:"Slovakia",currency:"Euros"},MT:{name:"Malta",currency:"Euros"},GR:{name:"Greece",currency:"Euros"},FI:{name:"Finland",currency:"Euros"},EE:{name:"Estonia",currency:"Euros"},LU:{name:"Luxembourg",currency:"Euros"}};var y=e.i(41158);let b=s.U.div.withConfig({displayName:"international-currency-modal__Header",componentId:"sc-d630151a-0"})`
  font-size: 18px;
  font-weight: 500;
  line-height: 24px;
`,v=s.U.div.withConfig({displayName:"international-currency-modal__SubtextHeader",componentId:"sc-d630151a-1"})`
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 32px;
  text-align: left;
`,w=s.U.ul.withConfig({displayName:"international-currency-modal__SubtextList",componentId:"sc-d630151a-2"})`
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  text-align: left;
  list-style-type: disc;
  padding-left: 20px;
  margin-top: 16px;
  li::marker {
    color: var(--text-secondary);
  }
`,_=()=>{let{countryCode:e}=(0,t.useContext)(h.U),n=x[e],r=n?.name||"a country outside the US",o=n?.currency||"local currency";return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(v,{children:["You're shopping in ",r]}),(0,i.jsxs)(w,{children:[(0,i.jsxs)("li",{children:[(0,i.jsx)(y.default,{href:"/entire-world",children:"International flat-rate"})," shipping"]}),(0,i.jsxs)("li",{children:["Prices shown in ",o]}),(0,i.jsx)("li",{children:"Final charges will be processed in USD"})]})]})};e.s(["f",0,({location:e})=>{let{countryCode:n}=(0,t.useContext)(h.U),{experimentFlags:r}=(0,g.X)(),o=r[g.l.DisplayInternationalCurrency],[a,s]=(0,t.useState)(o),[l,d]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{d(!0)},[]),(0,t.useEffect)(()=>{o&&s(!0)},[o]),(0,i.jsx)(u,{isActive:a&&l,header:(0,i.jsx)(b,{children:"Welcome to Seed"}),subtext:(0,i.jsx)(_,{}),buttonText:"Continue Shopping",onButtonClick:()=>{s(!1),(0,f.t)("International Currency modal continue shopping button",e,{countryCode:n})},handleCloseModal:()=>s(!1)})}],3527);var j=e.i(546421),C=e.i(855938),I=e.i(833874),U=e.i(652914),N=e.i(115669),k=e.i(963738),S=e.i(68939),$=e.i(401856),T=e.i(233267);let B=(0,s.U)(T.f).withConfig({displayName:"upsell-item__UpsellAddToCart",componentId:"sc-2ec486a4-0"})`
  appearance: none;
  margin-left: auto;
  border: 1px solid var(--outline-primary);
  border-radius: 50px;
  padding: 11px 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 32px;
  color: var(--text-primary);
  gap: var(--spacing--base, 8px);
  background: transparent;
  cursor: pointer;
`,P=s.U.div.withConfig({displayName:"upsell-item__Upsell",componentId:"sc-2ec486a4-1"})`
  margin-top: 1.5rem;
  border-radius: 1rem;
  padding: 0.5rem;
  display: flex;
  gap: 0.75rem;
  align-items: center;
  background-color: var(--fill-secondary);
  overflow: hidden;
`,L=s.U.p.withConfig({displayName:"upsell-item__UpsellTitle",componentId:"sc-2ec486a4-2"})`
  margin-bottom: var(--spacing-4);
  ${$.w};
`,D=s.U.img.withConfig({displayName:"upsell-item__UpsellImage",componentId:"sc-2ec486a4-3"})`
  display: block;
  width: 7rem;
  height: 7rem;
  object-fit: cover;
`,z=s.U.div.withConfig({displayName:"upsell-item__UpsellPriceWrapper",componentId:"sc-2ec486a4-4"})`
  display: flex;
  align-items: center;

  .sale-price {
    color: var(--text-secondary);
    text-decoration: line-through;
  }
`,E=s.U.div.withConfig({displayName:"upsell-item__UpsellContent",componentId:"sc-2ec486a4-5"})`
  ${$.N};
  margin-bottom: 0.25rem;
`,M=({product:e})=>{let{userCart:n,openCart:r}=(0,t.useContext)(C.$),{getProduct:o,currencyCode:a}=(0,t.useContext)(I.R),{cartContains:s}=n,l=n.upsellItems.filter(i=>i.code!==e.code)[0],d=l?o(l.productSku):null;if(!d?.shopifyData||s(d.productSku))return null;let c=parseFloat(e.shopifyData.price.amount),p=parseFloat(d.shopifyData.price.amount),m=c+p,u=Number((0,k.M)(c,S.O))+Number((0,k.M)(p,S.O));return(0,i.jsxs)(P,{children:[(0,i.jsx)(D,{src:"/sustain_welcome_kit.jpg",alt:"Feminine Balance® On-The-Go Pouch",loading:"lazy"}),(0,i.jsxs)("div",{children:[(0,i.jsx)(L,{children:"Bundle + Save 25%"}),(0,i.jsxs)(E,{children:["Add Feminine Balance® On-The-Go Pouch to your routine and save on your first order."]}),(0,i.jsx)("div",{children:(0,i.jsxs)(z,{children:[(0,i.jsxs)(U.Y,{children:[(0,i.jsx)("span",{children:(0,N.i)(u,a)}),(0,i.jsx)("span",{className:"sale-price",children:(0,N.i)(m,a)})]}),(0,i.jsx)(B,{href:`/cart?cart=${e.productSku},${d.productSku}`,onClick:i=>{i.preventDefault(),(0,f.t)("Cross Sell",window.location.pathname,{}),r({skus:[e.productSku,d.productSku]})},children:"Add"})]})})]})]})};var O=e.i(78381),A=e.i(820874),H=e.i(740098),R=e.i(127498);let F=s.U.div.withConfig({displayName:"product-price__PriceWrapper",componentId:"sc-448d36af-0"})`
  margin-top: var(--spacing-16);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-8);
`,W=s.U.div.withConfig({displayName:"product-price__Prices",componentId:"sc-448d36af-1"})`
  display: flex;
  align-items: center;
  flex-direction: row;
  gap: var(--spacing-8);
`,Y=s.U.p.withConfig({displayName:"product-price__Price",componentId:"sc-448d36af-2"})`
  ${$.v};
  color: var(--fill-brand);
`,V=s.U.p.withConfig({displayName:"product-price__DiscountPrice",componentId:"sc-448d36af-3"})`
  ${$.v};
  color: var(--color-neutral-faded-green-60);
  text-decoration-line: line-through;
`,G=s.U.span.withConfig({displayName:"product-price__Tag",componentId:"sc-448d36af-4"})`
  border-radius: var(--radius-full);
  padding: var(--spacing-4) var(--spacing-8);
  color: var(--fill-brand);
  background-color: var(--guidance-primary);
  ${$.u};
`,X=s.U.p.withConfig({displayName:"product-price__Guarantee",componentId:"sc-448d36af-5"})`
  ${$.N};
`,q=s.U.p.withConfig({displayName:"product-price__IntroPricing",componentId:"sc-448d36af-6"})`
  ${$.N};
  opacity: 0.5;
  margin-top: var(--spacing-16);
  text-align: center;
`,K=e=>{let i=(0,A.f)(e);return{price:parseFloat(i),fullPrice:parseFloat(e?.shopifyData?.compareAtPrice?.amount??i??e?.fullPrice)}},J=({selectedProduct:e,bundleProduct:i,promoCode:t,salePriceOverride:n,currencyCode:r})=>{let o=K(e),a=i?K(i):null,s=a?a.fullPrice:0,l=a?Number((0,k.M)(o.price,S.O))+Number((0,k.M)(a.price,S.O)):o.price,d=o.fullPrice+s,{price:c,discountTag:p}=(0,H.f)(t,l,r);return{price:p||i||null==n?c:parseFloat(n),fullPrice:d,bundledPrice:l,discountTag:p}},Q=({selectedProduct:e,bundleProduct:n,promoCode:r,salePriceOverride:o=null})=>{let{currencyCode:a}=(0,t.useContext)(I.R),{price:s,bundledPrice:l,discountTag:d}=J({selectedProduct:e,bundleProduct:n,promoCode:r,salePriceOverride:o,currencyCode:a}),c=d?(0,R.G)(r):null;return c?(0,i.jsx)(q,{"data-testid":"hero-intro-pricing",children:`${(0,N.o)(s,a)}/mo for your first ${c} orders, then ${(0,N.i)(l,a)}/mo.`}):null},Z=({selectedProduct:e,bundleProduct:n,tag:r=null,promoCode:o,salePriceOverride:a=null,guaranteeHtml:s=O.default.pdp_guarantee_v2})=>{let{currencyCode:l}=(0,t.useContext)(I.R),{price:d,fullPrice:c,discountTag:p}=J({selectedProduct:e,bundleProduct:n,promoCode:o,salePriceOverride:a,currencyCode:l}),m=c!==d;return(0,i.jsxs)(F,{children:[m&&(r||n||p)&&(0,i.jsx)(G,{"data-testid":"hero-coupon-box",children:p||(n?"Bundle + Save 25%":r)}),(0,i.jsxs)(W,{children:[(0,i.jsx)(Y,{"data-testid":m?"hero-new-price":"hero-price",children:(0,N.i)(d,l)}),m&&(0,i.jsx)(V,{"data-testid":"hero-old-price",children:(0,N.i)(c,l)}),!m&&r&&(0,i.jsx)(G,{children:r})]}),(0,i.jsx)(X,{dangerouslySetInnerHTML:{__html:s}})]})};var ee=e.i(417532),ei=e.i(964717),et=e.i(312895);let en=s.m`
  font: inherit;
  letter-spacing: inherit;
`,er=s.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-528d5dd7-0"})`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: var(--spacing-24) 0;
  border-radius: var(--radius-xl);
  background-color: var(--fill-tertiary);
`,eo=s.U.div.withConfig({displayName:"styles__ToggleRow",componentId:"sc-528d5dd7-1"})`
  display: flex;
  justify-content: center;
  padding: var(--spacing-8);
`,ea=s.U.div.withConfig({displayName:"styles__Toggle",componentId:"sc-528d5dd7-2"})`
  display: flex;
  padding: var(--spacing-4);
  border-radius: var(--radius-full);
  background-color: var(--color-primary-seed-green-10);
`,es=s.U.button.withConfig({displayName:"styles__ToggleButton",componentId:"sc-528d5dd7-3"})`
  ${$._};
  position: relative;
  padding: var(--spacing-4) var(--spacing-16);
  border: 0;
  border-radius: var(--radius-full);
  background-color: ${({$selected:e})=>e?"var(--fill-primary)":"transparent"};
  color: var(--text-primary);
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  /* Extends the hit area to 44px tall without changing the pill */
  &::before {
    content: '';
    position: absolute;
    inset: calc(-1 * var(--spacing-8)) 0;
  }

  &:hover {
    opacity: var(--hover);
  }

  &:active {
    opacity: var(--active);
  }

  &:focus-visible {
    opacity: var(--focused);
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: 2px;
  }
`,el=s.U.span.withConfig({displayName:"styles__Highlight",componentId:"sc-528d5dd7-4"})`
  ${en};
  background: linear-gradient(var(--guidance-primary), var(--guidance-primary))
    center / 100% ${({$tall:e})=>e?"75%":"65%"} no-repeat;
  padding: 0 2px;
  margin: ${({$tall:e})=>e?"0":"0 -2px"};
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
`,ed=s.U.div.withConfig({displayName:"styles__Details",componentId:"sc-528d5dd7-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  padding: 0 var(--spacing-8) var(--spacing-8);

  a {
    width: 100%;
  }
`,ec=s.U.div.withConfig({displayName:"styles__Content",componentId:"sc-528d5dd7-6"})`
  padding: var(--spacing-8) var(--spacing-16) 0;
`,ep=s.U.div.withConfig({displayName:"styles__PriceBlock",componentId:"sc-528d5dd7-7"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
`,em=s.U.div.withConfig({displayName:"styles__TitleRow",componentId:"sc-528d5dd7-8"})`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-8);
`,eu=s.U.p.withConfig({displayName:"styles__PlanTitle",componentId:"sc-528d5dd7-9"})`
  ${$.w};
  color: var(--text-primary);
`,eg=s.U.p.withConfig({displayName:"styles__PlanPrice",componentId:"sc-528d5dd7-10"})`
  ${$.w};
  color: var(--text-primary);
  white-space: nowrap;
`,eh=s.U.div.withConfig({displayName:"styles__Body",componentId:"sc-528d5dd7-11"})`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-8);
`,ef=s.U.p.withConfig({displayName:"styles__BodyText",componentId:"sc-528d5dd7-12"})`
  ${$.N};
  color: var(--text-primary);
`,ex=(0,s.U)(ef).withConfig({displayName:"styles__HighlightedBodyText",componentId:"sc-528d5dd7-13"})`
  margin-left: -2px;
`,ey=s.U.p.withConfig({displayName:"styles__BodyNote",componentId:"sc-528d5dd7-14"})`
  ${$.N};
  color: var(--text-secondary);
  white-space: nowrap;
`,eb=(0,s.U)(ey).withConfig({displayName:"styles__StrikePrice",componentId:"sc-528d5dd7-15"})`
  text-decoration-line: line-through;
`,ev=s.U.ul.withConfig({displayName:"styles__CheckList",componentId:"sc-528d5dd7-16"})`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0 0 var(--spacing-8) var(--spacing-16);
  list-style: none;
`,ew=s.U.li.withConfig({displayName:"styles__CheckListItem",componentId:"sc-528d5dd7-17"})`
  ${$.N};
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  color: var(--text-primary);

  svg {
    flex-shrink: 0;
  }

  > span {
    ${en};
  }
`,e_=`/cart?cart=${et.g.DAILY_SYNBIOTIC_ONE_TIME}`,ej=["Glass jar + travel vial welcome kit","Free US shipping","30-day risk-free guarantee","Pause or cancel anytime"],eC=(e,i)=>Math.floor((i-e)/i*100),eI=({firstOrderPrice:e,regularPrice:n,oneTimePrice:r,promoCode:o=null,subscriptionHref:a,onStartSubscription:s})=>{let{openCart:l}=(0,t.useContext)(C.$),{currencyCode:d}=(0,t.useContext)(I.R),[c,p]=(0,t.useState)("subscription"),m="subscription"===c,u=e=>{e!==c&&(p(e),(0,f.t)("one-time"===e?"Toggle - Buy Once":"Toggle - Subscription",window.location.pathname,{}))},g=(0,H.X)(o,d),h=!!o&&!!g,x=eC(e,r),y=eC(n,r),b=y>0?`${y}% off every order`:null,v=h&&b?[b,...ej]:ej;return(0,i.jsxs)(er,{children:[(0,i.jsx)(eo,{children:(0,i.jsxs)(ea,{role:"group","aria-label":"Choose a purchase option",children:[(0,i.jsx)(es,{type:"button",$selected:m,"aria-pressed":m,onClick:()=>u("subscription"),children:x>0?(0,i.jsxs)(i.Fragment,{children:["Subscribe + ",(0,i.jsx)(el,{children:`Save ${x}%`})]}):"Subscribe"}),(0,i.jsx)(es,{type:"button",$selected:!m,"aria-pressed":!m,onClick:()=>u("one-time"),children:"Buy Once"})]})}),(0,i.jsxs)(ed,{children:[(0,i.jsx)(ec,{children:(0,i.jsxs)(ep,{children:[(0,i.jsxs)(em,{children:[(0,i.jsx)(eu,{children:m?"Delivered Monthly":"Delivered Once"}),(0,i.jsx)(eg,{"data-testid":m?"otp-offer-subscription-price":"otp-offer-one-time-price",children:(0,N.i)(m?e:r,d)})]}),(()=>{if(!m)return(0,i.jsx)(eh,{children:(0,i.jsx)(ef,{children:"30-day supply"})});if(h){let e,t=(e=(0,R.G)(o))?`first ${e} months`:1===o.recurringCycleLimit?"first month":null;return(0,i.jsxs)(eh,{children:[(0,i.jsx)(ex,{children:(0,i.jsx)(el,{$tall:!0,children:`Extra ${g} off with ${o.code.toUpperCase()}`})}),t&&(0,i.jsx)(ey,{children:t})]})}return b?(0,i.jsxs)(eh,{children:[(0,i.jsx)(ex,{children:(0,i.jsx)(el,{$tall:!0,children:b})}),(0,i.jsx)(eb,{children:(0,N.i)(r,d)})]}):null})()]})}),(0,i.jsx)(ee.f,{href:m?a:e_,onClick:m?s:e=>{e.preventDefault(),(0,f.t)("Start Now - Buy Once",window.location.pathname,{}),l({skus:[et.g.DAILY_SYNBIOTIC_ONE_TIME]})},size:"md",children:"Start Now"}),m&&(0,i.jsx)(ev,{children:v.map(e=>(0,i.jsxs)(ew,{children:[(0,i.jsx)(ei.f,{name:"checkmark",size:"md"}),(0,i.jsx)("span",{children:e})]},e))})]})]})},eU=s.U.div.withConfig({displayName:"product-bundle-info__BundleInfoWrapper",componentId:"sc-815ac358-0"})`
  border-top: 1px solid #d2d8d0;
  padding: 1rem 0;
`,eN=s.U.ul.withConfig({displayName:"product-bundle-info__ULList",componentId:"sc-815ac358-1"})`
  padding-left: 1rem;
  list-style-type: disc;
  list-style-position: outside;
`,ek=s.U.li.withConfig({displayName:"product-bundle-info__ListItem",componentId:"sc-815ac358-2"})`
  margin-bottom: 0.5rem;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.16px;
`,eS=s.U.a.withConfig({displayName:"product-bundle-info__ClinicalLink",componentId:"sc-815ac358-3"})`
  margin-left: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  text-underline-offset: 0.5rem;
  font-size: 16px;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.04px;
`,e$=({selectedProduct:e,bundleProduct:t,bundleProducts:n})=>n?(0,i.jsxs)(eU,{children:[(0,i.jsxs)(eN,{children:[(0,i.jsxs)(ek,{children:[(0,i.jsxs)("b",{children:[e.name,":"]})," ",n.products[0]?.description]}),(0,i.jsxs)(ek,{children:[(0,i.jsxs)("b",{children:[t.name,":"]})," ",n.products[1]?.description]}),n.extraBulletPoint&&(0,i.jsx)(ek,{children:n.extraBulletPoint})]}),!!n.clinicalTrialsLink&&(0,i.jsxs)(eS,{href:n.clinicalTrialsLink,children:["See Clinical Evidence",(0,i.jsx)(ei.f,{name:"arrow-right",size:"md"})]})]}):null;var eT=e.i(324185),eB=e.i(835690),eP=e.i(885639),eL=e.i(468817);let eD=s.U.div.withConfig({displayName:"styles__RatingWrapper",componentId:"sc-befbb320-0"})`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  width: fit-content;
`,ez=s.U.span.withConfig({displayName:"styles__Average",componentId:"sc-befbb320-1"})`
  ${$.N}
  line-height: 1;
  color: var(--fill-brand);
  white-space: nowrap;
`,eE=s.U.span.withConfig({displayName:"styles__StarsRow",componentId:"sc-befbb320-2"})`
  display: inline-flex;
  align-items: center;
  gap: 2px;
`,eM=`
  line-height: 1;
  color: var(--fill-brand);
  text-decoration: underline;
  text-underline-offset: 2px;
  white-space: nowrap;
`,eO=s.U.span.withConfig({displayName:"styles__ReviewsText",componentId:"sc-befbb320-3"})`
  ${$.N}
  ${eM}
`,eA=s.U.a.withConfig({displayName:"styles__ReviewsLink",componentId:"sc-befbb320-4"})`
  ${$.N}
  ${eM}
  cursor: pointer;

  &:focus-visible {
    opacity: var(--focused);
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }
`,eH=({value:e,reviewCount:t,showAverage:n,reviewsHref:r,onClick:o})=>{let a,s,l,d,c,p=(s=Math.floor(a=Math.min(5,Math.max(0,e))),d=(l=a-s)>.5?s+1:s,c=l>0&&l<=.5,Array.from({length:5},(e,i)=>i<d?"full":i===d&&c?"half":"empty")),m=(Math.round(10*Math.min(5,Math.max(0,e)))/10).toString(),u=`Rated ${m} out of 5 stars from ${t} reviews`,g=`${t} Reviews`;return(0,i.jsxs)(eD,{children:[n&&(0,i.jsx)(ez,{"aria-hidden":!0,children:m}),(0,i.jsx)(eE,{role:"img","aria-label":u,children:p.map((e,t)=>(0,i.jsx)(eL.f,{fill:e},t))}),r?(0,i.jsx)(eA,{onClick:o,href:r,children:g}):(0,i.jsx)(eO,{"aria-hidden":!0,children:g})]})};var eR=e.i(290801),eF=e.i(782050),eW=e.i(558911);let eY=s.U.div.withConfig({displayName:"product-page-information__RatingContainer",componentId:"sc-c3625fe9-0"})`
  display: flex;
  align-items: center;

  @media ${a.o} {
    padding-top: 16px;
  }
  padding-bottom: 16px;

  img {
    margin-right: 1rem;
    border-right: 1px solid var(--color-neutral-faded-green-20);
    padding-right: 1rem;
    max-height: 35px;
  }
`,eV=s.U.div.withConfig({displayName:"product-page-information__GuaranteeContainer",componentId:"sc-c3625fe9-1"})`
  margin: 1rem 0 1.5rem;
  text-align: center;
  font-size: 14px;
  opacity: 0.5;

  p + & {
    margin-top: var(--spacing-4);
  }
`,eG=s.U.div.withConfig({displayName:"product-page-information__ProductTitle",componentId:"sc-c3625fe9-2"})`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;

  h1 {
    font-size: 24px;
    font-weight: 350;
    line-height: 110%;
    letter-spacing: -0.64px;
  }

  @media ${a.o} {
    font-size: 32px;
  }
`,eX=(0,s.U)(eP.i).withConfig({displayName:"product-page-information__Srp0TitlePDP",componentId:"sc-c3625fe9-3"})`
  padding-left: 0;
  padding-right: 0;
`,eq=s.U.div.withConfig({displayName:"product-page-information__TitlePill",componentId:"sc-c3625fe9-4"})`
  display: flex;
  height: 27px;
  padding: 8px 8px 6px;
  justify-content: center;
  align-items: center;
  border-radius: 50px;
  border: 1.75px solid var(--fill-brand);

  ${({$isSmall:e})=>e?s.m`
          ${$.N};
          padding-bottom: 8px;
        `:s.m`
          ${$.a};
        `}
`,eK=s.U.div.withConfig({displayName:"product-page-information__PriceWrapper",componentId:"sc-c3625fe9-5"})`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,eJ=s.U.div.withConfig({displayName:"product-page-information__AddToCartWrapper",componentId:"sc-c3625fe9-6"})`
  margin-top: var(--spacing-24);

  a {
    width: 100%;
  }
`,eQ=s.U.div.withConfig({displayName:"product-page-information__AccordionWrapper",componentId:"sc-c3625fe9-7"})`
  ul {
    margin-top: 10px;
    margin-left: 1rem;
    padding-left: 10px;
    list-style-type: disc;
    list-style-position: outside;

    li {
      font-size: 16px;
      font-weight: 350;
      line-height: 140%;
      letter-spacing: -0.16px;

      &::marker {
        margin-right: 10px !important;
      }
    }

    li + li {
      margin-top: 10px;
    }
  }
`,eZ=s.U.div.withConfig({displayName:"product-page-information__Citations",componentId:"sc-c3625fe9-8"})`
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
`,e0=s.U.p.withConfig({displayName:"product-page-information__CitationLine",componentId:"sc-c3625fe9-9"})`
  ${$.x};
  color: var(--fill-brand-t50);
`,e1=({accordionItems:e,selectedProduct:n,selectedSku:r,productInfo:o,bundleProduct:a,bundleProducts:s,yotpoAverageScore:l,yotpoTotalReviews:d,ds01SalePrice:c,guaranteeHtml:p,citations:m})=>{let{promoCodeDiscountInfo:u,openCart:g}=(0,t.useContext)(C.$),[h,x]=(0,t.useState)(!1),y=(0,eR.f)(),{currencyCode:b}=(0,t.useContext)(I.R),v=null===y?c??null:null==y.ds01SalePercent?null:"USD"===b?c??(0,eF.R)(n?.price,y.ds01SalePercent):(0,eF.R)((0,A.f)(n),y.ds01SalePercent);(0,t.useEffect)(()=>{if(!u)return void x(!1);let e=r!==et.g.DAILY_SYNBIOTIC||a?void 0:eW.f[u.code.toUpperCase()];(0,eT.f)(o.id,u.items)?x({code:u.code,value:u.value,recurringCycleLimit:u.recurringCycleLimit}):e?x({code:u.code,value:{percentage:e}}):x(!1)},[u,o.id,r,a]);let w=e=>{e.preventDefault(),(0,f.t)("Start Now",window.location.pathname,{}),g({skus:$.split(",")})},_=r===et.g.DAILY_SYNBIOTIC?v:null,U=(0,eB.F)(b),{price:N,bundledPrice:k,discountTag:S}=J({selectedProduct:n,bundleProduct:a,promoCode:h,salePriceOverride:_,currencyCode:b}),$="Bundle"===o.productType&&a?`${n.productSku},${a.productSku}`:n.productSku;return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(eX,{className:"srp0title","data-testid":"ds01-srp0title",children:(0,i.jsx)("div",{children:(0,i.jsxs)(eG,{children:[o.shortTitle&&o.shortTitle!==o.title&&(0,i.jsx)(eq,{$isSmall:r===et.g.DAILY_SYNBIOTIC,children:o.shortTitle}),(0,i.jsx)("h1",{children:o.shortTitle&&o.shortTitle!==o.title?o.title.replace(o.shortTitle,""):o.title})]})})}),null!=l&&null!=d&&(0,i.jsx)(eY,{children:(0,i.jsx)(eH,{value:l,reviewCount:d,reviewsHref:"#reviews-section",onClick:()=>{(0,f.z)("Button Clicked",{buttonName:"More Reviews",location:"PDP"})}})}),(0,i.jsx)("p",{children:o?.description}),U.isActive&&r===et.g.DAILY_SYNBIOTIC?(0,i.jsx)(eI,{firstOrderPrice:N,regularPrice:k,oneTimePrice:U.oneTimePrice,promoCode:S&&h||null,subscriptionHref:`/cart?cart=${$}`,onStartSubscription:w}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(eK,{children:(0,i.jsx)(Z,{promoCode:h,guaranteeHtml:p,selectedProduct:n,bundleProduct:a,salePriceOverride:_,...!!o.tags[0]&&{tag:o.tags[0]}})}),(0,i.jsx)(eJ,{children:(0,i.jsx)(ee.f,{href:`/cart?cart=${$}`,onClick:w,size:"md",children:"Start Now"})}),(0,i.jsx)(Q,{promoCode:h,selectedProduct:n,bundleProduct:a,salePriceOverride:_}),(0,i.jsx)(eV,{tabindex:"0",children:O.default.pdp_guarantee})]}),"Bundle"!==o.productType&&(0,i.jsx)(eQ,{children:(0,i.jsx)(j.f,{items:e,displayContentAsHTML:!0})}),"Bundle"===o.productType&&(0,i.jsx)(e$,{selectedProduct:n,bundleProduct:a,bundleProducts:s}),n&&(0,i.jsx)(M,{product:n}),(0,i.jsx)(eZ,{children:(m??[]).map((e,t)=>(0,i.jsx)(e0,{children:e},t))})]})};var e5=e.i(114168);let e2={filter:"blur(0)",transition:"filter 0.1s"},e4={filter:"blur(10px)",transition:"filter 0.1s"};function e8({mediaItem:e,mediaSize:i}){let{ref:n,inView:r,entry:o}=(0,e5.E)({onChange:(e,i)=>{if(e){let e=new Image;e.src=s,e.onload=()=>{d(s),p(e2)}}},triggerOnce:!0}),a=e.thumbnailUrl,s=Object.hasOwn(e,`${i}Url`)?e[`${i}Url`]:e.url,[l,d]=(0,t.useState)(),[c,p]=(0,t.useState)(e4);return(0,t.useEffect)(()=>{d(a)},[]),{ref:n,inView:r,entry:o,src:l,blurStyles:c}}e.s(["f",0,e8],190431);let e3=`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`,e6=s.U.video.withConfig({displayName:"lazy-media-item__Video",componentId:"sc-274db5c5-0"})`
  ${e3}
`,e7=s.U.img.withConfig({displayName:"lazy-media-item__Image",componentId:"sc-274db5c5-1"})`
  ${e3}
`,e9=({media:e,mediaType:t,mediaSize:n})=>{if("VIDEO"===t){let t=e?.sources?.filter(e=>e.url.includes(".mp4"))||[];return(0,i.jsx)(e6,{autoPlay:!0,muted:!0,loop:!0,playsInline:!0,children:t.map((e,n)=>(0,i.jsx)("source",{src:e.url,media:n<t.length-1?`(width >= ${e.width}px)`:null},`media-source-item-${n}`))})}let r=e8({mediaItem:e.previewImage,mediaSize:n});return(0,i.jsx)(e7,{ref:r.ref,src:r.src,alt:e.previewImage.altText,style:r.blurStyles,decoding:"async"})};var ie=e.i(730943);let ii=s.U.div.withConfig({displayName:"product-lightbox__LightboxWrapper",componentId:"sc-5c2dc9be-0"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(30px);
  position: fixed;
  inset: 0;
  z-index: 15;
`,it=s.U.button.withConfig({displayName:"product-lightbox__LightboxBackgroundButton",componentId:"sc-5c2dc9be-1"})`
  position: fixed;
  inset: 0;
  display: block;
  background-color: #000;
  opacity: 80%;
  appearance: none;
  border: none;
  cursor: pointer;
  z-index: -1;
`,ir=s.U.div.withConfig({displayName:"product-lightbox__LightboxMediaWrapper",componentId:"sc-5c2dc9be-2"})`
  position: relative;
  border-radius: 25px;
  max-width: calc(100vw - 1rem);
  max-height: 60vh;
  width: 100%;
  object-fit: cover;
  overflow: hidden;

  @media ${a.I} {
    max-width: 60vh;
  }

  @media ${a.o} {
    max-width: 53.25rem;
  }
`,io=s.U.div.withConfig({displayName:"product-lightbox__LightboxThumbnails",componentId:"sc-5c2dc9be-3"})`
  position: relative;
  margin-top: 30px;
  display: flex;
  justify-content: center;
  gap: 10px;

  @media ${a.o} {
    gap: 1rem;
  }
`,ia=s.U.button.withConfig({displayName:"product-lightbox__LightboxThumbnail",componentId:"sc-5c2dc9be-4"})`
  appearance: none;
  border: none;
  border-radius: 15px;
  height: 50px;
  width: 50px;
  overflow: hidden;
  cursor: pointer;

  @media ${a.o} {
    height: 70px;
    width: 70px;
  }
`,is=s.U.img.withConfig({displayName:"product-lightbox__ThumbnailImage",componentId:"sc-5c2dc9be-5"})`
  height: 100%;
  object-fit: cover;
`,il=s.U.button.withConfig({displayName:"product-lightbox__LightboxCloseButton",componentId:"sc-5c2dc9be-6"})`
  appearance: none;
  position: absolute;
  top: 35px;
  right: 35px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 0;
  color: #7f8b97;
`,id=({mediaItems:e,lightboxItem:n,setLightboxItem:r})=>{let[o,a]=(0,t.useState)(!1);return((0,t.useEffect)(()=>{a(!0)},[]),(0,t.useEffect)(()=>{if(!n)return;let e=document.body.style.overflow;document.body.style.overflow="hidden";let i=e=>{"Escape"===e.key&&r(!1)};return document.addEventListener("keydown",i),()=>{document.body.style.overflow=e,document.removeEventListener("keydown",i)}},[n,r]),o&&n)?(0,ie.createPortal)((0,i.jsxs)(ii,{children:[(0,i.jsx)(il,{onClick:()=>r(!1),"aria-label":"close lightbox",children:(0,i.jsx)(ei.f,{name:"close",size:"lg"})}),(0,i.jsx)(it,{onClick:()=>r(!1),"aria-label":"close lightbox"}),(0,i.jsx)(ir,{children:(0,i.jsx)(e9,{media:n,mediaType:n.mediaContentType,mediaSize:"large"})},n?.previewImage?.url),(0,i.jsx)(io,{children:e.map((e,t)=>(0,i.jsx)(ia,{onClick:()=>r(e),"aria-label":"View image in lightbox",children:(0,i.jsx)(is,{src:e.previewImage.mediumUrl,alt:e.previewImage.altText,loading:"lazy",decoding:"async"})},`lightbox-thumbnail-${t}`))})]}),document.body):null},ic=s.U.div.withConfig({displayName:"media-gallery__MediaGrid",componentId:"sc-6f04d1f7-0"})`
  margin-bottom: 1.375rem;
  display: flex;
  overflow: auto;
  column-gap: 0.5rem;

  @media ${a.o} {
    margin-bottom: 0;
    margin-right: 2rem;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-column-gap: 1rem;
    grid-row-gap: 1rem;
    max-width: 944px;

    & :first-child {
      grid-column: 1 / span 2;
    }
  }
`,ip=s.U.button.withConfig({displayName:"media-gallery__LightboxButton",componentId:"sc-6f04d1f7-1"})`
  appearance: none;
  border-radius: 1rem;
  max-height: 16.5625rem;
  min-width: 21.875rem;
  border: none;
  background: transparent;
  cursor: pointer;
  overflow: hidden;

  @media ${a.o} {
    &:first-of-type {
      border-radius: 2rem;
      max-height: 40.5rem;
    }

    min-width: unset;
  }
`,im=({media:e})=>{let[n,r]=(0,t.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(ic,{children:e.map((e,t)=>(0,i.jsx)(ip,{onClick:()=>r(e),"aria-label":e.previewImage?.altText?`View larger image: ${e.previewImage.altText}`:"View larger image",children:(0,i.jsx)(e9,{media:e,mediaType:e.mediaContentType,mediaSize:0===t?"large":"medium"})},`media-item-${t}`))}),(0,i.jsx)(id,{mediaItems:e,lightboxItem:n,setLightboxItem:r})]})};var iu=e.i(781971);let ig=s.U.div.withConfig({displayName:"clinical-trials__Sidebar",componentId:"sc-97fc907f-0"})`
  position: fixed;
  top: 0;
  left: 100vw;
  bottom: 0;
  height: 100vh;
  transform: translateX(0%);
  transition: transform 0.3s;
  padding: 0 1.5rem 4rem;
  width: 33rem;
  max-width: 100vw;
  background-color: var(--fill-secondary);
  z-index: 10;
  overflow: auto;

  @media ${a.o} {
    padding: 0 3rem 4rem;
  }

  *:not(img) {
    color: var(--fill-brand);
  }

  &.is-open {
    transform: translateX(-100%);
  }
`,ih=s.U.div.withConfig({displayName:"clinical-trials__SidebarHeader",componentId:"sc-97fc907f-1"})`
  position: sticky;
  top: 0;
  border-bottom: 1px solid var(--fill-brand);
  padding: 3rem 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--fill-brand);
  background-color: var(--fill-secondary);
  font-size: 18px;
  font-weight: 500;

  *:not(img) {
    color: var(--fill-brand);
  }
`,ix=s.U.div.withConfig({displayName:"clinical-trials__SidebarContent",componentId:"sc-97fc907f-2"})`
  padding-top: 1.5rem;
  display: flex;
  flex-direction: column;

  @media ${a.o} {
    padding-top: 3rem;
  }
  gap: 0.75rem;

  * {
    color: var(--fill-brand);
  }

  h2 {
    margin-bottom: 0.5rem;
    font-size: 24px;
    font-weight: 400;
    line-height: 32px;
  }

  h2 strong {
    font-size: 24px;
  }

  h3 {
    margin-top: 0.5rem;
    border-top: 1px dashed var(--fill-brand);
    padding-top: 1.5rem;
    font-size: 18px;
    font-weight: 500;
    line-height: 28px;
  }

  h4 {
    font-size: 16px;
    line-height: 22.4px;
    font-weight: 500;
  }

  ul {
    list-style-type: disc;
    list-style-position: outside;
    padding-left: 1.5em;
  }
`,iy=s.U.button.withConfig({displayName:"clinical-trials__SidebarCloseButton",componentId:"sc-97fc907f-3"})`
  appearance: none;
  border: 0;
  background-color: transparent;
  cursor: pointer;
  font-size: 0;
`,ib=({productInfo:e,isOpen:n,setIsOpen:r,contents:a,children:s})=>{if((0,t.useEffect)(()=>{let e=document.querySelector('header[role="banner"]'),i=document.body;if(n){if(!e?.style||!i?.style)return;let t=setTimeout(()=>{e.style.display="none",i.style.overflow="hidden"},200);return()=>clearTimeout(t)}{let t=setTimeout(()=>{e&&(e.style.display="block"),i.style.removeProperty("overflow")},100);return()=>clearTimeout(t)}},[n]),!e||!s&&!a)return null;try{return(0,i.jsxs)(ig,{className:`${n?"is-open":""}`,inert:!n||void 0,children:[(0,i.jsxs)(ih,{children:[e.title,(0,i.jsx)(iy,{"aria-label":"close",onClick:()=>r(!1),children:(0,i.jsx)(ei.f,{name:"close",size:"md"})})]}),n&&!s&&(0,i.jsx)(ix,{dangerouslySetInnerHTML:(0,o.f)(a)}),n&&s&&(0,i.jsx)(ix,{children:s})]})}catch{return null}};e.s(["f",0,ib],976045);var iv=e.i(309675),iw=e.i(190099);function i_(e){let i=new Map((e.markDefs??[]).map(e=>[e._key,e])),t=[],n=null;for(let r of e.children??[]){let e=(r.marks??[]).find(e=>i.has(e)),o=function(e){let i=e.marks??[];return{type:"text",value:e.text??"",...i.includes("strong")?{bold:!0}:{},...i.includes("em")?{italic:!0}:{}}}(r),a=t[t.length-1];if(e)if(e===n&&a?.type==="link")a.children.push(o);else{let r=i.get(e);t.push({type:"link",url:r.href??"",title:r.title??null,target:r.target??null,children:[o]}),n=e}else t.push(o),n=null}return t}function ij(e,i){return e?.length?(0,iw.f)(function(e){let i=[],t=0;for(;t<e.length;){let n=e[t];if(n.listItem){let r="number"===n.listItem?"ordered":"unordered",o=[],a=t;for(;t<e.length&&e[t].listItem===n.listItem&&(t===a||!e[t].listStart);)o.push({type:"list-item",children:i_(e[t])}),t+=1;i.push({type:"list",listType:r,children:o})}else{let e=/^h([1-6])$/.exec(n.style||"normal");i.push(e?{type:"heading",level:Number(e[1]),children:i_(n)}:{type:"paragraph",children:i_(n)}),t+=1}}return JSON.stringify({type:"root",children:i})}(e),i):null}let iC=e=>e?.kind==="image"?e:void 0,iI=(e,i)=>e?.[`${i}Url`]||e?.url;e.s(["R",0,iC,"L",0,iI,"_",0,ij],633819);let iU=[{title:'<span class="accordion-title">Digestive Health Probiotic Blend° <span>— 224mg / 38.7 Billion AFU</span></span>',content:`<uL><li><i>Bifidobacterium breve</i> SD-BR3-IT</li>
                        <li><i>Bifidobacterium longum</i> SD-BB536-JP</li>
                        <li><i>Lacticaseibacillus rhamnosus</i> HRVD113-US</li>
                        <li><i>Lactiplantibacillus plantarum</i> SD-LP1-IT</li>
                        <li><i>Lacticaseibacillus rhamnosus</i> SD-LR6-IT</li>
                        <li><i>Bifidobacterium lactis</i> HRVD524-US</li>
                        <li><i>Bifidobacterium infantis</i> SD-M63-JP</li>
                        <li><i>Bifidobacterium lactis</i> SD-BS5-IT</li>
                        <li><i>Lacticaseibacillus casei</i> HRVD300-US</li>
                        <li><i>Bifidobacterium breve</i> HRVD521-US</li>
                        <li><i>Bifidobacterium lactis</i> SD-150-BE</li>
                        <li><i>Bifidobacterium longum</i> HRVD90b-US</li>
                        <li><i>Lacticaseibacillus rhamnosus</i> SD-GG-BE</li>
                        <li><i>Limosilactobacillus reuteri</i> RD830-FR</li>
                        <li><i>Lactobacillus crispatus</i> SD-LCR01-IT</li>
                        <li><i>Limosilactobacillus fermentum</i> SD-LF8-IT</li></uL>`},{title:'<span class="accordion-title">Micronutrient Synthesis Probiotic Blend° <span>— 36mg / 7.32 Billion AFU</span></span>',content:`<uL><li><i>Bifidobacterium lactis</i> SD-BA5-IT</li>
                        <li><i>Limosilactobacillus reuteri</i> SD-LRE2-IT</li></uL>`},{title:'<span class="accordion-title">Dermatological Health Probiotic Blend° <span>— 36mg / 3.34 Billion AFU</span></span>',content:`<uL><li><i>Ligilactobacillus salivarius</i> SD-LS1-IT</li>
                        <li><i>Bifidobacterium longum</i> SD-CECT7347-SP</li>
                        <li><i>Lacticaseibacillus casei</i> SD-CECT9104-SP</li>
                        <li><i>Bifidobacterium lactis</i> SD-CECT8145-SP</li></uL>`},{title:'<span class="accordion-title">Cardiovascular Health Probiotic Blend° <span>— 13mg / 4.21 Billion AFU</span></span>',content:`<uL><li><i>Lactiplantibacillus plantarum</i> SD-LPLDL-UK</li>
                        <li><i>Bifidobacterium lactis</i> SD-MB2409-IT</li></uL>`},{title:'<span class="accordion-title">MAPP Microbiota-Accessible Polyphenolic Precursors° <span>— 400mg</span></span>',content:"<p>Indian pomegranate (<i>Punica granatum</i>) extract (fruit) (>40% polyphenolic + phenolic bioactives)</p>"}],iN=[{title:"Other Ingredients",content:`<ul><li>Vegan Outer [Hypromellose, Sodium Copper Chlorophyllin Color] and Inner [Hypromellose, Water] Capsules</li>
                      <li>Organic Rice Fiber</li>
                      <li>Organic Rice Extract</li></ul>`}],ik=s.U.div.withConfig({displayName:"ds-strains__StrainsWrapper",componentId:"sc-44cd89ed-0"})`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  .accordion-title {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .accordion-title span {
    font-family: 'Source Code Pro', 'Fira Code', monospace;
    font-size: 14px;
    color: var(--color-neutral-faded-green-60);
  }

  svg {
    min-width: 16px;
  }
`,iS=s.U.p.withConfig({displayName:"ds-strains__MainTitle",componentId:"sc-44cd89ed-1"})`
  margin-bottom: 0.5rem;
  font-size: 20px;
  font-weight: 400;
  line-height: 32px;
`,i$=s.U.p.withConfig({displayName:"ds-strains__TitleDashed",componentId:"sc-44cd89ed-2"})`
  margin-top: 1.5rem;
  border-top: 1px dashed var(--fill-brand);
  padding-top: 1.5rem;
  font-size: 18px;
  line-height: 25.2px;
  font-weight: 500;
`,iT=s.U.b.withConfig({displayName:"ds-strains__Bolded",componentId:"sc-44cd89ed-3"})`
  display: inline-block;
  margin: 1.5rem 0 0.5rem;
`,iB=s.U.div.withConfig({displayName:"ds-strains__AccordionWrapper",componentId:"sc-44cd89ed-4"})`
  margin-top: 1.5rem;
`,iP=s.U.div.withConfig({displayName:"ds-strains__StrainsMetafieldImageFrame",componentId:"sc-44cd89ed-5"})`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
`,iL=s.U.div.withConfig({displayName:"ds-strains__IconGrid",componentId:"sc-44cd89ed-6"})`
  margin-top: 1.5rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  row-gap: 1rem;
  column-gap: 0.75rem;
`,iD=s.U.div.withConfig({displayName:"ds-strains__BenefitIconImageFrame",componentId:"sc-44cd89ed-7"})`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
`,iz=s.U.div.withConfig({displayName:"ds-strains__IconWrapper",componentId:"sc-44cd89ed-8"})`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
`,iE=e=>ij(e,{newLineToBreak:!0}),iM=({strainsModule:e,icons:t})=>{var n;let r=(e,i)=>e?.trim()||i,o=e?.heroImageUrl,a=e?.outerCapsuleImageUrl,s=e?.supplementFactsImageUrl,l=r(e?.title,"Strains + Ingredients"),d=r(e?.subtitle,"53.6 billion AFU. No refrigeration required."),c=r(e?.strainsHeading,"Strains"),p=r(e?.innerCapsuleTitle,"Probiotic Inner Capsule"),m=r(e?.outerCapsuleTitle,"Prebiotic Outer Capsule"),u=r(e?.otherIngredientsTitle,"Other Ingredients"),g=r(e?.safetyHeading,"Safety + Testing"),h=r(e?.supplementFactsHeading,"Supplement Facts"),f=iE(e?.introText),x=iE(e?.innerCapsuleDescription),y=iE(e?.outerCapsuleDescription),b=iE(e?.otherIngredientsContent),v=iE(e?.safetyDescription),w=(n=e?.blends,n?.length?n.map(e=>({title:`<span class="accordion-title">${e.title??""} <span>${e.afuCount??""}</span></span>`,content:iE(e.content)??""})):iU);return(0,i.jsxs)(ik,{children:[(0,i.jsx)(iS,{children:l}),f?(0,i.jsx)("div",{dangerouslySetInnerHTML:{__html:f}}):(0,i.jsx)("p",{children:"DS-01® is formulated with 24 scientifically and clinically studied probiotic strains and a patented, non-fermenting prebiotic."}),(0,i.jsx)("p",{children:d}),(0,i.jsx)(i$,{children:c}),o&&(0,i.jsx)(iP,{children:(0,i.jsx)(iv.default,{src:o,alt:"DS-01® strains illustration: Daily Synbiotic capsules with inner contents and key probiotic ingredients shown alongside.",fill:!0,sizes:"100vw",style:{objectFit:"contain"}})}),(0,i.jsx)(iT,{children:p}),x?(0,i.jsx)("div",{dangerouslySetInnerHTML:{__html:x}}):(0,i.jsx)("p",{children:"Proprietary formulation consisting of 24 probiotic strains (53.6 billion AFU) validated through strain-specific research and tested for all 14 classes of allergens identified by the European Food Safety Authority (EFSA)."}),(0,i.jsx)(iB,{children:(0,i.jsx)(j.f,{displayTitleAsHTML:!0,displayContentAsHTML:!0,initialItem:-1,items:w})}),(0,i.jsx)("br",{}),a&&(0,i.jsx)(iP,{children:(0,i.jsx)(iv.default,{src:a,alt:"Supporting graphic for the prebiotic outer capsule: dual-capsule visual explaining the outer capsule layer of DS-01®.",fill:!0,sizes:"100vw",style:{objectFit:"contain"}})}),(0,i.jsx)(iT,{children:m}),y?(0,i.jsx)("div",{dangerouslySetInnerHTML:{__html:y}}):(0,i.jsx)("p",{children:"Our prebiotic formulation consists of punicalagins concentrated from Indian pomegranate—biotransformed by gut microbes into powerful metabolites for human health."}),(0,i.jsx)("br",{}),(0,i.jsx)(j.f,{initialItem:-1,displayContentAsHTML:!0,items:null!==b?[{title:u,content:b}]:iN}),(0,i.jsx)(i$,{children:g}),v?(0,i.jsx)("div",{dangerouslySetInnerHTML:{__html:v}}):(0,i.jsx)("p",{children:"DS-01® is held to a superior standard of quality and safety, undergoing 50+ checkpoints throughout the production process testing for purity, potency, and contaminants."}),(0,i.jsx)(iL,{children:t?.map(e=>{let t=iI(e.icon,"thumbnail");return t?(0,i.jsxs)(iz,{children:[(0,i.jsx)(iD,{children:(0,i.jsx)(iv.default,{src:t,alt:e.icon?.alt??"",fill:!0,sizes:"40px",style:{objectFit:"contain"}})}),e.title]},e._key):null})}),(0,i.jsx)(i$,{children:h}),s&&(0,i.jsx)(iP,{children:(0,i.jsx)(iv.default,{src:s,alt:"DS-01® supplement facts label with serving size, AFU counts for probiotic blends, and full ingredient listing.",fill:!0,sizes:"100vw",style:{objectFit:"contain"}})})]})};e.s(["f",0,iM],453211);let iO=e=>e.replace(/[*†‡§¶°]+/g,e=>`<sup>${e}</sup>`),iA=s.U.div.withConfig({displayName:"buybox__Srp0Container",componentId:"sc-215435d0-0"})`
  max-width: 100vw;
  width: 100%;
  align-items: center;
  display: block;
  padding: 1.5rem 1rem;

  @media ${a.o} {
    padding: 1rem;
  }

  @media ${a.i} {
    max-width: 1440px;
  }
`,iH=s.U.div.withConfig({displayName:"buybox__StickyContainer",componentId:"sc-215435d0-1"})`
  @media ${a.o} {
    position: sticky;
    top: 1rem;
    width: 27rem;
    align-self: flex-start;
  }
`,iR=(0,s.U)(eP._).withConfig({displayName:"buybox__BuyboxHero",componentId:"sc-215435d0-2"})`
  margin-bottom: 0.5rem;

  @media ${a.o} {
    margin-bottom: 4rem;
  }
`,iF=s.U.div.withConfig({displayName:"buybox__SrpHero",componentId:"sc-215435d0-3"})`
  @media ${a.o} {
    ${({$paddingBottom:e})=>e&&`padding-bottom: ${e};`}
  }
`;e.s(["f",0,({productInfo:e,useCartContext:n,selectedSku:r,selectedSkus:o,siteBuy:a,buyBox:s,bundleProducts:l,strainsModule:d,benefitIcons:c,yotpoAverageScore:p,yotpoTotalReviews:m,ds01SalePrice:u,formulatedTo:h,isCobiotics:f=!1})=>{let{getProduct:x,shopifyProducts:y}=(0,t.useContext)(I.R),[b,v]=(0,t.useState)(!1),[w,_]=(0,t.useState)(!1);if(!r&&!(Array.isArray(o)&&o.length>0))return null;let{audienceFlags:j}=(0,g.X)(),C=j.quizAudience,U=s?.benefits??[],N=s?.ingredients??[],k=x(r||o[0]),S=o?x(o[1]):null,$=Object.values(y).filter(i=>i.productID===e?.id).reduce((e,i)=>(i?.image?.url&&e.push(i?.image?.url),e),[]),T=(e?.media?.nodes||[]).filter(e=>!$.includes(e?.previewImage?.url));return(0,i.jsxs)(iR,{$adjustRight:!0,children:[(0,i.jsx)(iA,{className:"container",id:"srp0-container",children:(0,i.jsxs)(iF,{className:"srpHero",$paddingBottom:C?"0 !important":null,children:[(0,i.jsx)(im,{media:T}),(0,i.jsx)(iH,{children:(0,i.jsx)(e1,{hidePromo:!0,accordionItems:[{title:f?"Benefits":"Benefits*",content:(h?`<p>${iO(h)}</p>`:"")+"<ul>"+U.reduce((e,i)=>`${e}<li>${i}</li>`,"")+"</ul>",contentCTA:r===et.g.DAILY_SYNBIOTIC?"View Clinical Trials":null,contentCTACallback:r===et.g.DAILY_SYNBIOTIC?()=>{v(!0)}:null,accordionEvent:{buttonName:"FAQ",question:"Benefits",location:"PDP"}},{title:f?"Active Ingredients":"Ingredients",content:"<ul>"+N.reduce((e,i)=>`${e}<li>${i}</li>`,"")+"</ul>",contentCTA:r===et.g.DAILY_SYNBIOTIC?"View Strains + Ingredients":null,contentCTACallback:r===et.g.DAILY_SYNBIOTIC?()=>{_(!0)}:null,accordionEvent:{buttonName:"FAQ",question:"Ingredients",location:"PDP"}}],selectedProduct:k,purchaseUrl:iu.f.cart,useCartContext:n,selectedSku:r,bundleProduct:S,productInfo:e,siteBuy:a,bundleProducts:l,citations:s?.citations,yotpoAverageScore:p,yotpoTotalReviews:m,ds01SalePrice:u,guaranteeHtml:f?O.default.pdp_guarantee_capsules:void 0})})]})}),e&&r===et.g.DAILY_SYNBIOTIC&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(ib,{productInfo:e,isOpen:b,setIsOpen:v,contents:ij(s?.clinicalTrials,{newLineToBreak:!0})??"",children:!1}),(0,i.jsx)(ib,{productInfo:e,isOpen:w,setIsOpen:_,contents:"",children:(0,i.jsx)(iM,{strainsModule:d,icons:c})})]})]})}],824789);var iW=e.i(222433);let iY="/image/upload/",iV=s.U.div.withConfig({displayName:"ds-learn-more__StrainsWrapper",componentId:"sc-c4a3dd8a-0"})`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  * {
    color: var(--fill-brand);
  }
`,iG=s.U.p.withConfig({displayName:"ds-learn-more__MainTitle",componentId:"sc-c4a3dd8a-1"})`
  margin-bottom: 0.5rem;
  font-size: 20px;
  font-weight: 400;
  line-height: 32px;
`,iX=s.U.p.withConfig({displayName:"ds-learn-more__TitleDashed",componentId:"sc-c4a3dd8a-2"})`
  margin-top: 1.5rem;
  border-top: 1px dashed var(--fill-brand);
  padding-top: 1.5rem;
  font-size: 18px;
  line-height: 25.2px;
  font-weight: 500;
`,iq=({imageUrl:e})=>(0,i.jsxs)(iV,{children:[(0,i.jsx)(iG,{children:"Survivability"}),(0,i.jsx)("p",{children:"Many probiotics—like gummies, powders, and drinks—dissolve during digestion. DS-01®’s proprietary ViaCap® system is engineered to protect probiotic strains from stomach acid, digestive enzymes, and bile."}),(0,i.jsx)(iX,{children:"ViaCap® Technology"}),(0,i.jsx)("p",{children:"Our proprietary dual-capsule system is built for a timed release to the colon: the prebiotic outer capsule releases in the upper GI tract and the probiotic inner capsule continues to the large intestine."}),e&&(0,i.jsx)("img",{src:function(e){let i=e.indexOf(iY),t=/\.svg$/i.test(e.split(/[?#]/)[0]);if(-1===i||t)return e;let n=i+iY.length;return`${e.slice(0,n)}f_auto,q_auto/${e.slice(n)}`}(e),alt:"Image of pills with contents around them"}),(0,i.jsxs)("ul",{children:[(0,i.jsx)("li",{children:"Outer capsule made from cellulose protects probiotics and prebiotics as they travel through the GI tract."}),(0,i.jsx)("li",{children:"Plant-based formula—no synthetic coatings like similar cap-in-cap systems."}),(0,i.jsx)("li",{children:"Engineered for precision delivery to the colon, where bacteria is needed to work effectively."})]}),(0,i.jsx)(iX,{children:"Digestive Survivability Testing (SHIME®)"}),(0,i.jsx)("p",{children:"To evaluate the survival of our probiotics, we use a Simulator of the Human Intestinal Microbial Ecosystem (SHIME®)—the closest simulation of the human gastrointestinal system. It recreates the physiological conditions of digestion (food uptake, peristalsis, digestive enzymes, pancreatic and bile acids) and time spent in each step to represent the dynamic microbial conditions of the human gastrointestinal tract."})]}),iK=s.U.div.withConfig({displayName:"essentials-nutrients-delivery__NutrientDelivery",componentId:"sc-b605b180-0"})`
  margin: 0 1rem;
  position: relative;
  border-radius: 2rem;
  padding: 3rem 1.5rem;
  overflow: hidden;
  color: var(--fill-primary);
  transition: background 0.2s;

  @media ${a.o} {
    margin: 0;
    padding: 3rem;
    min-height: 34.25rem;

    .mini-grid & {
      grid-column: 1 / span 2;
    }

    &.is-ds01 {
      padding: 6rem 3rem;
    }

    &:not(.is-ds01) {
      display: flex;
      flex-direction: column;
    }
  }

  * {
    color: inherit;
  }
`,iJ=s.U.h2.withConfig({displayName:"essentials-nutrients-delivery__NutrientDeliveryTitle",componentId:"sc-b605b180-1"})`
  ${$.q};
  position: relative;
  margin-bottom: 1.5rem;
  max-width: 25.5rem;
  z-index: 1;

  @media ${a.o} {
    font-size: var(--font-size-800);
  }
`,iQ=s.U.p.withConfig({displayName:"essentials-nutrients-delivery__NutrientDeliveryContent",componentId:"sc-b605b180-2"})`
  max-width: 15.5rem;
  letter-spacing: -0.16px;
  line-height: 140%;
  z-index: 2;

  &.is-ds01 {
    border-radius: 1.5rem;
    padding: 0.75rem 1.5rem;
    background-color: var(--fill-bright);
    color: var(--fill-brand);
    font-weight: 500;
  }
`,iZ=s.U.div.withConfig({displayName:"essentials-nutrients-delivery__DeliveryPillParts",componentId:"sc-b605b180-3"})`
  position: relative;
  transition: opacity 1s;
  margin-top: 3rem;
  width: 100%;
  max-width: 100%;
  display: block;

  > span {
    position: absolute;
    z-index: 0;
    top: 0;
    right: -1rem;
    transform: translateX(30%);
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    pointer-events: none;
  }

  > span video {
    pointer-events: auto;
  }

  video {
    position: static;
    display: block;
    height: 360px;
    width: auto;
    max-width: none;
    object-fit: cover;
    object-position: center;
    transform: none;
  }

  img {
    position: absolute;
    z-index: 0;
    left: calc(100% - 1.8125rem);
    right: auto;
    max-width: 3.625rem;
    transition:
      top 1s,
      bottom 1s;
  }

  img:nth-child(1) {
    bottom: 50%;
    transform: translateX(-50%);
    z-index: 1;
  }

  img:nth-child(2) {
    top: 50%;
    transform: translate(-50%, -50%);
  }

  img:nth-child(3) {
    top: 50%;
    transform: translateX(-50%);
    z-index: 1;
  }

  &.visible img:nth-child(1) {
    bottom: 65%;
  }

  &.visible img:nth-child(3) {
    top: 65%;
  }

  div {
    position: relative;
    z-index: 1;
    padding-top: 1rem;
    padding-right: clamp(7.25rem, 42vw, 12.5rem);
    width: 100%;
    max-width: none;
    opacity: 0;
    transition: opacity 0.75s;
    margin-left: 0.75rem;

    &::before {
      content: '';
      display: block;
      position: absolute;
      top: 0;
      width: 0;
      opacity: 0;
      height: 1px;
      background-color: var(--text-inverse-primary);
      transition:
        opacity 0.75s,
        width 1s;
    }

    &::after {
      content: '';
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-2px);
      opacity: 0;
      height: 5px;
      width: 5px;
      border-radius: 100%;
      background-color: var(--text-inverse-primary);
      transition: opacity 0.25s 0.75s;
    }
  }

  div:nth-of-type(1) {
    margin-bottom: 2.25rem;

    &::before {
      left: 0;
    }
  }

  div:nth-of-type(2) {
    margin-bottom: 0;

    &::before {
      left: 0;
    }
  }

  &.visible {
    div::before {
      width: min(12.25rem, 100%);
      opacity: 1;
    }

    div::after {
      left: min(12.25rem, calc(100% - 5px));
      opacity: 1;
    }

    div:nth-of-type(1),
    div:nth-of-type(2) {
      opacity: 1;
    }
  }

  @media ${a.w} {
    height: 25rem;
    min-height: unset;
    width: 3.625rem;
    margin-left: auto;
    margin-right: auto;
    margin-top: 0;
    display: block;

    > span {
      position: static;
      z-index: auto;
      top: auto;
      right: auto;
      bottom: auto;
      display: unset;
      align-items: unset;
      justify-content: unset;
      width: auto;
      max-width: unset;
      pointer-events: auto;
    }

    video {
      position: absolute;
      height: 25rem;
      top: 50%;
      left: 20%;
      transform: translate(-50%, -50%);
      max-height: none;
      width: auto;
      max-width: none;
      object-fit: unset;
    }

    img {
      position: absolute;
      grid-area: unset;
      align-self: unset;
      justify-self: unset;
      max-width: 3.625rem;
      right: unset;
      left: 50%;
    }

    img:nth-child(1) {
      bottom: 50%;
      transform: translateX(-50%);
      z-index: 1;
    }

    img:nth-child(2) {
      top: 50%;
      transform: translate(-50%, -50%);
    }

    img:nth-child(3) {
      top: 50%;
      transform: translateX(-50%);
      z-index: 1;
    }

    div {
      position: absolute;
      z-index: auto;
      width: 11.5rem;
      max-width: none;
      padding-right: 0;
      margin-bottom: 0;
      transition:
        top 1s,
        opacity 0.75s;
    }

    div:nth-of-type(1) {
      top: 50%;
      right: 5.625rem;
    }

    div:nth-of-type(2) {
      top: 50%;
      right: unset;
      left: 5.625rem;
    }

    &.visible {
      img:nth-child(1) {
        bottom: 65%;
      }

      img:nth-child(3) {
        top: 65%;
      }

      div::before {
        width: 12.25rem;
        opacity: 1;
      }

      div::after {
        left: 12.25rem;
        opacity: 1;
      }

      div:nth-of-type(1) {
        top: 50%;
        opacity: 1;
      }

      div:nth-of-type(2) {
        top: 30%;
        opacity: 1;

        &::before {
          left: unset;
          right: 0rem;
        }

        /* Dot sits at the line's pill-side (left) end. */
        &::after {
          left: calc(100% - 12.25rem - 5px);
        }
      }
    }
  }

  @media (${a.P}) {
    margin: unset;
    position: absolute;
    top: 0;
    left: 66%;
    height: 100%;
  }
`,i0=s.U.p.withConfig({displayName:"essentials-nutrients-delivery__PillTitle",componentId:"sc-b605b180-4"})`
  margin-bottom: 0.5rem;
  font-size: 16px;
  font-style: normal;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.07px;

  @media ${a.o} {
    line-height: 120%;
  }
`,i1=s.U.p.withConfig({displayName:"essentials-nutrients-delivery__PillContent",componentId:"sc-b605b180-5"})`
  font-size: 14px;
  font-style: normal;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.07px;
`,i5=s.U.div.withConfig({displayName:"essentials-nutrients-delivery__BundleProductSwapContainer",componentId:"sc-b605b180-6"})`
  margin-top: 4rem;
  border-radius: 100px;
  padding: 0.75rem;
  display: flex;
  gap: 0.5rem;
  width: fit-content;
  background: linear-gradient(
      0deg,
      rgba(226, 226, 226, 0.5) 0%,
      rgba(226, 226, 226, 0.5) 100%
    ),
    var(--scrim-glass-dark-08, rgba(87, 94, 85, 0.08));
`,i2=s.U.button.withConfig({displayName:"essentials-nutrients-delivery__BundleProductSwap",componentId:"sc-b605b180-7"})`
  ${$.N};
  position: relative;
  appearance: none;
  border: 0;
  border-radius: 100px;
  padding: 0.625rem 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  color: var(--fill-brand);
  cursor: pointer;
  transition: background 0.2s;
  overflow: hidden;

  &.selected {
    background: var(--fill-primary);

    &::before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 3.75rem;
      background: rgba(0, 0, 0, 0.06);
    }
  }
`,i4=s.U.span.withConfig({displayName:"essentials-nutrients-delivery__BundleProductSwapSwatch",componentId:"sc-b605b180-8"})`
  border-radius: 100%;
  height: 1.25rem;
  width: 1.25rem;
  display: inline-block;
`,i8=s.U.button.withConfig({displayName:"essentials-nutrients-delivery__OpenTrialsButton",componentId:"sc-b605b180-9"})`
  appearance: none;
  display: inline-flex;
  margin-top: 1rem;
  border: 0;
  align-items: center;
  gap: 0.5rem;
  text-decoration: underline;
  font-weight: 500;
  color: var(--fill-bright);
  background-color: transparent;
  cursor: pointer;
`,i3=({productInfo:e,essentials:n,bundleItems:r,isDSVariant:o=!1})=>{if(!n)return null;let[a,s]=(0,t.useState)(!1),[l,d]=(0,t.useState)(0),c=r?.[l],p=c?c.delivery:n.delivery,m=p?.backgroundColor,u=p?.title,g=p?.content,h=p?.pillImages??[],f=p?.pills??[],x=n.delivery?.pillVideo,y=p?.pillVideoUrl,[b,v]=(0,e5.E)({triggerOnce:!1,threshold:.1,onChange:(e,i)=>{i.target.style.opacity=+!!e}});return u?(0,i.jsxs)(iK,{style:{background:m},className:`${o?"is-ds01":""}`,children:[(0,i.jsx)(iJ,{dangerouslySetInnerHTML:{__html:u.replace("®","<sup>®</sup>")}}),(0,i.jsx)(iQ,{children:g}),o&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(i8,{onClick:()=>s(!0),children:["Learn More",(0,i.jsx)(ei.f,{name:"arrow-right",size:"md"})]}),(0,i.jsx)(ib,{productInfo:e,isOpen:a,setIsOpen:s,children:(0,i.jsx)(iq,{imageUrl:n.learnMoreImageUrl})})]}),r&&(0,i.jsx)(i5,{children:r.map((e,t)=>(0,i.jsxs)(i2,{className:l===t?"selected":"",onClick:()=>d(t),children:[(0,i.jsx)(i4,{style:{backgroundColor:e.bundleSwatchColor}}),e.bundleLabel]},`bundle-essentials-${e.key}`))}),(0,i.jsxs)(iZ,{className:`${v?"visible":""}`,ref:b,children:[(x?.sources?.[0]?.url||y)&&(0,i.jsx)(iW.f,{src:y,backupSrc:x?.sources?.[0]?.url}),!x?.sources?.[0]?.url&&!y&&h.length>0&&h.map((e,t)=>e?.url?(0,i.jsx)("img",{src:e.url,alt:e.alt||""},`pill-image-${t}`):null),f.length>0&&f.map((e,t)=>(0,i.jsxs)("div",{children:[(0,i.jsx)(i0,{children:e.title}),(0,i.jsx)(i1,{children:e.content})]},`pill-content-${t}`))]})]}):null},i6=s.U.div.withConfig({displayName:"product-essentials-cards__PropositionContainer",componentId:"sc-a11744b2-0"})`
  margin-top: 3rem;
  margin-right: -1rem;
  padding-right: 1rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  overflow: auto;
  scroll-snap-type: x mandatory;
  z-index: 1;

  &::-webkit-scrollbar {
    display: none;
  }

  @media ${a.o} {
    margin-top: 7rem;
    margin-right: 0;
    border-radius: 1rem;
    padding: 2rem 3rem;
    gap: 3rem;
    background: var(--outline-light-20);
    backdrop-filter: ${$.W};
    -webkit-backdrop-filter: ${$.W};
    scroll-snap-type: none;
  }
`,i7=s.U.div.withConfig({displayName:"product-essentials-cards__PropositionDots",componentId:"sc-a11744b2-1"})`
  margin: 1.5rem 0.5rem 0.5rem;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.5rem;

  @media ${a.o} {
    display: none;
  }
`,i9=s.U.div.withConfig({displayName:"product-essentials-cards__PropositionDot",componentId:"sc-a11744b2-2"})`
  border-radius: 100px;
  width: 0.5rem;
  height: 0.5rem;
  background-color: var(--fill-primary-t20);
  backdrop-filter: blur(20px);

  &.selected {
    width: 1rem;
    background-color: white;
  }
`,te=s.U.div.withConfig({displayName:"product-essentials-cards__Proposition",componentId:"sc-a11744b2-3"})`
  border-radius: 1rem;
  padding: 1.5rem;
  flex-shrink: 0;
  max-width: 100%;
  width: 18.75rem;
  scroll-snap-align: start;
  background: var(--color-primary-snow-white-10);
  backdrop-filter: ${$.W};
  -webkit-backdrop-filter: ${$.W};

  @media ${a.I} {
    min-width: 18.75rem;
    flex-shrink: 1;
    scroll-snap-align: none;
  }

  @media ${a.o} {
    border: 0;
    padding: 0;
    min-width: 0;
    width: auto;
    flex: 1;
    background: transparent;
    backdrop-filter: unset;
    -webkit-backdrop-filter: unset;
  }
`,ti=s.U.img.withConfig({displayName:"product-essentials-cards__PropositionImage",componentId:"sc-a11744b2-4"})`
  margin: 1.25rem 0;
  height: 2.5rem;

  @media ${a.o} {
    height: 4rem;
  }
`,tt=s.U.p.withConfig({displayName:"product-essentials-cards__PropositionTitle",componentId:"sc-a11744b2-5"})`
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
  font-weight: 500;
  letter-spacing: -0.2px;
`,tn=s.U.p.withConfig({displayName:"product-essentials-cards__PropositionContent",componentId:"sc-a11744b2-6"})`
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.16px;
`,tr=({propositions:e})=>{let[n,r]=(0,t.useState)(0),o=(e,i)=>{try{setTimeout(()=>{let e=document.querySelector(".proposition-visible");e&&r(parseInt(e.getAttribute("data-proposition-index")))},100)}catch(e){console.error(e)}};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(i6,{children:e.map((e,t)=>(0,i.jsx)(e5.z,{onChange:o,threshold:.75,children:({inView:n,ref:r})=>(0,i.jsxs)(te,{ref:r,className:`${n?"proposition-visible":""}`,"data-proposition-index":t,children:[e.icon&&(0,i.jsx)(ti,{src:e.icon.url,alt:e.icon.alt}),(0,i.jsx)(tt,{children:e.title}),(0,i.jsx)(tn,{children:e.text})]})},`essentials-proposition-${t}`))}),(0,i.jsx)(i7,{children:e.map((e,t)=>(0,i.jsx)(i9,{className:n===t?"selected":""},`proposition-dot-${t}`))})]})},to=s.U.div.withConfig({displayName:"product-essentials__EssentialsWrapper",componentId:"sc-9d21b00c-0"})`
  background-color: var(--fill-secondary);
`,ta=s.U.div.withConfig({displayName:"product-essentials__EssentialsGrid",componentId:"sc-9d21b00c-1"})`
  padding: 1rem 0;
  margin: auto;
  max-width: 1440px;
  display: grid;
  column-gap: 1rem;
  row-gap: 1rem;

  @media ${a.o} {
    padding: 1rem;
    grid-template-columns: 22.25rem 3fr;
  }
`,ts=s.U.div.withConfig({displayName:"product-essentials__EssentialsBanner",componentId:"sc-9d21b00c-2"})`
  position: relative;
  border-radius: 2rem;
  padding: 3rem 1rem 1rem;
  display: flex;
  flex-direction: column;
  color: var(--fill-primary);
  overflow: hidden;

  * {
    color: inherit;
  }

  @media ${a.o} {
    padding: 1rem;
    padding-top: 6.25rem;
    grid-column: 1 / span 2;
  }
`,tl=s.U.p.withConfig({displayName:"product-essentials__EssentialsSubtitle",componentId:"sc-9d21b00c-3"})`
  ${$.L};
  position: relative;
  margin-top: auto;

  @media ${a.o} {
    margin-left: 1.5rem;
    font-size: var(--font-size-500);
  }
`,td=s.U.h2.withConfig({displayName:"product-essentials__EssentialsTitle",componentId:"sc-9d21b00c-4"})`
  ${$.q};
  position: relative;
  margin-top: 10px;
  margin-bottom: 3rem;

  @media ${a.o} {
    margin-top: 1rem;
    margin-bottom: 0;
    margin-left: 1.5rem;
    text-wrap: auto;
    font-size: var(--font-size-1200);
  }
`,tc=s.U.img.withConfig({displayName:"product-essentials__EssentialsBannerBackground",componentId:"sc-9d21b00c-5"})`
  display: block;
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  object-fit: cover;
  object-position: center left;

  @media ${a.o} {
    object-position: center 20%;
  }
`,tp=s.U.div.withConfig({displayName:"product-essentials__EssentialsBannerVideoBackground",componentId:"sc-9d21b00c-6"})`
  display: block;
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  object-fit: cover;

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,tm=s.U.div.withConfig({displayName:"product-essentials__EssentialsOverlay",componentId:"sc-9d21b00c-7"})`
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  background-color: black;
  opacity: 0.2;
`,tu=s.U.div.withConfig({displayName:"product-essentials__BannerTile",componentId:"sc-9d21b00c-8"})`
  margin: 0 1rem;
  position: relative;
  overflow: hidden;
  border-radius: 2rem;
  order: 3;

  @media ${a.o} {
    margin: 0;
    order: unset;
  }
`,tg=s.U.div.withConfig({displayName:"product-essentials__BannerTileVideo",componentId:"sc-9d21b00c-9"})`
  video {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 100%;
    max-height: 100%;
  }
`,th=s.U.img.withConfig({displayName:"product-essentials__BannerTileImage",componentId:"sc-9d21b00c-10"})`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;e.s(["f",0,({productInfo:e,essentials:t,bundleItems:n,selectedSku:r=!1,microbiomeModule:o=null})=>{if(!t)return null;let{title:a,subHeader:s,propositions:l,tiles:d,miniBannerVideoUrl:c,miniBannerVideo:p}=t;if(!a||!l||!d?.[0])return null;let m=d[0],u=iC(d[1]),g=u&&(c||p),h="string"==typeof r&&r===et.g.DAILY_SYNBIOTIC;return(0,i.jsx)(to,{children:(0,i.jsxs)(ta,{className:`${g?"full-grid":"mini-grid"}`,children:[(0,i.jsxs)(ts,{children:[(0,i.jsxs)(i.Fragment,{children:["video"===m.kind&&(0,i.jsx)(tp,{children:(0,i.jsx)(iW.f,{src:m.sources[0].url})}),"video"!==m.kind&&(0,i.jsx)(tc,{src:m?.url,alt:m?.alt,loading:"lazy"})]}),(0,i.jsx)(tm,{}),(0,i.jsx)(tl,{children:s}),(0,i.jsx)(td,{children:a}),(0,i.jsx)(tr,{propositions:l})]}),o,g&&(0,i.jsxs)(tu,{children:[(0,i.jsx)(th,{src:u?.url,alt:u?.alt,loading:"lazy"}),(0,i.jsx)(tg,{children:(0,i.jsx)(iW.f,{src:c,backupSrc:p?.kind==="video"?p.sources[0]?.url:void 0})})]}),(0,i.jsx)(i3,{productInfo:e,essentials:t,bundleItems:n,isDSVariant:h})]})})}],910654);var tf=e.i(572905);let tx=s.U.div.withConfig({displayName:"product-benefit-images__ImagesWrapper",componentId:"sc-8e9318aa-0"})`
  --small-image: 8.875rem;

  max-height: 27.5rem;
  max-width: 38.5625rem;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr var(--small-image);
  grid-template-rows: repeat(2, auto);
  gap: 1rem;
  overflow: hidden;

  @media ${a.o} {
    --small-image: 13.25rem;
  }
`,ty=s.U.div.withConfig({displayName:"product-benefit-images__ImageWrapper",componentId:"sc-8e9318aa-1"})`
  overflow: hidden;
`,tb=s.U.img.withConfig({displayName:"product-benefit-images__BenefitImage",componentId:"sc-8e9318aa-2"})`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,tv=({image:e,extraStyles:t})=>{let n=e8({mediaItem:e,mediaSize:"medium"});return(0,i.jsx)(tb,{ref:n.ref,src:n.src,alt:e.alt,style:{...t,...n.blurStyles}})},tw=({images:e})=>(0,i.jsx)(tx,{children:e?.map((t,n)=>{let r,o,a,s;return(0,i.jsx)(ty,{style:(r="1",o=`${n+1}`,a="2rem",s="100%",e?.length===1?o="1 / span 2":e?.length===3&&(0===n&&(r="1 / span 2"),2===n&&(r="2",o="2"),1===n?a="100%":2===n&&(a="1rem"),n>0&&(s="var(--small-image)")),{gridRow:r,gridColumn:o,height:s,borderRadius:a}),children:(0,i.jsx)(tv,{image:t})},`benefit-image-${t.mediumUrl}`)})}),t_=s.U.div.withConfig({displayName:"ds-product-benefit-images__ImagesWrapper",componentId:"sc-bd8edce8-0"})`
  --small-image: 8.875rem;

  height: fit-content;
  max-width: 38.5625rem;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr var(--small-image);
  grid-template-rows: repeat(2, auto);
  gap: 1rem;
  overflow: hidden;

  @media ${a.o} {
    --small-image: 13.25rem;
  }
`,tj=s.U.div.withConfig({displayName:"ds-product-benefit-images__ImagesOnlyWrapper",componentId:"sc-bd8edce8-1"})`
  --small-image: 8.875rem;

  height: fit-content;
  max-width: 38.5625rem;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr var(--small-image);
  grid-template-rows: auto;
  gap: 1rem;
  overflow: hidden;

  @media ${a.o} {
    --small-image: 13.25rem;
  }
`,tC=s.U.div.withConfig({displayName:"ds-product-benefit-images__VideoOnlyRoot",componentId:"sc-bd8edce8-2"})`
  width: 100%;
  max-width: 38.5625rem;
`,tI=s.U.div.withConfig({displayName:"ds-product-benefit-images__ImageWrapper",componentId:"sc-bd8edce8-3"})`
  overflow: hidden;
`,tU=s.U.img.withConfig({displayName:"ds-product-benefit-images__BenefitImage",componentId:"sc-bd8edce8-4"})`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,tN=s.U.div.withConfig({displayName:"ds-product-benefit-images__VideoWrapper",componentId:"sc-bd8edce8-5"})`
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 358 / 202;
  cursor: pointer;

  @media ${a.o} {
    aspect-ratio: unset;
    height: 21.75rem;
  }

  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }
`,tk=s.U.div.withConfig({displayName:"ds-product-benefit-images__VideoControls",componentId:"sc-bd8edce8-6"})`
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  display: flex;
  gap: 0.5rem;
`,tS=s.U.button.withConfig({displayName:"ds-product-benefit-images__ControlButton",componentId:"sc-bd8edce8-7"})`
  box-sizing: border-box;
  height: 2.25rem;
  min-width: 4rem;
  padding: 0 0.875rem;
  border: none;
  border-radius: 9999px;
  background: var(--color-dark-opacity-20);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;

  &:focus-visible {
    outline: solid 2px #fff;
    outline-offset: 2px;
  }

  svg {
    display: block;
    width: 1.25rem;
    height: 1.25rem;
    flex-shrink: 0;
  }
`,t$=s.U.div.withConfig({displayName:"ds-product-benefit-images__CaptionOverlay",componentId:"sc-bd8edce8-8"})`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  max-width: 90%;
  padding: 0.25rem 0.625rem;
  border-radius: 0.25rem;
  background: var(--color-dark-opacity-60);
  color: var(--color-light-opacity-100);
  font-size: 14px;
  line-height: 1.4;
  text-align: center;
  pointer-events: none;

  @media ${a.o} {
    font-size: 16px;
  }
`,tT=({image:e,extraStyles:t={}})=>{let n=e8({mediaItem:e,mediaSize:"medium"});return e?.mediumUrl?.endsWith(".mp4")?(0,i.jsx)("video",{src:e.url||e.mediumUrl,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,style:{display:"block",width:"100%",height:"100%",objectFit:"cover",...t}}):(0,i.jsx)(tU,{ref:n.ref,src:n.src,alt:e.alt,style:{...t,...n.blurStyles}})},tB=e=>0===e?{gridColumn:"1 / span 2",borderRadius:"2rem"}:1===e?{borderRadius:"1rem",maxHeight:"var(--small-image)"}:{borderRadius:"100%",maxHeight:"var(--small-image)"},tP=({images:e,video:n,videoCaptionsUrl:r,variant:o})=>{let a="images-only"!==o?r:null,s=(0,t.useRef)(null),l=n?.sources[0]?.url,[d,c]=(0,t.useState)(""),[p,m]=(0,t.useState)(!0),[u,g]=(0,t.useState)(!0),h=(0,t.useRef)([]);(0,t.useEffect)(()=>{a&&fetch(a).then(e=>e.text()).then(e=>{h.current=(e=>{let i=[];for(let t of e.replace(/\r\n/g,"\n").split("\n\n")){let e=t.trim().split("\n"),n=e.find(e=>e.includes("-->"));if(!n)continue;let[r,o]=n.split("-->").map(e=>e.trim()),a=e=>{let i=e.split(":"),[t,n]=(i.pop()||"0").split("."),r=parseInt(i.pop()||"0",10);return 3600*parseInt(i.pop()||"0",10)+60*r+parseInt(t,10)+parseInt(n||"0",10)/1e3},s=e.indexOf(n)+1,l=e.slice(s).join(" ").trim();l&&i.push({start:a(r),end:a(o),text:l})}return i})(e)}).catch(()=>{})},[a]),(0,t.useEffect)(()=>{let e=s.current;if(!e||!a)return;let i=()=>{let i=e.currentTime,t=h.current.find(e=>i>=e.start&&i<=e.end);c(t?.text||"")};return e.addEventListener("timeupdate",i),()=>e.removeEventListener("timeupdate",i)},[a,l]),(0,t.useEffect)(()=>{let e=s.current;if(!e)return;m(!e.paused),g(e.muted);let i=()=>m(!0),t=()=>m(!1);return e.addEventListener("play",i),e.addEventListener("pause",t),()=>{e.removeEventListener("play",i),e.removeEventListener("pause",t)}},[l]);let f=()=>{let e=s.current;e&&(e.paused?e.play():e.pause())},x=(0,i.jsxs)(tN,{style:tB(0),onClick:f,children:[(0,i.jsx)("video",{ref:s,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,children:n?.sources.map(e=>(0,i.jsx)("source",{src:e.url},e.url))},l),(0,i.jsxs)(tk,{onClick:e=>e.stopPropagation(),children:[(0,i.jsx)(tS,{type:"button",onClick:()=>{let e=s.current;e&&(e.muted=!e.muted,g(e.muted))},"aria-label":u?"Unmute":"Mute",children:u?(0,i.jsx)(ei.f,{name:"volume-off"}):(0,i.jsx)(ei.f,{name:"volume-on"})}),(0,i.jsx)(tS,{type:"button",onClick:f,"aria-label":p?"Pause":"Play",children:p?(0,i.jsx)(ei.f,{name:"pause"}):(0,i.jsx)(ei.f,{name:"play"})})]}),d&&(0,i.jsx)(t$,{children:d})]});return"images-only"===o?(0,i.jsx)(tj,{children:e?.slice(0,2).map((e,t)=>(0,i.jsx)(tI,{style:{gridColumn:0===t?1:2,gridRow:1,...tB(t+1)},children:(0,i.jsx)(tT,{image:e})},`benefit-image-${e.mediumUrl}`))}):"video-only"===o?(0,i.jsx)(tC,{children:x}):(0,i.jsxs)(t_,{children:[x,e?.slice(0,2).map((e,t)=>(0,i.jsx)(tI,{style:tB(t+1),children:(0,i.jsx)(tT,{image:e})},`benefit-image-${e.mediumUrl}`))]})},tL=s.U.div.withConfig({displayName:"product-benefits__BenefitsWrapper",componentId:"sc-91c249df-0"})`
  margin: auto;
  padding: 3.5rem 1rem;
  max-width: 1440px;
  display: flex;
  flex-direction: column;
  align-items: center;

  ${({$isDS:e})=>e&&`
    align-items: flex-start;
  `}

  @media ${a.o} {
    padding: 5rem 1.875rem;

    ${({$isDS:e})=>e&&`
      align-items: center;
    `}
  }
`,tD=s.U.div.withConfig({displayName:"product-benefits__BenefitsContents",componentId:"sc-91c249df-1"})`
  margin-top: 2.5rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  row-gap: 2.5rem;

  @media ${a.o} {
    margin-top: 3.5rem;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 8px;
  }
`,tz=s.U.div.withConfig({displayName:"product-benefits__DSBenefitVideoMobileSlot",componentId:"sc-91c249df-2"})`
  width: 100%;
  margin-top: 2rem;

  @media ${a.o} {
    display: none;
  }
`,tE=s.U.div.withConfig({displayName:"product-benefits__DSDesktopBenefitMediaSlot",componentId:"sc-91c249df-3"})`
  display: none;

  @media ${a.o} {
    display: block;
  }
`,tM=s.U.div.withConfig({displayName:"product-benefits__DSMobileBenefitImagesSlot",componentId:"sc-91c249df-4"})`
  width: 100%;

  @media ${a.o} {
    display: none;
  }
`,tO=s.U.h2.withConfig({displayName:"product-benefits__BenefitTitle",componentId:"sc-91c249df-5"})`
  margin-bottom: 1.5rem;
  font-size: 32px;
  font-weight: 400;
  line-height: 110%;
  letter-spacing: -0.64px;
  text-wrap: unset;
  text-align: center;
  color: var(--text-primary);

  ${({$isDS:e})=>e&&`
    text-align: left;

    @media ${a.o} {
      text-align: center;
    }
  `}

  @media ${a.o} {
    font-size: 48px;
    letter-spacing: -0.96px;
  }
`,tA=s.U.div.withConfig({displayName:"product-benefits__BenefitIntro",componentId:"sc-91c249df-6"})`
  max-width: 40rem;

  ${({$isDS:e})=>e&&`
    text-align: left;
  `}

  @media ${a.o} {
    text-align: center;
  }
`,tH=s.U.ul.withConfig({displayName:"product-benefits__ButtonWrapper",componentId:"sc-91c249df-7"})`
  position: relative;
  padding: 0rem 0.5rem;
  list-style: none;

  @media ${a.o} {
    padding: 1rem 2rem;
  }
`,tR=s.U.li.withConfig({displayName:"product-benefits__WeekItem",componentId:"sc-91c249df-8"})`
  position: relative;
  padding-left: 2rem;
  opacity: 0.25;
  transition: opacity 0.2s;

  & + & {
    margin-top: 2.5rem;
  }

  &.selected {
    opacity: 1;
  }

  &:not(:last-of-type)::before {
    content: '';
    position: absolute;
    left: 0;
    top: 13px;
    height: calc(3rem + 100%);
    width: 1px;
    background-color: black;
    opacity: 0.25;
    transition: opacity 0.2s;
  }

  &::after {
    content: '';
    position: absolute;
    left: -3px;
    top: 13px;
    border-radius: 100%;
    height: 7px;
    width: 7px;
    background-color: black;
    opacity: 0.25;
    transition: opacity 0.2s;
  }

  &:has(~ .selected)::before,
  &:has(~ .selected)::after,
  &.selected::after {
    opacity: 1;
  }
`,tF=s.U.p.withConfig({displayName:"product-benefits__WeekTitle",componentId:"sc-91c249df-9"})`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  color: var(--text-primary);
`,tW=s.U.span.withConfig({displayName:"product-benefits__WeekPill",componentId:"sc-91c249df-10"})`
  border-radius: 2rem;
  padding: 0 12px;
  height: 1.875rem;
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  line-height: 1;
  letter-spacing: 0.56px;
  text-wrap: nowrap;
  background-color: var(--fill-brand);
  color: var(--text-inverse-primary);
`,tY=s.U.ul.withConfig({displayName:"product-benefits__WeekBenefits",componentId:"sc-91c249df-11"})`
  margin-top: 0.5rem;
  padding-left: 1.25rem;
  list-style: disc;

  &.single-benefit {
    padding-left: 0;
    list-style: none;
  }
`,tV=s.U.div.withConfig({displayName:"product-benefits__HowToUse",componentId:"sc-91c249df-12"})`
  margin: 1rem 0;
  border-radius: 1rem;
  padding: 1rem;
  padding-left: 0;
  display: flex;
  align-items: center;
  background-color: var(--fill-secondary);
  overflow: hidden;

  @media ${a.o} {
    margin: 2rem 1.5rem 0;
  }
`,tG=s.U.img.withConfig({displayName:"product-benefits__HowToUseImage",componentId:"sc-91c249df-13"})`
  width: 5.25rem;
  height: 5.25rem;
  object-fit: contain;
`,tX=s.U.ul.withConfig({displayName:"product-benefits__HowToUseList",componentId:"sc-91c249df-14"})`
  margin-left: 1rem;
  list-style-position: outside;
  font-size: 14px;
  list-style-type: disc;

  @media ${a.o} {
    font-size: 16px;
  }

  & li {
    font-size: inherit;
  }
`,tq=s.U.button.withConfig({displayName:"product-benefits__OpenTrialsButton",componentId:"sc-91c249df-15"})`
  appearance: none;
  display: inline-flex;
  margin-top: 1rem;
  border: 0;
  align-items: center;
  gap: 0.5rem;
  text-decoration: underline;
  font-weight: 500;
  color: var(--text-primary);
  background-color: transparent;
  cursor: pointer;
`;e.s(["f",0,({benefits:e,isDS:n=!1,productInfo:r,clinicalTrials:o})=>{if(!e)return null;let a=(0,t.useRef)(null),[s,l]=(0,t.useState)(0),[d,c]=(0,t.useState)(!1),[p,m]=(0,t.useState)(!1);(0,t.useEffect)(()=>{m(!0)},[]);let u=Array.from({length:n||e.steps?.[3]?.week?4:3},(i,t)=>e.steps?.[t]??{}),g=e.pillColor,h=e.images,x=e.howToUseText;if(!x)return null;let{cleaned:y,encoded:b}=(0,tf.y)(x),v=y.split(".").filter(e=>""!==e.trim());(0,t.useEffect)(()=>{let e=()=>{if(!a.current)return;let e=a.current.getBoundingClientRect();l(Math.max(Math.min(Math.floor(100*(window.innerHeight-e.y-e.height/2)/window.innerHeight/(100/u.length-1)),u.length-1),0))};return window.removeEventListener("scroll",e),window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)},[]);try{return(0,i.jsx)(tL,{$isDS:n,children:p&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(tO,{$isDS:n,children:[n&&(0,i.jsxs)(i.Fragment,{children:["The DS-01",(0,i.jsx)("sup",{children:"®"})," difference:",(0,i.jsx)("br",{}),"Benefits that build over time"]}),!n&&"Benefits that build over time."]}),(0,i.jsx)(tA,{$isDS:n,children:e.introContent}),r&&n&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(tq,{onClick:function(){c(!0),(0,f.z)("Button Clicked",{buttonName:"See Clinical Evidence",location:"PDP"})},children:["See Clinical Evidence",(0,i.jsx)(ei.f,{name:"arrow-right",size:"md"})]}),(0,i.jsx)(ib,{productInfo:r,isOpen:d,setIsOpen:c,contents:ij(o,{newLineToBreak:!0})??""})]}),n&&(0,i.jsx)(tz,{children:(0,i.jsx)(tP,{variant:"video-only",images:h??[],video:e.video,videoCaptionsUrl:e.videoCaptionsUrl})}),(0,i.jsxs)(tD,{children:[(0,i.jsxs)("div",{children:[(0,i.jsx)(tH,{ref:a,children:u.map((e,t)=>{let r;return(0,i.jsxs)(tR,{className:s>=t?"selected":"",children:[(0,i.jsxs)(tF,{children:[(0,i.jsx)(tW,{style:{background:g},children:n?`${e.week} ${e.timeframe||"Weeks"}`:(r=e.week,/^\d/.test(r??"")?`Week ${r}`:r)}),(0,i.jsx)("span",{dangerouslySetInnerHTML:{__html:iO(e?.overview||"")}})]}),e.bullets&&(0,i.jsx)(tY,{className:`${1===e.bullets.length?"single-benefit":""}`,children:e.bullets.map((e,n)=>(0,i.jsx)("li",{children:e},`benefit-${t}-${n}`))})]},`week-benefits=${e.week}`)})}),(0,i.jsxs)(tV,{children:[e.howToUseImage&&(0,i.jsx)(tG,{src:iI(e.howToUseImage,"medium"),alt:e.howToUseImage.alt}),(0,i.jsxs)("div",{children:[(0,i.jsxs)("p",{children:[(0,i.jsx)("strong",{children:"How to Use:"}),b]}),(0,i.jsx)(tX,{children:v.map(e=>(0,i.jsxs)("li",{children:[e.trim(),"."]},`how-to-use-${e}`))})]})]})]}),!n&&(0,i.jsx)(tw,{images:h}),n&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(tE,{children:(0,i.jsx)(tP,{variant:"full",images:h??[],video:e.video,videoCaptionsUrl:e.videoCaptionsUrl})}),(0,i.jsx)(tM,{children:(0,i.jsx)(tP,{variant:"images-only",images:h??[],video:e.video,videoCaptionsUrl:e.videoCaptionsUrl})})]})]})]})})}catch(e){return console.error(e),null}}],714863);let tK=s.U.div.withConfig({displayName:"product-testing__TestingWrapper",componentId:"sc-e51581ea-0"})`
  padding: 3.5rem 1rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  background-color: var(--fill-tertiary);

  @media ${a.o} {
    padding: 5rem;
    flex-direction: row;
  }
`,tJ=s.U.div.withConfig({displayName:"product-testing__TestingCardWrapper",componentId:"sc-e51581ea-1"})`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;

  @media ${a.o} {
    flex-direction: row;
  }
`,tQ=s.U.h2.withConfig({displayName:"product-testing__TestingTitle",componentId:"sc-e51581ea-2"})`
  font-size: 2rem;
  font-weight: 350;
  line-height: 110%;
  letter-spacing: -0.64px;

  @media ${a.o} {
    font-size: 3rem;
  }
`,tZ=s.U.div.withConfig({displayName:"product-testing__TestingContent",componentId:"sc-e51581ea-3"})`
  max-width: 31rem;

  * {
    color: var(--text-primary);
  }
`,t0=s.U.img.withConfig({displayName:"product-testing__TestingCardImage",componentId:"sc-e51581ea-4"})`
  max-width: 2rem;

  @media ${a.o} {
    max-width: unset;
  }
`,t1=s.U.p.withConfig({displayName:"product-testing__TestingContentDescription",componentId:"sc-e51581ea-5"})`
  margin-top: 1.5rem;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.16px;
`,t5=s.U.div.withConfig({displayName:"product-testing__TestingCard",componentId:"sc-e51581ea-6"})`
  border-radius: 1rem;
  padding: 1.5rem 1rem 1rem;
  flex: 1 0 0;
  display: flex;
  align-items: center;
  gap: 1rem;
  background-color: var(--scrim-glass-dark-08);

  @media ${a.o} {
    max-width: 16rem;
    width: 100%;
    height: 11rem;
    flex-direction: column;
    text-align: center;
    justify-content: center;
    background-color: var(--fill-secondary);
  }
`,t2=s.U.p.withConfig({displayName:"product-testing__TestingCardContent",componentId:"sc-e51581ea-7"})`
  font-size: 14px;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.07px;
  color: var(--text-primary);
`;e.s(["f",0,function({testingModule:e,productInfo:n}){let r=(0,t.useMemo)(()=>({content:(e.content||"").replace("PRODUCT-TITLE",n.shortTitle),cardInfo:(e.cards??[]).map(e=>({cardContent:e.text,cardMedia:e.icon})).filter(e=>e.cardContent&&e.cardMedia)}),[e]);return(0,i.jsxs)(tK,{children:[(0,i.jsxs)(tZ,{children:[(0,i.jsx)(tQ,{children:e.title}),(0,i.jsx)(t1,{children:r.content})]}),(0,i.jsx)(tJ,{children:r.cardInfo.map(e=>(0,i.jsxs)(t5,{children:[(0,i.jsx)(t0,{src:e.cardMedia?.url,alt:e.cardMedia?.alt}),(0,i.jsx)(t2,{children:e.cardContent})]},`testing-card-${e.cardContent}`))})]})}],728858)}]);

//# debugId=fba55573-831c-b5b3-4d7e-e1d841e4a3de
//# sourceMappingURL=1bc43ha68ezqn.js.map