;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="9eb2b01e-2afa-596e-bd2b-7b1a79903347")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,667758,e=>{var t=e.i(391398),i=e.i(760814),r=e.i(401856),n=e.i(341949);let a={xl:i.m`
    ${r.q}
    --pill-border-width: 3px;
    padding: 9px 12px;
    line-height: 100%;
  `,lg:i.m`
    ${r.v}
    --pill-border-width: 2.5px;
    padding: 6px 12px;
    line-height: 100%;
  `,md:i.m`
    ${r.L}
    --pill-border-width: 2px;
    padding: 4px 10px;
    line-height: 100%;
  `,sm:i.m`
    ${r.a}
    --pill-border-width: 1.75px;
    padding: 3.5px 8px;
    line-height: 100%;
  `,xs:i.m`
    ${r.m}
    --pill-border-width: 1.25px;
    padding: 3px 6px;
    line-height: 100%;
  `,xxs:i.m`
    ${r.x}
    --pill-border-width: 1.25px;
    padding: 1.5px 6px;
  `},o=i.U.sup.withConfig({displayName:"styles__RegisteredMark",componentId:"sc-183990fe-0"})`
  top: -0.2em;
`,l=i.U.span.withConfig({displayName:"styles__PillWrapper",componentId:"sc-183990fe-1"})`
  display: inline-flex;
  align-items: center;
  ${({$light:e})=>e?"--pill-text: var(--text-inverse-primary); --pill-border: var(--outline-light);":"--pill-text: var(--text-primary); --pill-border: var(--outline-primary);"}
  color: var(--pill-text);
  border: var(--pill-border-width, 1px) solid var(--pill-border);
  border-radius: var(--radius-full);
  font-family: 'Seed Sans';
  width: fit-content;
  height: fit-content;
  sup {
    font-size: 64.5%;
    vertical-align: baseline;
    color: var(--pill-text);
  }
  ${({$sizeBase:e})=>a[e]}
  ${({$sizeTablet:e})=>e&&i.m`
      @media ${n.t} {
        ${a[e]}
      }
    `}
  ${({$sizeDesktop:e})=>e&&i.m`
      @media ${n.o} {
        ${a[e]}
      }
    `}
  ${({$visibility:e})=>e&&`visibility: ${e};`}
`;e.s(["f",0,({light:e,trademark:i,registered:r,size:n={base:"xs",desktop:"sm"},visibility:a,children:s,...p})=>{let{base:d,tablet:c,desktop:u}="string"==typeof n?{base:n}:n;return(0,t.jsxs)(l,{$light:e,$sizeBase:d,$sizeTablet:c,$sizeDesktop:u,$visibility:a,...p,children:[s,i&&(0,t.jsx)("sup",{children:"™"}),r&&(0,t.jsx)(o,{children:"®"})]})}],667758)},604785,e=>{var t=e.i(391398),i=e.i(760814);let r=i.U.div.withConfig({displayName:"loading-spinner__LoadingSpinnerBackground",componentId:"sc-6d4c24ce-0"})`
  z-index: 1001;
  position: fixed;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur($blur);
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
`,n=i.U.div.withConfig({displayName:"loading-spinner__Spinner",componentId:"sc-6d4c24ce-1"})`
  animation: spin 1s infinite linear;
  border: 0.25rem solid #a3b0a0;
  border-left: 0.25rem solid #1c3a13;
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  position: fixed;
  top: 50%;
  z-index: 10002;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;e.s(["f",0,()=>(0,t.jsx)(r,{children:(0,t.jsx)(n,{})})])},319197,944645,e=>{var t=e.i(191788),i=e.i(869436),r=e.i(207203);let n="vsOutOfStockWaitlistSubmitted";e.s(["k",0,n,"S",0,(e,t)=>({label:"Add to Cart",onClick:()=>{(0,i.t)("Add to Cart",window.location.pathname,{product_sku:e}),t(r.U[e]?.buyUrl||`/cart?cart=${encodeURIComponent(e)}`)}}),"H",0,(e,t,i)=>({label:"Learn More",url:r.U[e]?.pdpUrl,onClick:t?()=>{if(i?.isLoading)return;i?.setIsLoading&&i.setIsLoading(!0);let n=r.U[e]?.pdpUrl;n?t.push(n):i?.setIsLoading&&i.setIsLoading(!1)}:void 0})],944645);let a=()=>{try{return JSON.parse(localStorage.getItem("digioh_json")||"{}")?.[n]?"Waitlist Joined":"Join the Waitlist"}catch{return"Join the Waitlist"}};e.s(["f",0,e=>{let[i,r]=(0,t.useState)(a);return(0,t.useEffect)(()=>{if(!e||!window.localStorage)return;let t=setInterval(()=>{r(e=>{let t=a();return t!==e?t:e})},300);return()=>clearInterval(t)},[e]),i}],319197)},740098,127498,e=>{var t=e.i(115669);let i=e=>{let t=e?e.recurringCycleLimit:null;return t&&t>1?t:null};e.s(["t",0,(e,t)=>e&&t?.code?.toUpperCase()===e.toUpperCase()?i(t):null,"G",0,i],127498);var r=e.i(546868),n=e.i(963738);let a=(e,t)=>{let r=i(t);return r?`${e} off your first ${r} months`:`${e} off with ${t.code.toUpperCase()}`},o=(e,i)=>{if(!e)return null;let n=e.value?.percentage;if(n)return`${Math.round(100*n)}%`;let a=(0,r.f)(e.value?.amount?.amount,i);return a?(0,t.o)(parseFloat(a),i):null};e.s(["f",0,(e,i,o)=>{if(!e)return{price:i};let l=e.value?.percentage;if(l)return{price:Number((0,n.y)(i,l)),discountTag:a(`${Math.round(100*l)}%`,e)};let s=(0,r.f)(e.value?.amount?.amount,o);if(s){let r=parseFloat(s);return{price:Math.max(0,i-r),discountTag:a((0,t.o)(r,o),e)}}return{price:i}},"X",0,o,"Y",0,(e,t)=>{let i=o(e,t);return i?`Save ${i}`:null}],740098)},109587,e=>{var t=e.i(391398);e.s(["f",0,function({pageTitle:e,pageDescription:i,canonicalUrl:r,imageUrl:n,ogImageAlt:a,ogImageWidth:o=2400,ogImageHeight:l=1260}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("meta",{name:"description",content:i},"desc"),(0,t.jsx)("link",{rel:"canonical",href:r},"canonical"),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"},"og:locale"),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"},"og:site_name"),(0,t.jsx)("meta",{property:"og:title",content:e},"og:title"),(0,t.jsx)("meta",{property:"og:description",content:i},"og:desc"),(0,t.jsx)("meta",{property:"og:url",content:r},"og:url"),(0,t.jsx)("meta",{property:"og:type",content:"website"},"og:type"),(0,t.jsx)("meta",{property:"og:image",content:n},"og:image"),(0,t.jsx)("meta",{property:"og:image:type",content:"image/png"},"og:image:type"),(0,t.jsx)("meta",{property:"og:image:width",content:`${o}`},"og:image:width"),(0,t.jsx)("meta",{property:"og:image:height",content:`${l}`},"og:image:height"),(0,t.jsx)("meta",{property:"og:image:alt",content:a||e},"og:image:alt"),(0,t.jsx)("meta",{name:"twitter:title",content:e},"twitter:title"),(0,t.jsx)("meta",{name:"twitter:description",content:i},"twitter:desc"),(0,t.jsx)("meta",{name:"twitter:url",content:r},"twitter:url"),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"},"twitter:card"),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"},"twitter:site"),(0,t.jsx)("meta",{name:"twitter:image",content:n},"twitter:image"),(0,t.jsx)("meta",{name:"twitter:image:alt",content:a||e},"twitter:image:alt")]})}])},546868,e=>{e.s(["f",0,(e,t)=>"USD"===t?e:null])},221383,e=>{var t=e.i(329239),i=e.i(125014),r=e.i(550534);e.s(["f",0,function(e,n){let a=(0,r.f)(n()),o=()=>a.set(n());return o(),(0,i.f)(()=>{let i=()=>t.y.preRender(o,!1,!0),r=e.map(e=>e.on("change",i));return()=>{r.forEach(e=>e()),(0,t.Y)(o)}}),a}])},550534,e=>{var t=e.i(35860),i=e.i(191788),r=e.i(487167),n=e.i(965151);e.s(["f",0,function(e){let a=(0,n.f)(()=>(0,t.o)(e)),{isStatic:o}=(0,i.useContext)(r.f);if(o){let[,t]=(0,i.useState)(e);(0,i.useEffect)(()=>a.on("change",t),[])}return a}])},763700,e=>{e.i(35860);var t=e.i(29727),i=e.i(393670),r=e.i(329239);function n(e){return"number"==typeof e?e:parseFloat(e)}var a=e.i(191788),o=e.i(487167),l=e.i(550534),s=e.i(582732);e.s(["f",0,function(e,p={}){return function(e,p={}){let{isStatic:d}=(0,a.useContext)(o.f),c=()=>(0,i.f)(e)?e.get():e;if(d)return(0,s.f)(c);let u=(0,l.f)(c());return(0,a.useInsertionEffect)(()=>(function(e,a,o={}){let l,s=e.get(),p=null,d=s,c="string"==typeof s?s.replace(/[\d.-]/g,""):void 0,u=()=>{p&&(p.stop(),p=null),e.animation=void 0},m=()=>{(()=>{let i=n(e.get()),r=n(d);if(i===r)return u();let a=p?p.getGeneratorVelocity():e.getVelocity();u(),p=new t.f({keyframes:[i,r],velocity:a,type:"spring",restDelta:.001,restSpeed:.01,...o,onUpdate:l})})(),e.animation=p??void 0,e.events.animationStart?.notify(),p?.then(()=>{e.animation=void 0,e.events.animationComplete?.notify()})};if(e.attach((e,t)=>{d=e,l=e=>{var i,r;return t((i=e,(r=c)?i+r:i))},r.y.postRender(m)},u),(0,i.f)(a)){let t=!0===o.skipInitialAnimation,i=a.on("change",i=>{var r,n,a,o;t?(t=!1,e.jump((r=i,(n=c)?r+n:r),!1)):e.set((a=i,(o=c)?a+o:a))}),r=e.on("destroy",i);return()=>{i(),r()}}return u})(u,e,p),[u,JSON.stringify(p)]),u}(e,{type:"spring",...p})}],763700)},582732,e=>{var t=e.i(404180),i=e.i(965151),r=e.i(221383),n=e.i(35860);function a(e,t){let n=(0,i.f)(()=>[]);return(0,r.f)(e,()=>{n.length=0;let i=e.length;for(let t=0;t<i;t++)n[t]=e[t].get();return t(n)})}e.s(["f",0,function e(o,l,s,p){if("function"==typeof o){let e;return n.I.current=[],o(),e=(0,r.f)(n.I.current,o),n.I.current=void 0,e}if(void 0!==s&&!Array.isArray(s)&&"function"!=typeof l){var d=o,c=l,u=s,m=p;let t=(0,i.f)(()=>Object.keys(u)),r=(0,i.f)(()=>({}));for(let i of t)r[i]=e(d,c,u[i],m);return r}let f="function"==typeof l?l:(0,t.f)(l,s,p),g=Array.isArray(o)?a(o,f):a([o],([e])=>f(e)),h=Array.isArray(o)?void 0:o.accelerate;return h&&!h.isTransformed&&"function"!=typeof l&&Array.isArray(s)&&p?.clamp!==!1&&(g.accelerate={...h,times:l,keyframes:s,isTransformed:!0,...p?.ease?{ease:p.ease}:{}}),g}],582732)},404180,e=>{var t=e.i(199742);e.s(["f",0,function(...e){let i=!Array.isArray(e[0]),r=i?0:-1,n=e[0+r],a=e[1+r],o=e[2+r],l=e[3+r],s=(0,t.f)(a,o,l);return i?s(n):s}])}])})();

//# debugId=9eb2b01e-2afa-596e-bd2b-7b1a79903347
//# sourceMappingURL=0zje8_f4kpzwq.js.map