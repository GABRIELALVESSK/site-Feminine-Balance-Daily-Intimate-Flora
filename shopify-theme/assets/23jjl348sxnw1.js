;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="08ece51f-0b36-2396-4be4-68b34bbb72b6")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[885639,e=>{var i=e.i(760814),t=e.i(341949),a=e.i(148225);let o=i.U.div.withConfig({displayName:"hero-styled__Hero",componentId:"sc-ea01ed7a-0"})`
  display: flex;
  justify-content: center;
  margin: 0 0 var(--spacing-48) 0;

  > .container {
    position: relative;
    display: block;
  }
  * {
    color: var(--text-primary);
  }

  .title {
    ${a.P0};
    padding-top: var(--spacing-24);
    padding-bottom: var(--spacing-24);
    display: block;

    @media ${t.o} {
      width: calc(100% - 60px);
      transform: translate(-50%, -50%);
      padding: 0;
      position: absolute;
      z-index: 2;
      pointer-events: none;
      left: 50%;
      top: 45%;
    }
  }

  .title .container {
    display: block;

    @media ${t.o} {
      padding: 0 var(--spacing-48);
    }
  }

  .title .container h1 {
    ${a.xT};
    display: inline-block;
    font-size: 26px;

    letter-spacing: var(--flag-letter-spacing-1);
    @media ${t.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }

    @media ${t.o} {
      display: block;
      font-size: 40px;
    }
  }

  .srpCouponAmount {
    background-color: #e9f0ca;
    border-radius: 24px;
    width: 70px;
    height: 18px;
    font-size: 12px;
    padding: 4px 8px 4px;
    display: inline-block;
    vertical-align: middle;
    text-align: center;
    align-items: center;
    font-weight: 500;
    margin-left: 8px;
    margin-top: -2px;
    line-height: 12px;
  }

  .most-popular-pill {
    background-color: #1c3a13;
    border-radius: 24px;
    color: #ffffff;
    width: 90px;
    height: 18px;
    font-size: 12px;
    padding-top: 4px;
    vertical-align: middle;
    text-align: center;
    align-items: center;
    font-weight: 500;
    margin-left: 8px;
    margin-top: -2px;
    line-height: 12px;
    display: none;
  }

  .srp0title .container {
    display: block;

    @media ${t.g} {
      margin-left: -30px;
    }
  }

  .srp0title .container h1 {
    ${a.xT};
    display: inline-block;
    font-size: 26px;

    letter-spacing: var(--flag-letter-spacing-1);
    @media ${t.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }

    @media ${t.o} {
      display: block;
      font-size: 40px;
    }
  }

  .site-buy {
    padding-left: 0px;
    padding-right: 0px;

    .list {
      margin: var(--spacing-24) 0 0;

      li {
        font-size: 14px;
        line-height: 1.75;
      }
    }

    .cta-button {
      width: 100%;
      margin: var(--spacing-8) 0 0;
      color: var(--actions-inverse);

      * {
        color: var(--actions-inverse);
      }
    }
  }

  .hero > .container {
    display: flex;
    flex-direction: column;
    background-color: var(--fill-primary);
    height: 100%;
    width: 100%;
    margin-bottom: 10px;
  }

  .hero .media {
    ${a.iq};
    margin-right: auto;
    margin-left: auto;
    position: relative;
    display: block;
    width: 100%;
    overflow: hidden;
  }

  .hero .media .img {
    position: relative;
    display: none;
    width: 100%;

    &.sm {
      display: block;
    }

    @media ${t.o} {
      &.lg {
        display: block;
      }

      &.sm {
        display: none;
      }
    }
  }

  .srpHero .srp0media {
    @media ${t.o} {
      width: 50vw;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .img {
      position: relative;
      display: none;
      width: 100%;

      &.sm {
        display: block;
      }

      @media ${t.o} {
        &.lg {
          display: block;
          left: -20%;
          scale: 2.2;
        }

        &.sm {
          display: none;
        }
      }
    }
  }

  #expanding-selector {
    margin-top: 24px;
    display: none;
  }

  .hero .text {
    ${a.hT};
    ${a.iq};
    padding-top: 30px;
    z-index: 1;

    @media ${t.o} {
      transform: translateX(-50%);
      position: absolute;
      left: 50%;
      top: 29.5%;
    }
  }

  .srpHero .srp0text {
    ${a.hT};
    padding-top: 30px;
    z-index: 1;

    @media ${t.o} {
      position: relative;
      right: ${({$adjustRight:e})=>e?"0":"50px"};
      top: 15%;
      max-width: 432px;
    }

    display: flex;
    flex-direction: column;
  }

  .planSelector {
    display: flex;
    flex-direction: column;
    margin-top: 24px;

    .inputContainer {
      z-index: 1000;
      margin: 10px 0px;
      padding: 10px;
      border: 1px solid #d2d8d0;
      cursor: pointer;
    }

    .selectedInputContainer {
      z-index: 1000;
      margin: 10px 0px;
      padding: 10px;
      border: 1px solid #d2d8d0;
      cursor: pointer;
      background-color: #d2d8d0;
    }

    .productTitle {
      font-weight: 500;
    }

    h2 {
      padding: 0px !important;
      line-height: 1;
      pointer-events: none;
    }

    .radioContent {
      pointer-events: none;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      vertical-align: top;
    }

    input[type='radio']:checked {
      accent-color: #1c3a13;
    }

    input[type='radio'] {
      background: #d2d8d0;
      margin-top: 25px;
      margin-right: 0;
      transform: none;
    }

    .radioContent .srpPrice {
      font-size: 16px;
      font-weight: 500;
    }

    .radioContent .srpPriceCrossed {
      font-size: 14px;
      font-weight: 500;
      text-decoration: line-through;
      color: #778971;
    }

    .radioContent .srpPriceContainer {
      pointer-events: none;
      height: 62px;
      margin-top: -46px;
    }

    .radioContent .srpBillingPeriod {
      font-size: 12px;
      font-family: var(--flag-font-family);
      font-weight: 400;
      letter-spacing: normal;
      font-style: normal;
      line-height: 16px;
      color: '#1C3A13';
    }

    .radioContent .srpProductDescription {
      font-size: 12px !important;
      font-family: var(--flag-font-family);
      font-weight: 400;
      letter-spacing: normal;
      font-style: normal;
      line-height: 16px;
      color: '#1C3A13';
    }

    .radioContent .srpDescriptionContainer {
      margin-left: 26px;
      display: block;
      margin-top: -46px;
    }

    .radioContent .srpDiscountSvg {
      padding: 3px 0px 0px 6px !important;
      overflow: visible;
      shape-rendering: crispEdges;
    }
  }

  .srpHero .srp0text .srp0title p {
    display: none;
  }

  .hero .text > .container {
    @media ${t.o} {
      width: 302px;
      max-width: 100%;
      float: right;
    }
  }

  .hero .text {
    b {
      display: block;
      margin: 0 0 10px;
    }

    p {
      display: block;
      font-size: 16px;
    }

    h2,
    h6 {
      display: block;
      font-size: 13px;
      padding-top: var(--spacing-8);
      font-weight: 400;
      line-height: 1.5;
    }
  }

  .srpHero {
    @media ${t.o} {
      position: relative;
      width: 100%;
      max-width: 1440px;
      justify-content: space-around;
      display: flex;
      padding: 0;
      min-height: 750px;
    }

    .srp0text {
      b {
        display: block;
        margin: 0 0 10px;
      }

      h2,
      h6 {
        display: block;
        font-size: 13px;
        padding-top: var(--spacing-8);
        font-weight: 400;
        line-height: 1.5;
      }
    }
  }

  .cursor-nav {
    flex-wrap: wrap;
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 2;
    top: -40px;
    border: 1px;
    display: flex;
    align-items: center;
    height: 20px;
  }

  .cursor-nav-prev,
  .cursor-nav-next {
    background: transparent;
    position: relative;
    height: 100%;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .cursor-nav-prev {
    margin-right: 12px;
    transform: rotate(-180deg);
    position: relative;
    top: 1px;
  }
`,n=i.U.div.withConfig({displayName:"hero-styled__SmHeroImage",componentId:"sc-ea01ed7a-1"})`
  @media (max-width: 480px) {
    span > img {
      top: -89px !important;
    }
  }
`,r=i.U.div.withConfig({displayName:"hero-styled__Srp0Text",componentId:"sc-ea01ed7a-2"})`
  @media (max-width: 480px) {
    margin-top: 0;
    position: relative;
    z-index: 2;
  }

  p {
    display: block;
    font-size: 16px;
    line-height: 24px;
    font-weight: 400;

    @media (max-width: 480px) {
      line-height: 20px;
    }
  }
`,s=i.U.div.withConfig({displayName:"hero-styled__Srp0Title",componentId:"sc-ea01ed7a-3"})`
  ${a.P0}
  padding-top: var(--spacing-24);
  padding-bottom: var(--spacing-24);
  display: block;
  @media ${t.o} {
    padding: 0;
    z-index: 2;
    pointer-events: none;
    left: 50%;
    top: 45%;
  }

  @media (max-width: 480px) {
    padding-top: 10px;
    padding-bottom: 10px;
  }

  @media (min-width: 30em) {
    padding-left: 0px;
  }
`;i.U.div.withConfig({displayName:"hero-styled__SchedulePickerContainer",componentId:"sc-ea01ed7a-4"})`
  height: 82px;
  margin: 32px 0px 24px 0px;

  @media (max-width: 480px) {
    margin: 12px 0 8px;
  }
`,i.U.div.withConfig({displayName:"hero-styled__SchedulePickerHeader",componentId:"sc-ea01ed7a-5"})`
  font-weight: 500;
  color: '#1C3A13';
  font-size: 16px;
  line-height: 18px;
  letter-spacing: 4%;
  margin-bottom: 16px;

  @media (max-width: 480px) {
    margin-bottom: 8px;
  }
`,e.s(["_",0,o,"S",0,n,"p",0,r,"i",0,s])},417532,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(849850),o=e.i(852345),n=e.i(760814),r=e.i(487478),s=e.i(41158),l=e.i(401856),d=e.i(341949);let p=n.m`
  fill: currentColor;
  stroke: currentColor;
  color: currentColor;
  * {
    color: currentColor;
  }
`,c=n.m`
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.2s ease-in-out;
`,m=n.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,g=n.m`
  background-color: var(--actions-primary);
  color: var(--actions-inverse);
  border: none;
  ${c}

  &:hover, &:active, &:focus {
    color: var(--actions-inverse);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--actions-primary);
  }
`,u=n.m`
  background-color: var(--actions-inverse);
  color: var(--actions-primary);
  border: none;
  ${c}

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
  ${c}

  &:hover, &:active, &:focus {
    color: var(--text-inverse-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--scrim-glass-dark-35);
  }
`,x=n.m`
  background-color: var(--scrim-glass-dark-08);
  color: var(--text-primary);
  border: none;
  backdrop-filter: ${l.Y};
  -webkit-backdrop-filter: ${l.Y};
  ${c}

  &:hover, &:active, &:focus {
    color: var(--text-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--scrim-glass-light-20);
  }
`,f=n.m`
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
    ${p}
  }

  /* Doubled class so an ancestor's \`* { color }\` (e.g. the DS-01 Hero) can't
     tie the variant color and win on stylesheet order. */
  && {
    ${({$glass:e,$light:i,$outline:t})=>t&&i?y:t?f:e&&i?x:e?h:i?u:g}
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
    ${p}
  }
`,C=(0,n.U)(r.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${b}
`,j=(0,n.U)((0,r.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${b}
`,k={ease:o.J,duration:o.m},_={width:0,opacity:0,marginLeft:0,marginRight:0,transition:k},$={width:"auto",opacity:1,transition:k},S={hidden:_,visible:{...$,marginLeft:"var(--spacing-4)",transition:k}},I={hidden:_,visible:{...$,marginRight:"var(--spacing-4)",transition:k}},N={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},T=e=>(0,t.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:o,outline:n,size:r={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:d,onClick:p,children:c,animate:m,className:g,type:u="button","aria-label":h,"data-testid":x,"aria-describedby":f,"aria-expanded":y,"aria-pressed":v,"aria-controls":b,"aria-haspopup":k,"aria-busy":_})=>{let $=(0,a.f)(),z={$light:e,$glass:o,$outline:n,$sizeBase:"string"==typeof r?r:r.base,$sizeTablet:"string"==typeof r?void 0:r.tablet,$sizeDesktop:"string"==typeof r?void 0:r.desktop,$animate:m},U=c;if(m){let{leading:e,trailing:a,text:o}=(e=>{let i=t.Children.toArray(e),a=null,o=null,n=[];for(let[e,t]of i.entries())T(t)?0===e?a=t:o=t:n.push(t);return{leading:a,trailing:o,text:n}})(c);U=$?(0,i.jsxs)(i.Fragment,{children:[e,o,a]}):(0,i.jsxs)(i.Fragment,{children:[e&&(0,i.jsx)(w,{variants:I,children:e}),o,a&&(0,i.jsx)(w,{variants:S,children:a})]})}let R={"aria-label":h,"aria-describedby":f,"aria-expanded":y,"aria-pressed":v,"aria-controls":b,"aria-haspopup":k,"aria-busy":_},P=m&&!$?N:{};return s?(0,i.jsxs)(j,{...z,...P,...R,"data-testid":x,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:g,onClick:p,children:[U,l&&!h&&(0,i.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,i.jsx)(C,{...z,...P,...R,"data-testid":x,type:u,disabled:d,onClick:p,className:g,children:U})}],417532)},395624,399057,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(760814),o=e.i(487478),n=e.i(401856),r=e.i(41158),s=e.i(341949);let l=a.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-e29aa0d5-0"})`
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
`,p=a.U.div.withConfig({displayName:"styles__DynamicElementsRow",componentId:"sc-e29aa0d5-2"})`
  position: absolute;
  left: var(--spacing-8);
  right: var(--spacing-8);
  top: var(--spacing-16);
  bottom: var(--spacing-16);
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
`,c=(0,a.U)(o.f.img).withConfig({displayName:"styles__ProductImage",componentId:"sc-e29aa0d5-3"})`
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
`,g=(0,a.U)(o.f.span).withConfig({displayName:"styles__TextContainer",componentId:"sc-e29aa0d5-5"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 0.25em;
`,u=a.U.span.withConfig({displayName:"styles__WordMask",componentId:"sc-e29aa0d5-6"})`
  display: inline-block;
  overflow: hidden;
  ${n.l}

  @media ${s.g} {
    ${n.N}
  }
`,h=(0,a.U)(o.f.span).withConfig({displayName:"styles__Word",componentId:"sc-e29aa0d5-7"})`
  display: inline-block;
  color: var(--text-inverse-primary);
`,x=(0,a.U)(o.f.div).withConfig({displayName:"styles__CTAWrapper",componentId:"sc-e29aa0d5-8"})`
  margin-left: auto;
  flex-shrink: 0;
`,f=(0,a.U)(r.default).withConfig({displayName:"styles__InlineLinkStyled",componentId:"sc-e29aa0d5-9"})`
  display: flex;
  text-decoration: none;
`,y=[0,0,.2,1],v=[.4,0,.2,1],b=[.4,0,1,1],w={visible:{scale:1,opacity:1,x:0,transition:{scale:{duration:.4,ease:y},opacity:{duration:.4,ease:y},x:{duration:.5,delay:.4,ease:v}}},hidden:e=>({scale:.5,opacity:0,x:e,transition:{duration:0}}),exiting:{scale:.5,opacity:0,x:72,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"},scale:{duration:.15,delay:.1,ease:b}}}},C={visible:e=>({opacity:1,transition:{delayChildren:.72,staggerChildren:e>1?.158/(e-1):0}}),hidden:{opacity:1,transition:{duration:0}},exiting:{opacity:0,transition:{opacity:{duration:.12,ease:"linear"}}}},j={visible:{y:0,transition:{duration:.4,ease:y}},hidden:{y:"100%",transition:{duration:0}},exiting:{y:0,transition:{duration:0}}},k={visible:{opacity:1,x:0,transition:{duration:.558,delay:.72,ease:y}},hidden:{opacity:0,x:18,transition:{duration:0}},exiting:{opacity:0,x:18,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"}}}},_={visible:{width:"100%",opacity:1,x:0,transition:{opacity:{duration:.4,ease:y},width:{duration:.5,delay:.4,ease:v},x:{duration:0}}},hidden:e=>({width:e,opacity:0,x:0,transition:{duration:0}}),exiting:{width:"100%",opacity:0,x:72,transition:{x:{duration:.2,ease:b},opacity:{duration:.15,delay:.1,ease:"linear"},width:{duration:0}}}};var $=e.i(715367),S=e.i(417532);let I=(0,t.memo)(({text:e,href:a,onCtaClick:o,imageSrc:n,ctaLabel:r="Start Now",ctaDisabled:s=!1,buttonEventName:y})=>{let[v,b]=(0,t.useState)("hidden"),I=(0,t.useRef)(!1),N=(0,t.useRef)(null),T=(0,t.useRef)(null),[z,U]=(0,t.useState)(500),[R,P]=(0,t.useState)(64);(0,t.useEffect)(()=>{let e=()=>{if(!N.current||!T.current)return;let e=N.current.getBoundingClientRect(),i=T.current.getBoundingClientRect(),t=e.width,a=t<480,o=a?52:64;U(t-o/2-(i.left-e.left)-(a?36:48)/2),P(o)};e();let i=new ResizeObserver(e);return N.current&&i.observe(N.current),()=>i.disconnect()},[]),(0,t.useEffect)(()=>{let e=document.documentElement,i=()=>{let i=e.classList.contains("with-scrolled");i?b("visible"):I.current&&b("exiting"),I.current=i};i();let t=new MutationObserver(i);return t.observe(e,{attributeFilter:["class"]}),()=>t.disconnect()},[]);let L=o&&!s?(0,i.jsx)(S.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>{y&&(0,$.f)(y,"PDP sticky nav"),o()},light:!0,children:r}):a&&!s?(0,i.jsx)(f,{href:a,prefetch:!1,children:(0,i.jsx)(S.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>y&&(0,$.f)(y,"PDP sticky nav"),light:!0,children:r})}):(0,i.jsx)(S.f,{size:{base:"sm",tablet:"md",desktop:"md"},light:!0,disabled:s,children:r});return(0,i.jsxs)(l,{ref:N,children:[(0,i.jsx)(d,{animate:v,variants:_,initial:"hidden",custom:R,"aria-hidden":"true",onAnimationComplete:e=>{"exiting"===e&&b("hidden")}}),(0,i.jsxs)(p,{ref:T,children:[(0,i.jsx)(c,{src:n,alt:e,animate:v,variants:w,initial:"hidden",custom:z}),(0,i.jsx)(m,{children:(0,i.jsx)(g,{animate:v,variants:C,initial:"hidden",custom:e.split(" ").length,children:e.split(" ").map((e,t)=>(0,i.jsx)(u,{children:(0,i.jsx)(h,{variants:j,children:e})},t))})}),(0,i.jsx)(x,{animate:v,variants:k,initial:"hidden",children:L})]})]})});e.s(["f",0,I],395624);var N=e.i(781971),T=e.i(833874),z=e.i(855938),U=e.i(319197);e.s(["f",0,(e,i,a=!1)=>{let{getProduct:o}=(0,t.useContext)(T.R),{openCart:n}=(0,t.useContext)(z.$),r=o(e),s=(0,U.f)(a),l=i?.fields,d=l?.heading||r?.name||"",p=a?s:r?.availability==="UNAVAILABLE"&&"Preorder Now"||l?.button?.[0]||"Start Now",c=r?.code?`/cart?cart=${r.code}`:N.f.buy,m=a||!r?.code?void 0:()=>n({skus:[r.code]});return{text:d,href:a?void 0:c,onCtaClick:m,ctaLabel:p,ctaDisabled:a&&"Waitlist Joined"===s}}],399057)},19681,823330,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(760814),o=e.i(855938),n=e.i(324185),r=e.i(78381);let s=a.U.div.withConfig({displayName:"promo-code-indicator__Indicator",componentId:"sc-59b87bd7-0"})`
  text-align: center;
  background-color: var(--guidance-secondary);
  padding: var(--spacing-8) 12px;
  margin-top: 15px;
  margin-bottom: 15px;
  border-radius: var(--radius-lg);
  font-size: var(--font-size-350);
`;e.s(["f",0,({productId:e,hidePromo:a,promoCodeOverride:l})=>{let{promoCode:d,promoCodeDiscountInfo:p}=(0,t.useContext)(o.$);return(0,n.f)(e,p?.items)&&!a&&d?(0,i.jsx)(s,{className:"promoCodeIndicator",children:r.default.promo_code_indicator.replace("PROMO_CODE",d.toUpperCase())}):l?(0,i.jsx)(s,{className:"promoCodeIndicator",children:l}):null}],19681);var l=e.i(715367);e.s(["f",0,({product:e,buttonName:i,sku:a})=>{let{openCart:n}=(0,t.useContext)(o.$),r=a??e?.code,s=(0,t.useCallback)(e=>{e.preventDefault(),(0,l.f)(i,"PDP"),r&&n({skus:[r]})},[i,r,n]);return{productId:e?.shopifyData?.productID,cartHref:`/cart?cart=${r}`,handleAddToCart:s}}],823330)},845049,e=>{var i=e.i(391398),t=e.i(869436);e.s(["f",0,({productSku:e})=>(0,i.jsx)("div",{onClick:()=>{let e=window.scrollY;setTimeout(()=>{window.scrollY>e&&(0,t.z)("Reviews Link Clicked",{location:"Hero"})},100)},className:"yotpo-widget-instance","data-yotpo-instance-id":"814526".toString(),"data-yotpo-product-id":e})])},516440,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(114168);e.s(["f",0,e=>{let{children:o,height:n,id:r=null,fallback:s=null,style:l={}}=e,[d,p]=(0,t.useState)(!1),{ref:c,inView:m}=(0,a.E)({triggerOnce:!0});return(0,t.useEffect)(()=>{m&&p(!0)},[m]),(0,i.jsx)("div",{id:r,ref:c,style:{minHeight:d?n:"100vh",...l},children:d?o:s})}])},533954,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(833874),o=e.i(760814),n=e.i(148225);let r=(0,t.createContext)({pdpPriceDisplayBySku:{}});var s=e.i(524083),l=e.i(115669),d=e.i(312895),p=e.i(820874),c=e.i(61593);let m=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingText",componentId:"sc-fc3159e1-0"})`
  min-height: 80px;
  margin-top: 24px;
  @media (max-width: 480px) {
    margin-top: 10px;
  }
