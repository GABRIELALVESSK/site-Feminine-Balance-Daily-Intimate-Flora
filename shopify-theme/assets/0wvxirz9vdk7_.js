;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="886f4a23-e0ad-6866-e8fd-e0cf08125b77")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[823504,763650,e=>{var t=e.i(893930),i=e.i(501257);async function a(e){let t=await (0,i.j)(`/region/options/${e}/countries/?format=json`);return(await t.json()).map(e=>({name:e.name,code:e.iso_code_2}))}async function o(e,t){let a=await (0,i.j)(`/region/options/${t}/regions/${e}/?format=json`);return(await a.json()).map(e=>({name:e.name,code:e.code,id:e.name,option:e.name}))}e.s(["f",0,e=>(0,t.f)({queryKey:["countries",e],queryFn:()=>a(e),initialData:[{name:"United States of America",code:"US"}]})],823504),e.s(["f",0,(e,i)=>(0,t.f)({queryKey:["regions",e,i],queryFn:()=>o(e,i),initialData:[]})],763650)},282295,e=>{var t=e.i(893930),i=e.i(501257);async function a(){return await (await (0,i.j)("/api/external/invoice/")).json()}e.s(["f",0,()=>(0,t.f)({queryKey:["invoices"],queryFn:async()=>(()=>{let e=localStorage.getItem("userState");if(!e)return!1;try{let t=JSON.parse(e);return t?.isShopifyUser&&!t?.account}catch{return!1}})()?[]:a(),initialData:void 0,refetchOnWindowFocus:!1,refetchOnMount:!1,refetchOnReconnect:!1})],282295)},517577,e=>{var t=e.i(391398),i=e.i(760814),a=e.i(148225),o=e.i(816416);let r=i.U.div.withConfig({displayName:"SiteAlert__SiteAlertContainer",componentId:"sc-f12c001e-0"})`
  background: var(--fill-primary);
  ${a.n7}
  padding: 10px;
  margin-top: 20px;
  ${e=>e.theme.height?`height: ${e.theme.height}`:null};

  ::first-letter {
    text-transform: capitalize;
  }
  &.info {
    border-top: 2px solid var(--text-warning);
    color: var(--text-error);
  }
  &.error {
    border-top: 2px solid var(--outline-error);
    color: var(--text-error);
  }
  &.success {
    border-top: 2px solid #19a974;
    color: #19a974;
  }
`;e.s(["f",0,({type:e,msg:i,show:a,id:n})=>a&&(0,t.jsx)(r,{id:n,className:`site-alert ${e||"info"}`,dangerouslySetInnerHTML:(0,o.f)(i)})])},433950,e=>{var t=e.i(738221),i=e.i(198255),a=e.i(312895);let o={title:t.default.product_title,shortName:t.default.product_title.split(" ")[0],image:i.default.vsTablet},r={title:"AM-02® Energy + Focus",shortName:"AM-02®",product:"Energy + Focus",image:i.default.amTablet},n={title:"DM-02® Daily Multivitamin",shortName:"DM-02®",product:"Daily Multivitamin",image:i.default.dmTablet},l={title:"PM-02® Sleep + Restore",shortName:"PM-02®",product:"Sleep + Restore",image:i.default.pmTablet};e.s(["h",0,e=>e?e.includes("pds")?{termLengthDays:"30",termLengthDesc:"every month",title:"PDS-08® Daily Synbiotic",description:"PDS-08® Refill – Monthly (30 day supply)",shortName:"PDS-08®",product:"Pediatric Daily Synbiotic–Refill",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1693447423/3DRender_Seed_PDS-08_Sachet_Alpha_No_Wrinkles_JamesKittel_3.png"}:"vs-rst"===e?{...o,termLengthDays:"30",termLengthDesc:"one month reset",description:"VS-01™ One Month Reset",product:"Reset",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715093901/vs-01/VS-01.png"}:"vs-rf-3mo"===e?{...o,termLengthDays:"90",termLengthDesc:"every 3 months",description:"VS-01™ Sustain",product:"Sustain",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715093901/vs-01/VS-01.png"}:e.includes("vs")?{...o,termLengthDays:"30",termLengthDesc:"every month",description:"VS-01™ Sustain",product:"Sustain",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715093901/vs-01/VS-01.png"}:e===a.g.DAILY_SYNBIOTIC_REFILL?{termLengthDays:"30",termLengthDesc:"every month",title:"DS-01® Daily Synbiotic",description:"DS-01® Refill – Monthly (30 day supply)",shortName:"DS-01®",product:"Daily Synbiotic–Refill",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1693447403/3DRender_Seed_DS-01_Capsule_Solo_Straight_Alpha_JamesKittel_1.png"}:e===a.g.ENERGY_FOCUS_REFILL_3MO?{...r,termLengthDays:"90",termLengthDesc:"every 3 months",description:"AM-02® Energy + Focus - Quarterly (90 day supply)"}:e===a.g.DAILY_MULTIVITAMIN_REFILL_3MO?{...n,termLengthDays:"90",termLengthDesc:"every 3 months",description:"DM-02® Daily Multivitamin - Quarterly (90 day supply)"}:e===a.g.SLEEP_RESTORE_REFILL_3MO?{...l,termLengthDays:"90",termLengthDesc:"every 3 months",description:"PM-02® Sleep + Restore - Quarterly (90 day supply)"}:e.includes("3mo")?{termLengthDays:"90",termLengthDesc:"every 3 months",title:"DS-01® Daily Synbiotic",description:"DS-01® Refill – Quarterly (90 day supply)",shortName:"DS-01®",product:"Daily Synbiotic–Refill",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1693447403/3DRender_Seed_DS-01_Capsule_Solo_Straight_Alpha_JamesKittel_1.png"}:e.includes("2mo")?{termLengthDays:"60",termLengthDesc:"every 2 months",title:"DS-01® Daily Synbiotic",description:"DS-01® Refill – Bi-monthly (60 day supply)",shortName:"DS-01®",product:"Daily Synbiotic–Refill",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1693447403/3DRender_Seed_DS-01_Capsule_Solo_Straight_Alpha_JamesKittel_1.png"}:e.includes("6mo")?{termLengthDays:"180",termLengthDesc:"every 6 months",title:"DS-01® Daily Synbiotic",description:"DS-01® Refill – Semi-Annual (180 day supply)",shortName:"DS-01®",product:"Daily Synbiotic–Refill",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1693447403/3DRender_Seed_DS-01_Capsule_Solo_Straight_Alpha_JamesKittel_1.png"}:e.includes("am")?{...r,termLengthDays:"30",termLengthDesc:"every month",description:"AM-02® Energy + Focus - Monthly"}:e.includes("dm")?{...n,termLengthDays:"30",termLengthDesc:"every month",description:"DM-02® Daily Multivitamin - Monthly"}:e.includes("pm")?{...l,termLengthDays:"30",termLengthDesc:"every month",description:"PM-02® Sleep + Restore - Monthly"}:{termLengthDays:"30",termLengthDesc:"every month",title:"DS-01® Daily Synbiotic",description:"DS-01® Refill – Monthly (30 day supply)",shortName:"DS-01®",product:"Daily Synbiotic–Refill",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1693447403/3DRender_Seed_DS-01_Capsule_Solo_Straight_Alpha_JamesKittel_1.png"}:null,"a",0,e=>{let{discount:t=0,discountPercentage:i=0,discountType:a}=e??{};return"fixed"===a?t>0?`$${t} off next order`:"":i>0?`${Math.round(i)}% off next order`:""}])},924848,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(341949);let r=a.U.div.withConfig({displayName:"carousel__CarouselContainer",componentId:"sc-96001acc-0"})`
  border-top: ${e=>e.$showBorders?"1px solid var(--outline-neutral)":"none"};
  border-bottom: ${e=>e.$showBorders?"1px solid var(--outline-neutral)":"none"};
  display: flex;
  flex-direction: column;
  padding: ${e=>e.$showBorders?"32px 0":"0"};
  max-width: ${e=>e.$maxWidth?e.$maxWidth:"100%"};

  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
`,n=a.U.div.withConfig({displayName:"carousel__ChildContainer",componentId:"sc-96001acc-1"})`
  display: flex;
  gap: ${e=>e.$slideGap};
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;

  @media ${o.o} {
    gap: ${e=>e.$desktopGap||"24px"};
  }

  & > * {
    scroll-snap-align: start;
    flex: 0 0 100%;
    max-width: 100%;

    @media ${o.o} {
      flex: 0 0
        ${e=>{let t=e.$desktopSlidesToShow,i=parseInt(e.$desktopGap||"24px");return`calc((100% - ${(t-1)*i}px) / ${t})`}};
    }
  }

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
`,l=a.U.div.withConfig({displayName:"carousel__Dots",componentId:"sc-96001acc-2"})`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  cursor: pointer;

  @media ${o.I} {
    margin-bottom: 0px;
  }
`,s=a.U.span.withConfig({displayName:"carousel__Dot",componentId:"sc-96001acc-3"})`
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--fill-neutral-light);
  ${e=>e.$hasActiveBorder&&"border: 1px solid var(--outline-neutral); background-color: var(--fill-brand);"}

  &.active {
    background-color: var(--fill-brand);
    ${e=>e.$hasActiveBorder&&"background-color: var(--fill-neutral-light);"}
  }
`;e.s(["f",0,({children:e,className:a,showBorders:o=!1,maxWidth:c,desktopSlidesToShow:p=1,hasActiveBorder:d=!1,slideGap:m="16px",desktopGap:u,hideDots:g=!1})=>{let h=(0,i.useRef)(void 0),[f,y]=(0,i.useState)(0);return(0,i.useEffect)(()=>{y(0)},[]),(0,t.jsxs)(r,{className:a,$showBorders:o,$maxWidth:c,children:[(0,t.jsx)(n,{className:"carousel-children",ref:h,onScroll:t=>{let{scrollLeft:i,scrollWidth:a}=t.target;y(Math.round(i/(a/e.length)))},$desktopSlidesToShow:p,$slideGap:m,$desktopGap:u,children:e}),!g&&(0,t.jsx)(l,{className:"carousel-dots",children:e.map((e,i)=>(0,t.jsx)(s,{className:i===f?"active":"",onClick:()=>(e=>{let t=h.current.children[e];if(t){let i=t.offsetLeft-h.current.offsetLeft;h.current.scrollLeft=i,y(e)}})(i),$hasActiveBorder:d},i))})]})}])},971026,e=>{var t=e.i(760814);let i=t.U.div.withConfig({displayName:"styles__AddressFormWrapper",componentId:"sc-ebaff974-0"})`
  display: block;
  position: relative;

  input {
    background: transparent;
    background-color: #fff;
    border: 1px solid #d2d8d0;
    line-height: 16px;
    margin: -1px 0 0 0 !important;
    padding: 10px 20px 10px 160px;
    height: 3.125rem;
    line-height: 3.125rem;
  }

  label {
    background-color: #fff;
    color: #1c3a13;
    display: block;
    font-weight: 400;
    height: 3.125rem;
    line-height: 3.125rem;
    margin-top: -3.125rem;
    padding: 0 20px;
  }

  select {
    padding-left: 160px;
    height: 3.125rem;
    line-height: 3.125rem;
    margin-top: -1px;
    font-size: 16px;
  }
`,a=t.U.div.withConfig({displayName:"styles__DropdownOverlay",componentId:"sc-ebaff974-1"})`
  margin-top: -1px; // this is hacky - fix this
  border: 1px solid #d2d8d0;
  position: absolute;
  width: 100%;
  background: #fff;
  z-index: 3;
  max-height: 16rem;
  overflow: scroll;
  svg,
  u,
  .addressSuggestion {
    cursor: pointer;
  }
`,o=t.U.div.withConfig({displayName:"styles__HoverInput",componentId:"sc-ebaff974-2"})`
  input {
    cursor: pointer;
  }
`,r=t.U.span.withConfig({displayName:"styles__MoreEntries",componentId:"sc-ebaff974-3"})`
  font-weight: 700;
  text-decoration: underline;
`;e.s(["S",0,i,"B",0,a,"J",0,o,"u",0,r])},216154,e=>{var t=e.i(391398);e.s(["f",0,()=>(0,t.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,t.jsx)("mask",{id:"mask0_1030_29614",style:{maskType:"alpha"},maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"16",height:"16",children:(0,t.jsx)("rect",{width:"16",height:"16",fill:"#D9D9D9"})}),(0,t.jsx)("g",{mask:"url(#mask0_1030_29614)",children:(0,t.jsx)("path",{d:"M9.03847 13.8051C8.91037 13.9325 8.75163 13.9962 8.56225 13.9962C8.37288 13.9962 8.21453 13.9325 8.08718 13.8051L2.22052 7.93847C2.14957 7.86752 2.09508 7.78963 2.05705 7.7048C2.01902 7.61997 2 7.52948 2 7.43333V2.66667C2 2.48803 2.06645 2.33226 2.19935 2.19935C2.33226 2.06645 2.48803 2 2.66667 2H7.43333C7.51966 2 7.6055 2.01759 7.69087 2.05277C7.77623 2.08796 7.85022 2.13532 7.91282 2.19487L13.7795 8.06538C13.9154 8.20128 13.9855 8.3656 13.9898 8.55833C13.994 8.75107 13.9325 8.91111 13.8051 9.03847L9.03847 13.8051ZM8.55708 13.3333L13.3295 8.56667L7.43907 2.66667H2.66667V7.43333L8.55708 13.3333ZM4.33183 5C4.5166 5 4.67415 4.93533 4.80448 4.806C4.93483 4.67666 5 4.51961 5 4.33485C5 4.15007 4.93533 3.99252 4.806 3.86218C4.67667 3.73184 4.51961 3.66667 4.33483 3.66667C4.15007 3.66667 3.99252 3.73133 3.86218 3.86067C3.73184 3.99001 3.66667 4.14706 3.66667 4.33182C3.66667 4.51659 3.73133 4.67415 3.86067 4.80448C3.99 4.93483 4.14706 5 4.33183 5Z",fill:"#778971"})})]})])},905729,e=>{var t=e.i(391398),i=e.i(760814),a=e.i(148225),o=e.i(341949),r=e.i(216154),n=e.i(326957);let l=i.U.div.withConfig({displayName:"PromoCode__PromoCodeWrapper",componentId:"sc-2ec94c17-0"})`
  background-color: ${e=>e.theme.color||"var(--guidance-secondary)"};
  border-radius: 24px;
  display: ${e=>e.theme.display||"flex"};
  margin: ${e=>e.theme.margin||"0"};
  width: ${e=>e.theme.width||"fit-content"};
  padding: ${e=>e.theme.padding};
  text-align: center;
  height: ${e=>e.theme.height||"auto"};
  max-width: ${e=>e.theme.maxWidth||"auto"};

  align-items: center;
  justify-content: center;

  svg {
    margin: auto 4px auto 0;
  }

  p {
    ${a.Ex}
    color: var(--text-primary) !important;
    margin: auto 0;
  }

  &.credit-pill {
    p {
      ${a.n7}
    }
  }

  @media ${o.o} {
    width: ${e=>e.theme.width||"fit-content"};

    &.credit-pill {
      padding: var(--spacing-8) var(--spacing-40);
    }
  }
`;e.s(["f",0,({theme:e,text:i,showCouponIcon:a=!1,showCheckMark:o=!1,className:s=""})=>{let{padding:c,margin:p,height:d,maxWidth:m,width:u,display:g,color:h}=e;return(0,t.jsxs)(l,{theme:{padding:c,margin:p,height:d,maxWidth:m,width:u,display:g,color:h},className:s,children:[a&&(0,t.jsx)(r.f,{}),o&&n.f,(0,t.jsx)("p",{children:i})]})}])},583611,e=>{var t=e.i(191788),i=e.i(855938),a=e.i(869436);e.s(["f",0,()=>{let{userCart:e,openCart:o}=(0,t.useContext)(i.$);return{trackAdditionToCart:async(t,i,r)=>{(0,a.t)("Add to Cart",r,{});let{updatedCart:n}=await e.addToCart(t.code,1);return i&&o(),{updatedCart:n}}}}])},326957,e=>{var t=e.i(391398);let i=(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"10",viewBox:"0 0 11 10",fill:"inherit",children:[(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M1.58301 5.00016C1.58301 3.11319 3.1127 1.5835 4.99967 1.5835C5.68471 1.5835 6.32265 1.5835 6.85742 2.13221L7.93451 1.05512C7.11539 0.444762 6.09972 0.0834961 4.99967 0.0834961C2.28427 0.0834961 0.0830078 2.28476 0.0830078 5.00016C0.0830078 7.71556 2.28427 9.91683 4.99967 9.91683C7.71507 9.91683 9.91634 7.71556 9.91634 5.00016C9.91634 4.49071 9.83886 3.99936 9.69503 3.53724L8.4117 4.82057C8.41478 4.88004 8.41634 4.93992 8.41634 5.00016C8.41634 6.88714 6.88665 8.41683 4.99967 8.41683C3.1127 8.41683 1.58301 6.88714 1.58301 5.00016Z",fill:"inherit"}),(0,t.jsx)("path",{d:"M3.05566 4.16645L5.00011 6.11089L9.72233 1.38867",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]});e.s(["f",0,i])},498206,e=>{e.s(["f",0,["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","KeyA","KeyB","KeyC","KeyD","KeyE","KeyF","KeyG","KeyH","KeyI","KeyJ","KeyK","KeyL","KeyM","KeyN","KeyO","KeyP","KeyQ","KeyR","KeyS","KeyT","KeyU","KeyV","KeyW","KeyX","KeyY","KeyZ","Minus","Equal","BracketLeft","BracketRight","Semicolon","Quote","Comma","Period","MetaLeft","KeyV","Enter"]])},546868,e=>{e.s(["f",0,(e,t)=>"USD"===t?e:null])},910432,(e,t,i)=>{var a=e.r(317176);function o(){}function r(){}r.resetWarningCache=o,t.exports=function(){function e(e,t,i,o,r,n){if(n!==a){var l=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw l.name="Invariant Violation",l}}function t(){return e}e.isRequired=e;var i={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:r,resetWarningCache:o};return i.PropTypes=i,i}},317176,(e,t,i)=>{t.exports="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"},376515,e=>{let t=function e(t){function i(e,t,a){var o,r={};if(Array.isArray(e))return e.concat(t);for(o in e)r[a?o.toLowerCase():o]=e[o];for(o in t){var n=a?o.toLowerCase():o,l=t[o];r[n]=n in r&&"object"==typeof l?i(r[n],l,"headers"==n):l}return r}function a(e,a,o,r,n){var l="string"!=typeof e?(a=e).url:e,s={config:a},c=i(t,a),p={};r=r||c.data,(c.transformRequest||[]).map(function(e){r=e(r,c.headers)||r}),c.auth&&(p.authorization=c.auth),r&&"object"==typeof r&&"function"!=typeof r.append&&"function"!=typeof r.text&&(r=JSON.stringify(r),p["content-type"]="application/json");try{p[c.xsrfHeaderName]=decodeURIComponent(document.cookie.match(RegExp("(^|; )"+c.xsrfCookieName+"=([^;]*)"))[2])}catch(e){}return c.baseURL&&(l=l.replace(/^(?!.*\/\/)\/?/,c.baseURL+"/")),c.params&&(l+=(~l.indexOf("?")?"&":"?")+(c.paramsSerializer?c.paramsSerializer(c.params):new URLSearchParams(c.params))),(c.fetch||fetch)(l,{method:(o||c.method||"get").toUpperCase(),body:r,headers:i(c.headers,p,!0),credentials:c.withCredentials?"include":n}).then(function(e){for(var t in e)"function"!=typeof e[t]&&(s[t]=e[t]);return"stream"==c.responseType?(s.data=e.body,s):e[c.responseType||"text"]().then(function(e){s.data=e,s.data=JSON.parse(e)}).catch(Object).then(function(){return(c.validateStatus?c.validateStatus(e.status):e.ok)?s:Promise.reject(s)})})}return t=t||{},a.request=a,a.get=function(e,t){return a(e,t,"get")},a.delete=function(e,t){return a(e,t,"delete")},a.head=function(e,t){return a(e,t,"head")},a.options=function(e,t){return a(e,t,"options")},a.post=function(e,t,i){return a(e,i,"post",t)},a.put=function(e,t,i){return a(e,i,"put",t)},a.patch=function(e,t,i){return a(e,i,"patch",t)},a.all=Promise.all.bind(Promise),a.spread=function(e){return e.apply.bind(e,e)},a.CancelToken="function"==typeof AbortController?AbortController:Object,a.defaults=t,a.create=e,a}();e.s(["f",0,t])},917968,e=>{var t=e.i(760814),i=e.i(341949),a=e.i(148225);let o=t.Q`
.s-account-subscriptions {
  margin-top: 32px;
  @media ${i.L} {
    margin-top: 64px;
  }

  .banner * {
    color: var(--text-primary);
    font-size: var(--font-size-400);

   @media ${i.L} {
      font-size: var(--font-size-350);
    }
  }

  .banner {
    display: block;
    padding: var(--spacing-48);
    background: var(--fill-secondary);
    margin: var(--spacing-48) 0 0;
   @media ${i.L} {
      display: block;
      padding: var(--spacing-24);
    }

    .headline {
      font-size: var(--font-size-1000);
      width: 75%;
      line-height: 1.25;
    }

    .copy {
      font-size: var(--font-size-350);
      sup {
        font-size: var(--font-size-300);
      }
    }

    .enroll {
      margin-top: var(--spacing-48);
      font-size: 13px;
      sup {
        font-size: 11px;
      }
    }
  }

  .banner-no-subscription {
    display: block;
    text-align: center;
    background: var(--fill-secondary);
    padding: 100px;
    margin-top: var(--spacing-24);
  }
  .banner-no-subscription .title {
    ${a.xT}
    display: block;
    text-align: center;
    font-size: var(--font-size-800);
  }
  .banner-no-subscription .blurb {
    display: block;
    text-align: center;
    font-size: var(--font-size-400);
    margin-top: var(--spacing-24);
  }
  .systems-upgrade {
    color: var(--text-primary);
    margin: var(--spacing-24) auto;
    max-width: 558px;
    padding: 0 100px 100px 100px;
    .title {
      font-weight: 500;
      font-size: var(--font-size-350);
      text-align: center;
    }
    .blurb {
      font-size: var(--font-size-350);
      margin-top: var(--spacing-24);
      a {
        color: var(--text-primary);
        font-size: var(--font-size-350);
      }
    }
  }
  .subscription-table {
    .button {
      color: #fff;
      width: 100%;
      margin-bottom: 1rem;
    }

    .confirmation-pill {
      background-color: var(--fill-secondary);
      max-width: 125px;
      height: 30px;
      border-radius: 20px;
      font-weight: bold;
      margin-bottom: var(--spacing-24);
      display: flex;
      align-items: center;
      justify-content: center;

      .icon {
        display: block;
        width: 25px;
        height: 25px;
        margin-right: 8px;
      }

      .text {
        font-weight: bold;
      }
    }
    .paused-pill {
      background-color: var(--fill-neutral-light);
      width: fit-content;
      .text {
        padding: 4px 12px;
      }
    }
  }

  .table {
    margin: var(--spacing-48) 0 0;
    border-left: 0;
    border-right: 0;
    border-bottom: 1px solid var(--outline-neutral);
    padding-bottom: 1rem;

    &.visible-small {
      border: none;
      .sub-table {
        border: 1px solid var(--outline-neutral);
        margin: 0 0 var(--spacing-48) 0;
      }
    }

    &.inactive {
      .th,
      .td,
      .value,
      .plan-info,
      .plan-name {
        color: var(--text-secondary);
      }
    }
    .sub-table.paused {
      .td,
      .td,
      .value,
      .plan-info,
      .cta > *,
      .form-action,
      .plan-name,
      ul {
        color: var(--text-disabled);
      }
      .form-account-shipping > .value,
      .form-account-shipping > .cta > * {
        color: var(--text-primary);
      }
    }
  }
  .table .row {
    border-bottom: 0;
    border-top: 1px solid var(--outline-neutral);
    margin-bottom: 0;
    @media ${i.I} {
      margin-bottom: var(--spacing-40);

    }
    &.paused {
      .th,
      .td,
      .td,
      .value,
      .plan-info,
      .cta > *,
      .form-action,
      .plan-name,
      ul {
        color: var(--text-disabled);
      }
      .form-account-shipping > .value,
      .form-account-shipping > .cta > * {
        color: var(--text-primary);
      }
    }
  }
  .table .row:empty {
    border-top: 0;
  }
  .table .row:first-child {
    margin-bottom: 0;
    border-top: 0;
  }
  .table .th {
    display: flex;
    align-items: center;
    padding: var(--spacing-8) var(--spacing-24);
    text-align: left;
    border-bottom: 0;
    border-right: 0;
    width: 25%;
  }
  .table .td {
    padding: var(--spacing-48) var(--spacing-24) 0;
    position: relative;
    border-bottom: 0;
    border-right: 0;
    width: 25%;

    .srp-enroll {
      padding-bottom: var(--spacing-24);
    }

   @media ${i.L} {
      padding: var(--spacing-24);
    }
  }
  .table .value,
  .table .plan-info {
    margin: 0 0 var(--spacing-24);
    width: 100%;
    display: block;
   @media ${i.L} {
      margin: 0;
    }
    .plan-name {
      margin-bottom: 8px;
    }
  }
  .table .label {
    text-transform: uppercase;
    font-size: var(--font-size-300);
    color: var(--text-primary);
    font-weight: 500;
    display: none;
  }
  .table.international .th {
    width: 25%;
   @media ${i.L} {
      width: 100%;
    }
  }
  .table.international .td {
    width: 25%;
   @media ${i.L} {
      width: 100%;
    }
  }

  .form {
    &:not(.form-account-promo-code) {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      padding-bottom: var(--spacing-48);
      position: relative;
      height: 100%;
     @media ${i.L} {
        height: auto;
      }
    }
  }
  .form input {
    display: none;
    background: var(--fill-primary);
  }
  .form input[type='number'] {
    -moz-appearance: textfield;
  }
  .form .info {
    display: block;
    width: 100%;
    color: var(--text-primary);
    margin-bottom: var(--spacing-24);
  }
  .form .column {
    width: 50%;
  }
  .form .column.left {
    padding-right: var(--spacing-8)/2;
  }
  .form .column.right {
    padding-left: var(--spacing-8)/2;
  }
  .form .select-wrapper {
    margin: 12px 0 var(--spacing-24);
    background: var(--fill-primary);
    display: none;
  }

  .quantity {
    display: none;
  }
  .quantity .price {
    color: var(--text-primary);
  }
  .quantity .counter {
    width: 80px;
    $height: 2rem;
    position: relative;
    margin: 0 var(--spacing-24) 0 0;
    .field {
      border: 1px solid var(--outline-neutral);
      padding: 0 30px 0 0;
      margin: 0 30px 0 0;
      line-height: $height;
      text-align: center;
      background: #fff;
      height: $height;
      display: block;
      width: 100%;
    }
    .more,
    .less {
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--fill-primary);
      font-size: var(--font-size-300);
      position: absolute;
      cursor: pointer;
      width: 30px;
      height: 50%;
      right: 0;
      * {
        stroke: var(--outline-primary);
        fill: var(--fill-brand);
      }
      svg {
        display: none;
      }
    }
    .more {
  speak: never;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
      left: auto;
      right: 1px;
      bottom: auto;
      top: 1px;
      &:before {
        transform: translateY(2px);
      }
    }
    .less {
  speak: never;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
      top: auto;
      bottom: 1px;
      left: auto;
      right: 1px;
      &:before {
        transform: translateY(-2px);
      }
    }
  }

  .cta,
  .form-action,
  .sub-action {
    position: absolute;
    left: 0;
    bottom: 0;
    line-height: var(--spacing-16);
  }
  .edit .form-action {
    margin-bottom: var(--spacing-40);
    position: relative;
  }
  .cta,
  .form-action {
    display: flex;
    width: 100%;
   @media ${i.L} {
      position: relative;
      margin-top: 0;
      .enroll {
        margin-bottom: var(--spacing-24);
      }
    }
  }
  .sub-action input {
    cursor: pointer;
  }
  .cta input,
  .form-action input {
    font-size: 13px;
    background: transparent;
    cursor: pointer;
  }
  .cta .enroll {
    display: block;
    width: 100%;
  }

  .manage {
    all: unset;
    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    line-height: var(--spacing-16);
    text-decoration: underline;
    cursor: pointer;
    display: inline-block;
    font-weight: 400;
    font-size: 13px;
   @media ${i.L} {
      line-height: 40px;
    }
  }
  .save {
    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    font-family: var(--flag-font-family);
    border: 0;
    background: none;
    text-decoration: underline;
    margin-right: var(--spacing-16);
    line-height: var(--spacing-16);
    font-weight: 400;
  }
  .back {
    all: unset;

    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    line-height: var(--spacing-16);
    margin-right: var(--spacing-24);
    text-decoration: underline;
    cursor: pointer;
    display: none;
    font-weight: 400;
  }
  .date {
    display: none;
  }

  .edit .select-wrapper {
    display: block;
  }
  .edit .quantity {
    display: flex;
    align-items: center;
    width: 100%;
    margin-bottom: var(--spacing-16);
  }
  .edit .back {
    display: inline-block;
  }
  .edit .manage {
    display: none;
  }
  .edit .value {
    display: none;
  }
  .edit .label {
    display: block;
  }
  .edit .date {
    display: block;
    width: 100%;
  }
  .edit .date .react-datepicker__input-container:before {
    margin-top: 0;
  }
  .react-datepicker__day--selected {
    color: #fff;
  }
  .edit .date input {
    margin-top: 0;
  }
  .edit input {
    display: inline-block;
  }

  .site-alert {
    margin: 0 0 var(--spacing-24) 0;
    width: 100%;
  }
  .form-account-schedule .form-group {
    display: block;
    width: 100%;
  }
  .form-account-schedule .label {
    margin-bottom: var(--spacing-8);
  }
  .form-account-schedule .cta {
   @media ${i.L} {
      margin: var(--spacing-16) 0;
    }
  }
  .form-account-subscriptions {
    flex-direction: column;
    &.edit {
     @media ${i.L} {
        padding-bottom: 3rem;
      }
    }
  }
  .form-account-subscriptions .qty {
    padding-left: var(--spacing-8);
    opacity: 0.5;
  }
  .form-account-subscriptions .counter,
  .form-account-subscriptions .label {
    margin-bottom: var(--spacing-8);
  }
  .form-account-subscriptions .coupon {
    opacity: 0.5;
    &:not(:last-child):after {
      content: ', ';
    }
  }
  .form-account-shipping.edit {
    input {
      margin: 12px 0 var(--spacing-24);
    }
    .cta input {
      margin: 0 var(--spacing-16) 0 0;
    }
  }
  .form-account-promo-code {
    min-height: 0;
    height: auto;
    width: 100%;
    position: absolute;
    top: calc(100% + #{var(--spacing-24)});
    left: 0;

   @media ${i.L} {
      position: relative;
      margin-bottom: var(--spacing-48);
      top: auto;
      left: auto;
    }
  }
  .form-account-promo-code.edit {
    display: none;
  }
  .form-account-promo-code .row {
    justify-content: flex-start;
    align-items: center;
    border-top: 0;
    width: 100%;
    padding: 0 var(--spacing-24);
    margin: 0;
   @media ${i.L} {
      padding: 0;
    }
  }
  .form-account-promo-code .cta {
    position: relative;
    margin: 0;
    width: auto;
  }
  .form-account-promo-code .save {
    width: auto;
    margin: 0;
  }
  .form-account-promo-code .info {
    margin: 0;
    width: auto;
    font-size: 13px;
  }
  .form-account-promo-code input {
    margin: 0 var(--spacing-24);
    display: flex;
    flex-grow: 1
  }
  .form-account-promo-code [type='submit'] {
    line-height: 1;
  }

  .button-popup-cancel,
  .button-popup-pause {
    text-align: center;
    cursor: pointer;
    all: unset;
    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    line-height: var(--spacing-16);
    margin-right: var(--spacing-16);
    text-decoration: underline;
    cursor: pointer;
    font-weight: 400;

    &.edit {
      display: block;
    }
    &:focus:not(.disabled):not(.loading) {
      color: var(--text-primary);
      border: 1px solid var(--outline-primary);
    }
  }
}
`;e.s(["default",0,o])}],738221,(e,t,i)=>{t.exports={page_name:"pdp-vaginal-synbiotic",page_desc:"Proactive vaginal care—finally. VS-01™ Vaginal Synbiotic is a clinically validated suppository that addresses the source, not just the symptoms.",page_title:"VS-01™ Vaginal Health Probiotic for Women - Seed",drawer_subheader:"A Victory for Vaginal Health",drawer_body:"Propelled by the unmet needs in women’s health, we partnered with Dr. Jacques Ravel to transform over two decades of vaginal microbiome sampling and metagenomic research into real world impact.",product_title:"VS-01™ Vaginal Synbiotic"}},691567,(e,t,i)=>{t.exports=e.r(910432)()}]);

//# debugId=886f4a23-e0ad-6866-e8fd-e0cf08125b77
//# sourceMappingURL=1l0yfay8qnqu9.js.map