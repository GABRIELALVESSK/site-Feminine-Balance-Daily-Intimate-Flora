;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="6f4e60ec-0da6-f664-450d-7c3ad052986a")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[417532,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(849850),o=e.i(852345),n=e.i(760814),r=e.i(487478),s=e.i(41158),l=e.i(401856),d=e.i(341949);let c=n.m`
  fill: currentColor;
  stroke: currentColor;
  color: currentColor;
  * {
    color: currentColor;
  }
`,p=n.m`
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.2s ease-in-out;
`,m=n.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,u=n.m`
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
`,g=n.m`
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
`,h=n.m`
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
`,f=n.m`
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
`,x=n.m`
  background-color: transparent;
  color: var(--actions-primary);
  border: var(--stroke-default) solid var(--actions-primary);
  ${m}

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
`,y=n.m`
  background-color: transparent;
  color: var(--actions-inverse);
  border: var(--stroke-default) solid var(--actions-inverse);
  ${m}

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
`,v={sm:n.m`
    ${l.N}
    height: 36px;
    padding: var(--spacing-8) var(--spacing-16);
    gap: var(--spacing-4);
  `,md:n.m`
    ${l.a}
    height: 48px;
    padding: var(--spacing-16) var(--spacing-24);
    gap: var(--spacing-8);
  `},b=n.m`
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
    ${({$glass:e,$light:t,$outline:i})=>i&&t?y:i?x:e&&t?f:e?h:t?g:u}
  }

  ${({$sizeBase:e})=>v[e]}

  ${({$sizeTablet:e})=>e&&n.m`
      @media ${d.t} {
        ${v[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&n.m`
      @media ${d.o} {
        ${v[e]}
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

  ${({$animate:e})=>e&&n.m`
      gap: 0;
    `}
`,w=(0,n.U)(r.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${c}
  }
`,_=(0,n.U)(r.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${b}
`,C=(0,n.U)((0,r.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${b}
`,$={ease:o.J,duration:o.m},k={width:0,opacity:0,marginLeft:0,marginRight:0,transition:$},j={width:"auto",opacity:1,transition:$},I={hidden:k,visible:{...j,marginLeft:"var(--spacing-4)",transition:$}},N={hidden:k,visible:{...j,marginRight:"var(--spacing-4)",transition:$}},S={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},U=e=>(0,i.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:o,outline:n,size:r={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:d,onClick:c,children:p,animate:m,className:u,type:g="button","aria-label":h,"data-testid":f,"aria-describedby":x,"aria-expanded":y,"aria-pressed":v,"aria-controls":b,"aria-haspopup":$,"aria-busy":k})=>{let j=(0,a.f)(),E={$light:e,$glass:o,$outline:n,$sizeBase:"string"==typeof r?r:r.base,$sizeTablet:"string"==typeof r?void 0:r.tablet,$sizeDesktop:"string"==typeof r?void 0:r.desktop,$animate:m},L=p;if(m){let{leading:e,trailing:a,text:o}=(e=>{let t=i.Children.toArray(e),a=null,o=null,n=[];for(let[e,i]of t.entries())U(i)?0===e?a=i:o=i:n.push(i);return{leading:a,trailing:o,text:n}})(p);L=j?(0,t.jsxs)(t.Fragment,{children:[e,o,a]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(w,{variants:N,children:e}),o,a&&(0,t.jsx)(w,{variants:I,children:a})]})}let P={"aria-label":h,"aria-describedby":x,"aria-expanded":y,"aria-pressed":v,"aria-controls":b,"aria-haspopup":$,"aria-busy":k},T=m&&!j?S:{};return s?(0,t.jsxs)(C,{...E,...T,...P,"data-testid":f,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:u,onClick:c,children:[L,l&&!h&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)(_,{...E,...T,...P,"data-testid":f,type:g,disabled:d,onClick:c,className:u,children:L})}],417532)},395624,399057,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(487478),n=e.i(401856),r=e.i(41158),s=e.i(341949);let l=a.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-e29aa0d5-0"})`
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
`,d=(0,a.U)(o.f.div).withConfig({displayName:"styles__MotionPillBackground",componentId:"sc-e29aa0d5-1"})`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  border-radius: var(--radius-full);
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${n.W};
  -webkit-backdrop-filter: ${n.W};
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
`,p=(0,a.U)(o.f.img).withConfig({displayName:"styles__ProductImage",componentId:"sc-e29aa0d5-3"})`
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
`,m=a.U.span.withConfig({displayName:"styles__TitleMask",componentId:"sc-e29aa0d5-4"})`
  display: flex;
  flex: 1;
  min-width: 0;
`,u=(0,a.U)(o.f.span).withConfig({displayName:"styles__TextContainer",componentId:"sc-e29aa0d5-5"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 0.25em;
`,g=a.U.span.withConfig({displayName:"styles__WordMask",componentId:"sc-e29aa0d5-6"})`
  display: inline-block;
  overflow: hidden;
  ${n.l}

  @media ${s.g} {
    ${n.N}
  }
`,h=(0,a.U)(o.f.span).withConfig({displayName:"styles__Word",componentId:"sc-e29aa0d5-7"})`
  display: inline-block;
  color: var(--text-inverse-primary);
`,f=(0,a.U)(o.f.div).withConfig({displayName:"styles__CTAWrapper",componentId:"sc-e29aa0d5-8"})`
  margin-left: auto;
  flex-shrink: 0;
`,x=(0,a.U)(r.default).withConfig({displayName:"styles__InlineLinkStyled",componentId:"sc-e29aa0d5-9"})`
  display: flex;
  text-decoration: none;
`,y=[0,0,.2,1],v=[.4,0,.2,1],b=[.4,0,1,1],w={visible:{scale:1,opacity:1,x:0,transition:{scale:{duration:.4,ease:y},opacity:{duration:.4,ease:y},x:{duration:.5,delay:.4,ease:v}}},hidden:e=>({scale:.5,opacity:0,x:e,transition:{duration:0}}),exiting:{scale:.5,opacity:0,x:72,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"},scale:{duration:.15,delay:.1,ease:b}}}},_={visible:e=>({opacity:1,transition:{delayChildren:.72,staggerChildren:e>1?.158/(e-1):0}}),hidden:{opacity:1,transition:{duration:0}},exiting:{opacity:0,transition:{opacity:{duration:.12,ease:"linear"}}}},C={visible:{y:0,transition:{duration:.4,ease:y}},hidden:{y:"100%",transition:{duration:0}},exiting:{y:0,transition:{duration:0}}},$={visible:{opacity:1,x:0,transition:{duration:.558,delay:.72,ease:y}},hidden:{opacity:0,x:18,transition:{duration:0}},exiting:{opacity:0,x:18,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"}}}},k={visible:{width:"100%",opacity:1,x:0,transition:{opacity:{duration:.4,ease:y},width:{duration:.5,delay:.4,ease:v},x:{duration:0}}},hidden:e=>({width:e,opacity:0,x:0,transition:{duration:0}}),exiting:{width:"100%",opacity:0,x:72,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"},width:{duration:0}}}};var j=e.i(715367),I=e.i(417532);let N=(0,i.memo)(({text:e,href:a,onCtaClick:o,imageSrc:n,ctaLabel:r="Start Now",ctaDisabled:s=!1,buttonEventName:y})=>{let[v,b]=(0,i.useState)("hidden"),N=(0,i.useRef)(!1),S=(0,i.useRef)(null),U=(0,i.useRef)(null),[E,L]=(0,i.useState)(500),[P,T]=(0,i.useState)(64);(0,i.useEffect)(()=>{let e=()=>{if(!S.current||!U.current)return;let e=S.current.getBoundingClientRect(),t=U.current.getBoundingClientRect(),i=e.width,a=i<480,o=a?52:64;L(i-o/2-(t.left-e.left)-(a?36:48)/2),T(o)};e();let t=new ResizeObserver(e);return S.current&&t.observe(S.current),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{let e=document.documentElement,t=()=>{let t=e.classList.contains("with-scrolled");t?b("visible"):N.current&&b("exiting"),N.current=t};t();let i=new MutationObserver(t);return i.observe(e,{attributeFilter:["class"]}),()=>i.disconnect()},[]);let A=o&&!s?(0,t.jsx)(I.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>{y&&(0,j.f)(y,"PDP sticky nav"),o()},light:!0,children:r}):a&&!s?(0,t.jsx)(x,{href:a,prefetch:!1,children:(0,t.jsx)(I.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>y&&(0,j.f)(y,"PDP sticky nav"),light:!0,children:r})}):(0,t.jsx)(I.f,{size:{base:"sm",tablet:"md",desktop:"md"},light:!0,disabled:s,children:r});return(0,t.jsxs)(l,{ref:S,children:[(0,t.jsx)(d,{animate:v,variants:k,initial:"hidden",custom:P,"aria-hidden":"true",onAnimationComplete:e=>{"exiting"===e&&b("hidden")}}),(0,t.jsxs)(c,{ref:U,children:[(0,t.jsx)(p,{src:n,alt:e,animate:v,variants:w,initial:"hidden",custom:E}),(0,t.jsx)(m,{children:(0,t.jsx)(u,{animate:v,variants:_,initial:"hidden",custom:e.split(" ").length,children:e.split(" ").map((e,i)=>(0,t.jsx)(g,{children:(0,t.jsx)(h,{variants:C,children:e})},i))})}),(0,t.jsx)(f,{animate:v,variants:$,initial:"hidden",children:A})]})]})});e.s(["f",0,N],395624);var S=e.i(781971),U=e.i(833874),E=e.i(855938),L=e.i(319197);e.s(["f",0,(e,t,a=!1)=>{let{getProduct:o}=(0,i.useContext)(U.R),{openCart:n}=(0,i.useContext)(E.$),r=o(e),s=(0,L.f)(a),l=t?.fields,d=l?.heading||r?.name||"",c=a?s:r?.availability==="UNAVAILABLE"&&"Preorder Now"||l?.button?.[0]||"Start Now",p=r?.code?`/cart?cart=${r.code}`:S.f.buy,m=a||!r?.code?void 0:()=>n({skus:[r.code]});return{text:d,href:a?void 0:p,onCtaClick:m,ctaLabel:c,ctaDisabled:a&&"Waitlist Joined"===s}}],399057)},19681,823330,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(855938),n=e.i(324185),r=e.i(78381);let s=a.U.div.withConfig({displayName:"promo-code-indicator__Indicator",componentId:"sc-59b87bd7-0"})`
  text-align: center;
  background-color: var(--guidance-secondary);
  padding: var(--spacing-8) 12px;
  margin-top: 15px;
  margin-bottom: 15px;
  border-radius: var(--radius-lg);
  font-size: var(--font-size-350);
`;e.s(["f",0,({productId:e,hidePromo:a,promoCodeOverride:l})=>{let{promoCode:d,promoCodeDiscountInfo:c}=(0,i.useContext)(o.$);return(0,n.f)(e,c?.items)&&!a&&d?(0,t.jsx)(s,{className:"promoCodeIndicator",children:r.default.promo_code_indicator.replace("PROMO_CODE",d.toUpperCase())}):l?(0,t.jsx)(s,{className:"promoCodeIndicator",children:l}):null}],19681);var l=e.i(715367);e.s(["f",0,({product:e,buttonName:t,sku:a})=>{let{openCart:n}=(0,i.useContext)(o.$),r=a??e?.code,s=(0,i.useCallback)(e=>{e.preventDefault(),(0,l.f)(t,"PDP"),r&&n({skus:[r]})},[t,r,n]);return{productId:e?.shopifyData?.productID,cartHref:`/cart?cart=${r}`,handleAddToCart:s}}],823330)},845049,e=>{var t=e.i(391398),i=e.i(869436);e.s(["f",0,({productSku:e})=>(0,t.jsx)("div",{onClick:()=>{let e=window.scrollY;setTimeout(()=>{window.scrollY>e&&(0,i.z)("Reviews Link Clicked",{location:"Hero"})},100)},className:"yotpo-widget-instance","data-yotpo-instance-id":"814526".toString(),"data-yotpo-product-id":e})])},104656,661050,85466,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(194182);e.s(["f",0,()=>{let[e,o]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{window.yotpoWidgetsContainer?.initWidgets?window.yotpoWidgetsContainer.initWidgets():console.error("Yotpo initWidgets function is not available.")},[e]),(0,t.jsx)(a.default,{src:"https://cdn-widgetsrepository.yotpo.com/v1/loader/I5vctx6yH9n267T2wEgqpuZ5Tc5puxMtGcu8gwna",async:!0,onReady:()=>{o(!0)}})}],104656);var o=e.i(869436),n=e.i(760814),r=e.i(341949);let s=n.U.div.withConfig({displayName:"reviews-display__StyledReviewSection",componentId:"sc-79c3de11-0"})`
  max-width: 100vw;
  background-color: #f9f9f9;
  padding-top: 48px;
  padding-bottom: 24px;
  overflow: hidden;

  @media ${r.g} {
    padding-top: 24px;
  }
`;e.s(["f",0,({product:e,url:a,imageUrl:n,price:r})=>{let l=(0,i.useRef)(null),d=e=>{let t=e.target,i="";"searchInput"===t.id?i="filter":t.classList.contains("yotpo-dropdown-option")?i="sort":t.classList.contains("yotpo-reviews-pagination-item")&&(i="Page Click"),""!==i&&(0,o.z)("Button Clicked",{buttonName:i})};return(0,i.useEffect)(()=>{let e=l.current;return e&&e.addEventListener("click",d,!0),()=>{e&&e.removeEventListener("click",d)}},[l]),(0,i.useEffect)(()=>{if(l.current){let e=new IntersectionObserver(t=>{t[0].isIntersecting&&((0,o.z)("Reviews Widget Viewed"),e.unobserve(t[0].target))},{threshold:.1});return e.observe(l.current),()=>{e.disconnect()}}},[l]),(0,t.jsx)(s,{id:"reviews-section",children:(0,t.jsx)("div",{ref:l,className:"yotpo-widget-instance yotpo yotpo-main-widget","data-yotpo-instance-id":"814526".toString(),"data-yotpo-product-id":e.productSku,"data-yotpo-name":e.name,"data-yotpo-url":a,"data-yotpo-image-url":n,"data-yotpo-price":r||e.price,"data-yotpo-currency":e.currency,"data-yotpo-description":e.description})})}],661050);let l=n.U.div.withConfig({displayName:"yotpo-llm-schema__StyledVisuallyHidden",componentId:"sc-cf37619d-0"})`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
`;e.s(["f",0,({html:e})=>{let[a,o]=(0,i.useState)(!1);return((0,i.useEffect)(()=>o(!0),[]),!e||a)?null:(0,t.jsx)(l,{dangerouslySetInnerHTML:{__html:e}})}],85466)},4912,834014,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(114168),o=({condition:e,fallback:t,children:a,...o})=>e?i.default.createElement(i.Suspense,{fallback:t,...o},a):i.default.createElement(i.default.Fragment,null,t),n=i.default.lazy(()=>e.A(555482)),r=e=>{let{style:t,className:a,onIntersection:o,placeholder:n}=e,r=i.default.useRef(null),s=(e=>{let[t,a]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{if("function"==typeof IntersectionObserver){let t=new IntersectionObserver(([e])=>{a(e.isIntersecting)},void 0);return e.current&&t.observe(e.current),()=>{t.disconnect()}}},[e,void 0]),t})(r);return(0,i.useEffect)(()=>{s&&o&&o()},[s,o]),i.default.createElement(i.default.Fragment,null,i.default.createElement("mux-player",{ref:r,"data-mux-player-react-lazy-placeholder":!0,placeholder:null!=n?n:"",style:{"--mux-player-react-lazy-placeholder":n?`url('${n}');`:"",...t},className:a||"",nohotkeys:!0,"aria-hidden":!0,tabIndex:-1},i.default.createElement("div",{"data-mux-player-react-lazy-placeholder-overlay":!0})),i.default.createElement("style",null,`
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
      `))},s="viewport",l=i.default.forwardRef((e,t)=>{let{loading:a=s,...l}=e,d=(()=>{let[e,t]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{"u">typeof window&&t(!0)},[]),e})(),[c,p]=(0,i.useState)(()=>a!==s);return i.default.createElement(o,{condition:d&&c,fallback:i.default.createElement(r,{style:l.style,className:l.className,placeholder:l.placeholder,onIntersection:()=>p(!0)})},i.default.createElement(n,{...l,ref:t}))});e.s(["f",0,l],834014);var d=e.i(760814);let c=(0,i.lazy)(()=>e.A(319148)),p=(e,t,i)=>`https://image.mux.com/${e}/thumbnail.webp?${i?`width=${i}&`:""}time=${t}`,m=d.U.div.withConfig({displayName:"mux-player__MuxWrapper",componentId:"sc-5ee63904-0"})`
  mux-player,
  mux-video {
    --media-background-color: transparent !important;
  }
`;e.s(["default",0,({wrapperPosition:e,isManuallyControlled:o=!1,paused:n,videoRefs:r,index:s,posterTime:d=0,posterWidth:u,deferUntilNearView:g=!1,height:h,width:f,lazy:x=!0,...y})=>{let[v,b]=(0,i.useState)(!1),[w,_]=(0,i.useState)(o),{ref:C,inView:$}=(0,a.E)({threshold:.1}),{ref:k,inView:j}=(0,a.E)({rootMargin:"100%",triggerOnce:!0,skip:!g}),I=!g||j,N=(0,i.useCallback)(e=>{C(e),k(e)},[C,k]),S=(0,i.useRef)(!1),U=(0,i.useRef)(null),E=()=>{if(null!==U.current&&void 0!==s){let e=U?.current?.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video");e&&r&&!r.current[s]&&(r.current[s]=e)}};(0,i.useEffect)(()=>{function e(){"visible"!==document.visibilityState?_(!0):S.current||o||n||_(!1)}return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},[o,n]),(0,i.useEffect)(()=>{$?S.current||o||n||_(!1):_(!0)},[$,o,n]);let L=y.poster||p(y.playbackId,d,u),{loading:P,...T}=y,A=w||!!n,M={...u?{poster:L}:{},ref:U,paused:A,onPause:e=>{$&&"visible"===document.visibilityState&&!n&&(S.current=!0,_(!0)),y.onPause&&e&&y.onPause(e)},onPlay:()=>{S.current=!1,_(!1)},onPlaying:()=>{b(!0),A&&U.current?.pause()},onLoadedData:()=>{x||E(),o&&b(!0)}};return(0,t.jsxs)(m,{ref:N,style:{...h&&{height:h},...f&&{width:f},...e&&{position:e}},children:[x?(0,t.jsx)(l,{...y,...M,onCanPlay:()=>{E()}}):I?(0,t.jsx)(i.Suspense,{fallback:null,children:(0,t.jsx)(c,{...T,...M,onCanPlay:()=>{E()},style:{...y.style,...h&&{height:h}}})}):null,I&&!v&&(0,t.jsx)("img",{src:L,alt:"Loading thumbnail for video",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}})]})},"getMuxPosterUrl",0,p],4912)},533954,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(833874),o=e.i(760814),n=e.i(148225);let r=(0,i.createContext)({pdpPriceDisplayBySku:{}});var s=e.i(524083),l=e.i(115669),d=e.i(312895),c=e.i(820874),p=e.i(61593);let m=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingText",componentId:"sc-fc3159e1-0"})`
  min-height: 80px;
  margin-top: 24px;
  @media (max-width: 480px) {
    margin-top: 10px;
  }
`,u=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingTextPrice",componentId:"sc-fc3159e1-1"})`
  ${e=>e.lightText?n.Ak:n.yI};
  color: var(--text-primary);
  display: flex;
  flex-direction: row;
  align-items: center;
  ${e=>e.$marginBottom?`margin-bottom: ${e.$marginBottom};`:""}
  ${e=>e.$marginLeft?`margin-left: ${e.$marginLeft};`:""}
`,g=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingTextPriceCrossed",componentId:"sc-fc3159e1-2"})`
  ${n.yI};
  color: var(--text-disabled) !important;
  text-decoration: line-through;
  margin-left: 8px;
`,h=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingTextBody",componentId:"sc-fc3159e1-3"})`
  ${n.l6};
  color: ${({$color:e})=>e||"var(--text-primary)"};
`,f=o.U.span.withConfig({displayName:"PdpPriceDisplay__CouponAmountLarge",componentId:"sc-fc3159e1-4"})`
  ${n.aC};
  background-color: ${({$backgroundColor:e})=>e||"var(--guidance-secondary)"};
  border-radius: ${({$borderRadius:e})=>e||"24px"};
  width: ${({$width:e})=>e||"87px"};
  height: 27px;
  padding: 8px 12px 8px 12px;
  display: inline-block;
  vertical-align: middle;
  text-align: center;
  align-items: center;
  margin-bottom: 8px;
`,x=o.U.div.withConfig({displayName:"PdpPriceDisplay__Tag",componentId:"sc-fc3159e1-5"})`
  border-radius: 1rem;
  padding: 2px 8px;
  font-size: 0.75rem;
  line-height: 140%;
  font-weight: 500;
  color: var(--text-primary);
  background-color: var(--color--fluorescentgreen);
`;e.s(["f",0,({selectedSku:e=d.g.DAILY_SYNBIOTIC,showDiscountPill:o,lightText:n,showMonthlyDiscountPrice:y,vsDisplay:v,autoCouponCodeOverride:b,reversePriceOrder:w,discountPillPosition:_="above",discountPillText:C="",subtextColor:$,showPerSubscriptionInformation:k,marginLeft:j,marginBottom:I,couponBackgroundColor:N,couponBorderRadius:S,showUnitPrice:U=!1,monthlyPriceOverride:E=!1,tag:L=!1})=>{let{getProduct:P,getFormattedProductPrice:T,currencyCode:A}=(0,i.useContext)(a.R),[M]=(0,i.useState)((0,s.f)("isEligibleForVs01Discount")),R=P(e),z=(e=>{let{pdpPriceDisplayBySku:t}=(0,i.useContext)(r);return t[e.trim().toLowerCase()]||{}})(e),D=b?.autoCouponCode||z?.autoCouponCode||R?.domesticAttributes?.autoCouponCode,H=b?.autoCouponAmount||z?.autoCouponAmount||R?.domesticAttributes?.autoCouponAmount,V=(0,p.f)(R),B=e=>{let t=Number(e);return!e||Number.isNaN(t)?0:t*V},W=(0,l.i)(B(b?.monthlyDiscountUnitPrice||z?.monthlyDiscountUnitPrice||R?.domesticAttributes?.monthlyDiscountUnitPrice),A),q=(0,l.i)(B(z?.unitPrice||R?.domesticAttributes?.unitPrice||R?.price),A),O=(0,l.i)(B(z?.monthlyUnitPrice||R?.domesticAttributes?.monthlyUnitPrice),A),Z=z?.billingPeriodLength||R?.domesticAttributes?.billingPeriodLength,F=z?.description||R?.description,Y="";if(k&&R){let t=(0,c.f)(R);if("syn-wk-3mo"===e&&(Y=`${(0,l.i)(.9*Number(t),A)} per subscription, billed every ${Z} days.`),"syn-wk-6mo"===e&&(Y=`${(0,l.i)(.85*Number(t),A)} per subscription, billed every ${Z} days.`),e===d.g.DAILY_SYNBIOTIC&&(Y=`${(0,l.i)(t,A)} per subscription, billed every ${Z} days.`),e===d.g.GUT_RESET){let e=T(d.g.DAILY_SYNBIOTIC);Y=`After trial, auto-renews as monthly subscription (30-day supply) at ${e}`}}return(0,t.jsxs)(m,{"data-testid":"pdp-leadingText",children:["above"===_&&D&&o?(0,t.jsx)("div",{children:(0,t.jsx)(f,{$backgroundColor:N,$borderRadius:S,children:C||`Save ${H}%`})}):null,w&&!M?(0,t.jsxs)(u,{lightText:n,$marginLeft:j,$marginBottom:I,"data-testid":"pdp-leadingTextPrice",children:[(0,t.jsx)(g,{"data-testid":"pdp-leadingTextPriceCrossed",children:D?`${U?q:O}`:""}),y&&!E?W:q," ","right"===_&&(0,t.jsx)(f,{$backgroundColor:N,$borderRadius:S,$width:"auto",children:C||`Save ${H}%`}),L&&(0,t.jsx)(x,{children:L})]}):(0,t.jsxs)(u,{lightText:n,$marginLeft:j,$marginBottom:I,"data-testid":"pdp-leadingTextPrice",children:[y&&!E?W:q,(0,t.jsx)(g,{"data-testid":"pdp-leadingTextPriceCrossed",children:D?`${U?q:O}`:""}),M&&e===d.g.VAGINAL_SYNBIOTIC&&(0,t.jsx)(f,{$backgroundColor:N,$borderRadius:S,$width:"230",children:"Discount applied in checkout"}),L&&(0,t.jsx)(x,{children:L})]}),v?(0,t.jsxs)(h,{$color:$,children:[(Z||60)/30," Month Starter Kit",(0,t.jsx)("br",{}),O,"/month thereafter"]}):(0,t.jsxs)(h,{$color:$,children:[e===d.g.GUT_RESET?"14-Day Trial":`${Z} day supply`,e===d.g.GUT_RESET&&" • 28 Capsules",".",(0,t.jsx)("br",{}),k?Y:F]})]})}],533954)},924848,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(341949);let n=a.U.div.withConfig({displayName:"carousel__CarouselContainer",componentId:"sc-96001acc-0"})`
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
`,r=a.U.div.withConfig({displayName:"carousel__ChildContainer",componentId:"sc-96001acc-1"})`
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
`,s=a.U.div.withConfig({displayName:"carousel__Dots",componentId:"sc-96001acc-2"})`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  cursor: pointer;

  @media ${o.I} {
    margin-bottom: 0px;
  }
`,l=a.U.span.withConfig({displayName:"carousel__Dot",componentId:"sc-96001acc-3"})`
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
`;e.s(["f",0,({children:e,className:a,showBorders:o=!1,maxWidth:d,desktopSlidesToShow:c=1,hasActiveBorder:p=!1,slideGap:m="16px",desktopGap:u,hideDots:g=!1})=>{let h=(0,i.useRef)(void 0),[f,x]=(0,i.useState)(0);return(0,i.useEffect)(()=>{x(0)},[]),(0,t.jsxs)(n,{className:a,$showBorders:o,$maxWidth:d,children:[(0,t.jsx)(r,{className:"carousel-children",ref:h,onScroll:t=>{let{scrollLeft:i,scrollWidth:a}=t.target;x(Math.round(i/(a/e.length)))},$desktopSlidesToShow:c,$slideGap:m,$desktopGap:u,children:e}),!g&&(0,t.jsx)(s,{className:"carousel-dots",children:e.map((e,i)=>(0,t.jsx)(l,{className:i===f?"active":"",onClick:()=>(e=>{let t=h.current.children[e];if(t){let i=t.offsetLeft-h.current.offsetLeft;h.current.scrollLeft=i,x(e)}})(i),$hasActiveBorder:p},i))})]})}])},294093,327402,e=>{var t=e.i(391398),i=e.i(309675),a=e.i(760814),o=e.i(341949),n=e.i(148225),r=e.i(816416);let s=a.U.div.withConfig({displayName:"testimonial__TestimonialContainer",componentId:"sc-b6b3361f-0"})`
  width: 100%;
  ${e=>e["data-no-background"]?"":"background-color: var(--text-inverse-primary);"}
  border-radius: 8px;
  padding: ${e=>e.$isExpert?"24px":"0px"};

  @media ${o.o} {
    padding: ${e=>e.$isExpert?"48px":"0px"};
    ${e=>e.$isExpert?"display: flex; flex-direction: column;":""}

    &.landing-page-testimonial {
      padding: 64px 50px;
    }
  }
`,l=a.U.div.withConfig({displayName:"testimonial__AvatarContainer",componentId:"sc-b6b3361f-1"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;

  image {
    border-radius: 1000px;
  }

  @media (${o.P}) {
    flex-direction: row;
    gap: 20px;
  }
`,d=a.U.div.withConfig({displayName:"testimonial__AvatarPerson",componentId:"sc-b6b3361f-2"})`
  ${e=>e.$isExpert?n.bg:n.l6}
  text-align: ${e=>e.$isExpert?"center":"start"};
  margin-top: 8px;

  @media ${o.o} {
    text-align: start;
  }
`,c=a.U.div.withConfig({displayName:"testimonial__Line2Container",componentId:"sc-b6b3361f-3"})`
  ${n.n7};
  text-align: ${e=>e.$isExpert?"center":"start"};

  @media ${o.o} {
    text-align: start;
  }
`,p=a.U.div.withConfig({displayName:"testimonial__Quote",componentId:"sc-b6b3361f-4"})`
  ${n.eL};
  text-align: ${e=>e.$isExpert?"start":"center"};
  padding: ${e=>e.$isExpert?"0":"16px 0"};

  @media ${o.o} {
    ${e=>e.$isExpert?"margin: auto;":""}
    ${e=>e.$isExpert?n.n7:n.EF};

    i {
      font-size: inherit;
    }
  }

  mark {
    ${n.eL}
    background-color: rgba(175, 186, 223, 0.5);
    padding: 2px 0;

    @media ${o.o} {
      ${n.EF}
      padding: 4px 0;
    }
  }
`;e.s(["f",0,({index:e,showAvatar:a=!1,className:o,content:{name:n,quote:m,age:u,avatar:g,credentials:h,line2:f},isExpert:x=!1,noBackground:y=!1})=>{let v=m?.content?.[0]?.content?.[0]?.value||m,b=g?.fields?.file?.url||g?.thumbnailUrl;return(0,t.jsxs)(s,{className:o,$isExpert:x,"data-no-background":y,children:[a&&(0,t.jsxs)(l,{children:[(0,t.jsx)(i.default,{src:b,alt:n,width:160,height:160,style:{borderRadius:"50%"}}),(0,t.jsxs)(d,{$isExpert:x,children:[n,x?h?`, ${h}`:"":`, ${u}`,x&&(0,t.jsx)(c,{$isExpert:x,children:f})]})]}),(0,t.jsx)(p,{className:"testimonial-quote",dangerouslySetInnerHTML:(0,r.f)(v),$isExpert:x})]},e)}],294093);var m=e.i(869436),u=e.i(706502);let g=()=>(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"45",height:"36",viewBox:"0 0 45 36",fill:"none",children:[(0,t.jsx)("path",{d:"M30.7467 31.125L31.0625 30.9427L30.9572 30.7604H30.7467V31.125ZM32.9569 34.9531L32.6412 35.1354L32.9569 34.9531ZM34.8513 34.9531L35.1671 35.1354L34.8513 34.9531ZM37.0993 31.0596L37.0519 30.6981L36.8735 30.7215L36.7835 30.8773L37.0993 31.0596ZM15.6771 23.4688C15.6771 19.4417 18.9417 16.1771 22.9687 16.1771V15.4479C18.539 15.4479 14.9479 19.039 14.9479 23.4688H15.6771ZM22.9688 30.7604C18.9417 30.7604 15.6771 27.4958 15.6771 23.4688H14.9479C14.9479 27.8985 18.539 31.4896 22.9688 31.4896V30.7604ZM30.7467 30.7604H22.9688V31.4896H30.7467V30.7604ZM33.2726 34.7708L31.0625 30.9427L30.431 31.3073L32.6412 35.1354L33.2726 34.7708ZM34.5356 34.7708C34.2549 35.2569 33.5533 35.2569 33.2726 34.7708L32.6412 35.1354C33.2025 36.1076 34.6058 36.1076 35.1671 35.1354L34.5356 34.7708ZM36.7835 30.8773L34.5356 34.7708L35.1671 35.1354L37.415 31.2419L36.7835 30.8773ZM43.3854 23.4688C43.3854 27.1709 40.626 30.2292 37.0519 30.6981L37.1467 31.421C41.079 30.9052 44.1146 27.5418 44.1146 23.4688H43.3854ZM36.0938 16.1771C40.1208 16.1771 43.3854 19.4417 43.3854 23.4688H44.1146C44.1146 19.039 40.5235 15.4479 36.0938 15.4479V16.1771ZM22.9687 16.1771H36.0938V15.4479H22.9687V16.1771Z",fill:"#1C3A13"}),(0,t.jsx)("circle",{cx:"25.1562",cy:"23.4688",r:"1.09375",fill:"#1C3A13"}),(0,t.jsx)("circle",{cx:"29.5312",cy:"23.4688",r:"1.09375",fill:"#1C3A13"}),(0,t.jsx)("circle",{cx:"33.9062",cy:"23.4688",r:"1.09375",fill:"#1C3A13"}),(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M21.875 7.0625C21.875 3.43813 18.9369 0.5 15.3125 0.5H6.5625C2.93813 0.5 0 3.43813 0 7.0625C0 10.3417 2.40513 13.0591 5.54758 13.547L7.80278 17.4531C8.22377 18.1823 9.27623 18.1823 9.69721 17.4531L11.9074 13.625H15.3125C18.9369 13.625 21.875 10.6869 21.875 7.0625ZM13.2638 4.87354C13.2638 3.73021 12.3757 3.00542 10.967 3.00542C9.46634 3.00542 8.59864 3.75062 8.54759 5.20021H9.75218C9.79301 4.40396 10.2013 4.02625 10.967 4.02625C11.6407 4.02625 12.0388 4.37333 12.0388 4.90417C12.0388 5.35333 11.9368 5.57792 11.2936 6.15979C10.4668 6.89479 10.283 7.2725 10.283 8.30354C10.283 8.39542 10.283 8.50771 10.2932 8.62H11.3038C11.3038 7.61958 11.4468 7.32354 12.2022 6.68042C13.0597 5.95562 13.2638 5.57792 13.2638 4.87354ZM10.1299 10.4167H11.4468V9.20187H10.1299V10.4167Z",fill:"#1C3A13"})]});e.s(["f",0,({title:e,subTitle:i,introText:n,followUpText:r})=>{let s=(0,a.U)(u.r).withConfig({displayName:"sci-care-module__StyledText",componentId:"sc-8aaa3a66-0"})`
    @media ${o.o} {
      max-width: 465px;
    }
  `,l=(0,a.U)(u.q).withConfig({displayName:"sci-care-module__StyledInnerRowContainer",componentId:"sc-8aaa3a66-1"})`
    @media ${o.o} {
      justify-content: space-between;
    }
  `;return(0,t.jsx)(u.V,{children:(0,t.jsxs)(l,{children:[(0,t.jsxs)(s,{children:[(0,t.jsxs)(u.e,{children:[e,(0,t.jsx)("i",{children:(0,t.jsx)(g,{})})]}),(0,t.jsx)(u.P,{children:i}),(0,t.jsxs)(u.Y,{children:["Email ",(0,t.jsx)("a",{style:{display:"inline"},onClick:()=>{(0,m.g)("Email scicare@seed.com","mailto:scicare@seed.com",window.location.href,window.location.pathname,window.location.href)},href:"mailto:scicare@seed.com",children:"scicare@seed.com."})]})]}),(0,t.jsx)(u.j,{children:(0,t.jsx)(u.p,{children:(0,t.jsxs)(u.s,{children:[(0,t.jsx)(u.W,{children:(0,t.jsx)(u.S,{children:n})}),(0,t.jsx)(u.W,{children:(0,t.jsx)(u.S,{children:r})})]})})})]})})}],327402)},682128,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(816416),n=e.i(341949);let r=a.m`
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

    @media ${n.I} {
      border-radius: 0.5; //possibly broken
      margin: 100px auto;
      max-width: 600px;
    }

    @media ${n.o} {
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

      @media ${n.o} {
        padding: 0 var(--spacing-48);
      }
    }

    .site-popup-exit {
      transform: translateY(-2px);
      right: var(--spacing-32);
      top: var(--spacing-48);

      @media ${n.o} {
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

    @media ${n.o} {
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

    @media ${n.o} {
      display: none;
    }

    &.active {
      opacity: 1;
    }
  }
`;var s=e.i(710760);let l=a.U.div.withConfig({displayName:"site-popup__SitePopupContainer",componentId:"sc-8503ec-0"})`
  ${r}
`;class d extends i.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:i,type:a}=this.props;return(0,t.jsx)(l,{children:(0,t.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,t.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,t.jsxs)("div",{className:"site-popup-card",children:[(0,t.jsx)("div",{className:"container",children:i}),(0,t.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,o.f)(s.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},768410,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(24297),o=e.i(603783),n=e.i(57641),r=e.i(193987),s=e.i(120672),l=e.i(321091);function d({swiper:e,extendParams:t,on:i}){t({fadeEffect:{crossFade:!1}}),(0,n.e)({effect:"fade",swiper:e,on:i,setTranslate:()=>{let{slides:t}=e,i=e.params.fadeEffect;for(let a=0;a<t.length;a+=1){let t=e.slides[a],o=-t.swiperSlideOffset;e.params.virtualTranslate||(o-=e.translate);let n=0;e.isHorizontal()||(n=o,o=0);let s=e.params.fadeEffect.crossFade?Math.max(1-Math.abs(t.progress),0):1+Math.min(Math.max(t.progress,-1),0),l=(0,r.e)(i,t);l.style.opacity=s,l.style.transform=`translate3d(${o}px, ${n}px, 0px)`}},setTransition:t=>{let i=e.slides.map(e=>(0,l.g)(e));i.forEach(e=>{e.style.transitionDuration=`${t}ms`}),(0,s.e)({swiper:e,duration:t,transformElements:i,allSlides:!0})},overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!e.params.cssMode})})}var c=e.i(760814);let p=c.Q`
  .swiper-button-prev,
  .swiper-button-next {
    transition: opacity .25s ease;
    opacity: 0;
  }

  .swiper-pagination {
    text-align: center;

    .swiper-pagination-bullet {
      display: inline-block;
      height: 5px;
      width: 5px;
      margin: 3.5px;
      border-radius: 5px;
      background: #1c3a13cc;
      border: none;
      &.swiper-pagination-bullet-active {
        background: var(--fill-brand);
      }
    }
  }
`,m=(0,i.memo)(({children:e,params:n,onChange:r,...s})=>{let l={modules:[o.f,d],autoHeight:!0,pagination:{},...n,...s};return l?.pagination?.clickable===!0&&(l.onClick=e=>{e.slideNext()}),r&&(l.onSlideChange=r),(0,t.jsxs)(a.X,{...l,children:[(0,t.jsx)(p,{}),i.Children.map(e,e=>(0,t.jsx)(a.L,{children:e})),(0,t.jsx)("div",{className:"swiper-pagination"})]})});e.s(["default",0,m],768410)},720291,e=>{var t=e.i(760814);let i=t.m`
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
`;e.s(["f",0,i])},324767,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(605990),o=e.i(869436),n=e.i(760814),r=e.i(148225),s=e.i(341949),l=e.i(816416);let d=n.U.section.withConfig({displayName:"faq-module__Section",componentId:"sc-5fe83850-0"})`
  background-color: var(--fill-primary);
  padding: ${e=>"PDP"===e.origin?"40px 24px 32px 24px":"48px 24px"};
  display: block;

  * {
    color: var(--text-primary);
  }

  .site-accordion {
    .head.expand {
      display: flex;
      flex-direction: row;
      .title {
        ${r.bg}
        padding: 0 20px 0 0;
      }
    }

    .body > .container {
      padding: 6px 0 20px 0;
    }
  }

  @media ${s.o} {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 48px;
    margin: auto;
    max-width: 1440px;
  }
`,c=n.U.hgroup.withConfig({displayName:"faq-module__Headers",componentId:"sc-5fe83850-1"})`
  @media ${s.o} {
    max-width: 327px;
  }
`,p=n.U.h2.withConfig({displayName:"faq-module__Title",componentId:"sc-5fe83850-2"})`
  ${r.Bj}
  margin-bottom: 32px;

  @media ${s.o} {
    ${r.pt}
    margin-bottom: 16px;
  }
`,m=n.U.p.withConfig({displayName:"faq-module__Subtitle",componentId:"sc-5fe83850-3"})`
  ${r.n7}
  margin-bottom: 32px;
  a {
    ${r.n7}
    text-decoration: underline;
  }
`,u=n.U.div.withConfig({displayName:"faq-module__AccordionList",componentId:"sc-5fe83850-4"})`
  @media ${s.o} {
    max-width: 913px;
  }
`,g=(0,i.memo)(({heading:e,subheading:i,faqList:n,origin:r})=>(0,t.jsxs)(d,{id:"learnmore",origin:r,children:[(0,t.jsxs)(c,{children:[(0,t.jsx)(p,{style:{whiteSpace:"pre-wrap"},children:e}),(0,t.jsx)(m,{dangerouslySetInnerHTML:(0,l.f)(i)})]}),(0,t.jsx)(u,{children:n&&n.map((e,i)=>{let n=e.fields;return n&&(0,t.jsx)(a.f,{index:i,title:n.question,content:n.response,onClick:()=>{(0,o.t)(n.question,`FAQ ${r}`,{})}},n.question)})})]}));e.s(["f",0,g])},706502,e=>{var t=e.i(760814),i=e.i(148225),a=e.i(341949);let o=t.U.i.withConfig({displayName:"vs01-styles__ItalicizedWord",componentId:"sc-8df69519-0"})`
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  white-space: nowrap;
`,n=t.U.p.withConfig({displayName:"vs01-styles__Disclaimer",componentId:"sc-8df69519-1"})`
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
`,r=t.U.p.withConfig({displayName:"vs01-styles__DisclaimerContainer",componentId:"sc-8df69519-2"})`
  margin-top: 32px;

  @media ${a.o} {
    margin-top: 40px;
  }
`,s=t.U.section.withConfig({displayName:"vs01-styles__LightGreenContainer",componentId:"sc-8df69519-3"})`
  background-color: var(--fill-secondary);
  scroll-margin-top: 112px;
`,l=t.U.section.withConfig({displayName:"vs01-styles__GreenContainer",componentId:"sc-8df69519-4"})`
  background-color: var(--fill-neutral-light);
`,d=t.U.section.withConfig({displayName:"vs01-styles__GrayContainer",componentId:"sc-8df69519-5"})`
  background-color: var(--fill-primary);
  scroll-margin-top: 112px;
`,c=t.U.section.withConfig({displayName:"vs01-styles__RadialGradientContainer",componentId:"sc-8df69519-6"})`
  background-image: radial-gradient(
    819.19% 101.33% at 100% 50%,
    #c4d2d3 0%,
    #c3cdce 55.37%,
    #e2e7e8 100%
  );
  scroll-margin-top: 112px;
`,p=t.U.div.withConfig({displayName:"vs01-styles__GridContainer",componentId:"sc-8df69519-7"})`
  display: grid;
  grid-template-columns: auto; /* Single column by default for mobile */
  grid-template-rows: auto; /* Auto-sized rows */
  grid-gap: 10px; /* Add some space between components */
  padding: 48px 24px;

  @media ${a.o} {
    grid-template-columns: ${e=>e.gridTemplateColumns?`${e.gridTemplateColumns}`:"repeat(2, 1fr)"};
    grid-template-rows: auto; /* Auto-sized rows */
    grid-column-gap: 144px; /* Add some space between components */
    padding: 48px;
    max-width: 1440px;
    margin: auto;

    .comp1 {
      grid-column: 1; /* Comp1 stays in the first column */
      grid-row: 1; /* Comp1 spans across two rows */
      position: sticky;
      top: 156px;
      height: fit-content;
      width: 100%;
      padding-bottom: ${e=>e.whatToExpect?"0":"200px"};
    }
    .comp2 {
      grid-column: 2; /* Comp2 moves to the second column */
      grid-row: 1;
      padding: 0;
    }
    .comp3 {
      grid-column: 1; /* Comp3 shares the same column as Comp1 */
      grid-row: 1;
      align-self: end;
    }
  }
`,m=t.U.div.withConfig({displayName:"vs01-styles__DrawerColumnContainer",componentId:"sc-8df69519-8"})`
  @media ${a.o} {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    padding-top: 48px;
  }
`,u=t.U.div.withConfig({displayName:"vs01-styles__DrawerRowContainer",componentId:"sc-8df69519-9"})`
  display: flex;
  flex-direction: column;
  padding-top: 24px;

  @media ${a.o} {
    padding: 48px 0;
    flex-direction: row;
  }
`,g=t.U.div.withConfig({displayName:"vs01-styles__InnerColumnContainer",componentId:"sc-8df69519-10"})`
  padding: 40px 2.5em 32px 30px;

  @media ${a.o} {
    display: flex;
    flex-direction: column;
    padding: 48px;
    margin: auto;
    max-width: 1440px;
  }
`,h=t.U.div.withConfig({displayName:"vs01-styles__InnerRowContainer",componentId:"sc-8df69519-11"})`
  padding: 40px 24px 32px 24px;

  @media ${a.o} {
    display: flex;
    flex-direction: row;
    padding: 48px;
    margin: auto;
    max-width: 1440px;
  }
`,f=t.U.div.withConfig({displayName:"vs01-styles__RowContainer",componentId:"sc-8df69519-12"})`
  margin-top: 24px;

  .rfm-marquee {
    margin-right: -3px;
  }

  @media ${a.o} {
    margin-top: 48px;
  }
`,x=t.U.div.withConfig({displayName:"vs01-styles__Text",componentId:"sc-8df69519-13"})`
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media ${a.o} {
    gap: 24px;
    width: 50%;

    &.sticky {
      position: sticky;
      top: 0;
      align-self: flex-start;
    }
  }
`,y=t.U.h2.withConfig({displayName:"vs01-styles__Title",componentId:"sc-8df69519-14"})`
  ${i.Bj}
  img, i {
    margin-left: 1em;
  }

  @media ${a.o} {
    ${i.pt}
    letter-spacing: -0.01em;

    &.lp-hero-title {
      ${i.zV}
      letter-spacing: -0.56px;
    }
  }
`,v=t.U.h2.withConfig({displayName:"vs01-styles__BigTitle",componentId:"sc-8df69519-15"})`
  ${i.Es}

  @media ${a.o} {
    ${i.OB}
  }
`,b=t.U.h3.withConfig({displayName:"vs01-styles__Subtitle",componentId:"sc-8df69519-16"})`
  ${i.Ak}
  padding-top: 24px;

  @media ${a.o} {
    padding-top: 32px;
    ${i.Es}
  }
`,w=t.U.h4.withConfig({displayName:"vs01-styles__CitationsTitle",componentId:"sc-8df69519-17"})`
  ${i.mJ}
  padding-bottom: 24px;
  text-transform: uppercase;
  color: var(--text-secondary) !important;

  @media ${a.o} {
    ${i.mJ}
  }
`,_=t.U.h6.withConfig({displayName:"vs01-styles__DrawerHeader",componentId:"sc-8df69519-18"})`
  ${i.Xz}
  padding-top: 24px;

  @media ${a.o} {
    ${i.mJ}
  }
`,C=t.U.div.withConfig({displayName:"vs01-styles__Citation",componentId:"sc-8df69519-19"})`
  ${i.Ex}
  padding-bottom: 24px;

  a {
    font-size: inherit;
  }

  @media ${a.o} {
    ${i.Ex}
  }
`,$=t.U.div.withConfig({displayName:"vs01-styles__Caption",componentId:"sc-8df69519-20"})`
  font-weight: 400 !important;
  font-size: 12px !important;
  line-height: 16px !important;
  color: var(--text-secondary);
`,k=t.U.p.withConfig({displayName:"vs01-styles__Paragraph",componentId:"sc-8df69519-21"})`
  ${i.l6}

  @media ${a.o} {
    ${i.n7}
  }
`,j=t.U.div.withConfig({displayName:"vs01-styles__PillWrapper",componentId:"sc-8df69519-22"})`
  border: 1px solid var(--outline-primary);
  border-radius: 32px;
  width: fit-content;
  padding: 0px 12px;
  height: 21px;

  p {
    ${i.x5}
    margin: auto 0;
    color: var(--text-inverse-primary);
    line-height: 21px;
    margin-top: -0.5px;
  }

  @media ${a.o} {
    border: 1px solid var(--outline-primary);
    padding: 0px 12px;
    p {
      color: var(--text-primary);
      margin-bottom: -1.5px;
      line-height: 21px;
    }
  }
`,I=t.U.aside.withConfig({displayName:"vs01-styles__Aside",componentId:"sc-8df69519-23"})`
  ${i.l6}
  padding-top: 0.25em;
  a {
    text-decoration: underline;
    ${i.l6}
  }

  @media ${a.o} {
    ${i.n7}

    a {
      ${i.n7}
      display: block;
    }
  }
`,N=t.U.button.withConfig({displayName:"vs01-styles__OpenDrawerButton",componentId:"sc-8df69519-24"})`
  display: flex;
  gap: 8px;
  cursor: pointer;
  color: var(--text-secondary);
  border: none;
  background-color: transparent;
`,S=t.U.span.withConfig({displayName:"vs01-styles__OpenDrawerText",componentId:"sc-8df69519-25"})`
  ${i.l6};
  color: var(--text-secondary);
`,U=t.U.div.withConfig({displayName:"vs01-styles__ImageSection",componentId:"sc-8df69519-26"})`
  margin: 0px;

  @media ${a.o} {
    margin-left: 2em;
  }
`,E=t.U.div.withConfig({displayName:"vs01-styles__ChatBackground",componentId:"sc-8df69519-27"})`
  display: none;

  @media ${a.o} {
    display: inline-block;
    background-color: var(--fill-primary);
    border-radius: 8px;
    width: 100%;
    max-width: 659px;
  }
`,L=t.U.div.withConfig({displayName:"vs01-styles__ChatSection",componentId:"sc-8df69519-28"})`
  padding: 20px 0 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`,P=t.U.div.withConfig({displayName:"vs01-styles__RightColumn",componentId:"sc-8df69519-29"})`
  padding: 20px 0 28px 0;
  flex-direction: column;
  gap: 4px;

  @media ${a.o} {
    padding: 20px 0 28px 114px;
  }
`,T=t.U.div.withConfig({displayName:"vs01-styles__ChatBubble",componentId:"sc-8df69519-30"})`
  background-color: var(--guidance-secondary);
  padding: 0 20px;
  border-radius: 8px;

  &:first-child {
    padding: 16px 20px;
    width: 75%;
  }

  &:last-child {
    width: fit-content;
  }

  &:last-child:after {
    content: '';
    position: relative;
    border: 0px solid;
    display: block;
    width: 0;
    z-index: 0;
    bottom: -6px;
    right: 36px;
    width: 16px;
    height: 16px;
    background-color: transparent;
    border-top-left-radius: 100%;
    border-bottom-left-radius: 100%;
    border-bottom-right-radius: 100%;
    box-shadow: 7px -6px 0px 8px var(--guidance-secondary);
  }

  &:last-child:before {
    z-index: 1;
    content: '';
    position: relative;
    display: block;
    width: 16px;
    height: 16px;
    bottom: -36px;
    right: 37px;
    background-color: var(--fill-primary);
    box-shadow: -2px 2px 0px 3px var(--fill-primary);
  }
`,A=t.U.span.withConfig({displayName:"vs01-styles__ChatText",componentId:"sc-8df69519-31"})`
  ${i.Ak}
`,M=t.U.h3.withConfig({displayName:"vs01-styles__Eyebrow",componentId:"sc-8df69519-32"})`
  ${i.oo}
  letter-spacing: .04em;
  color: var(--text-secondary);
  text-transform: uppercase;
`;e.s(["Y",0,I,"v",0,v,"i",0,$,"p",0,E,"W",0,T,"s",0,L,"S",0,A,"x",0,C,"y",0,w,"u",0,n,"w",0,r,"$",0,m,"J",0,_,"g",0,u,"T",0,M,"z",0,d,"U",0,l,"_",0,p,"j",0,U,"X",0,g,"q",0,h,"Z",0,o,"V",0,s,"a",0,N,"R",0,S,"P",0,k,"A",0,j,"b",0,c,"c",0,P,"d",0,f,"B",0,b,"r",0,x,"e",0,y])},319197,944645,e=>{var t=e.i(191788),i=e.i(869436),a=e.i(207203);let o="vsOutOfStockWaitlistSubmitted";e.s(["k",0,o,"S",0,(e,t)=>({label:"Add to Cart",onClick:()=>{(0,i.t)("Add to Cart",window.location.pathname,{product_sku:e}),t(a.U[e]?.buyUrl||`/cart?cart=${encodeURIComponent(e)}`)}}),"H",0,(e,t,i)=>({label:"Learn More",url:a.U[e]?.pdpUrl,onClick:t?()=>{if(i?.isLoading)return;i?.setIsLoading&&i.setIsLoading(!0);let o=a.U[e]?.pdpUrl;o?t.push(o):i?.setIsLoading&&i.setIsLoading(!1)}:void 0})],944645);let n=()=>{try{return JSON.parse(localStorage.getItem("digioh_json")||"{}")?.[o]?"Waitlist Joined":"Join the Waitlist"}catch{return"Join the Waitlist"}};e.s(["f",0,e=>{let[i,a]=(0,t.useState)(n);return(0,t.useEffect)(()=>{if(!e||!window.localStorage)return;let t=setInterval(()=>{a(e=>{let t=n();return t!==e?t:e})},300);return()=>clearInterval(t)},[e]),i}],319197)},387406,e=>{var t=e.i(391398);e.s(["f",0,()=>(0,t.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,t.jsx)("path",{d:"M9 11.7885L12.7885 8L12.075 7.31152L9 10.3865L5.925 7.31152L5.21152 8L9 11.7885ZM9.00335 18C7.7588 18 6.58872 17.7638 5.4931 17.2915C4.39748 16.8192 3.44444 16.1782 2.63397 15.3685C1.82352 14.5588 1.18192 13.6066 0.70915 12.512C0.236383 11.4174 0 10.2479 0 9.00335C0 7.7588 0.236158 6.58872 0.708475 5.4931C1.18081 4.39748 1.82183 3.44444 2.63153 2.63398C3.44123 1.82353 4.39337 1.18192 5.48795 0.709151C6.58255 0.236384 7.75212 0 8.99665 0C10.2412 0 11.4113 0.236158 12.5069 0.708475C13.6025 1.18081 14.5556 1.82182 15.366 2.63152C16.1765 3.44122 16.8181 4.39337 17.2908 5.48795C17.7636 6.58255 18 7.75212 18 8.99665C18 10.2412 17.7638 11.4113 17.2915 12.5069C16.8192 13.6025 16.1782 14.5556 15.3685 15.366C14.5588 16.1765 13.6066 16.8181 12.512 17.2909C11.4174 17.7636 10.2479 18 9.00335 18ZM9 17C11.2333 17 13.125 16.225 14.675 14.675C16.225 13.125 17 11.2333 17 9C17 6.76667 16.225 4.875 14.675 3.325C13.125 1.775 11.2333 1 9 1C6.76667 1 4.875 1.775 3.325 3.325C1.775 4.875 1 6.76667 1 9C1 11.2333 1.775 13.125 3.325 14.675C4.875 16.225 6.76667 17 9 17Z",fill:"#778971"})})])},800119,e=>{let t=e=>{if(null==e||""===e)return null;let t="number"==typeof e?e:Number(e);return Number.isFinite(t)?t:null};e.s(["f",0,(e,i)=>{let a=t(e),o=t(i);return null===a||null===o||o<=0||a<=0?null:{"@type":"AggregateRating",ratingValue:String(a),reviewCount:String(o),bestRating:"5",worstRating:"1"}}])},109587,e=>{var t=e.i(391398);e.s(["f",0,function({pageTitle:e,pageDescription:i,canonicalUrl:a,imageUrl:o,ogImageAlt:n,ogImageWidth:r=2400,ogImageHeight:s=1260}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("meta",{name:"description",content:i},"desc"),(0,t.jsx)("link",{rel:"canonical",href:a},"canonical"),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"},"og:locale"),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"},"og:site_name"),(0,t.jsx)("meta",{property:"og:title",content:e},"og:title"),(0,t.jsx)("meta",{property:"og:description",content:i},"og:desc"),(0,t.jsx)("meta",{property:"og:url",content:a},"og:url"),(0,t.jsx)("meta",{property:"og:type",content:"website"},"og:type"),(0,t.jsx)("meta",{property:"og:image",content:o},"og:image"),(0,t.jsx)("meta",{property:"og:image:type",content:"image/png"},"og:image:type"),(0,t.jsx)("meta",{property:"og:image:width",content:`${r}`},"og:image:width"),(0,t.jsx)("meta",{property:"og:image:height",content:`${s}`},"og:image:height"),(0,t.jsx)("meta",{property:"og:image:alt",content:n||e},"og:image:alt"),(0,t.jsx)("meta",{name:"twitter:title",content:e},"twitter:title"),(0,t.jsx)("meta",{name:"twitter:description",content:i},"twitter:desc"),(0,t.jsx)("meta",{name:"twitter:url",content:a},"twitter:url"),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"},"twitter:card"),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"},"twitter:site"),(0,t.jsx)("meta",{name:"twitter:image",content:o},"twitter:image"),(0,t.jsx)("meta",{name:"twitter:image:alt",content:n||e},"twitter:image:alt")]})}])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),a=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),a&&a.classList.remove("active");let o=document.querySelector("html"),n=o&&[...o.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));o.classList.remove(e)}o.removeAttribute("page-type"),e.page_type&&o.setAttribute("page-type",e.page_type),e.page_class&&o.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])}],738221,(e,t,i)=>{t.exports={page_name:"pdp-vaginal-synbiotic",page_desc:"Proactive vaginal care—finally. VS-01™ Vaginal Synbiotic is a clinically validated suppository that addresses the source, not just the symptoms.",page_title:"VS-01™ Vaginal Health Probiotic for Women - Seed",drawer_subheader:"A Victory for Vaginal Health",drawer_body:"Propelled by the unmet needs in women’s health, we partnered with Dr. Jacques Ravel to transform over two decades of vaginal microbiome sampling and metagenomic research into real world impact.",product_title:"VS-01™ Vaginal Synbiotic"}},102078,(e,t,i)=>{t.exports={page_name:"How VS-01 Works",page_desc:"Learn how the VS-01 product works.",page_title:"How VS-01 Works",lp_hero_title:"Optimal Vaginal Health Starts Here",lp_hero_subtitle:"A balanced microbiome is the foundation for gynecological, urogenital, and reproductive health—and you’re well on your way.",personal_schedule:"Fill out the calendar inside your VS-01™ pack to keep track of your protocol.",track_your_schedule:"Track your schedule",how_to_use_prepare:"Wash your hands and gently press a VS-01™ vaginal tablet out of the aluminum pack.",how_to_use_load:"Place the tablet into the applicator. The tablet is in the correct place when it's protruding halfway out of the applicator.",how_to_use_insert:"Insert the applicator into your vagina and push the inner tube towards you to release (just like a tampon).",how_to_use_dispose:"Dispose of the applicator in the trash. Note that each applicator is a Class I Medical Device and cannot be recycled.",how_to_use_vaginal_dryness:"If you experience significant vaginal dryness, please consult your doctor or consider taking VS-01™ alongside with a squalene and hyaluronic based vaginal lubricant.",what_to_expect_day_1:"Day 1",what_to_expect_week_1:"Week 1",what_to_expect_week_3:"Week 3",what_to_expect_ongoing:"Month 2 + Ongoing",what_to_expect_day_1_content:"You begin your Month 1 Reset— a balanced vaginal microbiome free from disruption is ahead.",what_to_expect_week_1_content:"You may notice discharge as the tablet dissolves and interacts with your vaginal tissue—to maximize comfort, we recommend inserting at night and wearing a liner or pad.",what_to_expect_week_3_content:"Congratulations on hitting day 21 of your Month 1 Reset. In a randomized double-blind study, this is when 90% of participants reached an optimal vaginal microbiome dominated by <i>L. crispatus.</i>",what_to_expect_ongoing_content:"As you continue your monthly Sustain (2 tablets per month), you may notice day-to-day disruptors don’t impact your vaginal health the way they used to.",when_to_use_title:"Stay on Schedule",when_to_use_subtitle:"Begin VS-01™ the day after your period ends (spotting is okay). If you don’t menstruate regularly, start any time.",what_to_expect_title:"Your First Two Months",what_to_expect_subtitle:"Clinically validated to rapidly replenish beneficial bacteria, restore balance within 21 days, and protect from daily pH disruption ongoing.",pdp_scicare_title:"Meet SciCare",lp_scicare_title:"Speak to SciCare",scicare_subtitle:"Skip the searches—our team of experts is here to answer your questions about the vaginal microbiome, VS-01™, and beyond.",scicare_intro_text:"Hi, I’m Jordie from SciCare. I’m happy to answer any of your VS-01™ questions.",scicare_follow_up_text:"How can I help you?",reschedule_text:"You know your body best-set your VS-01™ schedule to align with what makes sense for your unique cycle. It's best to start Sustain right after your period ends."}},198283,(e,t,i)=>{Object.defineProperty(i,"__esModule",{value:!0});var a=e.r(191788),o=a&&"object"==typeof a&&"default"in a?a:{default:a};!function(e){if(!e||"u"<typeof window)return;let t=document.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e,document.head.appendChild(t)}('.rfm-marquee-container {\n  overflow-x: hidden;\n  display: flex;\n  flex-direction: row;\n  position: relative;\n  width: var(--width);\n  transform: var(--transform);\n}\n.rfm-marquee-container:hover div {\n  animation-play-state: var(--pause-on-hover);\n}\n.rfm-marquee-container:active div {\n  animation-play-state: var(--pause-on-click);\n}\n\n.rfm-overlay {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.rfm-overlay::before, .rfm-overlay::after {\n  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));\n  content: "";\n  height: 100%;\n  position: absolute;\n  width: var(--gradient-width);\n  z-index: 2;\n  pointer-events: none;\n  touch-action: none;\n}\n.rfm-overlay::after {\n  right: 0;\n  top: 0;\n  transform: rotateZ(180deg);\n}\n.rfm-overlay::before {\n  left: 0;\n  top: 0;\n}\n\n.rfm-marquee {\n  flex: 0 0 auto;\n  min-width: var(--min-width);\n  z-index: 1;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);\n  animation-play-state: var(--play);\n  animation-delay: var(--delay);\n  animation-direction: var(--direction);\n}\n@keyframes scroll {\n  0% {\n    transform: translateX(0%);\n  }\n  100% {\n    transform: translateX(-100%);\n  }\n}\n\n.rfm-initial-child-container {\n  flex: 0 0 auto;\n  display: flex;\n  min-width: auto;\n  flex-direction: row;\n  align-items: center;\n}\n\n.rfm-child {\n  transform: var(--transform);\n}'),i.default=a.forwardRef(function({style:e={},className:t="",autoFill:i=!1,play:n=!0,pauseOnHover:r=!1,pauseOnClick:s=!1,direction:l="left",speed:d=50,delay:c=0,loop:p=0,gradient:m=!1,gradientColor:u="white",gradientWidth:g=200,onFinish:h,onCycleComplete:f,onMount:x,children:y},v){let[b,w]=a.useState(0),[_,C]=a.useState(0),[$,k]=a.useState(1),[j,I]=a.useState(!1),N=a.useRef(null),S=v||N,U=a.useRef(null),E=a.useCallback(()=>{if(U.current&&S.current){let e=S.current.getBoundingClientRect(),t=U.current.getBoundingClientRect(),a=e.width,o=t.width;("up"===l||"down"===l)&&(a=e.height,o=t.height),i&&a&&o?k(o<a?Math.ceil(a/o):1):k(1),w(a),C(o)}},[i,S,l]);a.useEffect(()=>{if(j&&(E(),U.current&&S.current)){let e=new ResizeObserver(()=>E());return e.observe(S.current),e.observe(U.current),()=>{e&&e.disconnect()}}},[E,S,j]),a.useEffect(()=>{E()},[E,y]),a.useEffect(()=>{I(!0)},[]),a.useEffect(()=>{"function"==typeof x&&x()},[]);let L=a.useMemo(()=>i?_*$/d:_<b?b/d:_/d,[i,b,_,$,d]),P=a.useMemo(()=>Object.assign(Object.assign({},e),{"--pause-on-hover":!n||r?"paused":"running","--pause-on-click":!n||r&&!s||s?"paused":"running","--width":"up"===l||"down"===l?"100vh":"100%","--transform":"up"===l?"rotate(-90deg)":"down"===l?"rotate(90deg)":"none"}),[e,n,r,s,l]),T=a.useMemo(()=>({"--gradient-color":u,"--gradient-width":"number"==typeof g?`${g}px`:g}),[u,g]),A=a.useMemo(()=>({"--play":n?"running":"paused","--direction":"left"===l?"normal":"reverse","--duration":`${L}s`,"--delay":`${c}s`,"--iteration-count":p?`${p}`:"infinite","--min-width":i?"auto":"100%"}),[n,l,L,c,p,i]),M=a.useMemo(()=>({"--transform":"up"===l?"rotate(90deg)":"down"===l?"rotate(-90deg)":"none"}),[l]),R=a.useCallback(e=>[...Array(Number.isFinite(e)&&e>=0?e:0)].map((e,t)=>o.default.createElement(a.Fragment,{key:t},a.Children.map(y,e=>o.default.createElement("div",{style:M,className:"rfm-child"},e)))),[M,y]);return j?o.default.createElement("div",{ref:S,style:P,className:"rfm-marquee-container "+t},m&&o.default.createElement("div",{style:T,className:"rfm-overlay"}),o.default.createElement("div",{className:"rfm-marquee",style:A,onAnimationIteration:f,onAnimationEnd:h},o.default.createElement("div",{className:"rfm-initial-child-container",ref:U},a.Children.map(y,e=>o.default.createElement("div",{style:M,className:"rfm-child"},e))),R($-1)),o.default.createElement("div",{className:"rfm-marquee",style:A},R($))):null})}]);

//# debugId=6f4e60ec-0da6-f664-450d-7c3ad052986a
//# sourceMappingURL=0wy5mlkzd7dsn.js.map