`,g=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingTextPrice",componentId:"sc-fc3159e1-1"})`
  ${e=>e.lightText?n.Ak:n.yI};
  color: var(--text-primary);
  display: flex;
  flex-direction: row;
  align-items: center;
  ${e=>e.$marginBottom?`margin-bottom: ${e.$marginBottom};`:""}
  ${e=>e.$marginLeft?`margin-left: ${e.$marginLeft};`:""}
`,u=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingTextPriceCrossed",componentId:"sc-fc3159e1-2"})`
  ${n.yI};
  color: var(--text-disabled) !important;
  text-decoration: line-through;
  margin-left: 8px;
`,h=o.U.div.withConfig({displayName:"PdpPriceDisplay__LeadingTextBody",componentId:"sc-fc3159e1-3"})`
  ${n.l6};
  color: ${({$color:e})=>e||"var(--text-primary)"};
`,x=o.U.span.withConfig({displayName:"PdpPriceDisplay__CouponAmountLarge",componentId:"sc-fc3159e1-4"})`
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
`,f=o.U.div.withConfig({displayName:"PdpPriceDisplay__Tag",componentId:"sc-fc3159e1-5"})`
  border-radius: 1rem;
  padding: 2px 8px;
  font-size: 0.75rem;
  line-height: 140%;
  font-weight: 500;
  color: var(--text-primary);
  background-color: var(--color--fluorescentgreen);
