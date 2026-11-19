;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="fa023089-331f-8b1e-2189-ac7d429ab198")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,509713,(e,i,t)=>{let a="/account/journey";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(877529)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([a])})},651459,e=>{e.v(i=>Promise.all(["static/chunks/3hl97okugne3g.js","static/chunks/18fqyecgqaqw5.js"].map(i=>e.l(i))).then(()=>i(600740)))},107647,e=>{"use strict";e.s(["f",0,e=>{switch(e.split("-")[0]?.toLowerCase()){case"pds":return{code:"PDS-08",name:"Pediatric Synbiotic",trademark:"registered"};case"vs":return{code:"VS-01",name:"Vaginal Synbiotic",trademark:"trademark"};case"am":return{code:"ENERGY + FOCUS",name:"Energy + Focus",trademark:"registered"};case"pm":return{code:"SLEEP + RESTORE",name:"Sleep + Restore",trademark:"registered"};case"dm":return{code:"DAILY MULTI",name:"Daily Multivitamin",trademark:"trademark"};default:return{code:"FEMININE BALANCE®",name:"Daily Feminine Balance",trademark:"registered"}}}])},555482,e=>{e.v(i=>Promise.all(["static/chunks/32c-2hix_ed6-.js","static/chunks/3gzvi-gfv_ah3.js"].map(i=>e.l(i))).then(()=>i(481953)))},319148,e=>{e.v(i=>Promise.all(["static/chunks/011d2ejnfjfsq.js","static/chunks/3gzvi-gfv_ah3.js"].map(i=>e.l(i))).then(()=>i(436777)))},877529,e=>{"use strict";var i=e.i(391398),t=e.i(125296),a=e.i(760814),n=e.i(186233),r=e.i(596639),s=e.i(191788),o=e.i(435187),l=e.i(215417);let d=[{title:"Complete your Profile",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784595694/member-experience/evergreen/polaroid-onboarding.png",imageAlt:"A person filling out a form on a laptop",description:"Tell us more about yourself and earn 40 points at the same time.",buttonLabel:"Continue Onboarding",buttonHref:"/onboarding"},{title:"Save more, waste less",playbackId:"VxsES8YF1XaX5XEzhJCVZETmBs5V1LI6yyLn1hLG70000",imageAlt:"The World Spinning",description:"Get discounted 3- or 6-month refills, and fewer deliveries, with our Sustainable Refill Program°",buttonLabel:"Enroll Now",buttonHref:"/account/subscriptions/srp-enroll"},{title:"Give $25, Get $25",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784595695/member-experience/evergreen/polaroid-refer.png",imageAlt:"Two people high-fiving each other",description:"Share the benefits of Seed with your ecosystem and earn each time someone joins.",buttonLabel:"Refer a Friend",buttonHref:"/account/refer"},{title:"Bundle and Save 25%",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784595690/member-experience/evergreen/polaroid-bundle.png",imageAlt:"A person holding a tablet with a graph on it",description:"Pair DS-01® with another Seed formulation and save on your subscription—for a limited time.",buttonLabel:"Learn More",buttonHref:"/new-products"}];var c=e.i(341949);let p=a.U.div.withConfig({displayName:"EvergreenDeck__EvergreenDeckWrapper",componentId:"sc-1e34ace-0"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  width: 100%;

  @media ${c.l} {
    width: 50%;
  }
`,m=({cards:e=d,onboardingComplete:t=!1})=>{if(t)e=e.filter(e=>"Complete your Profile"!==e.title);else{let i=(e=e.filter(e=>"Bundle and Save 25%"!==e.title)).findIndex(e=>"Save more, waste less"===e.title);if(-1!==i){let[t]=e.splice(i,1);e.push(t)}}return(0,i.jsx)(p,{children:e.map(e=>(0,i.jsx)(l.f,{image:e.image,fallbackImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1741953787/IMG_Seed_DS-01_Jar_Talent_ChelsieCraig_792-PourOption_240520_final_1.png",imageAlt:e.imageAlt?e.imageAlt:"People in a field",playbackId:e.playbackId,title:e.title,children:e.description,badgeLabel:e.badgeLabel?e.badgeLabel:void 0,buttonLabel:e.buttonLabel,buttonHref:e.buttonHref,onButtonClick:e.onButtonClick&&e.onButtonClick,row:!0},e.title))})};var f=e.i(417532),g=e.i(401856),u=e.i(309675);let h=a.U.sup.withConfig({displayName:"styles__SupReg",componentId:"sc-ef38f3d8-0"})`
  font-size: 20px;

  @media ${c.t} {
    font-size: 30px;
  }
`,x=a.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-ef38f3d8-1"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);

  @media ${c.t} {
    justify-content: space-between;
    gap: var(--spacing-80);
  }

  @media ${c.l} {
    width: 50%;
  }
`,b=a.U.div.withConfig({displayName:"styles__TopContainer",componentId:"sc-ef38f3d8-2"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-16);

  @media ${c.t} {
    gap: var(--spacing-24);
  }
`,y=a.U.div.withConfig({displayName:"styles__BottomContainer",componentId:"sc-ef38f3d8-3"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-32);

  @media ${c.t} {
    gap: var(--spacing-48);
  }
`,v=a.U.h2.withConfig({displayName:"styles__BenefitsTitle",componentId:"sc-ef38f3d8-4"})`
  ${g.q}
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 0;

  @media ${c.t} {
    ${g.T}
  }
`,_=a.U.span.withConfig({displayName:"styles__ProductTitle",componentId:"sc-ef38f3d8-5"})`
  ${g.q}
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  flex-wrap: wrap;

  @media ${c.t} {
    ${g.T}
  }
`,w=a.U.span.withConfig({displayName:"styles__ProductCode",componentId:"sc-ef38f3d8-6"})`
  font: inherit;
  color: var(--text-primary);
  letter-spacing: inherit;
  white-space: nowrap;
`,j=(0,a.U)(f.f).withConfig({displayName:"styles__ViewChapters",componentId:"sc-ef38f3d8-7"})``,C=a.U.div.withConfig({displayName:"styles__UserStatisticsContainer",componentId:"sc-ef38f3d8-8"})`
  display: flex;
  align-items: stretch;
  align-self: stretch;
  gap: var(--spacing-8);
  flex-direction: row;

  @media ${c.h} {
    flex-direction: column;
  }

  @media ${c.t} {
    gap: var(--spacing-24);
  }
`,S=a.U.div.withConfig({displayName:"styles__Statistic",componentId:"sc-ef38f3d8-9"})`
  display: flex;
  flex-direction: column;
  flex: 1 0 0;
  /* Lets the columns shrink so long labels wrap instead of forcing overflow. */
  min-width: 0;
  align-items: flex-start;
  gap: var(--spacing-4);
  padding-left: var(--spacing-16);
  border-left: 1px solid var(--outline-neutral);

  @media ${c.t} {
    padding-left: var(--spacing-24);
  }

  @media ${c.l} {
    border-left: unset;
    padding-left: 0;
  }

  @media (min-width: 1086px) {
    border-left: 1px solid var(--outline-neutral);
    padding-left: var(--spacing-24);
  }
`,k=a.U.p.withConfig({displayName:"styles__StatisticValue",componentId:"sc-ef38f3d8-10"})`
  ${g.v}
  color: var(--text-primary);
  margin: 0;
  width: 100%;

  @media ${c.t} {
    ${g.q}
  }
`,N=a.U.p.withConfig({displayName:"styles__StatisticLabel",componentId:"sc-ef38f3d8-11"})`
  ${g.t}
  color: var(--text-primary);
  margin: 0;
  width: 100%;
  text-transform: uppercase;
`,$=a.U.div.withConfig({displayName:"styles__MediaWrapper",componentId:"sc-ef38f3d8-12"})`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  /* Product image is centered in the card at both breakpoints. */
  align-self: center;
  /* Mobile frame: 244 × 239 (≈ square). */
  max-width: 244px;
  border-radius: var(--radius-lg);
  overflow: hidden;

  @media ${c.t} {
    /* Desktop frame: 330 × 323 (≈ square). */
    max-width: 330px;
  }
`,I=(0,a.U)(u.default).withConfig({displayName:"styles__ProductImage",componentId:"sc-ef38f3d8-13"})`
  object-fit: cover;
  object-position: center;
`;var P=e.i(964717),U=e.i(107647),L=e.i(490948);let T=({firstName:e="Member",pointsBalance:t,subscriptionLength:a,daysOnSub:n,sku:r,productName:s="Daily Synbiotic",openChapters:o})=>{let{code:l,name:d,trademark:c}=(0,U.f)(r),p="registered"===c?"®":"trademark"===c?"™":"";return(0,i.jsxs)(x,{children:[(0,i.jsxs)(b,{children:[(0,i.jsx)(L.f,{text:`Welcome back, ${e}`}),(0,i.jsxs)(v,{children:["Your benefits are building with ","\n",(0,i.jsxs)(_,{children:[(0,i.jsxs)(w,{children:[l,(0,i.jsx)(h,{children:p})]}),d]})]}),(0,i.jsxs)(j,{glass:!0,light:!0,onClick:o,children:[(0,i.jsx)(P.f,{name:"table-of-contents"}),"View Journey"]})]}),(0,i.jsxs)(y,{children:[(0,i.jsx)($,{children:(0,i.jsx)(I,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1782143925/lander-jam/live-pages/gold1/ds01-product-cutout.png",alt:s,fill:!0})}),(0,i.jsxs)(C,{children:[(0,i.jsxs)(S,{children:[(0,i.jsx)(k,{children:String(t??0).padStart(2,"0")}),(0,i.jsx)(N,{children:"Points"})]}),(0,i.jsxs)(S,{children:[(0,i.jsx)(k,{children:String(a??0).padStart(2,"0")}),(0,i.jsx)(N,{children:1===a?"Subscription":"Subscriptions"})]}),(0,i.jsxs)(S,{children:[(0,i.jsx)(k,{children:String(n??0).padStart(2,"0")}),(0,i.jsxs)(N,{children:["Days on ",l,(0,i.jsx)("sup",{children:p})]})]})]})]})]})},q=a.U.div.withConfig({displayName:"styles__EvergreenParentWrapper",componentId:"sc-764468ba-0"})`
  display: flex;
  flex-direction: column;
  padding: 104px var(--spacing-16) var(--spacing-16) var(--spacing-16);
  width: 100%;
  gap: var(--spacing-40);

  @media ${c.l} {
    max-width: 1440px;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 104px var(--spacing-48) 104px;
  }
`,B=({onboardingComplete:e=!1,firstName:t="Member",pointsBalance:a=100,subscriptionLength:n=30,daysOnSub:r=15,sku:s="daily-synbiotic",openChapter:o})=>(0,i.jsxs)(q,{children:[(0,i.jsx)(T,{firstName:t,pointsBalance:a,subscriptionLength:n,daysOnSub:r,sku:s,openChapters:()=>o?.(!0)}),(0,i.jsx)(m,{onboardingComplete:e})]});var A=e.i(855368),D=e.i(16196),E=e.i(795650),M=e.i(833021);let z=a.Q`
  main {
    overflow: visible !important;
    margin-top: calc(var(--flag-margin) + var(--spacing-8));
    background-color: var(--fill-primary);
    
    @media ${c.o} {
      margin-top: var(--flag-margin);
    }
  }
  body {
    scrollbar-width: none;
  }
  body::-webkit-scrollbar {
    display: none;
  }
`,V=()=>{let{userState:e}=(0,s.useContext)(r.q),{productCode:t,setIsBottomsheetOpen:a}=(0,D.w)(),{data:l}=(0,n.Z)(),{data:d}=(0,o.X)(),{data:c}=(0,n.T)(),p=(0,M.r)(d,t),m=p?(0,E.a)(p):void 0,f=c?.find(e=>e.name.includes("complete_profile"));return(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(A.t,{children:(0,i.jsx)(A.N,{children:(0,i.jsxs)(A.r,{className:"container",children:[(0,i.jsx)(z,{}),(0,i.jsx)(A.G,{children:(0,i.jsx)(B,{onboardingComplete:!!f?.timesUsed,firstName:e?.firstName??"Member",pointsBalance:l?.pointsBalance??0,subscriptionLength:d?.length,daysOnSub:m,sku:"daily-synbiotic",openChapter:()=>a(!0)})})]})})})})};var G=e.i(491671);let O=Object.assign((0,t.f)(()=>(0,i.jsx)(V,{})),{getLayout:G.u});e.s(["__N_SSG",0,!0,"default",0,O],877529)}]);

//# debugId=fa023089-331f-8b1e-2189-ac7d429ab198
//# sourceMappingURL=2fu1xgor6ing7.js.map