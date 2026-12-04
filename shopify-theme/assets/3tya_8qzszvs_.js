;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="1e90998f-03a4-e5c8-326b-d65b4fc02d37")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[417532,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(849850),r=e.i(852345),o=e.i(760814),n=e.i(487478),s=e.i(41158),l=e.i(401856),d=e.i(341949);let c=o.m`
  fill: currentColor;
  stroke: currentColor;
  color: currentColor;
  * {
    color: currentColor;
  }
`,p=o.m`
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.2s ease-in-out;
`,u=o.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,m=o.m`
  background-color: var(--actions-primary);
  color: var(--actions-inverse);
  border: none;
  ${p}

  &:hover, &:active, &:focus {
    color: var(--actions-inverse);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--actions-primary);
  }
`,g=o.m`
  background-color: var(--actions-inverse);
  color: var(--actions-primary);
  border: none;
  ${p}

  &:hover, &:active, &:focus {
    color: var(--actions-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--actions-inverse);
  }
`,f=o.m`
  background-color: var(--scrim-glass-dark-35);
  color: var(--text-inverse-primary);
  border: none;
  backdrop-filter: ${l.Y};
  -webkit-backdrop-filter: ${l.Y};
  ${p}

  &:hover, &:active, &:focus {
    color: var(--text-inverse-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--scrim-glass-dark-35);
  }
`,h=o.m`
  background-color: var(--scrim-glass-dark-08);
  color: var(--text-primary);
  border: none;
  backdrop-filter: ${l.Y};
  -webkit-backdrop-filter: ${l.Y};
  ${p}

  &:hover, &:active, &:focus {
    color: var(--text-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--scrim-glass-light-20);
  }
`,y=o.m`
  background-color: transparent;
  color: var(--actions-primary);
  border: var(--stroke-default) solid var(--actions-primary);
  ${u}

  &:hover {
    background-color: var(--state-layer-dark-hovered);
  }
  &:active {
    background-color: var(--state-layer-dark-pressed);
  }
  &:hover,
  &:active,
  &:focus {
    color: var(--actions-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--actions-inverse);
    background-color: var(--state-layer-dark-focused);
  }
`,v=o.m`
  background-color: transparent;
  color: var(--actions-inverse);
  border: var(--stroke-default) solid var(--actions-inverse);
  ${u}

  &:hover {
    background-color: var(--state-layer-light-hovered);
  }
  &:active {
    background-color: var(--state-layer-light-pressed);
  }
  &:hover,
  &:active,
  &:focus {
    color: var(--actions-inverse);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--actions-primary);
    background-color: var(--state-layer-light-focused);
  }
`,x={sm:o.m`
    ${l.N}
    height: 36px;
    padding: var(--spacing-8) var(--spacing-16);
    gap: var(--spacing-4);
  `,md:o.m`
    ${l.a}
    height: 48px;
    padding: var(--spacing-16) var(--spacing-24);
    gap: var(--spacing-8);
  `},b=o.m`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 140%;
  letter-spacing: -0.16px;
  border-radius: var(--radius-full);
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  width: fit-content;

  svg {
    ${c}
  }

  /* Doubled class so an ancestor's \`* { color }\` (e.g. the DS-01 Hero) can't
     tie the variant color and win on stylesheet order. */
  && {
    ${({$glass:e,$light:t,$outline:i})=>i&&t?v:i?y:e&&t?h:e?f:t?g:m}
  }

  ${({$sizeBase:e})=>x[e]}

  ${({$sizeTablet:e})=>e&&o.m`
      @media ${d.t} {
        ${x[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&o.m`
      @media ${d.o} {
        ${x[e]}
      }
    `}

  &:hover {
    opacity: var(--hover);
  }
  &:active {
    opacity: var(--active);
  }

  &:focus-visible {
    opacity: var(--focused);
    outline-offset: 1px;
    outline-style: solid;
  }

  &:disabled {
    opacity: var(--disabled);
    cursor: not-allowed;
    pointer-events: none;
  }

  ${({$animate:e})=>e&&o.m`
      gap: 0;
    `}
`,w=(0,o.U)(n.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${c}
  }
`,k=(0,o.U)(n.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${b}
`,j=(0,o.U)((0,n.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${b}
`,_={ease:r.J,duration:r.m},S={width:0,opacity:0,marginLeft:0,marginRight:0,transition:_},C={width:"auto",opacity:1,transition:_},$={hidden:S,visible:{...C,marginLeft:"var(--spacing-4)",transition:_}},P={hidden:S,visible:{...C,marginRight:"var(--spacing-4)",transition:_}},I={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},N=e=>(0,i.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:r,outline:o,size:n={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:d,onClick:c,children:p,animate:u,className:m,type:g="button","aria-label":f,"data-testid":h,"aria-describedby":y,"aria-expanded":v,"aria-pressed":x,"aria-controls":b,"aria-haspopup":_,"aria-busy":S})=>{let C=(0,a.f)(),D={$light:e,$glass:r,$outline:o,$sizeBase:"string"==typeof n?n:n.base,$sizeTablet:"string"==typeof n?void 0:n.tablet,$sizeDesktop:"string"==typeof n?void 0:n.desktop,$animate:u},E=p;if(u){let{leading:e,trailing:a,text:r}=(e=>{let t=i.Children.toArray(e),a=null,r=null,o=[];for(let[e,i]of t.entries())N(i)?0===e?a=i:r=i:o.push(i);return{leading:a,trailing:r,text:o}})(p);E=C?(0,t.jsxs)(t.Fragment,{children:[e,r,a]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(w,{variants:P,children:e}),r,a&&(0,t.jsx)(w,{variants:$,children:a})]})}let R={"aria-label":f,"aria-describedby":y,"aria-expanded":v,"aria-pressed":x,"aria-controls":b,"aria-haspopup":_,"aria-busy":S},U=u&&!C?I:{};return s?(0,t.jsxs)(j,{...D,...U,...R,"data-testid":h,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:m,onClick:c,children:[E,l&&!f&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)(k,{...D,...U,...R,"data-testid":h,type:g,disabled:d,onClick:c,className:m,children:E})}],417532)},395624,399057,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),r=e.i(487478),o=e.i(401856),n=e.i(41158),s=e.i(341949);let l=a.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-e29aa0d5-0"})`
  position: fixed;
  z-index: 13;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 480px;
  height: 64px;
  margin: var(--spacing-16);
  overflow: clip;
  border-radius: var(--radius-full);

  @media ${s.g} {
    left: 0;
    max-width: unset;
    width: auto;
    height: 52px;
  }
`,d=(0,a.U)(r.f.div).withConfig({displayName:"styles__MotionPillBackground",componentId:"sc-e29aa0d5-1"})`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  border-radius: var(--radius-full);
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${o.W};
  -webkit-backdrop-filter: ${o.W};
  pointer-events: none;
`,c=a.U.div.withConfig({displayName:"styles__DynamicElementsRow",componentId:"sc-e29aa0d5-2"})`
  position: absolute;
  left: var(--spacing-8);
  right: var(--spacing-8);
  top: var(--spacing-16);
  bottom: var(--spacing-16);
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
`,p=(0,a.U)(r.f.img).withConfig({displayName:"styles__ProductImage",componentId:"sc-e29aa0d5-3"})`
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: var(--scrim-glass-light-20);
  object-fit: cover;
  flex-shrink: 0;

  @media ${s.g} {
    width: 36px;
    height: 36px;
  }
`,u=a.U.span.withConfig({displayName:"styles__TitleMask",componentId:"sc-e29aa0d5-4"})`
  display: flex;
  flex: 1;
  min-width: 0;
`,m=(0,a.U)(r.f.span).withConfig({displayName:"styles__TextContainer",componentId:"sc-e29aa0d5-5"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 0.25em;
`,g=a.U.span.withConfig({displayName:"styles__WordMask",componentId:"sc-e29aa0d5-6"})`
  display: inline-block;
  overflow: hidden;
  ${o.l}

  @media ${s.g} {
    ${o.N}
  }
`,f=(0,a.U)(r.f.span).withConfig({displayName:"styles__Word",componentId:"sc-e29aa0d5-7"})`
  display: inline-block;
  color: var(--text-inverse-primary);
`,h=(0,a.U)(r.f.div).withConfig({displayName:"styles__CTAWrapper",componentId:"sc-e29aa0d5-8"})`
  margin-left: auto;
  flex-shrink: 0;
`,y=(0,a.U)(n.default).withConfig({displayName:"styles__InlineLinkStyled",componentId:"sc-e29aa0d5-9"})`
  display: flex;
  text-decoration: none;
`,v=[0,0,.2,1],x=[.4,0,.2,1],b=[.4,0,1,1],w={visible:{scale:1,opacity:1,x:0,transition:{scale:{duration:.4,ease:v},opacity:{duration:.4,ease:v},x:{duration:.5,delay:.4,ease:x}}},hidden:e=>({scale:.5,opacity:0,x:e,transition:{duration:0}}),exiting:{scale:.5,opacity:0,x:72,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"},scale:{duration:.15,delay:.1,ease:b}}}},k={visible:e=>({opacity:1,transition:{delayChildren:.72,staggerChildren:e>1?.158/(e-1):0}}),hidden:{opacity:1,transition:{duration:0}},exiting:{opacity:0,transition:{opacity:{duration:.12,ease:"linear"}}}},j={visible:{y:0,transition:{duration:.4,ease:v}},hidden:{y:"100%",transition:{duration:0}},exiting:{y:0,transition:{duration:0}}},_={visible:{opacity:1,x:0,transition:{duration:.558,delay:.72,ease:v}},hidden:{opacity:0,x:18,transition:{duration:0}},exiting:{opacity:0,x:18,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"}}}},S={visible:{width:"100%",opacity:1,x:0,transition:{opacity:{duration:.4,ease:v},width:{duration:.5,delay:.4,ease:x},x:{duration:0}}},hidden:e=>({width:e,opacity:0,x:0,transition:{duration:0}}),exiting:{width:"100%",opacity:0,x:72,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"},width:{duration:0}}}};var C=e.i(715367),$=e.i(417532);let P=(0,i.memo)(({text:e,href:a,onCtaClick:r,imageSrc:o,ctaLabel:n="Start Now",ctaDisabled:s=!1,buttonEventName:v})=>{let[x,b]=(0,i.useState)("hidden"),P=(0,i.useRef)(!1),I=(0,i.useRef)(null),N=(0,i.useRef)(null),[D,E]=(0,i.useState)(500),[R,U]=(0,i.useState)(64);(0,i.useEffect)(()=>{let e=()=>{if(!I.current||!N.current)return;let e=I.current.getBoundingClientRect(),t=N.current.getBoundingClientRect(),i=e.width,a=i<480,r=a?52:64;E(i-r/2-(t.left-e.left)-(a?36:48)/2),U(r)};e();let t=new ResizeObserver(e);return I.current&&t.observe(I.current),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{let e=document.documentElement,t=()=>{let t=e.classList.contains("with-scrolled");t?b("visible"):P.current&&b("exiting"),P.current=t};t();let i=new MutationObserver(t);return i.observe(e,{attributeFilter:["class"]}),()=>i.disconnect()},[]);let z=r&&!s?(0,t.jsx)($.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>{v&&(0,C.f)(v,"PDP sticky nav"),r()},light:!0,children:n}):a&&!s?(0,t.jsx)(y,{href:a,prefetch:!1,children:(0,t.jsx)($.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>v&&(0,C.f)(v,"PDP sticky nav"),light:!0,children:n})}):(0,t.jsx)($.f,{size:{base:"sm",tablet:"md",desktop:"md"},light:!0,disabled:s,children:n});return(0,t.jsxs)(l,{ref:I,children:[(0,t.jsx)(d,{animate:x,variants:S,initial:"hidden",custom:R,"aria-hidden":"true",onAnimationComplete:e=>{"exiting"===e&&b("hidden")}}),(0,t.jsxs)(c,{ref:N,children:[(0,t.jsx)(p,{src:o,alt:e,animate:x,variants:w,initial:"hidden",custom:D}),(0,t.jsx)(u,{children:(0,t.jsx)(m,{animate:x,variants:k,initial:"hidden",custom:e.split(" ").length,children:e.split(" ").map((e,i)=>(0,t.jsx)(g,{children:(0,t.jsx)(f,{variants:j,children:e})},i))})}),(0,t.jsx)(h,{animate:x,variants:_,initial:"hidden",children:z})]})]})});e.s(["f",0,P],395624);var I=e.i(781971),N=e.i(833874),D=e.i(855938),E=e.i(319197);e.s(["f",0,(e,t,a=!1)=>{let{getProduct:r}=(0,i.useContext)(N.R),{openCart:o}=(0,i.useContext)(D.$),n=r(e),s=(0,E.f)(a),l=t?.fields,d=l?.heading||n?.name||"",c=a?s:n?.availability==="UNAVAILABLE"&&"Preorder Now"||l?.button?.[0]||"Start Now",p=n?.code?`/cart?cart=${n.code}`:I.f.buy,u=a||!n?.code?void 0:()=>o({skus:[n.code]});return{text:d,href:a?void 0:p,onCtaClick:u,ctaLabel:c,ctaDisabled:a&&"Waitlist Joined"===s}}],399057)},19681,823330,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),r=e.i(855938),o=e.i(324185),n=e.i(78381);let s=a.U.div.withConfig({displayName:"promo-code-indicator__Indicator",componentId:"sc-59b87bd7-0"})`
  text-align: center;
  background-color: var(--guidance-secondary);
  padding: var(--spacing-8) 12px;
  margin-top: 15px;
  margin-bottom: 15px;
  border-radius: var(--radius-lg);
  font-size: var(--font-size-350);
`;e.s(["f",0,({productId:e,hidePromo:a,promoCodeOverride:l})=>{let{promoCode:d,promoCodeDiscountInfo:c}=(0,i.useContext)(r.$);return(0,o.f)(e,c?.items)&&!a&&d?(0,t.jsx)(s,{className:"promoCodeIndicator",children:n.default.promo_code_indicator.replace("PROMO_CODE",d.toUpperCase())}):l?(0,t.jsx)(s,{className:"promoCodeIndicator",children:l}):null}],19681);var l=e.i(715367);e.s(["f",0,({product:e,buttonName:t,sku:a})=>{let{openCart:o}=(0,i.useContext)(r.$),n=a??e?.code,s=(0,i.useCallback)(e=>{e.preventDefault(),(0,l.f)(t,"PDP"),n&&o({skus:[n]})},[t,n,o]);return{productId:e?.shopifyData?.productID,cartHref:`/cart?cart=${n}`,handleAddToCart:s}}],823330)},845049,e=>{var t=e.i(391398),i=e.i(869436);e.s(["f",0,({productSku:e})=>(0,t.jsx)("div",{onClick:()=>{let e=window.scrollY;setTimeout(()=>{window.scrollY>e&&(0,i.z)("Reviews Link Clicked",{location:"Hero"})},100)},className:"yotpo-widget-instance","data-yotpo-instance-id":"814526".toString(),"data-yotpo-product-id":e})])},104656,661050,85466,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(194182);e.s(["f",0,()=>{let[e,r]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{window.yotpoWidgetsContainer?.initWidgets?window.yotpoWidgetsContainer.initWidgets():console.error("Yotpo initWidgets function is not available.")},[e]),(0,t.jsx)(a.default,{src:"https://cdn-widgetsrepository.yotpo.com/v1/loader/I5vctx6yH9n267T2wEgqpuZ5Tc5puxMtGcu8gwna",async:!0,onReady:()=>{r(!0)}})}],104656);var r=e.i(869436),o=e.i(760814),n=e.i(341949);let s=o.U.div.withConfig({displayName:"reviews-display__StyledReviewSection",componentId:"sc-79c3de11-0"})`
  max-width: 100vw;
  background-color: #f9f9f9;
  padding-top: 48px;
  padding-bottom: 24px;
  overflow: hidden;

  @media ${n.g} {
    padding-top: 24px;
  }
`;e.s(["f",0,({product:e,url:a,imageUrl:o,price:n})=>{let l=(0,i.useRef)(null),d=e=>{let t=e.target,i="";"searchInput"===t.id?i="filter":t.classList.contains("yotpo-dropdown-option")?i="sort":t.classList.contains("yotpo-reviews-pagination-item")&&(i="Page Click"),""!==i&&(0,r.z)("Button Clicked",{buttonName:i})};return(0,i.useEffect)(()=>{let e=l.current;return e&&e.addEventListener("click",d,!0),()=>{e&&e.removeEventListener("click",d)}},[l]),(0,i.useEffect)(()=>{if(l.current){let e=new IntersectionObserver(t=>{t[0].isIntersecting&&((0,r.z)("Reviews Widget Viewed"),e.unobserve(t[0].target))},{threshold:.1});return e.observe(l.current),()=>{e.disconnect()}}},[l]),(0,t.jsx)(s,{id:"reviews-section",children:(0,t.jsx)("div",{ref:l,className:"yotpo-widget-instance yotpo yotpo-main-widget","data-yotpo-instance-id":"814526".toString(),"data-yotpo-product-id":e.productSku,"data-yotpo-name":e.name,"data-yotpo-url":a,"data-yotpo-image-url":o,"data-yotpo-price":n||e.price,"data-yotpo-currency":e.currency,"data-yotpo-description":e.description})})}],661050);let l=o.U.div.withConfig({displayName:"yotpo-llm-schema__StyledVisuallyHidden",componentId:"sc-cf37619d-0"})`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
`;e.s(["f",0,({html:e})=>{let[a,r]=(0,i.useState)(!1);return((0,i.useEffect)(()=>r(!0),[]),!e||a)?null:(0,t.jsx)(l,{dangerouslySetInnerHTML:{__html:e}})}],85466)},516440,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(114168);e.s(["f",0,e=>{let{children:r,height:o,id:n=null,fallback:s=null,style:l={}}=e,[d,c]=(0,i.useState)(!1),{ref:p,inView:u}=(0,a.E)({triggerOnce:!0});return(0,i.useEffect)(()=>{u&&c(!0)},[u]),(0,t.jsx)("div",{id:n,ref:p,style:{minHeight:d?o:"100vh",...l},children:d?r:s})}])},4912,834014,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(114168),r=({condition:e,fallback:t,children:a,...r})=>e?i.default.createElement(i.Suspense,{fallback:t,...r},a):i.default.createElement(i.default.Fragment,null,t),o=i.default.lazy(()=>e.A(555482)),n=e=>{let{style:t,className:a,onIntersection:r,placeholder:o}=e,n=i.default.useRef(null),s=(e=>{let[t,a]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{if("function"==typeof IntersectionObserver){let t=new IntersectionObserver(([e])=>{a(e.isIntersecting)},void 0);return e.current&&t.observe(e.current),()=>{t.disconnect()}}},[e,void 0]),t})(n);return(0,i.useEffect)(()=>{s&&r&&r()},[s,r]),i.default.createElement(i.default.Fragment,null,i.default.createElement("mux-player",{ref:n,"data-mux-player-react-lazy-placeholder":!0,placeholder:null!=o?o:"",style:{"--mux-player-react-lazy-placeholder":o?`url('${o}');`:"",...t},className:a||"",nohotkeys:!0,"aria-hidden":!0,tabIndex:-1},i.default.createElement("div",{"data-mux-player-react-lazy-placeholder-overlay":!0})),i.default.createElement("style",null,`
        mux-player[data-mux-player-react-lazy-placeholder] {
          aspect-ratio: 16/9;
          display: block;
          background-color: var(--media-background-color, #000);
          width: 100%;
          position: relative;
          background-image: var(--mux-player-react-lazy-placeholder);
          background-repeat: no-repeat;
          background-size: var(--media-object-fit, contain);
          background-position: var(--media-object-position, 50% 50%);
          --controls: none;
          --controls-backdrop-color: rgba(0, 0, 0, 0.6);
        }
        mux-player [data-mux-player-react-lazy-placeholder-overlay] {
          position: absolute;
          inset: 0;
          background-color: var(--controls-backdrop-color);
        }
      `))},s="viewport",l=i.default.forwardRef((e,t)=>{let{loading:a=s,...l}=e,d=(()=>{let[e,t]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{"u">typeof window&&t(!0)},[]),e})(),[c,p]=(0,i.useState)(()=>a!==s);return i.default.createElement(r,{condition:d&&c,fallback:i.default.createElement(n,{style:l.style,className:l.className,placeholder:l.placeholder,onIntersection:()=>p(!0)})},i.default.createElement(o,{...l,ref:t}))});e.s(["f",0,l],834014);var d=e.i(760814);let c=(0,i.lazy)(()=>e.A(319148)),p=(e,t,i)=>`https://image.mux.com/${e}/thumbnail.webp?${i?`width=${i}&`:""}time=${t}`,u=d.U.div.withConfig({displayName:"mux-player__MuxWrapper",componentId:"sc-5ee63904-0"})`
  mux-player,
  mux-video {
    --media-background-color: transparent !important;
  }
`;e.s(["default",0,({wrapperPosition:e,isManuallyControlled:r=!1,paused:o,videoRefs:n,index:s,posterTime:d=0,posterWidth:m,deferUntilNearView:g=!1,height:f,width:h,lazy:y=!0,...v})=>{let[x,b]=(0,i.useState)(!1),[w,k]=(0,i.useState)(r),{ref:j,inView:_}=(0,a.E)({threshold:.1}),{ref:S,inView:C}=(0,a.E)({rootMargin:"100%",triggerOnce:!0,skip:!g}),$=!g||C,P=(0,i.useCallback)(e=>{j(e),S(e)},[j,S]),I=(0,i.useRef)(!1),N=(0,i.useRef)(null),D=()=>{if(null!==N.current&&void 0!==s){let e=N?.current?.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video");e&&n&&!n.current[s]&&(n.current[s]=e)}};(0,i.useEffect)(()=>{function e(){"visible"!==document.visibilityState?k(!0):I.current||r||o||k(!1)}return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},[r,o]),(0,i.useEffect)(()=>{_?I.current||r||o||k(!1):k(!0)},[_,r,o]);let E=v.poster||p(v.playbackId,d,m),{loading:R,...U}=v,z=w||!!o,L={...m?{poster:E}:{},ref:N,paused:z,onPause:e=>{_&&"visible"===document.visibilityState&&!o&&(I.current=!0,k(!0)),v.onPause&&e&&v.onPause(e)},onPlay:()=>{I.current=!1,k(!1)},onPlaying:()=>{b(!0),z&&N.current?.pause()},onLoadedData:()=>{y||D(),r&&b(!0)}};return(0,t.jsxs)(u,{ref:P,style:{...f&&{height:f},...h&&{width:h},...e&&{position:e}},children:[y?(0,t.jsx)(l,{...v,...L,onCanPlay:()=>{D()}}):$?(0,t.jsx)(i.Suspense,{fallback:null,children:(0,t.jsx)(c,{...U,...L,onCanPlay:()=>{D()},style:{...v.style,...f&&{height:f}}})}):null,$&&!x&&(0,t.jsx)("img",{src:E,alt:"Loading thumbnail for video",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}})]})},"getMuxPosterUrl",0,p],4912)},682128,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),r=e.i(816416),o=e.i(341949);let n=a.m`
  .site-popup {
    align-items: flex-start;
    justify-content: center;
    display: none;
    position: fixed;
    overflow: auto;
    z-index: 9999;
    height: 100vh;
    width: 100%;
    left: 0;
    bottom: 0;
    bottom: env(safe-area-inset-bottom);
    &.active {
      display: flex;
    }
  }

  .site-popup-bg {
    background: rgba(255, 255, 255, 0.75);
    position: fixed;
    height: 100%;
    width: 100%;
    left: 0;
    top: 0;
  }

  .site-popup-card {
    padding: var(--spacing-48) 0;
    background-color: var(--fill-neutral-light);
    margin: var(--spacing-48) auto;
    width: calc(100% - 60px);
    position: relative;
    height: auto;

    @media ${o.I} {
      border-radius: 0.5; //possibly broken
      margin: 100px auto;
      max-width: 600px;
    }

    @media ${o.o} {
      margin: 200px auto;
      max-width: 1200px;
      width: 80%;
    }

    animation: slide-up 0.25s ease;
    display: flex;
    flex-direction: column;
  }

  .site-popup-exit {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: var(--font-size-400);
    position: absolute;
    cursor: pointer;
    z-index: 9999;
    color: #000;
    right: 0;
    top: 0;
    width: 30px;
    height: 30px;
    line-height: 30px;
    background: transparent;
    border: 0;

    &:hover,
    &:focus {
      color: var(--text-primary);
    }
  }

  .site-popup-drawer {
    transform: translateX(100%);
    border-radius: 0;
    display: flex;
    flex-direction: column;
    color: var(--text-primary);

    .site-popup-bg {
      background-color: var(--fill-brand);
    }

    .site-popup-card {
      border-radius: 0;
      overflow-y: auto;
      padding: 0 var(--spacing-32);
      margin: 0 0 0 auto;
      background-color: var(--fill-secondary);
      height: 100%;
      width: 100%;

      @media ${o.o} {
        padding: 0 var(--spacing-48);
      }
    }

    .site-popup-exit {
      transform: translateY(-2px);
      right: var(--spacing-32);
      top: var(--spacing-48);

      @media ${o.o} {
        transform: translate(-5px, -3px);
        right: var(--spacing-48);
        top: 45px;
      }
    }

    .site-popup-card > .container {
      width: 100%;

      > .head {
        display: block;
        padding: 45px 0 80px;

        * {
          display: inline-block;
          font-size: var(--font-size-350);
        }

        .title {
          font-weight: 500;
          margin-right: var(--spacing-24);
        }

        h3,
        p {
          font-family: var(--flag-font-family);
          font-weight: 500;
          margin: 0 var(--spacing-24) 0 0;
        }

        span {
          font-weight: 400;
        }
      }

      > .body {
        padding-bottom: 100px;
      }
    }
  }

  .site-popup-modal.active.animation-out .site-popup-bg,
  .site-popup-drawer.active.animation-out .site-popup-bg,
  .site-popup-modal .site-popup-bg,
  .site-popup-drawer .site-popup-bg {
    background-color: rgba(28, 58, 19, 0.4);
    transition: opacity 0.2s ease;
    animation-delay: 0.5s;
    opacity: 0;
    backdrop-filter: blur(5px);
  }

  .site-popup-modal.active.animation-out .site-popup-bg,
  .site-popup-modal .site-popup-bg {
    transition: opacity 1.5s ease;
    animation-delay: 0s;
  }

  .site-popup-drawer.active .site-popup-bg,
  .site-popup-modal.active .site-popup-bg {
    opacity: 1;
  }

  .site-popup-drawer.active.animation-out .site-popup-card,
  .site-popup-modal.active.animation-out .site-popup-card,
  .site-popup-drawer .site-popup-card {
    transition: transform 0.5s ease;
    transform: translateX(100%);
  }

  .site-popup-drawer.active .site-popup-card {
    transform: translateX(0);
  }

  .site-popup-drawer.active {
    transform: translateX(0);
    height: 100%;
    max-width: 100%;
    overflow-x: hidden;
    position: fixed;
  }

  .site-popup-drawer .site-popup-exit {
    display: flex;
    align-items: center;
    justify-content: center;
    transform: scale(1.25);
    text-align: center;
    font-size: var(--font-size-400);
    position: absolute;
    cursor: pointer;
    z-index: 9999;
    color: #000;
    width: 30px;
    height: 30px;
    line-height: 30px;
    right: 30px;
    top: 42px;

    @media ${o.o} {
      right: 45px;
    }

    * {
      stroke: var(--outline-primary);
      fill: var(--fill-brand);
    }
  }

  .site-fixed-nav-bg {
    transition: opacity 0.4s ease-in-out;
    position: fixed;
    height: 100%;
    width: 100%;
    display: block;
    z-index: 1;
    opacity: 0;
    left: 0;
    top: 0;
    background: rgba(28, 58, 19, 0.7);
    backdrop-filter: blur(5px);

    @media ${o.o} {
      display: none;
    }

    &.active {
      opacity: 1;
    }
  }
`;var s=e.i(710760);let l=a.U.div.withConfig({displayName:"site-popup__SitePopupContainer",componentId:"sc-8503ec-0"})`
  ${n}
`;class d extends i.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:i,type:a}=this.props;return(0,t.jsx)(l,{children:(0,t.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,t.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,t.jsxs)("div",{className:"site-popup-card",children:[(0,t.jsx)("div",{className:"container",children:i}),(0,t.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,r.f)(s.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},297497,e=>{var t=e.i(760814),i=e.i(902037),a=e.i(813878),r=e.i(545838),o=e.i(188777);let n=t.m`
  body.ready,
  body.ready html {
    overflow-x: unset;
  }

  img {
    max-width: 100%;
  }
`,s=t.m`
  body {
    opacity: 1 !important;
  }
`,l=t.m`
  .site-content > .container {
    max-width: 100%;
    padding: 0;
  }

  .tableel th {
    font-weight: inherit;
  }
`;e.s(["f",0,({disabled:e=!1,includeLayout:d=!1,includeForms:c=!1,includePdpModule:p=!1})=>t.m`
  ${n}
  ${i.f}
  ${c?o.f:""}
  ${d?r.f:""}
  ${a.f}

  ${!e?s:""}
  ${p?l:""}
`])},720291,e=>{var t=e.i(760814);let i=t.m`
  .site-content {
    overflow: visible;
  }

  .site-content > .container {
    max-width: 100%;
    padding: 0;
  }

  &.with-scrolled .site-header {
    opacity: 0;
  }

  .tableel th {
    font-weight: inherit;
  }
`;e.s(["f",0,i])},319197,944645,e=>{var t=e.i(191788),i=e.i(869436),a=e.i(207203);let r="vsOutOfStockWaitlistSubmitted";e.s(["k",0,r,"S",0,(e,t)=>({label:"Add to Cart",onClick:()=>{(0,i.t)("Add to Cart",window.location.pathname,{product_sku:e}),t(a.U[e]?.buyUrl||`/cart?cart=${encodeURIComponent(e)}`)}}),"H",0,(e,t,i)=>({label:"Learn More",url:a.U[e]?.pdpUrl,onClick:t?()=>{if(i?.isLoading)return;i?.setIsLoading&&i.setIsLoading(!0);let r=a.U[e]?.pdpUrl;r?t.push(r):i?.setIsLoading&&i.setIsLoading(!1)}:void 0})],944645);let o=()=>{try{return JSON.parse(localStorage.getItem("digioh_json")||"{}")?.[r]?"Waitlist Joined":"Join the Waitlist"}catch{return"Join the Waitlist"}};e.s(["f",0,e=>{let[i,a]=(0,t.useState)(o);return(0,t.useEffect)(()=>{if(!e||!window.localStorage)return;let t=setInterval(()=>{a(e=>{let t=o();return t!==e?t:e})},300);return()=>clearInterval(t)},[e]),i}],319197)},800119,e=>{let t=e=>{if(null==e||""===e)return null;let t="number"==typeof e?e:Number(e);return Number.isFinite(t)?t:null};e.s(["f",0,(e,i)=>{let a=t(e),r=t(i);return null===a||null===r||r<=0||a<=0?null:{"@type":"AggregateRating",ratingValue:String(a),reviewCount:String(r),bestRating:"5",worstRating:"1"}}])},109587,e=>{var t=e.i(391398);e.s(["f",0,function({pageTitle:e,pageDescription:i,canonicalUrl:a,imageUrl:r,ogImageAlt:o,ogImageWidth:n=2400,ogImageHeight:s=1260}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("meta",{name:"description",content:i},"desc"),(0,t.jsx)("link",{rel:"canonical",href:a},"canonical"),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"},"og:locale"),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"},"og:site_name"),(0,t.jsx)("meta",{property:"og:title",content:e},"og:title"),(0,t.jsx)("meta",{property:"og:description",content:i},"og:desc"),(0,t.jsx)("meta",{property:"og:url",content:a},"og:url"),(0,t.jsx)("meta",{property:"og:type",content:"website"},"og:type"),(0,t.jsx)("meta",{property:"og:image",content:r},"og:image"),(0,t.jsx)("meta",{property:"og:image:type",content:"image/png"},"og:image:type"),(0,t.jsx)("meta",{property:"og:image:width",content:`${n}`},"og:image:width"),(0,t.jsx)("meta",{property:"og:image:height",content:`${s}`},"og:image:height"),(0,t.jsx)("meta",{property:"og:image:alt",content:o||e},"og:image:alt"),(0,t.jsx)("meta",{name:"twitter:title",content:e},"twitter:title"),(0,t.jsx)("meta",{name:"twitter:description",content:i},"twitter:desc"),(0,t.jsx)("meta",{name:"twitter:url",content:a},"twitter:url"),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"},"twitter:card"),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"},"twitter:site"),(0,t.jsx)("meta",{name:"twitter:image",content:r},"twitter:image"),(0,t.jsx)("meta",{name:"twitter:image:alt",content:o||e},"twitter:image:alt")]})}])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),a=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),a&&a.classList.remove("active");let r=document.querySelector("html"),o=r&&[...r.classList];if(o&&o.length){let e=o.find(e=>e.includes("page"));r.classList.remove(e)}r.removeAttribute("page-type"),e.page_type&&r.setAttribute("page-type",e.page_type),e.page_class&&r.classList.add(...e.page_class.split(" "));let n=new CustomEvent("drawer_close");window.dispatchEvent(n)}])},628085,e=>{var t=e.i(391398),i=e.i(958678),a=e.i(109587),r=e.i(800119);e.s(["default",0,function({productName:e,productImages:o,productDescription:n,productSku:s,productGtin:l,canonicalUrl:d,productPrice:c,salePrice:p,priceValidUntil:u,pageTitle:m,ogImageUrl:g,ogImageAlt:f,enableRecaptcha:h=!1,faqSchema:y,yotpoAverageScore:v,yotpoTotalReviews:x}){let b=function({productName:e,productImages:t,productDescription:i,productSku:a,productGtin:o,canonicalUrl:n,productPrice:s,salePrice:l,priceValidUntil:d,yotpoAverageScore:c,yotpoTotalReviews:p}){let u=(0,r.f)(c,p),m=!!l;return{"@context":"https://schema.org/","@type":"Product",name:e,image:t,description:i,sku:a,...o?{gtin:o}:{},...u?{aggregateRating:u}:{},brand:{"@type":"Brand",name:"Seed"},offers:{"@type":"Offer",url:n,price:m?l:s,priceCurrency:"USD",...m&&d?{priceValidUntil:d}:{},itemCondition:"http://schema.org/NewCondition",availability:"http://schema.org/InStock",acceptedPaymentMethod:[{"@type":"PaymentMethod",name:"Credit Card"},{"@type":"PaymentMethod",name:"PayPal"},{"@type":"PaymentMethod",name:"Apple Pay"},{"@type":"PaymentMethod",name:"Amazon Pay"}],priceSpecification:m?{"@type":"UnitPriceSpecification",priceType:"https://schema.org/StrikethroughPrice",price:s,priceCurrency:"USD"}:{"@type":"UnitPriceSpecification",price:s,priceCurrency:"USD",priceType:"http://schema.org/MSRP"},shippingDetails:{"@type":"OfferShippingDetails",shippingRate:{"@type":"MonetaryAmount",value:"0",currency:"USD"},shippingDestination:{"@type":"DefinedRegion",addressCountry:"US"},deliveryTime:{"@type":"ShippingDeliveryTime",businessDays:{"@type":"OpeningHoursSpecification",dayOfWeek:["http://schema.org/Monday","http://schema.org/Tuesday","http://schema.org/Wednesday","http://schema.org/Thursday","http://schema.org/Friday"]},handlingTime:{"@type":"QuantitativeValue",minValue:"0",maxValue:"1",unitCode:"d"},transitTime:{"@type":"QuantitativeValue",minValue:"3",maxValue:"8",unitCode:"d"}}},hasMerchantReturnPolicy:{"@type":"MerchantReturnPolicy",merchantReturnLink:"https://help.seed.com",description:"30 Day Money-Back Guarantee on First Order without Product Return",merchantReturnDays:"30",returnFees:"0"}}}}({productName:e,productImages:o,productDescription:n,productSku:s,productGtin:l,canonicalUrl:d,productPrice:c,salePrice:p,priceValidUntil:u,yotpoAverageScore:v,yotpoTotalReviews:x});return(0,t.jsxs)(i.default,{children:[(0,t.jsx)("title",{children:m}),(0,a.f)({pageTitle:m,pageDescription:n,canonicalUrl:d,imageUrl:g,ogImageAlt:f}),h&&(0,t.jsx)("script",{src:"https://www.google.com/recaptcha/api.js",async:!0,defer:!0}),(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(b)}}),y&&(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(y)}})]})}])},927548,e=>{var t=e.i(350461),i=e.i(391398),a=e.i(191788),r=e.i(628085),o=e.i(946293),n=e.i(8142),s=e.i(251187),l=e.i(999852),d=e.i(41304),c=e.i(726549),p=e.i(207128),u=e.i(741635),m=e.i(562397),g=e.i(45710),f=e.i(257753),h=e.i(469894),y=e.i(168090),v=e.i(523280),x=e.i(395624),b=e.i(399057),w=e.i(869436),k=e.i(682128),j=e.i(833874),_=e.i(596639),S=e.i(760814),C=e.i(104656),$=e.i(661050),P=e.i(85466),I=e.i(720291),N=e.i(528073),D=e.i(297497),E=e.i(516440),R=e.i(772506),U=e.i(820874),z=e.i(216586),L=e.i(156),T=e.i(207203),M=e.i(312895);let O=S.Q`
  ${(0,D.f)({includeLayout:!0,includePdpModule:!0,includeForms:!0})}

  ${N.f}
  ${I.f}
`,W={page_type:"default",page_class:"page-pds08 scrolled-long-mobile",page_name:o.default.page_name,page_title:o.default.page_title,page_description:o.default.page_desc};e.s(["__N_SSG",0,!0,"default",0,e=>{let{getProduct:o,currencyCode:S}=(0,a.useContext)(j.R),{userState:I}=(0,a.useContext)(_.q),N=o(M.g.PDS08_DAILY_KIDS_PROBIOTIC),D=(0,R.f)((0,U.f)(N),S),[A,F]=(0,a.useState)(!1);(0,a.useEffect)(()=>{(0,z.f)(W,!1),(async()=>{let e=await (0,w.i)(I);(0,w.z)("Product Viewed",{...(0,w.$)(N),...e?{userData:e}:{}})})(),F(!0)},[]),(0,a.useEffect)(()=>{var e;let i,a;e={supplement_facts:"modal-pds08-facts"},(a=(i=location.href.split("#")).length>1&&i.slice(-1)[0])in e&&t.default.nextTick(()=>{(0,L.f)(e[a])})},[]);let{curiousQuestions:B,siteBuy:q,productInfo:V,faqSchema:H,yotpoAverageScore:Y,yotpoTotalReviews:J,yotpoLlmSchemaHtml:K}=e,X=(0,b.f)(M.g.PDS08_DAILY_KIDS_PROBIOTIC,q);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(O,{}),(0,i.jsx)(r.default,{productName:"PDS-08™ Pediatric Daily Synbiotic (Probiotic + Prebiotic)",productImages:["https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1649799522/pediatric-daily-synbiotic/PDS_Bactrac_and_sachet.png","https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1649193400/pediatric-daily-synbiotic/pds_full_width_wk.png"],productDescription:"Introducing PDS-08™: a daily, 2-in-1 probiotic + prebiotic formulated for kids, with 5 grams of prebiotic fiber and 9 clinically studied probiotic strains. PDS-08™ is scientifically engineered to survive; clinically studied to support easy, frequent poops; and formulated to deliver benefits in and beyond the gut, with evidence-based strains to support your child's gastrointestinal health, gut barrier integrity, gut immune function, dermatological health, and respiratory health. Your first month includes a free (reusable, refillable) BacTrac™ container for built-in daily tracking, designed with busy parents—and Earth—in mind. Gluten-free. Dairy-free. Sugar-free. Free of 14 classes of allergens. For ages 3–17.",productSku:"PDS-WK",canonicalUrl:"/pds08-daily-kids-probiotic",productPrice:V?.priceRange?.minVariantPrice?.amount,pageTitle:"Seed • PDS-08® Pediatric Daily Synbiotic | Probiotic for Kids",ogImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1759517361/structured-data/og-pds.png",ogImageAlt:"PDS-08 Pediatric Daily Synbiotic (Probiotic + Prebiotic)",enableRecaptcha:!0,faqSchema:H,yotpoAverageScore:Y,yotpoTotalReviews:J}),(0,i.jsx)(C.f,{}),(0,i.jsxs)("div",{className:"container",children:[(0,i.jsxs)("div",{className:"body",children:[(0,i.jsxs)("div",{className:"card",children:[(0,i.jsx)(c.f,{product:N,siteBuy:q,priceString:D}),(0,i.jsx)(m.f,{}),A?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(E.f,{height:"200px",children:(0,i.jsx)(p.f,{})}),(0,i.jsx)(E.f,{height:"200px",children:(0,i.jsx)(h.f,{})}),(0,i.jsx)(E.f,{height:"200px",children:(0,i.jsx)(u.f,{})}),(0,i.jsx)(E.f,{height:"200px",children:(0,i.jsx)(g.f,{priceString:D})}),(0,i.jsx)(E.f,{height:"200px",children:(0,i.jsx)(f.f,{})}),(0,i.jsx)(E.f,{height:"200px",children:(0,i.jsx)(y.f,{})}),(0,i.jsx)(E.f,{height:"200px",children:(0,i.jsx)(v.f,{questions:B})})]}):null]}),N?(0,i.jsx)($.f,{imageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1722005136/Channel%20Catalogs/1_1_PDS-08_2x.jpg",product:N,url:"/pds08-daily-kids-probiotic"}):null,(0,i.jsx)(P.f,{html:K})]}),A?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(x.f,{...X,imageSrc:T.K,buttonEventName:"PDS start now"}),(0,i.jsx)(k.f,{id:"modal-pds08-benefits",type:"drawer",children:(0,i.jsx)(l.f,{})}),(0,i.jsx)(k.f,{id:"modal-pds08-usage",type:"drawer",children:(0,i.jsx)(s.f,{})}),(0,i.jsx)(k.f,{id:"modal-pds08-sustainability",type:"drawer",children:(0,i.jsx)(n.f,{})}),(0,i.jsx)(k.f,{id:"modal-pds08-facts",type:"drawer",children:(0,i.jsx)(d.f,{})})]}):null]})]})}])}],786530,(e,t,i)=>{let a="/pdp/pds08-daily-kids-probiotic";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(927548)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})}]);

//# debugId=1e90998f-03a4-e5c8-326b-d65b4fc02d37
//# sourceMappingURL=1o5nrce1q53hb.js.map