`;e.s(["f",0,({selectedSku:e=d.g.DAILY_SYNBIOTIC,showDiscountPill:o,lightText:n,showMonthlyDiscountPrice:y,vsDisplay:v,autoCouponCodeOverride:b,reversePriceOrder:w,discountPillPosition:C="above",discountPillText:j="",subtextColor:k,showPerSubscriptionInformation:_,marginLeft:$,marginBottom:S,couponBackgroundColor:I,couponBorderRadius:N,showUnitPrice:T=!1,monthlyPriceOverride:z=!1,tag:U=!1})=>{let{getProduct:R,getFormattedProductPrice:P,currencyCode:L}=(0,t.useContext)(a.R),[D]=(0,t.useState)((0,s.f)("isEligibleForVs01Discount")),A=R(e),E=(e=>{let{pdpPriceDisplayBySku:i}=(0,t.useContext)(r);return i[e.trim().toLowerCase()]||{}})(e),M=b?.autoCouponCode||E?.autoCouponCode||A?.domesticAttributes?.autoCouponCode,B=b?.autoCouponAmount||E?.autoCouponAmount||A?.domesticAttributes?.autoCouponAmount,q=(0,c.f)(A),O=e=>{let i=Number(e);return!e||Number.isNaN(i)?0:i*q},G=(0,l.i)(O(b?.monthlyDiscountUnitPrice||E?.monthlyDiscountUnitPrice||A?.domesticAttributes?.monthlyDiscountUnitPrice),L),H=(0,l.i)(O(E?.unitPrice||A?.domesticAttributes?.unitPrice||A?.price),L),W=(0,l.i)(O(E?.monthlyUnitPrice||A?.domesticAttributes?.monthlyUnitPrice),L),Y=E?.billingPeriodLength||A?.domesticAttributes?.billingPeriodLength,F=E?.description||A?.description,V="";if(_&&A){let i=(0,p.f)(A);if("syn-wk-3mo"===e&&(V=`${(0,l.i)(.9*Number(i),L)} per subscription, billed every ${Y} days.`),"syn-wk-6mo"===e&&(V=`${(0,l.i)(.85*Number(i),L)} per subscription, billed every ${Y} days.`),e===d.g.DAILY_SYNBIOTIC&&(V=`${(0,l.i)(i,L)} per subscription, billed every ${Y} days.`),e===d.g.GUT_RESET){let e=P(d.g.DAILY_SYNBIOTIC);V=`After trial, auto-renews as monthly subscription (30-day supply) at ${e}`}}return(0,i.jsxs)(m,{"data-testid":"pdp-leadingText",children:["above"===C&&M&&o?(0,i.jsx)("div",{children:(0,i.jsx)(x,{$backgroundColor:I,$borderRadius:N,children:j||`Save ${B}%`})}):null,w&&!D?(0,i.jsxs)(g,{lightText:n,$marginLeft:$,$marginBottom:S,"data-testid":"pdp-leadingTextPrice",children:[(0,i.jsx)(u,{"data-testid":"pdp-leadingTextPriceCrossed",children:M?`${T?H:W}`:""}),y&&!z?G:H," ","right"===C&&(0,i.jsx)(x,{$backgroundColor:I,$borderRadius:N,$width:"auto",children:j||`Save ${B}%`}),U&&(0,i.jsx)(f,{children:U})]}):(0,i.jsxs)(g,{lightText:n,$marginLeft:$,$marginBottom:S,"data-testid":"pdp-leadingTextPrice",children:[y&&!z?G:H,(0,i.jsx)(u,{"data-testid":"pdp-leadingTextPriceCrossed",children:M?`${T?H:W}`:""}),D&&e===d.g.VAGINAL_SYNBIOTIC&&(0,i.jsx)(x,{$backgroundColor:I,$borderRadius:N,$width:"230",children:"Discount applied in checkout"}),U&&(0,i.jsx)(f,{children:U})]}),v?(0,i.jsxs)(h,{$color:k,children:[(Y||60)/30," Month Starter Kit",(0,i.jsx)("br",{}),W,"/month thereafter"]}):(0,i.jsxs)(h,{$color:k,children:[e===d.g.GUT_RESET?"14-Day Trial":`${Y} day supply`,e===d.g.GUT_RESET&&" • 28 Capsules",".",(0,i.jsx)("br",{}),_?V:F]})]})}],533954)},453223,431947,e=>{var i=e.i(391398),t=e.i(309675),a=e.i(760814),o=e.i(62800),n=e.i(260719),r=e.i(363131),s=e.i(341949);let l=a.U.div.withConfig({displayName:"product-review__ProductReviewContainer",componentId:"sc-f6d6e494-0"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-radius: 8px;
  gap: 12px;
  background-color: ${({backgroundColor:e})=>e||"var(--fill-bright)"};
  min-width: 50%;

  @media ${s.I} {
    min-width: 30%;
    gap: 24px;
  }

  @media ${s.o} {
    min-width: 23%;
  }
`,d=a.U.div.withConfig({displayName:"product-review__ImageContainer",componentId:"sc-f6d6e494-1"})`
  width: 100%;

  @media ${s.I} {
    max-width: 360px;
  }

  img {
    border-radius: 8px;
  }
`,p=a.U.div.withConfig({displayName:"product-review__StarRating",componentId:"sc-f6d6e494-2"})`
  display: flex;
  justify-content: center;
  margin-top: 8px;
  margin-bottom: 8px;
`,c=a.U.div.withConfig({displayName:"product-review__NameSection",componentId:"sc-f6d6e494-3"})`
  display: flex;
  align-items: center;
  gap: 8px;

  p {
    margin-top: 5px;
  }
`;e.s(["f",0,({image:e,quote:a,starRating:s,name:m,theme:g})=>(0,i.jsxs)(l,{backgroundColor:g?.backgroundColor,children:[(0,i.jsx)(d,{children:(0,i.jsx)(t.default,{src:e,alt:a,width:120,height:120,layout:"responsive",objectFit:"cover"})}),(0,i.jsx)(p,{children:(()=>{let e=[];for(let t=0;t<s;t++)e.push((0,i.jsx)(n.f,{},t));return e})()}),(0,i.jsx)(r.U,{children:a}),(0,i.jsxs)(c,{children:[(0,i.jsx)(r.T,{children:m.toUpperCase()}),(0,i.jsx)(o.f,{})]})]})],453223);var m=e.i(191788),g=e.i(964717);let u=a.U.div.withConfig({displayName:"simple-carousel__CarouselContainer",componentId:"sc-bf9edd15-0"})`
  display: flex;
  flex-direction: column;
  max-width: ${e=>e.$maxWidth?e.$maxWidth:"100%"};
  position: relative;
`,h=a.U.div.withConfig({displayName:"simple-carousel__NavContainer",componentId:"sc-bf9edd15-1"})`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 18px;
  margin-bottom: 8px;
  justify-content: space-between;
`,x=a.U.button.withConfig({displayName:"simple-carousel__NavButton",componentId:"sc-bf9edd15-2"})`
  border: none;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  background-color: transparent;
  color: var(--fill-brand);
`,f=a.U.div.withConfig({displayName:"simple-carousel__ChildContainer",componentId:"sc-bf9edd15-3"})`
  display: flex;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  overflow-x: scroll;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  // Reusable variables for gap and slide width calculations
  --gap: 12px;
  --desktop-gap: 16px;

  // i realize how ugly this is but it's necessary to properly calculate width
  --slide-width: calc(100% / ${e=>e.$desktopSlidesToShow});
  --max-width: calc(
    (100% - (var(--gap) * (${e=>e.$desktopSlidesToShow} - 1))) /
      ${e=>e.$desktopSlidesToShow}
  );
  --desktop-max-width: calc(
    (
        100% -
          (var(--desktop-gap) * (${e=>e.$desktopSlidesToShow} - 1))
      ) /
      ${e=>e.$desktopSlidesToShow}
  );

  & > * {
    scroll-snap-align: start;
    flex: 0 0 var(--slide-width);
    max-width: var(--max-width);

    @media ${s.o} {
      flex: 0 0 var(--slide-width);
      max-width: var(--desktop-max-width);
    }
  }

  // Only apply the gap to children that are not the last one
  & > *:not(:last-child) {
    margin-right: ${e=>e.$mobileMargin};

    @media ${s.o} {
      margin-right: var(--desktop-gap);
    }
  }

  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
`,y=a.U.div.withConfig({displayName:"simple-carousel__ButtonsContainer",componentId:"sc-bf9edd15-4"})`
  margin-top: -8px;
`;e.s(["f",0,({children:e,maxWidth:t,desktopSlidesToShow:a=1,showNav:o=!1,mobileChildrenMargin:n="12px",navTitle:s})=>{let l=(0,m.useRef)(null),d=(0,m.useRef)(0),[p,c]=(0,m.useState)(!0),[v,b]=(0,m.useState)(!1),w=()=>{if(!l.current)return;let e=l.current.scrollLeft,i=l.current.scrollWidth,t=l.current.clientWidth;c(0===e),b(e+t>=i)};return(0,m.useEffect)(()=>{let e=()=>{d.current=(()=>{if(!l.current)return 0;let e=l.current.children[0];return e?e.getBoundingClientRect().width+(parseFloat(window.getComputedStyle(e).marginRight)||0)+(parseFloat(window.getComputedStyle(l.current).gap)||0):0})(),w()};return e(),window.addEventListener("resize",e),l.current&&l.current.addEventListener("scroll",w),()=>{window.removeEventListener("resize",e),l.current&&l.current.removeEventListener("scroll",w)}},[]),(0,m.useEffect)(()=>{p||(l.current.scrollLeft=0,c(!0))},[e]),(0,i.jsxs)(u,{$maxWidth:t,children:[o?(0,i.jsxs)(h,{children:[s?(0,i.jsx)(r.T,{children:s}):null,(0,i.jsxs)(y,{children:[(0,i.jsx)(x,{onClick:()=>{l.current&&l.current.scrollBy({left:-d.current,behavior:"smooth"})},disabled:p,children:(0,i.jsx)(g.f,{name:"chevron-left",size:"lg"})}),(0,i.jsx)(x,{onClick:()=>{l.current&&l.current.scrollBy({left:d.current,behavior:"smooth"})},disabled:v,children:(0,i.jsx)(g.f,{name:"chevron-right",size:"lg"})})]})]}):null,(0,i.jsx)(f,{ref:l,$desktopSlidesToShow:a,$mobileMargin:n,children:e})]})}],431947)},682128,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(760814),o=e.i(816416),n=e.i(341949);let r=a.m`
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
`;class d extends t.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:t,type:a}=this.props;return(0,i.jsx)(l,{children:(0,i.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,i.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,i.jsxs)("div",{className:"site-popup-card",children:[(0,i.jsx)("div",{className:"container",children:t}),(0,i.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,o.f)(s.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},297497,e=>{var i=e.i(760814),t=e.i(902037),a=e.i(813878),o=e.i(545838),n=e.i(188777);let r=i.m`
  body.ready,
  body.ready html {
    overflow-x: unset;
  }

  img {
    max-width: 100%;
  }
`,s=i.m`
  body {
    opacity: 1 !important;
  }
`,l=i.m`
  .site-content > .container {
    max-width: 100%;
    padding: 0;
  }

  .tableel th {
    font-weight: inherit;
  }
`;e.s(["f",0,({disabled:e=!1,includeLayout:d=!1,includeForms:p=!1,includePdpModule:c=!1})=>i.m`
  ${r}
  ${t.f}
  ${p?n.f:""}
  ${d?o.f:""}
  ${a.f}

  ${!e?s:""}
  ${c?l:""}
`])},720291,e=>{var i=e.i(760814);let t=i.m`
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
`;e.s(["f",0,t])},319197,944645,e=>{var i=e.i(191788),t=e.i(869436),a=e.i(207203);let o="vsOutOfStockWaitlistSubmitted";e.s(["k",0,o,"S",0,(e,i)=>({label:"Add to Cart",onClick:()=>{(0,t.t)("Add to Cart",window.location.pathname,{product_sku:e}),i(a.U[e]?.buyUrl||`/cart?cart=${encodeURIComponent(e)}`)}}),"H",0,(e,i,t)=>({label:"Learn More",url:a.U[e]?.pdpUrl,onClick:i?()=>{if(t?.isLoading)return;t?.setIsLoading&&t.setIsLoading(!0);let o=a.U[e]?.pdpUrl;o?i.push(o):t?.setIsLoading&&t.setIsLoading(!1)}:void 0})],944645);let n=()=>{try{return JSON.parse(localStorage.getItem("digioh_json")||"{}")?.[o]?"Waitlist Joined":"Join the Waitlist"}catch{return"Join the Waitlist"}};e.s(["f",0,e=>{let[t,a]=(0,i.useState)(n);return(0,i.useEffect)(()=>{if(!e||!window.localStorage)return;let i=setInterval(()=>{a(e=>{let i=n();return i!==e?i:e})},300);return()=>clearInterval(i)},[e]),t}],319197)},951961,e=>{let i=e=>{let i=typeof e;return null!=e&&("object"===i||"function"===i)},t=(e,a,n)=>Array.isArray(e)?e.map(e=>t(e,a)):i(e)?o(e,(e,i)=>t(e,a,i)):a(e,n),a=Symbol(),o=(e,i)=>Object.keys(e).reduce((t,a)=>(t[a]=i(e[a],a,e),t),{}),n=(e,t,r)=>Array.isArray(e)?e.map(e=>t(n(e,t))).filter(e=>e!==a):i(e)?o(e,(e,i)=>n(e,t,i)):t(e,r);e.s(["W",0,(e,i,a)=>t(e,(e,t)=>"nodeType"===t&&"string"==typeof e&&e===`heading-${i}`?`heading-${a}`:e),"T",0,e=>n(e,e=>{if(e&&e instanceof Object&&e.constructor===Object&&"nodeType"in e){let i=e.nodeType,t=e.content;if("string"==typeof i&&i.startsWith("heading-")&&Array.isArray(t)&&1===t.length){let e=t[0];if("value"in e){let i=e.value;if("string"==typeof i&&0===i.length)return a}}}return e})])},62800,e=>{var i=e.i(391398);e.s(["f",0,({fill:e="var(--fill-brand)",stroke:t="var(--fill-primary)"})=>(0,i.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:(0,i.jsxs)("g",{id:"check-circle",children:[(0,i.jsx)("path",{id:"Icon",d:"M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z",fill:e}),(0,i.jsx)("path",{id:"Icon_2",d:"M9 12L11 14L15 10",stroke:t,strokeLinecap:"square"})]})})])},387406,e=>{var i=e.i(391398);e.s(["f",0,()=>(0,i.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,i.jsx)("path",{d:"M9 11.7885L12.7885 8L12.075 7.31152L9 10.3865L5.925 7.31152L5.21152 8L9 11.7885ZM9.00335 18C7.7588 18 6.58872 17.7638 5.4931 17.2915C4.39748 16.8192 3.44444 16.1782 2.63397 15.3685C1.82352 14.5588 1.18192 13.6066 0.70915 12.512C0.236383 11.4174 0 10.2479 0 9.00335C0 7.7588 0.236158 6.58872 0.708475 5.4931C1.18081 4.39748 1.82183 3.44444 2.63153 2.63398C3.44123 1.82353 4.39337 1.18192 5.48795 0.709151C6.58255 0.236384 7.75212 0 8.99665 0C10.2412 0 11.4113 0.236158 12.5069 0.708475C13.6025 1.18081 14.5556 1.82182 15.366 2.63152C16.1765 3.44122 16.8181 4.39337 17.2908 5.48795C17.7636 6.58255 18 7.75212 18 8.99665C18 10.2412 17.7638 11.4113 17.2915 12.5069C16.8192 13.6025 16.1782 14.5556 15.3685 15.366C14.5588 16.1765 13.6066 16.8181 12.512 17.2909C11.4174 17.7636 10.2479 18 9.00335 18ZM9 17C11.2333 17 13.125 16.225 14.675 14.675C16.225 13.125 17 11.2333 17 9C17 6.76667 16.225 4.875 14.675 3.325C13.125 1.775 11.2333 1 9 1C6.76667 1 4.875 1.775 3.325 3.325C1.775 4.875 1 6.76667 1 9C1 11.2333 1.775 13.125 3.325 14.675C4.875 16.225 6.76667 17 9 17Z",fill:"#778971"})})])},260719,e=>{var i=e.i(391398);e.s(["f",0,({height:e="24",width:t="24",fill:a="#EBB057"})=>(0,i.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:e,viewBox:"0 0 24 24",fill:"none",children:(0,i.jsx)("g",{id:"star-01",children:(0,i.jsx)("path",{id:"Icon",d:"M11.2827 3.45356C11.5131 2.98662 11.6284 2.75315 11.7848 2.67856C11.9209 2.61366 12.0791 2.61366 12.2152 2.67856C12.3717 2.75315 12.4869 2.98662 12.7174 3.45356L14.9041 7.88353C14.9721 8.02138 15.0061 8.0903 15.0558 8.14382C15.0999 8.1912 15.1527 8.22959 15.2113 8.25687C15.2776 8.28767 15.3536 8.29878 15.5057 8.32102L20.397 9.03595C20.9121 9.11124 21.1696 9.14888 21.2888 9.27468C21.3925 9.38414 21.4412 9.53454 21.4215 9.68402C21.3988 9.85582 21.2124 10.0374 20.8395 10.4006L17.3014 13.8467C17.1912 13.9541 17.136 14.0078 17.1004 14.0717C17.0689 14.1283 17.0487 14.1905 17.0409 14.2548C17.0321 14.3274 17.0451 14.4032 17.0711 14.555L17.906 19.4224C17.994 19.9357 18.038 20.1924 17.9553 20.3447C17.8833 20.4773 17.7554 20.5702 17.6071 20.5977C17.4366 20.6293 17.2061 20.5081 16.7451 20.2657L12.3724 17.9661C12.2361 17.8944 12.168 17.8586 12.0962 17.8445C12.0327 17.8321 11.9673 17.8321 11.9038 17.8445C11.832 17.8586 11.7639 17.8944 11.6277 17.9661L7.25492 20.2657C6.79392 20.5081 6.56341 20.6293 6.39297 20.5977C6.24468 20.5702 6.11672 20.4773 6.04474 20.3447C5.962 20.1924 6.00603 19.9357 6.09407 19.4224L6.92889 14.555C6.95491 14.4032 6.96793 14.3274 6.95912 14.2548C6.95132 14.1905 6.93111 14.1283 6.89961 14.0717C6.86402 14.0078 6.80888 13.9541 6.69859 13.8467L3.16056 10.4006C2.78766 10.0374 2.60121 9.85582 2.57853 9.68402C2.55879 9.53454 2.60755 9.38414 2.71125 9.27468C2.83044 9.14888 3.08797 9.11124 3.60304 9.03595L8.49431 8.32102C8.64642 8.29878 8.72248 8.28767 8.78872 8.25687C8.84736 8.22959 8.90016 8.1912 8.94419 8.14382C8.99391 8.0903 9.02793 8.02138 9.09597 7.88353L11.2827 3.45356Z",fill:a})})})])},800119,e=>{let i=e=>{if(null==e||""===e)return null;let i="number"==typeof e?e:Number(e);return Number.isFinite(i)?i:null};e.s(["f",0,(e,t)=>{let a=i(e),o=i(t);return null===a||null===o||o<=0||a<=0?null:{"@type":"AggregateRating",ratingValue:String(a),reviewCount:String(o),bestRating:"5",worstRating:"1"}}])},216586,e=>{e.s(["f",0,(e,i=!1)=>{i||window.scrollTo(0,0);let t=document.querySelector("header"),a=t&&t.querySelector(".item.active");t&&t.classList.remove("active"),a&&a.classList.remove("active");let o=document.querySelector("html"),n=o&&[...o.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));o.classList.remove(e)}o.removeAttribute("page-type"),e.page_type&&o.setAttribute("page-type",e.page_type),e.page_class&&o.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])},717745,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(682128),o=e.i(573099),n=e.i(958678),r=e.i(800119);let s={page_type:"pdp",page_class:"page-gut-reset",page_name:"pdp-gut-reset",page_title:"DS-01 14 Day Gut Reset",page_description:"Clinically validated 2-in-1 probiotic and prebiotic for digestive relief."},l=(0,t.memo)(({productPrice:e,faqSchema:t,yotpoAverageScore:a,yotpoTotalReviews:l}={})=>{let d=(0,r.f)(a,l),p={"@context":"https://schema.org/","@type":"Product",name:"DS-01 14 Day Gut Reset",image:["https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1746725512/DS01_GutReset_Hero_2x.jpg"],description:"Clinically validated 2-in-1 probiotic and prebiotic for digestive relief.",sku:"SYN-GR",gtin:"860340001620",...d?{aggregateRating:d}:{},brand:{"@type":"Brand",name:"Seed"},offers:{"@type":"Offer",url:"/gut-reset",itemCondition:"http://schema.org/NewCondition",availability:"http://schema.org/InStock",acceptedPaymentMethod:[{"@type":"PaymentMethod",name:"Credit Card"},{"@type":"PaymentMethod",name:"PayPal"},{"@type":"PaymentMethod",name:"Apple Pay"}],priceSpecification:{"@type":"UnitPriceSpecification",price:e,priceCurrency:"USD",priceType:"http://schema.org/MSRP"},shippingDetails:{"@type":"OfferShippingDetails",shippingRate:{"@type":"MonetaryAmount",value:"0",currency:"USD"},shippingDestination:{"@type":"DefinedRegion",addressCountry:"US"},deliveryTime:{"@type":"ShippingDeliveryTime",businessDays:{"@type":"OpeningHoursSpecification",dayOfWeek:["http://schema.org/Monday","http://schema.org/Tuesday","http://schema.org/Wednesday","http://schema.org/Thursday","http://schema.org/Friday"]},handlingTime:{"@type":"QuantitativeValue",minValue:"0",maxValue:"1",unitCode:"d"},transitTime:{"@type":"QuantitativeValue",minValue:"3",maxValue:"8",unitCode:"d"}}},hasMerchantReturnPolicy:{"@type":"MerchantReturnPolicy",merchantReturnLink:"https://help.seed.com",description:"30 Day Money-Back Guarantee on First Order without Product Return",merchantReturnDays:"30",returnFees:"0"}}},c=`${o.default.brand} • ${s.page_title}`;return(0,i.jsxs)(n.default,{children:[(0,i.jsx)("title",{children:c}),(0,i.jsx)("meta",{name:"description",content:s.page_description}),(0,i.jsx)("link",{rel:"canonical",href:"/gut-reset"}),(0,i.jsx)("meta",{property:"og:locale",content:"en_US"}),(0,i.jsx)("meta",{property:"og:site_name",content:"Seed"}),(0,i.jsx)("meta",{property:"og:title",content:c}),(0,i.jsx)("meta",{property:"og:description",content:s.page_description}),(0,i.jsx)("meta",{property:"og:url",content:"/gut-reset"}),(0,i.jsx)("meta",{property:"og:type",content:"website"}),(0,i.jsx)("meta",{property:"og:image",content:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1746725512/DS01_GutReset_Hero_2x.jpg"}),(0,i.jsx)("meta",{property:"og:image:type",content:"image/png"}),(0,i.jsx)("meta",{property:"og:image:width",content:"640"}),(0,i.jsx)("meta",{property:"og:image:height",content:"550"}),(0,i.jsx)("meta",{property:"og:image:alt",content:s.page_title}),(0,i.jsx)("meta",{name:"twitter:title",content:c}),(0,i.jsx)("meta",{name:"twitter:description",content:s.page_description}),(0,i.jsx)("meta",{name:"twitter:url",content:"/gut-reset"}),(0,i.jsx)("meta",{name:"twitter:card",content:"summary_large_image"}),(0,i.jsx)("meta",{name:"twitter:site",content:"@seedhealth"}),(0,i.jsx)("meta",{name:"twitter:image",content:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1746725512/DS01_GutReset_Hero_2x.jpg"}),(0,i.jsx)("meta",{name:"twitter:image:alt",content:s.page_title}),(0,i.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(p)}}),t&&(0,i.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(t)}})]})});var d=e.i(395624),p=e.i(399057),c=e.i(80897),m=e.i(30107),g=e.i(417532),u=e.i(19681),h=e.i(833874),x=e.i(816416),f=e.i(823330),y=e.i(533954),v=e.i(872205),b=e.i(581056),w=e.i(760814),C=e.i(845049),j=e.i(341949),k=e.i(885639),_=e.i(849325),$=e.i(312895);let S=w.U.div.withConfig({displayName:"page-hero__RatingContainer",componentId:"sc-a15c9a82-0"})`
  @media (min-width: 1024px) {
    padding-top: 16px;
  }
  padding-bottom: 16px;
`,I=w.U.section.withConfig({displayName:"page-hero__SHeroSection",componentId:"sc-a15c9a82-1"})`
  @media ${j.o} {
    ${({$marginBottom:e})=>e&&`margin-bottom: ${e};`}
  }
`,N=w.U.div.withConfig({displayName:"page-hero__SrpHero",componentId:"sc-a15c9a82-2"})`
  @media ${j.o} {
    ${({$paddingBottom:e})=>e&&`padding-bottom: ${e};`}
  }
`,T=w.U.div.withConfig({displayName:"page-hero__Srp0Media",componentId:"sc-a15c9a82-3"})`
  @media ${j.o} {
    padding-bottom: ${({$paddingBottom:e})=>e};
  }
`,z=w.U.div.withConfig({displayName:"page-hero__Srp0Container",componentId:"sc-a15c9a82-4"})`
  max-width: 1440px;
  align-items: center;
  display: block;
  margin: 0px 30px;
`,U=w.U.ul.withConfig({displayName:"page-hero__BulletList",componentId:"sc-a15c9a82-5"})`
  list-style-type: disc;
  padding-left: 10px;
`,R=({data:e,siteBuy:a,selectedSku:o})=>{let{getProduct:n}=(0,t.useContext)(h.R),r=(0,_.f)({data:e,type:"slider"}),s=r?.slide[0],l=s?.fields?.background&&s?.fields?.background[0]?.secure_url||null,d=s?.fields?.backgroundSmall&&s?.fields?.backgroundSmall[0]?.secure_url||null,p=n(o),w=a?.fields,j=(p?.button||w?.button)?.[0]??"Start Now",R=w?.list??[],{productId:P,cartHref:L,handleAddToCart:D}=(0,f.f)({product:p,buttonName:"SYN-GR start now"});return(0,i.jsx)(I,{className:"s-hero",id:"syngr-pdp-hero",children:(0,i.jsx)(k._,{children:(0,i.jsx)(z,{className:"container",id:"srp0-container",children:(0,i.jsxs)(N,{className:"srpHero",children:[(0,i.jsx)(v.f,{}),(0,i.jsxs)(T,{className:"srp0media",$paddingBottom:"0",children:[(0,i.jsx)("div",{className:"img lg",children:l&&(0,i.jsx)("div",{children:(0,i.jsx)(c.default,{src:l,height:1701,width:2880,alt:"Gut Reset",priority:!0,loader:b.default})})}),(0,i.jsx)(k.S,{className:"sm img",children:d&&(0,i.jsx)(i.Fragment,{children:(0,i.jsx)("div",{id:"hero-image-sm",children:(0,i.jsx)(c.default,{src:d,height:900,width:1125,alt:"Gut Reset",priority:!0,loader:b.default})})})})]}),(0,i.jsxs)(k.p,{className:"srp0text","data-testid":"ds01-srp0text",children:[(0,i.jsx)(k.i,{className:"srp0title","data-testid":"ds01-srp0title",children:(0,i.jsx)("div",{className:"container",children:(0,i.jsx)(m.f,{content:(0,_.f)({data:e,type:"heading"})})})}),(0,i.jsx)(S,{children:(0,i.jsx)(C.f,{productSku:$.g.DAILY_SYNBIOTIC})}),(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)("p",{children:"Clinically validated 2-in-1 probiotic and prebiotic for digestive relief."}),(0,i.jsx)("br",{}),(0,i.jsxs)(U,{children:[(0,i.jsx)("li",{children:"Rapidly resets the gut microbiome*"}),(0,i.jsx)("li",{children:"Relieves acute gut stress*"}),(0,i.jsx)("li",{children:"Restores healthy gut function within 2 weeks*"})]}),(0,i.jsx)("h2",{children:"53.6 Billion AFU"}),(0,i.jsx)(y.f,{selectedSku:$.g.GUT_RESET,showDiscountPill:!0,showMonthlyDiscountPrice:!0,monthlyPriceOverride:!0,showPerSubscriptionInformation:!0}),w&&p&&(0,i.jsx)("div",{className:"site-buy",children:(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)(u.f,{productId:P}),(0,i.jsx)(g.f,{href:L,onClick:D,className:"cta-button",size:"md",children:(0,i.jsx)("span",{children:j})}),R.length>0&&(0,i.jsx)("ul",{className:"list",children:R.map((e,t)=>(0,i.jsx)("li",{dangerouslySetInnerHTML:(0,x.f)(e)},e+t))})]})})]})]})]})})})})};var P=e.i(70580),L=e.i(268268),D=e.i(869436),A=e.i(342368),E=e.i(148225);let M=w.U.section.withConfig({displayName:"gut-disruption__GutDisruptionSection",componentId:"sc-a3459e5d-0"})`
  display: block;
  @media ${j.o} {
    padding: 80px 0 100px 0;
  }

  * {
    color: var(--text-primary);
  }

  > .container {
    ${E.P0}
    display: flex;
    flex-wrap: wrap;
    flex-direction: column;
    justify-content: space-between;
    height: auto;
    position: relative;
    width: 100%;

    @media ${j.o} {
      flex-direction: row;
      align-items: stretch;
    }
  }

  .content {
    order: 1;
    width: 100%;
    display: flex;
    flex-direction: column;

    @media ${j.o} {
      order: 0;
      width: 50%;
      height: 100%;
      max-width: none;
      background: white;
      border-radius: 24px 0 0 24px;
    }
  }

  .intro {
    padding: 0 var(--spacing-24) 0 0;
    display: block;
    width: 100%;
    margin-bottom: var(--spacing-48);

    @media ${j.o} {
      width: 100%;
      margin-bottom: 40px;
    }
    @media ${j.g} {
      margin-top: 24px;
    }
  }

  .intro h2 {
    ${E.xT}
    font-size: 36px;
    text-align: left;
    display: block;

    @media ${j.o} {
      font-size: 50px;
    }
  }

  .intro p {
    flex-direction: column;
    display: flex;
    margin: var(--spacing-24) 0 0;
  }

  .intro p strong {
    font-size: 16px;
  }

  .intro p a {
    display: flex;
    align-items: center;
    font-size: 16px;
    margin: var(--spacing-48) 0 0;
    cursor: pointer;
    display: none;
  }

  .intro .blurb a i {
    height: 25px;
    overflow: hidden;
    margin: 0 var(--spacing-8) 0 0;
  }

  .intro .blurb a span {
    font-weight: 400;
  }

  .intro .blurb small {
    margin-top: var(--spacing-24);
  }

  // TABLE
  .table {
    display: flex;
    flex-direction: column;
    margin-top: 0;
    width: 100%;

    @media ${j.o} {
      margin-top: 0;
      width: 100%;
    }
  }

  .image-col {
    order: 0;
    width: 100%;
    margin-top: 40px;
    justify-content: center;
    align-items: flex-start;

    @media ${j.o} {
      order: 1;
      width: 45%;
      margin-top: 0;
      justify-content: center;
      align-items: center;
    }
    @media ${j.g} {
      margin-bottom: 12px;
    }
  }

  .image-col .gut-image {
    border-radius: 20px;
    object-fit: contain;
    box-shadow: 0 2px 16px rgba(0, 0, 0, 0.04);

    @media ${j.o} {
      max-width: 660px;
      max-height: 660px;
    }
  }

  .table > .body-sm {
    display: flex;
    flex-direction: column;
    margin: 0 0 30px 0;

    @media ${j.o} {
      display: none;
    }
  }

  .table > .body-lg {
    flex-direction: column;
    display: none;
    padding-right: 114px;

    @media ${j.o} {
      display: flex;
    }
  }
`,B=(0,t.memo)(e=>{let{data:{sectionGutDisruption:t},disruption:a}=e,o=(0,_.f)({data:t,title:"heading"}),n=(0,i.jsx)("div",{className:"intro",children:(0,i.jsx)("div",{className:"container",children:(0,i.jsx)(m.f,{content:o})})}),r=a?.fields?.reference||[],s=r.length>0&&(0,i.jsx)("div",{className:"table",children:(0,i.jsx)("div",{className:"body",children:(0,i.jsx)("div",{className:"list",children:r.map((e,t)=>{let a=e?.fields;return a&&(0,i.jsx)(A.f,{index:t,title:a.title,iconColor:"var(--text-primary)",borderColor:"var(--outline-neutral)",titleFontSize:"16px",subtitleFontSize:"16px",maxOpenHeight:"850px",subtitle:a.subtitle,htmlContent:a.paragraph,accordionGroupLength:r.length,accordionGroupName:"disruption",thumbnailSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/c_fill,w_70,h_80/v1658435172/assets/circled-check.svg",thumbnailHeight:24,thumbnailWidth:24,thumbnailMarginRight:"16px",onClick:()=>{(0,D.z)("Button Clicked",{buttonName:`disruption name = ${a.title}`,location:"Gut Disruption Module"})}},e.sys?.id||a.title)})})})});return a&&(0,i.jsx)(M,{children:(0,i.jsxs)("div",{className:"container",children:[(0,i.jsxs)("div",{className:"content",children:[n,s]}),(0,i.jsx)("div",{className:"image-col",children:(0,i.jsx)(c.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747421487/gut-reset-torso.png",alt:"Gut Reset Product",width:660,height:660,className:"gut-image",loader:b.default,priority:!0})})]})})});var q=e.i(466878),O=e.i(763574),G=e.i(531549),H=e.i(596639),W=e.i(727717),Y=e.i(233267);let F=w.U.h2.withConfig({displayName:"h2__StyledH2",componentId:"sc-f479d6ce-0"})`
  ${E.pt}
  color: #1C3A13;
`,V=({title:e})=>(0,i.jsx)(F,{children:e});var J=e.i(453223),X=e.i(431947);let Z=w.U.section.withConfig({displayName:"ds01-testimonial-carousel__Container",componentId:"sc-2f49b926-0"})`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 20px 0px 16px 30px;

  @media ${j.g} {
    border-top: ${({$removeTopBorder:e})=>e?"none":"1px solid var(--outline-neutral)"};
  }

  @media ${j.I} {
    padding: 20px 0px 16px 30px;
  }

  @media ${j.o} {
    flex-direction: row;
    padding: ${({$useDesktopPaddingRight:e})=>e?"20px 50px 16px 50px":"20px 0px 16px 50px"};
  }

  max-width: 1440px;
  @media ${j.o} {
    margin: auto;
    margin-top: ${({$useSmallerDesktopPadding:e})=>e?"76px":"100px"};
  }

  @media ${j.i} {
    margin-top: ${({$useSmallerDesktopPadding:e})=>e?"76px":"123px"};
  }

  @media (max-width: 767px) {
    h2 {
      font-size: 36px !important;
    }
  }
`,K=w.U.div.withConfig({displayName:"ds01-testimonial-carousel__StyledH2Wrapper",componentId:"sc-2f49b926-1"})`
  min-width: 30%;
  color: #000;
  margin: 0px 12px 20px 0px;

  @media ${j.o} {
    margin: 0px 20px 0px 0px;
  }
`,Q=w.U.div.withConfig({displayName:"ds01-testimonial-carousel__MobileButtonWrapper",componentId:"sc-2f49b926-2"})`
  width: 100%;
  padding: 24px;
  visibility: visible;
  @media ${j.o} {
    visibility: hidden;
    padding: 0px;
    height: 0px;
  }
`,ee=(0,w.U)(Y.f).withConfig({displayName:"ds01-testimonial-carousel__MobileLinkButton",componentId:"sc-2f49b926-3"})`
  display: inline-block;
  text-align: center;
  text-decoration: none;
  width: 100%;
  padding: 24px;
  font-size: 16px;
  border: 1px solid #1c3a13;
  color: #1c3a13;
  background-color: transparent;

  &:hover {
    background-color: #1c3a13;
    color: #fff;
  }

  @media ${j.o} {
    display: none;
  }
`,ei=(0,w.U)(Y.f).withConfig({displayName:"ds01-testimonial-carousel__DesktopLinkButton",componentId:"sc-2f49b926-4"})`
  display: none;
  text-decoration: none;

  @media ${j.o} {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 48px;
    height: 48px;
    width: 75%;
    font-size: 16px;
    border: 1px solid #1c3a13;
    color: #1c3a13;
    background-color: transparent;

    &:hover {
      background-color: #1c3a13;
      color: #fff;
    }
  }
`,et=[{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397488/daily-synbiotic/jillian-e-review_2x.jpg",quote:"”It’s really helping my daily bowel movements and keeping me regular.”",starRating:5,name:"Jillian E."},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397487/daily-synbiotic/cameron-b-review_2x.jpg",quote:"“I felt really good throughout the day. I became regular. In about two weeks after taking it, I wasn't bloated.”",starRating:5,name:"Cameron B."},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397487/daily-synbiotic/alice-v-review.png",quote:"“The first thing I do when I get up in the morning is have my Seed with water. And then I poop, and I just feel great.”",starRating:5,name:"Alice V."},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397487/daily-synbiotic/zam-t-review_2x.jpg",quote:"“I immediately noticed how much lighter I felt around my belly. It really helps me stay regular, and you’re not bloated at all.”",starRating:5,name:"ZAM T."}],ea=({testimonialData:e=et,title:t="Why Seed Members Love DS-01®",hideButton:a=!1})=>{let o=()=>{(0,D.t)("readAllReviews","testimonials module",{})};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(Z,{$useDesktopPaddingRight:!0,children:[(0,i.jsxs)(K,{children:[(0,i.jsx)(V,{title:t}),!a&&(0,i.jsx)(ei,{href:"#reviews-section",prefetch:!1,onClick:o,children:"Read all reviews"})]}),(0,i.jsx)(X.f,{desktopSlidesToShow:4,children:e.map((e,t)=>(0,i.jsx)(J.f,{image:e.image,quote:e.quote,starRating:e.starRating,name:e.name},t))})]}),!a&&(0,i.jsx)(Q,{children:(0,i.jsx)(ee,{href:"#reviews-section",prefetch:!1,onClick:o,children:"Read all reviews"})})]})};var eo=e.i(297497),en=e.i(720291),er=e.i(516440),es=e.i(681174),el=e.i(216586),ed=e.i(207203);let ep=w.Q`
  ${(0,eo.f)({includeLayout:!0,includePdpModule:!0})}

  .site-content {
    @media ${j.o}{
      padding: 0;
    }
    #srp0-sticky {
      z-index: 100;
      transform: translateY(0);
    }
    #add-to-cart-new {
      display: none;
    }
  }
  .optly-hero-text {
    top: 20% !important;
    @media ${j.i} {
      top: 25% !important;
    }
  }

  body:not(.ready) & {
    .nav-sticky {
      display: none;
    }

    .site-popup {
      display: none;
    }
  }

  ${en.f}
`;e.s(["__N_SSG",0,!0,"default",0,e=>{let{formulation:o,pdp:n,curiousList:r,siteBuy:c,productPrice:m,faqSchema:g,yotpoAverageScore:u,yotpoTotalReviews:h}=e,{userState:x}=(0,t.useContext)(H.q),[f,y]=(0,t.useState)($.g.GUT_RESET),v=(0,p.f)(f,c);(0,t.useEffect)(()=>{(0,el.f)(s,!0),(async()=>{let e=await (0,D.i)(x);(0,D.z)("Product Viewed",{...(0,D.$)($.g.GUT_RESET),...e?{userData:e}:{}})})()},[]);let b=(0,es.f)({data:n,include:"gut-reset--hero"})?.shift(),w=(0,es.f)({data:n,include:"pdp--engineered"})?.shift(),C=(0,es.f)({data:n,include:"pdp--formulation"})?.shift(),j=(0,es.f)({data:n,include:"gut-reset--gut-disruption"})?.shift(),k=(0,es.f)({data:n,include:"gut-reset-pdp-target-gut-disruptors"})?.shift(),_=(0,es.f)({data:n,include:"gut-reset--sustainability"})?.shift(),S=(0,es.f)({data:n,include:"pdp--curious"})?.shift();return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(ep,{}),(0,i.jsx)(l,{productPrice:m,faqSchema:g,yotpoAverageScore:u,yotpoTotalReviews:h}),(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)(R,{data:b,siteBuy:c,useCartContext:!0,productSkus:[$.g.GUT_RESET],selectedSku:$.g.GUT_RESET,setSelectedSku:y}),(0,i.jsx)(er.f,{height:"200px",children:(0,i.jsx)(ea,{title:"Relief you’ll feel in your gut.",testimonialData:[{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747850635/jmk-e-review_2x.webp",quote:"”I am happy I got this because I didn’t realize how bad I felt until now when I’m feeling good. I’ve ordered the Seed DS-01® probiotic to continue feeling good.”",starRating:5,name:"JMK"},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747850635/maggie-e-review_2x.webp",quote:"“Amazing stuff. Ordered a bulk 6 month after the initial Reset because it made such a huge change to my gut! This stuff is legit and I never want to live without it.”",starRating:5,name:"MAGGIE"},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747850602/bw-e-review_2x.webp",quote:"“I am very surprised of how good I feel after my 14 days. I have been recommending it to all of my friends. The daily treatment was unexpectedly easy, zero issues taking this.”",starRating:5,name:"BW"},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747850635/msdee-e-review_2x.webp",quote:"“Probably the best probiotic I’ve taken. My husband just finished a course of antibiotics for a tooth issue so now he’s resetting with these as well. I’m now on their daily DS-01®.”",starRating:5,name:"MS. DEE"}],hideButton:!0})}),(0,i.jsx)(er.f,{height:"200px",children:(0,i.jsx)(q.f,{data:_})}),(0,i.jsx)(er.f,{height:"200px",children:(0,i.jsx)(B,{disruption:k,data:{sectionGutDisruption:j}})}),(0,i.jsx)(er.f,{height:"200px",children:(0,i.jsx)(P.f,{data:w})}),(0,i.jsx)(er.f,{height:"200px",children:(0,i.jsx)(W.f,{})}),(0,i.jsx)(er.f,{height:"200px",children:(0,i.jsx)(L.f,{formulation:o,data:{sectionFormulation:C,sectionEngineered:w}})}),(0,i.jsx)(er.f,{height:"200px",children:(0,i.jsx)(O.f,{data:S,curiousList:r})})]}),(0,i.jsx)(d.f,{...v,imageSrc:ed.I,buttonEventName:"Gut Reset start now"}),(0,i.jsx)(a.f,{id:"modal-sustainability",type:"drawer",children:(0,i.jsx)(G.f,{})})]})}],717745)}],507322,(e,i,t)=>{let a="/pdp/gut-reset";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(717745)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([a])})}]);

//# debugId=08ece51f-0b36-2396-4be4-68b34bbb72b6
//# sourceMappingURL=38p7nlwon68_v.js.map