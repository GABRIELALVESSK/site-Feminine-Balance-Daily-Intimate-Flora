;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="0df59a5b-795b-4f9e-f0c0-5e85f3956ee3")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[417532,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(849850),o=e.i(852345),r=e.i(760814),n=e.i(487478),s=e.i(41158),l=e.i(401856),d=e.i(341949);let c=r.m`
  fill: currentColor;
  stroke: currentColor;
  color: currentColor;
  * {
    color: currentColor;
  }
`,u=r.m`
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.2s ease-in-out;
`,p=r.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,f=r.m`
  background-color: var(--actions-primary);
  color: var(--actions-inverse);
  border: none;
  ${u}

  &:hover, &:active, &:focus {
    color: var(--actions-inverse);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--actions-primary);
  }
`,m=r.m`
  background-color: var(--actions-inverse);
  color: var(--actions-primary);
  border: none;
  ${u}

  &:hover, &:active, &:focus {
    color: var(--actions-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--actions-inverse);
  }
`,v=r.m`
  background-color: var(--scrim-glass-dark-35);
  color: var(--text-inverse-primary);
  border: none;
  backdrop-filter: ${l.Y};
  -webkit-backdrop-filter: ${l.Y};
  ${u}

  &:hover, &:active, &:focus {
    color: var(--text-inverse-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--scrim-glass-dark-35);
  }
`,g=r.m`
  background-color: var(--scrim-glass-dark-08);
  color: var(--text-primary);
  border: none;
  backdrop-filter: ${l.Y};
  -webkit-backdrop-filter: ${l.Y};
  ${u}

  &:hover, &:active, &:focus {
    color: var(--text-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--scrim-glass-light-20);
  }
`,b=r.m`
  background-color: transparent;
  color: var(--actions-primary);
  border: var(--stroke-default) solid var(--actions-primary);
  ${p}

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
`,h=r.m`
  background-color: transparent;
  color: var(--actions-inverse);
  border: var(--stroke-default) solid var(--actions-inverse);
  ${p}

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
`,y={sm:r.m`
    ${l.N}
    height: 36px;
    padding: var(--spacing-8) var(--spacing-16);
    gap: var(--spacing-4);
  `,md:r.m`
    ${l.a}
    height: 48px;
    padding: var(--spacing-16) var(--spacing-24);
    gap: var(--spacing-8);
  `},x=r.m`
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
    ${({$glass:e,$light:t,$outline:i})=>i&&t?h:i?b:e&&t?g:e?v:t?m:f}
  }

  ${({$sizeBase:e})=>y[e]}

  ${({$sizeTablet:e})=>e&&r.m`
      @media ${d.t} {
        ${y[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&r.m`
      @media ${d.o} {
        ${y[e]}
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

  ${({$animate:e})=>e&&r.m`
      gap: 0;
    `}
`,w=(0,r.U)(n.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${c}
  }
`,k=(0,r.U)(n.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${x}
`,j=(0,r.U)((0,n.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${x}
`,_={ease:o.J,duration:o.m},$={width:0,opacity:0,marginLeft:0,marginRight:0,transition:_},C={width:"auto",opacity:1,transition:_},E={hidden:$,visible:{...C,marginLeft:"var(--spacing-4)",transition:_}},N={hidden:$,visible:{...C,marginRight:"var(--spacing-4)",transition:_}},S={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},z=e=>(0,i.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:o,outline:r,size:n={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:d,onClick:c,children:u,animate:p,className:f,type:m="button","aria-label":v,"data-testid":g,"aria-describedby":b,"aria-expanded":h,"aria-pressed":y,"aria-controls":x,"aria-haspopup":_,"aria-busy":$})=>{let C=(0,a.f)(),I={$light:e,$glass:o,$outline:r,$sizeBase:"string"==typeof n?n:n.base,$sizeTablet:"string"==typeof n?void 0:n.tablet,$sizeDesktop:"string"==typeof n?void 0:n.desktop,$animate:p},O=u;if(p){let{leading:e,trailing:a,text:o}=(e=>{let t=i.Children.toArray(e),a=null,o=null,r=[];for(let[e,i]of t.entries())z(i)?0===e?a=i:o=i:r.push(i);return{leading:a,trailing:o,text:r}})(u);O=C?(0,t.jsxs)(t.Fragment,{children:[e,o,a]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(w,{variants:N,children:e}),o,a&&(0,t.jsx)(w,{variants:E,children:a})]})}let P={"aria-label":v,"aria-describedby":b,"aria-expanded":h,"aria-pressed":y,"aria-controls":x,"aria-haspopup":_,"aria-busy":$},M=p&&!C?S:{};return s?(0,t.jsxs)(j,{...I,...M,...P,"data-testid":g,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:f,onClick:c,children:[O,l&&!v&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)(k,{...I,...M,...P,"data-testid":g,type:m,disabled:d,onClick:c,className:f,children:O})}],417532)},395624,399057,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(487478),r=e.i(401856),n=e.i(41158),s=e.i(341949);let l=a.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-e29aa0d5-0"})`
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
  backdrop-filter: ${r.W};
  -webkit-backdrop-filter: ${r.W};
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
`,u=(0,a.U)(o.f.img).withConfig({displayName:"styles__ProductImage",componentId:"sc-e29aa0d5-3"})`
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
`,p=a.U.span.withConfig({displayName:"styles__TitleMask",componentId:"sc-e29aa0d5-4"})`
  display: flex;
  flex: 1;
  min-width: 0;
`,f=(0,a.U)(o.f.span).withConfig({displayName:"styles__TextContainer",componentId:"sc-e29aa0d5-5"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 0.25em;
`,m=a.U.span.withConfig({displayName:"styles__WordMask",componentId:"sc-e29aa0d5-6"})`
  display: inline-block;
  overflow: hidden;
  ${r.l}

  @media ${s.g} {
    ${r.N}
  }
`,v=(0,a.U)(o.f.span).withConfig({displayName:"styles__Word",componentId:"sc-e29aa0d5-7"})`
  display: inline-block;
  color: var(--text-inverse-primary);
`,g=(0,a.U)(o.f.div).withConfig({displayName:"styles__CTAWrapper",componentId:"sc-e29aa0d5-8"})`
  margin-left: auto;
  flex-shrink: 0;
`,b=(0,a.U)(n.default).withConfig({displayName:"styles__InlineLinkStyled",componentId:"sc-e29aa0d5-9"})`
  display: flex;
  text-decoration: none;
`,h=[0,0,.2,1],y=[.4,0,.2,1],x=[.4,0,1,1],w={visible:{scale:1,opacity:1,x:0,transition:{scale:{duration:.4,ease:h},opacity:{duration:.4,ease:h},x:{duration:.5,delay:.4,ease:y}}},hidden:e=>({scale:.5,opacity:0,x:e,transition:{duration:0}}),exiting:{scale:.5,opacity:0,x:72,transition:{x:{duration:.2,ease:x},opacity:{duration:.15,delay:.1,ease:"linear"},scale:{duration:.15,delay:.1,ease:x}}}},k={visible:e=>({opacity:1,transition:{delayChildren:.72,staggerChildren:e>1?.158/(e-1):0}}),hidden:{opacity:1,transition:{duration:0}},exiting:{opacity:0,transition:{opacity:{duration:.12,ease:"linear"}}}},j={visible:{y:0,transition:{duration:.4,ease:h}},hidden:{y:"100%",transition:{duration:0}},exiting:{y:0,transition:{duration:0}}},_={visible:{opacity:1,x:0,transition:{duration:.558,delay:.72,ease:h}},hidden:{opacity:0,x:18,transition:{duration:0}},exiting:{opacity:0,x:18,transition:{x:{duration:.2,ease:x},opacity:{duration:.15,delay:.1,ease:"linear"}}}},$={visible:{width:"100%",opacity:1,x:0,transition:{opacity:{duration:.4,ease:h},width:{duration:.5,delay:.4,ease:y},x:{duration:0}}},hidden:e=>({width:e,opacity:0,x:0,transition:{duration:0}}),exiting:{width:"100%",opacity:0,x:72,transition:{x:{duration:.2,ease:x},opacity:{duration:.15,delay:.1,ease:"linear"},width:{duration:0}}}};var C=e.i(715367),E=e.i(417532);let N=(0,i.memo)(({text:e,href:a,onCtaClick:o,imageSrc:r,ctaLabel:n="Start Now",ctaDisabled:s=!1,buttonEventName:h})=>{let[y,x]=(0,i.useState)("hidden"),N=(0,i.useRef)(!1),S=(0,i.useRef)(null),z=(0,i.useRef)(null),[I,O]=(0,i.useState)(500),[P,M]=(0,i.useState)(64);(0,i.useEffect)(()=>{let e=()=>{if(!S.current||!z.current)return;let e=S.current.getBoundingClientRect(),t=z.current.getBoundingClientRect(),i=e.width,a=i<480,o=a?52:64;O(i-o/2-(t.left-e.left)-(a?36:48)/2),M(o)};e();let t=new ResizeObserver(e);return S.current&&t.observe(S.current),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{let e=document.documentElement,t=()=>{let t=e.classList.contains("with-scrolled");t?x("visible"):N.current&&x("exiting"),N.current=t};t();let i=new MutationObserver(t);return i.observe(e,{attributeFilter:["class"]}),()=>i.disconnect()},[]);let L=o&&!s?(0,t.jsx)(E.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>{h&&(0,C.f)(h,"PDP sticky nav"),o()},light:!0,children:n}):a&&!s?(0,t.jsx)(b,{href:a,prefetch:!1,children:(0,t.jsx)(E.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>h&&(0,C.f)(h,"PDP sticky nav"),light:!0,children:n})}):(0,t.jsx)(E.f,{size:{base:"sm",tablet:"md",desktop:"md"},light:!0,disabled:s,children:n});return(0,t.jsxs)(l,{ref:S,children:[(0,t.jsx)(d,{animate:y,variants:$,initial:"hidden",custom:P,"aria-hidden":"true",onAnimationComplete:e=>{"exiting"===e&&x("hidden")}}),(0,t.jsxs)(c,{ref:z,children:[(0,t.jsx)(u,{src:r,alt:e,animate:y,variants:w,initial:"hidden",custom:I}),(0,t.jsx)(p,{children:(0,t.jsx)(f,{animate:y,variants:k,initial:"hidden",custom:e.split(" ").length,children:e.split(" ").map((e,i)=>(0,t.jsx)(m,{children:(0,t.jsx)(v,{variants:j,children:e})},i))})}),(0,t.jsx)(g,{animate:y,variants:_,initial:"hidden",children:L})]})]})});e.s(["f",0,N],395624);var S=e.i(781971),z=e.i(833874),I=e.i(855938),O=e.i(319197);e.s(["f",0,(e,t,a=!1)=>{let{getProduct:o}=(0,i.useContext)(z.R),{openCart:r}=(0,i.useContext)(I.$),n=o(e),s=(0,O.f)(a),l=t?.fields,d=l?.heading||n?.name||"",c=a?s:n?.availability==="UNAVAILABLE"&&"Preorder Now"||l?.button?.[0]||"Start Now",u=n?.code?`/cart?cart=${n.code}`:S.f.buy,p=a||!n?.code?void 0:()=>r({skus:[n.code]});return{text:d,href:a?void 0:u,onCtaClick:p,ctaLabel:c,ctaDisabled:a&&"Waitlist Joined"===s}}],399057)},19681,823330,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(855938),r=e.i(324185),n=e.i(78381);let s=a.U.div.withConfig({displayName:"promo-code-indicator__Indicator",componentId:"sc-59b87bd7-0"})`
  text-align: center;
  background-color: var(--guidance-secondary);
  padding: var(--spacing-8) 12px;
  margin-top: 15px;
  margin-bottom: 15px;
  border-radius: var(--radius-lg);
  font-size: var(--font-size-350);
`;e.s(["f",0,({productId:e,hidePromo:a,promoCodeOverride:l})=>{let{promoCode:d,promoCodeDiscountInfo:c}=(0,i.useContext)(o.$);return(0,r.f)(e,c?.items)&&!a&&d?(0,t.jsx)(s,{className:"promoCodeIndicator",children:n.default.promo_code_indicator.replace("PROMO_CODE",d.toUpperCase())}):l?(0,t.jsx)(s,{className:"promoCodeIndicator",children:l}):null}],19681);var l=e.i(715367);e.s(["f",0,({product:e,buttonName:t,sku:a})=>{let{openCart:r}=(0,i.useContext)(o.$),n=a??e?.code,s=(0,i.useCallback)(e=>{e.preventDefault(),(0,l.f)(t,"PDP"),n&&r({skus:[n]})},[t,n,r]);return{productId:e?.shopifyData?.productID,cartHref:`/cart?cart=${n}`,handleAddToCart:s}}],823330)},845049,e=>{var t=e.i(391398),i=e.i(869436);e.s(["f",0,({productSku:e})=>(0,t.jsx)("div",{onClick:()=>{let e=window.scrollY;setTimeout(()=>{window.scrollY>e&&(0,i.z)("Reviews Link Clicked",{location:"Hero"})},100)},className:"yotpo-widget-instance","data-yotpo-instance-id":"814526".toString(),"data-yotpo-product-id":e})])},4912,834014,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(114168),o=({condition:e,fallback:t,children:a,...o})=>e?i.default.createElement(i.Suspense,{fallback:t,...o},a):i.default.createElement(i.default.Fragment,null,t),r=i.default.lazy(()=>e.A(555482)),n=e=>{let{style:t,className:a,onIntersection:o,placeholder:r}=e,n=i.default.useRef(null),s=(e=>{let[t,a]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{if("function"==typeof IntersectionObserver){let t=new IntersectionObserver(([e])=>{a(e.isIntersecting)},void 0);return e.current&&t.observe(e.current),()=>{t.disconnect()}}},[e,void 0]),t})(n);return(0,i.useEffect)(()=>{s&&o&&o()},[s,o]),i.default.createElement(i.default.Fragment,null,i.default.createElement("mux-player",{ref:n,"data-mux-player-react-lazy-placeholder":!0,placeholder:null!=r?r:"",style:{"--mux-player-react-lazy-placeholder":r?`url('${r}');`:"",...t},className:a||"",nohotkeys:!0,"aria-hidden":!0,tabIndex:-1},i.default.createElement("div",{"data-mux-player-react-lazy-placeholder-overlay":!0})),i.default.createElement("style",null,`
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
      `))},s="viewport",l=i.default.forwardRef((e,t)=>{let{loading:a=s,...l}=e,d=(()=>{let[e,t]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{"u">typeof window&&t(!0)},[]),e})(),[c,u]=(0,i.useState)(()=>a!==s);return i.default.createElement(o,{condition:d&&c,fallback:i.default.createElement(n,{style:l.style,className:l.className,placeholder:l.placeholder,onIntersection:()=>u(!0)})},i.default.createElement(r,{...l,ref:t}))});e.s(["f",0,l],834014);var d=e.i(760814);let c=(0,i.lazy)(()=>e.A(319148)),u=(e,t,i)=>`https://image.mux.com/${e}/thumbnail.webp?${i?`width=${i}&`:""}time=${t}`,p=d.U.div.withConfig({displayName:"mux-player__MuxWrapper",componentId:"sc-5ee63904-0"})`
  mux-player,
  mux-video {
    --media-background-color: transparent !important;
  }
`;e.s(["default",0,({wrapperPosition:e,isManuallyControlled:o=!1,paused:r,videoRefs:n,index:s,posterTime:d=0,posterWidth:f,deferUntilNearView:m=!1,height:v,width:g,lazy:b=!0,...h})=>{let[y,x]=(0,i.useState)(!1),[w,k]=(0,i.useState)(o),{ref:j,inView:_}=(0,a.E)({threshold:.1}),{ref:$,inView:C}=(0,a.E)({rootMargin:"100%",triggerOnce:!0,skip:!m}),E=!m||C,N=(0,i.useCallback)(e=>{j(e),$(e)},[j,$]),S=(0,i.useRef)(!1),z=(0,i.useRef)(null),I=()=>{if(null!==z.current&&void 0!==s){let e=z?.current?.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video");e&&n&&!n.current[s]&&(n.current[s]=e)}};(0,i.useEffect)(()=>{function e(){"visible"!==document.visibilityState?k(!0):S.current||o||r||k(!1)}return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},[o,r]),(0,i.useEffect)(()=>{_?S.current||o||r||k(!1):k(!0)},[_,o,r]);let O=h.poster||u(h.playbackId,d,f),{loading:P,...M}=h,L=w||!!r,T={...f?{poster:O}:{},ref:z,paused:L,onPause:e=>{_&&"visible"===document.visibilityState&&!r&&(S.current=!0,k(!0)),h.onPause&&e&&h.onPause(e)},onPlay:()=>{S.current=!1,k(!1)},onPlaying:()=>{x(!0),L&&z.current?.pause()},onLoadedData:()=>{b||I(),o&&x(!0)}};return(0,t.jsxs)(p,{ref:N,style:{...v&&{height:v},...g&&{width:g},...e&&{position:e}},children:[b?(0,t.jsx)(l,{...h,...T,onCanPlay:()=>{I()}}):E?(0,t.jsx)(i.Suspense,{fallback:null,children:(0,t.jsx)(c,{...M,...T,onCanPlay:()=>{I()},style:{...h.style,...v&&{height:v}}})}):null,E&&!y&&(0,t.jsx)("img",{src:O,alt:"Loading thumbnail for video",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}})]})},"getMuxPosterUrl",0,u],4912)},682128,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(816416),r=e.i(341949);let n=a.m`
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

    @media ${r.I} {
      border-radius: 0.5; //possibly broken
      margin: 100px auto;
      max-width: 600px;
    }

    @media ${r.o} {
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

      @media ${r.o} {
        padding: 0 var(--spacing-48);
      }
    }

    .site-popup-exit {
      transform: translateY(-2px);
      right: var(--spacing-32);
      top: var(--spacing-48);

      @media ${r.o} {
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

    @media ${r.o} {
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

    @media ${r.o} {
      display: none;
    }

    &.active {
      opacity: 1;
    }
  }
`;var s=e.i(710760);let l=a.U.div.withConfig({displayName:"site-popup__SitePopupContainer",componentId:"sc-8503ec-0"})`
  ${n}
`;class d extends i.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:i,type:a}=this.props;return(0,t.jsx)(l,{children:(0,t.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,t.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,t.jsxs)("div",{className:"site-popup-card",children:[(0,t.jsx)("div",{className:"container",children:i}),(0,t.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,o.f)(s.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},720291,e=>{var t=e.i(760814);let i=t.m`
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
`;e.s(["f",0,i])},319197,944645,e=>{var t=e.i(191788),i=e.i(869436),a=e.i(207203);let o="vsOutOfStockWaitlistSubmitted";e.s(["k",0,o,"S",0,(e,t)=>({label:"Add to Cart",onClick:()=>{(0,i.t)("Add to Cart",window.location.pathname,{product_sku:e}),t(a.U[e]?.buyUrl||`/cart?cart=${encodeURIComponent(e)}`)}}),"H",0,(e,t,i)=>({label:"Learn More",url:a.U[e]?.pdpUrl,onClick:t?()=>{if(i?.isLoading)return;i?.setIsLoading&&i.setIsLoading(!0);let o=a.U[e]?.pdpUrl;o?t.push(o):i?.setIsLoading&&i.setIsLoading(!1)}:void 0})],944645);let r=()=>{try{return JSON.parse(localStorage.getItem("digioh_json")||"{}")?.[o]?"Waitlist Joined":"Join the Waitlist"}catch{return"Join the Waitlist"}};e.s(["f",0,e=>{let[i,a]=(0,t.useState)(r);return(0,t.useEffect)(()=>{if(!e||!window.localStorage)return;let t=setInterval(()=>{a(e=>{let t=r();return t!==e?t:e})},300);return()=>clearInterval(t)},[e]),i}],319197)},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),a=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),a&&a.classList.remove("active");let o=document.querySelector("html"),r=o&&[...o.classList];if(r&&r.length){let e=r.find(e=>e.includes("page"));o.classList.remove(e)}o.removeAttribute("page-type"),e.page_type&&o.setAttribute("page-type",e.page_type),e.page_class&&o.classList.add(...e.page_class.split(" "));let n=new CustomEvent("drawer_close");window.dispatchEvent(n)}])},775237,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(958678),o=e.i(8142),r=e.i(251187),n=e.i(999852),s=e.i(41304),l=e.i(726549),d=e.i(207128),c=e.i(741635),u=e.i(562397),p=e.i(45710),f=e.i(257753),m=e.i(469894),v=e.i(198283),g=e.i(309675);let b=({tty:e,imggg:i})=>{let a=[...i];return(0,t.jsx)(v.default,{gradient:!1,speed:100,children:a.map((i,a)=>(0,t.jsxs)("div",{className:"marquee-item-ting",style:{display:"flex",margin:"0 4rem"},id:"comparison",children:[(0,t.jsx)(g.default,{src:i.image[0].url,alt:i.title,width:40,height:70}),(0,t.jsx)("h2",{style:{color:"#1c3a13",marginTop:"15px",marginLeft:"15px"},children:e})]},a))})};var h=e.i(760814),y=e.i(341949),x=e.i(148225);let w=h.Q`
  .pds08-comparison {
  max-width: none !important;
  padding: 0 !important;

  > .container {
    max-width: 1440px;
    padding: 50px 30px 80px 30px;
    margin: 0px auto;
    position: relative;

    @media ${y.o} {
      padding: 100px 50px 80px 50px;
    }
  }

  .site-marquee {
    margin-top: 70px;
  }

  .site-marquee-anim {
    max-height: 84px;

    p {
      display: inline;
      color: var(--text-primary);
      font-size: 36px;
      font-weight: 300;

      @media ${y.o} {
        font-size: 50px;
      }
    }

    img {
      height: 70px;
      transform: translateY(12px);
      margin: 0 20px;
      display: inline-block;
    }
  }

  .body {
    overflow-x: auto;
  }

  .body .container {
    @media ${y.I} {
      width: 100%;
    }
    table {
      border-collapse: collapse;
      table-layout: fixed;
      width: 100%;
      border: 0;

      * {
        color: var(--text-primary);
      }

      tr {
        border-bottom: 1px solid var(--outline-neutral);
      }

      td {
        font-size: var(--font-size-300);
        @media ${y.I} {
          font-size: var(--font-size-400);
        }
      }
    }
  }

  .body table th,
  .body table td {
    text-align: center;
    padding: var(--spacing-24) 0;
    width: calc((510px - 170px) / 4);
    @media ${y.I} {
      padding: 12px var(--spacing-8);
      max-width: -webkit-calc((1340px - 550px) / 4);
      max-width: -moz-calc((1340px - 550px) / 4);
      max-width: calc((1340px - 550px) / 4);
    }
  }

  .body table th:nth-child(1),
  .body table td:nth-child(1) {
    width: 170px;
    padding-right: 40px;
    text-align: left;

    @media ${y.I} {
      padding-right: 0;
      padding-left: 0;
      width: 550px;
    }
  }

  .body table tr:not(:first-of-type) td:nth-child(3),
  .body table tr:not(:first-of-type) td:nth-child(4),
  .body table tr:not(:first-of-type) td:nth-child(5) {
    opacity: 1;
    @media ${y.I} {
      opacity: 0.9;
    }
  }

  .fa-circle {
    font-size: 12px;
  }

  .small {
    ${x.P0}
    box-sizing: border-box;
    margin-top: var(--spacing-24);
    display: block;
    text-align: left;
    @media ${y.I} {
      margin-top: var(--spacing-48);
    }
  }

  .fx {
    mask-image: linear-gradient(
      to left,
      rgba(0, 0, 0, 0),
      rgba(0, 0, 0, 1) 10%
    );
    -webkit-mask-image: linear-gradient(
      to left,
      rgba(0, 0, 0, 0),
      rgba(0, 0, 0, 1) 10%
    );
    width: 150px;
    background-color: white;
    position: absolute;
    overflow: hidden;
    top: 50px;
    left: 30px;
    @media ${y.I} {
      display: none;
    }
    table tr td:first-of-type {
      padding: var(--spacing-24) 0;
      padding-right: 40px;
      @media ${y.I} {
        padding: var(--spacing-24) var(--spacing-8);
      }
    }

    table tr:first-of-type {
      opacity: 0;
    }
  }
}

`,k=(0,i.memo)(()=>(0,t.jsxs)("section",{className:"pds08-comparison",children:[(0,t.jsx)(w,{}),(0,t.jsx)(b,{tty:"Not all probiotics are created equal.",imggg:[{title:"Yogurt",image:[{url:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,c_limit,w_128,q_auto/daily-synbiotic/Seed_PDP_05_Ticker_yogurt_kufcl5"}]},{title:"Kombucha",image:[{url:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,c_limit,w_128,q_auto/daily-synbiotic/Seed_PDP_05_Ticker_kombucha_jrgqea"}]}]})]}));var j=e.i(168090),_=e.i(523280),$=e.i(395624),C=e.i(399057),E=e.i(682128),N=e.i(869436),S=e.i(573099),z=e.i(946293),I=e.i(557735),O=e.i(833874),P=e.i(596639),M=e.i(720291),L=e.i(528073),T=e.i(772506),A=e.i(820874),q=e.i(216586),D=e.i(207203),R=e.i(312895);let U=h.Q`
  ${L.f}
  ${M.f}
`,W={page_type:"pdp",page_class:"page-pds08 scrolled-long-mobile",page_name:z.default.refill_page_name,page_title:z.default.refill_page_title,page_description:z.default.page_desc},H=(0,i.memo)(()=>(0,t.jsxs)(a.default,{children:[(0,t.jsx)("title",{children:`${S.default.brand} • ${W.page_title}`}),(0,t.jsx)("meta",{name:"description",content:W.page_description}),(0,t.jsx)("meta",{name:"robots",content:"noindex, follow"}),(0,t.jsx)("link",{rel:"canonical",href:"/pds08-daily-kids-probiotic-refill"})]}));H.displayName="PageHead",e.s(["__N_SSG",0,!0,"default",0,e=>{let{curious:a,siteBuy:v}=e,g=(0,C.f)(R.g.PDS08_DAILY_KIDS_PROBIOTIC_REFILL,v),{getProduct:b,currencyCode:h}=(0,i.useContext)(O.R),{userState:y}=(0,i.useContext)(P.q),x=b(R.g.PDS08_DAILY_KIDS_PROBIOTIC_REFILL),w=(0,T.f)((0,A.f)(x),h);return(0,i.useEffect)(()=>{(0,q.f)(W),x&&((async()=>{let e=await (0,N.i)(y);(0,N.z)("Product Viewed",{...(0,N.$)(x),...e?{userData:e}:{}})})(),setTimeout(()=>{I.default.init()}))},[x]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(U,{}),(0,t.jsx)(H,{}),(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"body",children:(0,t.jsxs)("div",{className:"card",children:[(0,t.jsx)(l.f,{product:x,isRefill:!0,type:"pds-08-refill",siteBuy:v,priceString:w}),(0,t.jsx)(u.f,{}),(0,t.jsx)(d.f,{}),(0,t.jsx)(m.f,{}),(0,t.jsx)(c.f,{}),(0,t.jsx)(p.f,{priceString:w}),(0,t.jsx)(k,{}),(0,t.jsx)(f.f,{}),(0,t.jsx)(j.f,{}),(0,t.jsx)(_.f,{questions:a})]})}),(0,t.jsx)($.f,{...g,imageSrc:D.K,buttonEventName:"PDS start now"}),(0,t.jsx)(E.f,{id:"modal-pds08-benefits",type:"drawer",children:(0,t.jsx)(n.f,{})}),(0,t.jsx)(E.f,{id:"modal-pds08-usage",type:"drawer",children:(0,t.jsx)(r.f,{})}),(0,t.jsx)(E.f,{id:"modal-pds08-sustainability",type:"drawer",children:(0,t.jsx)(o.f,{})}),(0,t.jsx)(E.f,{id:"modal-pds08-facts",type:"drawer",children:(0,t.jsx)(s.f,{})})]})]})}],775237)}],127118,(e,t,i)=>{let a="/pdp/pds08-daily-kids-probiotic-refill";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(775237)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},557735,(e,t,i)=>{e.e,t.exports=function(){var e=[function(e,t,i){"use strict";function a(e){return e&&e.__esModule?e:{default:e}}var o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},r=(a(i(1)),i(6)),n=a(r),s=a(i(7)),l=a(i(8)),d=a(i(9)),c=a(i(10)),u=a(i(11)),p=a(i(14)),f=[],m=!1,v={offset:120,delay:0,easing:"ease",duration:400,disable:!1,once:!1,startEvent:"DOMContentLoaded",throttleDelay:99,debounceDelay:50,disableMutationObserver:!1},g=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(e&&(m=!0),m)return f=(0,u.default)(f,v),(0,c.default)(f,v.once),f},b=function(){f=(0,p.default)(),g()},h=function(){f.forEach(function(e,t){e.node.removeAttribute("data-aos"),e.node.removeAttribute("data-aos-easing"),e.node.removeAttribute("data-aos-duration"),e.node.removeAttribute("data-aos-delay")})};e.exports={init:function(e){v=o(v,e),f=(0,p.default)();var t,i=document.all&&!window.atob;return!0===(t=v.disable)||"mobile"===t&&d.default.mobile()||"phone"===t&&d.default.phone()||"tablet"===t&&d.default.tablet()||"function"==typeof t&&!0===t()||i?h():(v.disableMutationObserver||l.default.isSupported()||(console.info('\n      aos: MutationObserver is not supported on this browser,\n      code mutations observing has been disabled.\n      You may have to call "refreshHard()" by yourself.\n    '),v.disableMutationObserver=!0),document.querySelector("body").setAttribute("data-aos-easing",v.easing),document.querySelector("body").setAttribute("data-aos-duration",v.duration),document.querySelector("body").setAttribute("data-aos-delay",v.delay),"DOMContentLoaded"===v.startEvent&&["complete","interactive"].indexOf(document.readyState)>-1?g(!0):"load"===v.startEvent?window.addEventListener(v.startEvent,function(){g(!0)}):document.addEventListener(v.startEvent,function(){g(!0)}),window.addEventListener("resize",(0,s.default)(g,v.debounceDelay,!0)),window.addEventListener("orientationchange",(0,s.default)(g,v.debounceDelay,!0)),window.addEventListener("scroll",(0,n.default)(function(){(0,c.default)(f,v.once)},v.throttleDelay)),v.disableMutationObserver||l.default.ready("[data-aos]",b),f)},refresh:g,refreshHard:b}},function(e,t){},,,,,function(e,t){(function(t){"use strict";function i(e){var t=void 0===e?"undefined":o(e);return!!e&&("object"==t||"function"==t)}function a(e){if("number"==typeof e)return e;if("symbol"==(void 0===(t=e)?"undefined":o(t))||t&&"object"==(void 0===t?"undefined":o(t))&&g.call(t)==s)return n;if(i(e)){var t,a="function"==typeof e.valueOf?e.valueOf():e;e=i(a)?a+"":a}if("string"!=typeof e)return 0===e?e:+e;var r=c.test(e=e.replace(l,""));return r||u.test(e)?p(e.slice(2),r?2:8):d.test(e)?n:+e}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},r="Expected a function",n=0/0,s="[object Symbol]",l=/^\s+|\s+$/g,d=/^[-+]0x[0-9a-f]+$/i,c=/^0b[01]+$/i,u=/^0o[0-7]+$/i,p=parseInt,f="object"==(void 0===t?"undefined":o(t))&&t&&t.Object===Object&&t,m="object"==("u"<typeof self?"undefined":o(self))&&self&&self.Object===Object&&self,v=f||m||Function("return this")(),g=Object.prototype.toString,b=Math.max,h=Math.min,y=function(){return v.Date.now()};e.exports=function(e,t,o){var n=!0,s=!0;if("function"!=typeof e)throw TypeError(r);return i(o)&&(n="leading"in o?!!o.leading:n,s="trailing"in o?!!o.trailing:s),function(e,t,o){function n(t){var i=u,a=p;return u=p=void 0,x=t,m=e.apply(a,i)}function s(e){var i=e-g,a=e-x;return void 0===g||i>=t||i<0||k&&a>=f}function l(){var e,i,a,o=y();return s(o)?d(o):void(v=setTimeout(l,(e=o-g,i=o-x,a=t-e,k?h(a,f-i):a)))}function d(e){return v=void 0,j&&u?n(e):(u=p=void 0,m)}function c(){var e,i=y(),a=s(i);if(u=arguments,p=this,g=i,a){if(void 0===v)return x=e=g,v=setTimeout(l,t),w?n(e):m;if(k)return v=setTimeout(l,t),n(g)}return void 0===v&&(v=setTimeout(l,t)),m}var u,p,f,m,v,g,x=0,w=!1,k=!1,j=!0;if("function"!=typeof e)throw TypeError(r);return t=a(t)||0,i(o)&&(w=!!o.leading,f=(k="maxWait"in o)?b(a(o.maxWait)||0,t):f,j="trailing"in o?!!o.trailing:j),c.cancel=function(){void 0!==v&&clearTimeout(v),x=0,u=g=p=v=void 0},c.flush=function(){return void 0===v?m:d(y())},c}(e,t,{leading:n,maxWait:t,trailing:s})}}).call(t,function(){return this}())},function(e,t){(function(t){"use strict";function i(e){var t=void 0===e?"undefined":o(e);return!!e&&("object"==t||"function"==t)}function a(e){if("number"==typeof e)return e;if("symbol"==(void 0===(t=e)?"undefined":o(t))||t&&"object"==(void 0===t?"undefined":o(t))&&v.call(t)==n)return r;if(i(e)){var t,a="function"==typeof e.valueOf?e.valueOf():e;e=i(a)?a+"":a}if("string"!=typeof e)return 0===e?e:+e;var p=d.test(e=e.replace(s,""));return p||c.test(e)?u(e.slice(2),p?2:8):l.test(e)?r:+e}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},r=0/0,n="[object Symbol]",s=/^\s+|\s+$/g,l=/^[-+]0x[0-9a-f]+$/i,d=/^0b[01]+$/i,c=/^0o[0-7]+$/i,u=parseInt,p="object"==(void 0===t?"undefined":o(t))&&t&&t.Object===Object&&t,f="object"==("u"<typeof self?"undefined":o(self))&&self&&self.Object===Object&&self,m=p||f||Function("return this")(),v=Object.prototype.toString,g=Math.max,b=Math.min,h=function(){return m.Date.now()};e.exports=function(e,t,o){function r(t){var i=c,a=u;return c=u=void 0,y=t,f=e.apply(a,i)}function n(e){var i=e-v,a=e-y;return void 0===v||i>=t||i<0||w&&a>=p}function s(){var e,i,a,o=h();return n(o)?l(o):void(m=setTimeout(s,(e=o-v,i=o-y,a=t-e,w?b(a,p-i):a)))}function l(e){return m=void 0,k&&c?r(e):(c=u=void 0,f)}function d(){var e,i=h(),a=n(i);if(c=arguments,u=this,v=i,a){if(void 0===m)return y=e=v,m=setTimeout(s,t),x?r(e):f;if(w)return m=setTimeout(s,t),r(v)}return void 0===m&&(m=setTimeout(s,t)),f}var c,u,p,f,m,v,y=0,x=!1,w=!1,k=!0;if("function"!=typeof e)throw TypeError("Expected a function");return t=a(t)||0,i(o)&&(x=!!o.leading,p=(w="maxWait"in o)?g(a(o.maxWait)||0,t):p,k="trailing"in o?!!o.trailing:k),d.cancel=function(){void 0!==m&&clearTimeout(m),y=0,c=v=u=m=void 0},d.flush=function(){return void 0===m?f:l(h())},d}}).call(t,function(){return this}())},function(e,t){"use strict";function i(){return window.MutationObserver||window.WebKitMutationObserver||window.MozMutationObserver}function a(e){e&&e.forEach(function(e){var t=Array.prototype.slice.call(e.addedNodes),i=Array.prototype.slice.call(e.removedNodes);if(function e(t){var i=void 0,a=void 0;for(i=0;i<t.length;i+=1)if((a=t[i]).dataset&&a.dataset.aos||a.children&&e(a.children))return!0;return!1}(t.concat(i)))return o()})}Object.defineProperty(t,"__esModule",{value:!0});var o=function(){};t.default={isSupported:function(){return!!i()},ready:function(e,t){var r=window.document,n=new(i())(a);o=t,n.observe(r.documentElement,{childList:!0,subtree:!0,removedNodes:!0})}}},function(e,t){"use strict";function i(){return navigator.userAgent||navigator.vendor||window.opera||""}Object.defineProperty(t,"__esModule",{value:!0});var a=function(){function e(e,t){for(var i=0;i<t.length;i++){var a=t[i];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,a.key,a)}}return function(t,i,a){return i&&e(t.prototype,i),a&&e(t,a),t}}(),o=/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i,r=/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i,n=/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i,s=/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i;t.default=new(function(){function e(){if(!(this instanceof e))throw TypeError("Cannot call a class as a function")}return a(e,[{key:"phone",value:function(){var e=i();return!(!o.test(e)&&!r.test(e.substr(0,4)))}},{key:"mobile",value:function(){var e=i();return!(!n.test(e)&&!s.test(e.substr(0,4)))}},{key:"tablet",value:function(){return this.mobile()&&!this.phone()}}]),e}())},function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var i=function(e,t,i){var a=e.node.getAttribute("data-aos-once");t>e.position?e.node.classList.add("aos-animate"):void 0===a||"false"!==a&&(i||"true"===a)||e.node.classList.remove("aos-animate")};t.default=function(e,t){var a=window.pageYOffset,o=window.innerHeight;e.forEach(function(e,r){i(e,o+a,t)})}},function(e,t,i){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var a,o=(a=i(12))&&a.__esModule?a:{default:a};t.default=function(e,t){return e.forEach(function(e,i){e.node.classList.add("aos-init"),e.position=(0,o.default)(e.node,t.offset)}),e}},function(e,t,i){"use strict";Object.defineProperty(t,"__esModule",{value:!0});var a,o=(a=i(13))&&a.__esModule?a:{default:a};t.default=function(e,t){var i=0,a=0,r=window.innerHeight,n={offset:e.getAttribute("data-aos-offset"),anchor:e.getAttribute("data-aos-anchor"),anchorPlacement:e.getAttribute("data-aos-anchor-placement")};switch(n.offset&&!isNaN(n.offset)&&(a=parseInt(n.offset)),n.anchor&&document.querySelectorAll(n.anchor)&&(e=document.querySelectorAll(n.anchor)[0]),i=(0,o.default)(e).top,n.anchorPlacement){case"top-bottom":break;case"center-bottom":i+=e.offsetHeight/2;break;case"bottom-bottom":i+=e.offsetHeight;break;case"top-center":i+=r/2;break;case"bottom-center":i+=r/2+e.offsetHeight;break;case"center-center":i+=r/2+e.offsetHeight/2;break;case"top-top":i+=r;break;case"bottom-top":i+=e.offsetHeight+r;break;case"center-top":i+=e.offsetHeight/2+r}return n.anchorPlacement||n.offset||isNaN(t)||(a=t),i+a}},function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){for(var t=0,i=0;e&&!isNaN(e.offsetLeft)&&!isNaN(e.offsetTop);)t+=e.offsetLeft-("BODY"!=e.tagName?e.scrollLeft:0),i+=e.offsetTop-("BODY"!=e.tagName?e.scrollTop:0),e=e.offsetParent;return{top:i,left:t}}},function(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){return e=e||document.querySelectorAll("[data-aos]"),Array.prototype.map.call(e,function(e){return{node:e}})}}];function t(a){if(i[a])return i[a].exports;var o=i[a]={exports:{},id:a,loaded:!1};return e[a].call(o.exports,o,o.exports,t),o.loaded=!0,o.exports}var i={};return t.m=e,t.c=i,t.p="dist/",t(0)}()},198283,(e,t,i)=>{Object.defineProperty(i,"__esModule",{value:!0});var a=e.r(191788),o=a&&"object"==typeof a&&"default"in a?a:{default:a};!function(e){if(!e||"u"<typeof window)return;let t=document.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e,document.head.appendChild(t)}('.rfm-marquee-container {\n  overflow-x: hidden;\n  display: flex;\n  flex-direction: row;\n  position: relative;\n  width: var(--width);\n  transform: var(--transform);\n}\n.rfm-marquee-container:hover div {\n  animation-play-state: var(--pause-on-hover);\n}\n.rfm-marquee-container:active div {\n  animation-play-state: var(--pause-on-click);\n}\n\n.rfm-overlay {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.rfm-overlay::before, .rfm-overlay::after {\n  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));\n  content: "";\n  height: 100%;\n  position: absolute;\n  width: var(--gradient-width);\n  z-index: 2;\n  pointer-events: none;\n  touch-action: none;\n}\n.rfm-overlay::after {\n  right: 0;\n  top: 0;\n  transform: rotateZ(180deg);\n}\n.rfm-overlay::before {\n  left: 0;\n  top: 0;\n}\n\n.rfm-marquee {\n  flex: 0 0 auto;\n  min-width: var(--min-width);\n  z-index: 1;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);\n  animation-play-state: var(--play);\n  animation-delay: var(--delay);\n  animation-direction: var(--direction);\n}\n@keyframes scroll {\n  0% {\n    transform: translateX(0%);\n  }\n  100% {\n    transform: translateX(-100%);\n  }\n}\n\n.rfm-initial-child-container {\n  flex: 0 0 auto;\n  display: flex;\n  min-width: auto;\n  flex-direction: row;\n  align-items: center;\n}\n\n.rfm-child {\n  transform: var(--transform);\n}'),i.default=a.forwardRef(function({style:e={},className:t="",autoFill:i=!1,play:r=!0,pauseOnHover:n=!1,pauseOnClick:s=!1,direction:l="left",speed:d=50,delay:c=0,loop:u=0,gradient:p=!1,gradientColor:f="white",gradientWidth:m=200,onFinish:v,onCycleComplete:g,onMount:b,children:h},y){let[x,w]=a.useState(0),[k,j]=a.useState(0),[_,$]=a.useState(1),[C,E]=a.useState(!1),N=a.useRef(null),S=y||N,z=a.useRef(null),I=a.useCallback(()=>{if(z.current&&S.current){let e=S.current.getBoundingClientRect(),t=z.current.getBoundingClientRect(),a=e.width,o=t.width;("up"===l||"down"===l)&&(a=e.height,o=t.height),i&&a&&o?$(o<a?Math.ceil(a/o):1):$(1),w(a),j(o)}},[i,S,l]);a.useEffect(()=>{if(C&&(I(),z.current&&S.current)){let e=new ResizeObserver(()=>I());return e.observe(S.current),e.observe(z.current),()=>{e&&e.disconnect()}}},[I,S,C]),a.useEffect(()=>{I()},[I,h]),a.useEffect(()=>{E(!0)},[]),a.useEffect(()=>{"function"==typeof b&&b()},[]);let O=a.useMemo(()=>i?k*_/d:k<x?x/d:k/d,[i,x,k,_,d]),P=a.useMemo(()=>Object.assign(Object.assign({},e),{"--pause-on-hover":!r||n?"paused":"running","--pause-on-click":!r||n&&!s||s?"paused":"running","--width":"up"===l||"down"===l?"100vh":"100%","--transform":"up"===l?"rotate(-90deg)":"down"===l?"rotate(90deg)":"none"}),[e,r,n,s,l]),M=a.useMemo(()=>({"--gradient-color":f,"--gradient-width":"number"==typeof m?`${m}px`:m}),[f,m]),L=a.useMemo(()=>({"--play":r?"running":"paused","--direction":"left"===l?"normal":"reverse","--duration":`${O}s`,"--delay":`${c}s`,"--iteration-count":u?`${u}`:"infinite","--min-width":i?"auto":"100%"}),[r,l,O,c,u,i]),T=a.useMemo(()=>({"--transform":"up"===l?"rotate(90deg)":"down"===l?"rotate(-90deg)":"none"}),[l]),A=a.useCallback(e=>[...Array(Number.isFinite(e)&&e>=0?e:0)].map((e,t)=>o.default.createElement(a.Fragment,{key:t},a.Children.map(h,e=>o.default.createElement("div",{style:T,className:"rfm-child"},e)))),[T,h]);return C?o.default.createElement("div",{ref:S,style:P,className:"rfm-marquee-container "+t},p&&o.default.createElement("div",{style:M,className:"rfm-overlay"}),o.default.createElement("div",{className:"rfm-marquee",style:L,onAnimationIteration:g,onAnimationEnd:v},o.default.createElement("div",{className:"rfm-initial-child-container",ref:z},a.Children.map(h,e=>o.default.createElement("div",{style:T,className:"rfm-child"},e))),A(_-1)),o.default.createElement("div",{className:"rfm-marquee",style:L},A(_))):null})}]);

//# debugId=0df59a5b-795b-4f9e-f0c0-5e85f3956ee3
//# sourceMappingURL=0y48psd15fygw.js.map