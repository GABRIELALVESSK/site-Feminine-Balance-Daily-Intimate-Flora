;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="f9349493-2edc-5bb1-f239-91b8d6082609")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,885639,e=>{var t=e.i(760814),i=e.i(341949),a=e.i(148225);let r=t.U.div.withConfig({displayName:"hero-styled__Hero",componentId:"sc-ea01ed7a-0"})`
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

    @media ${i.o} {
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

    @media ${i.o} {
      padding: 0 var(--spacing-48);
    }
  }

  .title .container h1 {
    ${a.xT};
    display: inline-block;
    font-size: 26px;

    letter-spacing: var(--flag-letter-spacing-1);
    @media ${i.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }

    @media ${i.o} {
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

    @media ${i.g} {
      margin-left: -30px;
    }
  }

  .srp0title .container h1 {
    ${a.xT};
    display: inline-block;
    font-size: 26px;

    letter-spacing: var(--flag-letter-spacing-1);
    @media ${i.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }

    @media ${i.o} {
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

    @media ${i.o} {
      &.lg {
        display: block;
      }

      &.sm {
        display: none;
      }
    }
  }

  .srpHero .srp0media {
    @media ${i.o} {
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

      @media ${i.o} {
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

    @media ${i.o} {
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

    @media ${i.o} {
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
    @media ${i.o} {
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
    @media ${i.o} {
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
`,n=t.U.div.withConfig({displayName:"hero-styled__SmHeroImage",componentId:"sc-ea01ed7a-1"})`
  @media (max-width: 480px) {
    span > img {
      top: -89px !important;
    }
  }
`,o=t.U.div.withConfig({displayName:"hero-styled__Srp0Text",componentId:"sc-ea01ed7a-2"})`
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
`,s=t.U.div.withConfig({displayName:"hero-styled__Srp0Title",componentId:"sc-ea01ed7a-3"})`
  ${a.P0}
  padding-top: var(--spacing-24);
  padding-bottom: var(--spacing-24);
  display: block;
  @media ${i.o} {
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
`;t.U.div.withConfig({displayName:"hero-styled__SchedulePickerContainer",componentId:"sc-ea01ed7a-4"})`
  height: 82px;
  margin: 32px 0px 24px 0px;

  @media (max-width: 480px) {
    margin: 12px 0 8px;
  }
`,t.U.div.withConfig({displayName:"hero-styled__SchedulePickerHeader",componentId:"sc-ea01ed7a-5"})`
  font-weight: 500;
  color: '#1C3A13';
  font-size: 16px;
  line-height: 18px;
  letter-spacing: 4%;
  margin-bottom: 16px;

  @media (max-width: 480px) {
    margin-bottom: 8px;
  }
`,e.s(["_",0,r,"S",0,n,"p",0,o,"i",0,s])},417532,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(849850),r=e.i(852345),n=e.i(760814),o=e.i(487478),s=e.i(41158),l=e.i(401856),d=e.i(341949);let c=n.m`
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
`,g=n.m`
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
`,u=n.m`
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
  `},w=n.m`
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
    ${({$glass:e,$light:t,$outline:i})=>i&&t?y:i?x:e&&t?f:e?h:t?u:g}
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
`,b=(0,n.U)(o.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${c}
  }
`,C=(0,n.U)(o.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${w}
`,k=(0,n.U)((0,o.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${w}
`,_={ease:r.J,duration:r.m},I={width:0,opacity:0,marginLeft:0,marginRight:0,transition:_},j={width:"auto",opacity:1,transition:_},$={hidden:I,visible:{...j,marginLeft:"var(--spacing-4)",transition:_}},N={hidden:I,visible:{...j,marginRight:"var(--spacing-4)",transition:_}},S={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},U=e=>(0,i.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:r,outline:n,size:o={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:d,onClick:c,children:p,animate:m,className:g,type:u="button","aria-label":h,"data-testid":f,"aria-describedby":x,"aria-expanded":y,"aria-pressed":v,"aria-controls":w,"aria-haspopup":_,"aria-busy":I})=>{let j=(0,a.f)(),T={$light:e,$glass:r,$outline:n,$sizeBase:"string"==typeof o?o:o.base,$sizeTablet:"string"==typeof o?void 0:o.tablet,$sizeDesktop:"string"==typeof o?void 0:o.desktop,$animate:m},L=p;if(m){let{leading:e,trailing:a,text:r}=(e=>{let t=i.Children.toArray(e),a=null,r=null,n=[];for(let[e,i]of t.entries())U(i)?0===e?a=i:r=i:n.push(i);return{leading:a,trailing:r,text:n}})(p);L=j?(0,t.jsxs)(t.Fragment,{children:[e,r,a]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(b,{variants:N,children:e}),r,a&&(0,t.jsx)(b,{variants:$,children:a})]})}let P={"aria-label":h,"aria-describedby":x,"aria-expanded":y,"aria-pressed":v,"aria-controls":w,"aria-haspopup":_,"aria-busy":I},z=m&&!j?S:{};return s?(0,t.jsxs)(k,{...T,...z,...P,"data-testid":f,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:g,onClick:c,children:[L,l&&!h&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)(C,{...T,...z,...P,"data-testid":f,type:u,disabled:d,onClick:c,className:g,children:L})}],417532)},468817,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814);let r=a.U.svg.withConfig({displayName:"styles__StarSvg",componentId:"sc-26263758-0"})`
  display: block;
  flex-shrink: 0;

  .star-outline {
    fill: none;
    stroke: var(--outline-primary);
  }

  .star-fill {
    fill: var(--fill-brand);
    stroke: var(--fill-brand);
  }

  .star-half {
    stroke: var(--outline-primary);
  }

  .star-fill-stop {
    stop-color: var(--fill-brand);
  }

  .star-fill-stop-transparent {
    stop-color: var(--fill-brand);
    stop-opacity: 0;
  }
`;e.s(["f",0,({fill:e="empty",...a})=>{let n=(0,i.useId)(),o=`seed-star-half-${n.replace(/:/g,"")}`;return(0,t.jsxs)(r,{$fill:e,width:16,height:16,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0,...a,children:["half"===e&&(0,t.jsx)("defs",{children:(0,t.jsxs)("linearGradient",{id:o,x1:"0",y1:"0",x2:"1",y2:"0",children:[(0,t.jsx)("stop",{offset:"50%",className:"star-fill-stop"}),(0,t.jsx)("stop",{offset:"50%",className:"star-fill-stop-transparent"})]})}),(0,t.jsx)("g",{transform:"translate(1.3333 1.3333)",children:(0,t.jsx)("path",{d:"M7.95801 4.66016L8.10449 5.00684L8.47949 5.03906L11.8076 5.32812L9.29102 7.51074L9.00586 7.75781L9.09082 8.12402L9.8418 11.3682L6.98926 9.64844L6.66699 9.45312L6.34375 9.64844L3.49121 11.3682L4.24219 8.12402L4.32715 7.75781L4.04297 7.51074L1.52441 5.32812L4.85449 5.03906L5.22949 5.00684L5.37598 4.66016L6.66602 1.60449L7.95801 4.66016Z",className:"empty"===e?"star-outline":"half"===e?"star-half":"star-fill",fill:"half"===e?`url(#${o})`:void 0,strokeWidth:1.25,strokeLinejoin:"miter"})})]})}],468817)},395624,399057,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),r=e.i(487478),n=e.i(401856),o=e.i(41158),s=e.i(341949);let l=a.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-e29aa0d5-0"})`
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
`,m=a.U.span.withConfig({displayName:"styles__TitleMask",componentId:"sc-e29aa0d5-4"})`
  display: flex;
  flex: 1;
  min-width: 0;
`,g=(0,a.U)(r.f.span).withConfig({displayName:"styles__TextContainer",componentId:"sc-e29aa0d5-5"})`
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
`,h=(0,a.U)(r.f.span).withConfig({displayName:"styles__Word",componentId:"sc-e29aa0d5-7"})`
  display: inline-block;
  color: var(--text-inverse-primary);
`,f=(0,a.U)(r.f.div).withConfig({displayName:"styles__CTAWrapper",componentId:"sc-e29aa0d5-8"})`
  margin-left: auto;
  flex-shrink: 0;
`,x=(0,a.U)(o.default).withConfig({displayName:"styles__InlineLinkStyled",componentId:"sc-e29aa0d5-9"})`
  display: flex;
  text-decoration: none;
`,y=[0,0,.2,1],v=[.4,0,.2,1],w=[.4,0,1,1],b={visible:{scale:1,opacity:1,x:0,transition:{scale:{duration:.4,ease:y},opacity:{duration:.4,ease:y},x:{duration:.5,delay:.4,ease:v}}},hidden:e=>({scale:.5,opacity:0,x:e,transition:{duration:0}}),exiting:{scale:.5,opacity:0,x:72,transition:{x:{duration:.2,ease:w},opacity:{duration:.15,delay:.1,ease:"linear"},scale:{duration:.15,delay:.1,ease:w}}}},C={visible:e=>({opacity:1,transition:{delayChildren:.72,staggerChildren:e>1?.158/(e-1):0}}),hidden:{opacity:1,transition:{duration:0}},exiting:{opacity:0,transition:{opacity:{duration:.12,ease:"linear"}}}},k={visible:{y:0,transition:{duration:.4,ease:y}},hidden:{y:"100%",transition:{duration:0}},exiting:{y:0,transition:{duration:0}}},_={visible:{opacity:1,x:0,transition:{duration:.558,delay:.72,ease:y}},hidden:{opacity:0,x:18,transition:{duration:0}},exiting:{opacity:0,x:18,transition:{x:{duration:.2,ease:w},opacity:{duration:.15,delay:.1,ease:"linear"}}}},I={visible:{width:"100%",opacity:1,x:0,transition:{opacity:{duration:.4,ease:y},width:{duration:.5,delay:.4,ease:v},x:{duration:0}}},hidden:e=>({width:e,opacity:0,x:0,transition:{duration:0}}),exiting:{width:"100%",opacity:0,x:72,transition:{x:{duration:.2,ease:w},opacity:{duration:.15,delay:.1,ease:"linear"},width:{duration:0}}}};var j=e.i(715367),$=e.i(417532);let N=(0,i.memo)(({text:e,href:a,onCtaClick:r,imageSrc:n,ctaLabel:o="Start Now",ctaDisabled:s=!1,buttonEventName:y})=>{let[v,w]=(0,i.useState)("hidden"),N=(0,i.useRef)(!1),S=(0,i.useRef)(null),U=(0,i.useRef)(null),[T,L]=(0,i.useState)(500),[P,z]=(0,i.useState)(64);(0,i.useEffect)(()=>{let e=()=>{if(!S.current||!U.current)return;let e=S.current.getBoundingClientRect(),t=U.current.getBoundingClientRect(),i=e.width,a=i<480,r=a?52:64;L(i-r/2-(t.left-e.left)-(a?36:48)/2),z(r)};e();let t=new ResizeObserver(e);return S.current&&t.observe(S.current),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{let e=document.documentElement,t=()=>{let t=e.classList.contains("with-scrolled");t?w("visible"):N.current&&w("exiting"),N.current=t};t();let i=new MutationObserver(t);return i.observe(e,{attributeFilter:["class"]}),()=>i.disconnect()},[]);let O=r&&!s?(0,t.jsx)($.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>{y&&(0,j.f)(y,"PDP sticky nav"),r()},light:!0,children:o}):a&&!s?(0,t.jsx)(x,{href:a,prefetch:!1,children:(0,t.jsx)($.f,{size:{base:"sm",tablet:"md",desktop:"md"},onClick:()=>y&&(0,j.f)(y,"PDP sticky nav"),light:!0,children:o})}):(0,t.jsx)($.f,{size:{base:"sm",tablet:"md",desktop:"md"},light:!0,disabled:s,children:o});return(0,t.jsxs)(l,{ref:S,children:[(0,t.jsx)(d,{animate:v,variants:I,initial:"hidden",custom:P,"aria-hidden":"true",onAnimationComplete:e=>{"exiting"===e&&w("hidden")}}),(0,t.jsxs)(c,{ref:U,children:[(0,t.jsx)(p,{src:n,alt:e,animate:v,variants:b,initial:"hidden",custom:T}),(0,t.jsx)(m,{children:(0,t.jsx)(g,{animate:v,variants:C,initial:"hidden",custom:e.split(" ").length,children:e.split(" ").map((e,i)=>(0,t.jsx)(u,{children:(0,t.jsx)(h,{variants:k,children:e})},i))})}),(0,t.jsx)(f,{animate:v,variants:_,initial:"hidden",children:O})]})]})});e.s(["f",0,N],395624);var S=e.i(781971),U=e.i(833874),T=e.i(855938),L=e.i(319197);e.s(["f",0,(e,t,a=!1)=>{let{getProduct:r}=(0,i.useContext)(U.R),{openCart:n}=(0,i.useContext)(T.$),o=r(e),s=(0,L.f)(a),l=t?.fields,d=l?.heading||o?.name||"",c=a?s:o?.availability==="UNAVAILABLE"&&"Preorder Now"||l?.button?.[0]||"Start Now",p=o?.code?`/cart?cart=${o.code}`:S.f.buy,m=a||!o?.code?void 0:()=>n({skus:[o.code]});return{text:d,href:a?void 0:p,onCtaClick:m,ctaLabel:c,ctaDisabled:a&&"Waitlist Joined"===s}}],399057)},546421,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),r=e.i(97984),n=e.i(964717),o=e.i(114307),s=e.i(816416),l=e.i(869436);let d=a.U.div.withConfig({displayName:"accordion__Container",componentId:"sc-e556808e-0"})``,c=a.U.button.withConfig({displayName:"accordion__AccordionItemContainer",componentId:"sc-e556808e-1"})`
  appearance: none;
  cursor: pointer;
  border: 0;
  border-top: 1px solid var(--outline-neutral);
  padding: var(--spacing-16) 0;
  &:last-child {
    border-bottom: 1px solid var(--outline-neutral);
  }
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  background: transparent;
  color: var(--text-primary);
`,p=(0,a.U)(r.Z).withConfig({displayName:"accordion__AccordionItemTitle",componentId:"sc-e556808e-2"})`
  --fw: 500;
`,m=(0,a.U)(r.Z).withConfig({displayName:"accordion__AccordionItemContent",componentId:"sc-e556808e-3"})``,g=a.U.div.withConfig({displayName:"accordion__AccordionTitleContainer",componentId:"sc-e556808e-4"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`,u=a.U.div.withConfig({displayName:"accordion__AccordionTitleInner",componentId:"sc-e556808e-5"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--spacing-8);
`,h=(0,a.U)(o.f).withConfig({displayName:"accordion__AccordionLabel",componentId:"sc-e556808e-6"})`
  width: fit-content;
`,f=a.U.span.withConfig({displayName:"accordion__OpenSidebarButton",componentId:"sc-e556808e-7"})`
  display: inline-flex;
  margin-top: 1rem;
  align-items: center;
  gap: 0.5rem;
  text-decoration: underline;
  font-weight: 500;
  color: var(--fill-brand);
  cursor: pointer;
`,x=({title:e,content:i,expanded:a=!1,onClick:r,showLabel:o=!1,displayContentAsHTML:l,displayTitleAsHTML:d=!1,titleInnerExtraClasses:x="",contentCTA:y=!1,contentCTACallback:v=!1})=>(0,t.jsxs)(c,{"data-is-open":a,onClick:r,children:[(0,t.jsxs)(g,{children:[(0,t.jsxs)(u,{className:`${x}`,children:[d&&(0,t.jsx)(p,{dangerouslySetInnerHTML:(0,s.f)(e)}),!d&&(0,t.jsx)(p,{children:e}),o&&(0,t.jsx)(h,{size:"small",color:"seedgreen",children:"DM-02® Exclusive"})]}),a?(0,t.jsx)(n.f,{name:"minus",size:"md"}):(0,t.jsx)(n.f,{name:"plus",size:"md"})]}),a&&!l&&(0,t.jsx)(m,{children:i}),a&&l&&(0,t.jsx)("div",{dangerouslySetInnerHTML:(0,s.f)(i)}),a&&y&&"function"==typeof v&&(0,t.jsxs)(f,{onClick:e=>{e.stopPropagation(),v()},tabIndex:0,role:"button",children:[y,(0,t.jsx)(n.f,{name:"arrow-right",size:"md"})]})]});e.s(["f",0,({items:e,displayContentAsHTML:a=!1,displayTitleAsHTML:r=!1,initialItem:n=0,titleInnerExtraClasses:o="",contentCTA:s=!1,contentCTACallback:c=!1})=>{let[p,m]=(0,i.useState)(n);return(0,i.useEffect)(()=>{m(n)},[e]),(0,t.jsx)(d,{children:e.map((i,n)=>(0,t.jsx)(x,{expanded:n===p,onClick:()=>(t=>{if(m(t===p?-1:t),e[t]?.accordionEvent){let i=e[t].accordionEvent,a=t===p?"Contract":"Expand";(0,l.z)("Button Clicked",{buttonName:`${a} ${i.buttonName}`,question:i.question,location:i.location||"PDP"})}})(n),displayContentAsHTML:a,displayTitleAsHTML:r,titleInnerExtraClasses:o,contentCTA:s,contentCTACallback:c,...i},n))})}])},652914,e=>{var t=e.i(760814),i=e.i(309675),a=e.i(97984),r=e.i(114307),n=e.i(341949);let o=t.U.div.withConfig({displayName:"product-card.styles__ProductCardContainer",componentId:"sc-aa7e2cd7-0"})`
  display: flex;
  flex-direction: column;
  background-color: var(--fill-secondary);
  border-radius: var(--radius-xl);
  padding: var(--spacing-16);
  gap: var(--spacing-16);

  @media ${n.o} {
    flex-direction: row-reverse;
  }
`,s=t.U.div.withConfig({displayName:"product-card.styles__ProductImageContainer",componentId:"sc-aa7e2cd7-1"})`
  position: relative;
  background: var(--fill-tertiary);
  border-radius: var(--radius-md);

  width: auto;
  height: 325px;

  &.capsule-image {
    display: none;
  }

  @media ${n.o} {
    width: 418px;
    height: 418px;

    &.capsule-image {
      display: flex;
    }
  }
`,l=(0,t.U)(r.f).withConfig({displayName:"product-card.styles__ProductCardLabel",componentId:"sc-aa7e2cd7-2"})`
  position: absolute;
  top: var(--spacing-8);
  left: var(--spacing-8);
  width: max-content;
`,d=(0,t.U)(i.default).withConfig({displayName:"product-card.styles__ProductImage",componentId:"sc-aa7e2cd7-3"})`
  border-radius: var(--radius-md);
  object-fit: contain;
  margin: auto;
`,c=t.U.div.withConfig({displayName:"product-card.styles__ContentContainer",componentId:"sc-aa7e2cd7-4"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);

  @media ${n.o} {
    flex: 1 0 0;
    margin: auto;
    padding: 0 var(--spacing-16);
    min-width: 344px;
  }
`,p=t.U.div.withConfig({displayName:"product-card.styles__ProductInfoContainer",componentId:"sc-aa7e2cd7-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
`,m=t.U.div.withConfig({displayName:"product-card.styles__ProductHeaderContainer",componentId:"sc-aa7e2cd7-6"})`
  display: flex;
  gap: var(--spacing-8);
  align-items: center;

  @media ${n.o} {
    flex-direction: column;
    align-items: flex-start;
  }
`,g=t.U.div.withConfig({displayName:"product-card.styles__ProductPriceContainer",componentId:"sc-aa7e2cd7-7"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);

  & > span {
    width: fit-content;
  }
`,u=t.U.div.withConfig({displayName:"product-card.styles__PriceDetailsContainer",componentId:"sc-aa7e2cd7-8"})`
  display: flex;
  gap: 4px;
`,h=(0,t.U)(a.K).withConfig({displayName:"product-card.styles__CrossedOutPrice",componentId:"sc-aa7e2cd7-9"})`
  color: var(--text-disabled);
  text-decoration: line-through;
`,f=t.U.div.withConfig({displayName:"product-card.styles__ActionContainer",componentId:"sc-aa7e2cd7-10"})`
  display: flex;
  gap: var(--spacing-32);
  padding-right: var(--spacing-24);

  @media ${n.o} {
    gap: var(--spacing-24);
    padding-right: 0;
  }
  > a {
    flex-grow: 1;

    @media ${n.o} {
      flex-grow: 0;
      width: 200px;
    }
  }
`,x=(0,t.U)(a.P).withConfig({displayName:"product-card.styles__LearnMore",componentId:"sc-aa7e2cd7-11"})`
  font-size: var(--spacing-16);
  text-decoration: underline;
  align-self: center;
  text-underline-offset: var(--spacing-8);
  cursor: pointer;
`;t.U.h2.withConfig({displayName:"product-card.styles__ProductName",componentId:"sc-aa7e2cd7-12"})``,e.s(["E",0,f,"y",0,c,"K",0,h,"m",0,x,"Y",0,u,"s",0,o,"j",0,l,"S",0,m,"W",0,d,"D",0,s,"N",0,p,"U",0,g])},835690,e=>{var t=e.i(191788),i=e.i(833874),a=e.i(74706),r=e.i(312895),n=e.i(690622),o=e.i(820874);let s=[r.g.DAILY_SYNBIOTIC,r.g.DAILY_SYNBIOTIC_3MO,r.g.DAILY_SYNBIOTIC_6MO],l={perLine:0,perYear:0};e.s(["g",0,l,"X",0,(e,t,i,a)=>{if(!t||!s.includes(t))return l;let r=((0,n.u)(t)??1)*i,o=Math.max(0,Math.round((e*r-a)*100)/100);return o?{perLine:o,perYear:o/r*12}:l},"F",0,e=>{let{experimentFlags:n}=(0,a.X)(),{getProduct:s,currencyCode:l}=(0,t.useContext)(i.R),d=s(r.g.DAILY_SYNBIOTIC_ONE_TIME),c=parseFloat((0,o.f)(d)??""),p=d?.shopifyData?.id&&c>0?c:null;return n[a.l.Ds01OtpToggleBuybox]&&l===e&&p?{isActive:!0,oneTimePrice:p}:{isActive:!1,oneTimePrice:p}}])},860267,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),r=e.i(341949),n=e.i(114168),o=e.i(190431);let s=a.U.div.withConfig({displayName:"parallax-background__ParallaxWrapper",componentId:"sc-36d9f0a8-0"})`
  position: absolute;
  inset: 0;
`,l=a.U.img.withConfig({displayName:"parallax-background__ParallaxImage",componentId:"sc-36d9f0a8-1"})`
  display: block;
  position: absolute;
  inset: 0;
  transform: scale(1.2);
  width: 100%;
  height: 100%;
  z-index: -1;
  object-fit: cover;
  object-position: 50% var(--parallax-scroll-offset);
  transition: object-position 0.05s;
`;function d({mediaItem:e}){let{ref:a,inView:r,entry:c}=(0,n.E)({}),p=(0,o.f)({mediaItem:e});(0,i.useEffect)(()=>(window.removeEventListener("scroll",m),r&&window.addEventListener("scroll",m,{passive:!0}),()=>window.removeEventListener("scroll",m)),[r]);let m=()=>{if(c){let e=document.documentElement.clientHeight/2,t=p.entry.target.getBoundingClientRect(),i=t.height/2+t.top;p.entry.target.style.setProperty("--parallax-scroll-offset",`${Math.max(-100,Math.min(0!==e?(e-i)*65/e:100,100))/2+50}%`)}};return(0,t.jsx)(s,{ref:a,children:(0,t.jsx)(l,{ref:p.ref,src:p.src,alt:e.alt,style:{"--parallax-scroll-offset":"50%",...p.blurStyles}})})}var c=e.i(312895);let p=a.U.div.withConfig({displayName:"product-compare__CompareWrapper",componentId:"sc-ed2ca2f5-0"})`
  position: relative;
  padding: 3.5rem 0rem 1.5rem;
  overflow: hidden;

  @media ${r.o} {
    padding: 5rem 3.5rem;
  }

  * {
    color: var(--text-inverse-primary);
  }
`,m=a.U.div.withConfig({displayName:"product-compare__CompareContents",componentId:"sc-ed2ca2f5-1"})`
  margin: auto;
  max-width: 90rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;

  @media (${r.P}) {
    flex-direction: row;
    justify-content: center;
  }
`,g=a.U.table.withConfig({displayName:"product-compare__CompareChart",componentId:"sc-ed2ca2f5-2"})`
  position: relative;
  margin: 0 1rem;
  flex-grow: 1;
  border-radius: 2rem;
  padding: 1.5rem 2rem;
  border: 1px solid var(--outline-light-20);
  min-width: 45rem;
  width: calc(100% - 2rem);
  background: var(--color-primary-snow-white-10);
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  align-items: center;

  ${({$isSynWk:e})=>e&&`
    padding-left: 1rem;
    padding-right: 1rem;
    min-width: unset;
  `}

  @media ${r.o} {
    margin: 0;
    width: fit-content;
    min-width: 51rem;
  }
`,u=a.U.div.withConfig({displayName:"product-compare__CompareChartScrollWrapper",componentId:"sc-ed2ca2f5-3"})`
  padding-bottom: 2rem;
  overflow: auto;

  &::-webkit-scrollbar {
    width: 0.5rem;
    height: 0.5rem;
  }

  &::-webkit-scrollbar-track {
    border: 0;
    margin-left: calc(100vw - 5rem);
    margin-right: 2rem;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
    background-color: var(--fill-primary);
  }

  &::-webkit-scrollbar-track-piece {
    border-radius: 4px;
    width: 1rem;
    background: var(--outline-light-20);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }
`,h=a.U.th.withConfig({displayName:"product-compare__CompareChartColumnTitle",componentId:"sc-ed2ca2f5-4"})`
  padding: 0 1rem;
  width: 10.5rem;
  min-width: 10.5rem;
  text-align: center;
  font-weight: 350;

  ${({$isSynWk:e})=>e&&`
    width: 5rem;
    min-width: 5rem;
  `}

  @media ${r.o} {
    width: 10.5rem;
    min-width: 10.5rem;
  }
`,f=(0,a.U)(h).withConfig({displayName:"product-compare__CompareChartColumnTitleHighlighted",componentId:"sc-ed2ca2f5-5"})`
  padding: 0;
  width: 6.25rem;
  min-width: 6.25rem;

  ${({$isSynWk:e})=>e&&`
    width: 5rem;
    min-width: 5rem;
  `}

  span {
    border-radius: 440.009px;
    border: 1.32px solid var(--outline-light);
    padding: 6px;
    font-size: 14.08px;
    font-style: normal;
    font-weight: 350;
    line-height: 100%; /* 14.08px */
    letter-spacing: -0.282px;
  }

  &::before {
    content: '';
    display: block;
    position: absolute;
    top: 1.5rem;
    bottom: 1.5rem;
    border-radius: 1rem;
    width: 6.25rem;
    background-color: var(--products-dm-02-primary);
    opacity: 0.25;
    z-index: -1;

    ${({$isSynWk:e})=>e&&`
      width: 5rem;
      min-width: 5rem;
    `}
  }

  @media ${r.o} {
    &::before {
      top: 1rem;
      width: 6.25rem;

      ${({$isSynWk:e})=>e&&`
        width: 7rem;
      `}
    }
  }
`,x=a.U.h2.withConfig({displayName:"product-compare__CompareTitle",componentId:"sc-ed2ca2f5-6"})`
  margin: 0 1rem;
  font-size: 2rem;
  font-weight: 350;
  line-height: 110%;
  letter-spacing: -0.64px;

  @media ${r.o} {
    max-width: 19rem;
    margin: 0;
    font-size: 3rem;
    letter-spacing: -0.96px;
  }
`,y=a.U.th.withConfig({displayName:"product-compare__CompareChartTitle",componentId:"sc-ed2ca2f5-7"})`
  padding: 1.5rem 0;
  width: 15.625rem;
  text-align: left;
  font-weight: 350;

  ${({$isSynWk:e})=>e&&`
    padding: 0.5rem 0;
    padding-right: 0.25rem;
  `}

  @media ${r.o} {
    padding: 1.5rem 0;
    width: 20rem;
  }
`,v=a.U.div.withConfig({displayName:"product-compare__CompareChartDot",componentId:"sc-ed2ca2f5-8"})`
  margin: auto;
  display: flex;
  align-items: center;
  justify-items: center;

  &::before {
    content: '';
    margin: auto;
    border-radius: 100%;
    border: 1.5px solid var(--outline-light);
    width: 1rem;
    height: 1rem;
  }

  &.checked::before {
    background-color: var(--fill-primary);
  }
`,w=a.U.div.withConfig({displayName:"product-compare__ChartItemText",componentId:"sc-ed2ca2f5-9"})`
  margin: auto;
  display: block;
  max-width: 140px;
  padding: 0 0.25rem;
  text-align: center;
  font-size: 14px;
  line-height: 19.6px;
  color: var(--text-inverse-primary);

  ${({$isSynWk:e})=>e&&`
    width: 116px;
  `}
`;e.s(["f",0,({productSku:e=!1,compare:a,productInfo:r})=>{if(!a)return null;let n=!!a.competitorTwoTitle;return(0,t.jsxs)(p,{children:[(0,t.jsx)(d,{mediaItem:a.backgroundImage}),(0,t.jsxs)(m,{children:[(0,t.jsxs)(x,{children:["How ",r.shortTitle," Compares:"]}),(0,t.jsx)(u,{children:(0,t.jsx)(g,{$isSynWk:e===c.g.DAILY_SYNBIOTIC,children:(0,t.jsxs)("tbody",{children:[(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{}),(0,t.jsx)(f,{$isSynWk:e===c.g.DAILY_SYNBIOTIC,children:(0,t.jsx)("span",{children:a.productColumnTitle})}),(0,t.jsx)(h,{$isSynWk:e===c.g.DAILY_SYNBIOTIC,children:a.competitorOneTitle}),n&&(0,t.jsx)(h,{children:a.competitorTwoTitle})]}),a.rows.map(a=>(0,t.jsx)(i.default.Fragment,{children:(0,t.jsxs)("tr",{children:[(0,t.jsx)(y,{$isSynWk:e===c.g.DAILY_SYNBIOTIC,children:a.label}),(0,t.jsx)("td",{children:(0,t.jsx)(v,{className:"checked","aria-label":"true"})}),(0,t.jsxs)("td",{children:[!a.competitorOneText&&(0,t.jsx)(v,{className:a.competitorOneChecked?"checked":"","aria-label":a.competitorOneChecked?"true":"false"}),!!a.competitorOneText&&(0,t.jsx)(w,{$isSynWk:e===c.g.DAILY_SYNBIOTIC,children:a.competitorOneText})]}),n&&(0,t.jsxs)("td",{children:[!a.competitorTwoText&&(0,t.jsx)(v,{className:a.competitorTwoChecked?"checked":"","aria-label":a.competitorTwoChecked?"true":"false"}),!!a.competitorTwoText&&(0,t.jsx)(w,{children:a.competitorTwoText})]})]})},a._key))]})})})]})]})}],860267)},222433,e=>{var t=e.i(391398);e.s(["f",0,({src:e,backupSrc:i})=>{let a=`
    <video autoplay muted loop playsInline>
      ${e?`<source src="${e}" />`:""}
      ${i?`<source src="${i}" />`:""}
    </video>`;return(0,t.jsx)("span",{dangerouslySetInnerHTML:{__html:a}})}])},104656,661050,85466,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(194182);e.s(["f",0,()=>{let[e,r]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{window.yotpoWidgetsContainer?.initWidgets?window.yotpoWidgetsContainer.initWidgets():console.error("Yotpo initWidgets function is not available.")},[e]),(0,t.jsx)(a.default,{src:"https://cdn-widgetsrepository.yotpo.com/v1/loader/I5vctx6yH9n267T2wEgqpuZ5Tc5puxMtGcu8gwna",async:!0,onReady:()=>{r(!0)}})}],104656);var r=e.i(869436),n=e.i(760814),o=e.i(341949);let s=n.U.div.withConfig({displayName:"reviews-display__StyledReviewSection",componentId:"sc-79c3de11-0"})`
  max-width: 100vw;
  background-color: #f9f9f9;
  padding-top: 48px;
  padding-bottom: 24px;
  overflow: hidden;

  @media ${o.g} {
    padding-top: 24px;
  }
`;e.s(["f",0,({product:e,url:a,imageUrl:n,price:o})=>{let l=(0,i.useRef)(null),d=e=>{let t=e.target,i="";"searchInput"===t.id?i="filter":t.classList.contains("yotpo-dropdown-option")?i="sort":t.classList.contains("yotpo-reviews-pagination-item")&&(i="Page Click"),""!==i&&(0,r.z)("Button Clicked",{buttonName:i})};return(0,i.useEffect)(()=>{let e=l.current;return e&&e.addEventListener("click",d,!0),()=>{e&&e.removeEventListener("click",d)}},[l]),(0,i.useEffect)(()=>{if(l.current){let e=new IntersectionObserver(t=>{t[0].isIntersecting&&((0,r.z)("Reviews Widget Viewed"),e.unobserve(t[0].target))},{threshold:.1});return e.observe(l.current),()=>{e.disconnect()}}},[l]),(0,t.jsx)(s,{id:"reviews-section",children:(0,t.jsx)("div",{ref:l,className:"yotpo-widget-instance yotpo yotpo-main-widget","data-yotpo-instance-id":"814526".toString(),"data-yotpo-product-id":e.productSku,"data-yotpo-name":e.name,"data-yotpo-url":a,"data-yotpo-image-url":n,"data-yotpo-price":o||e.price,"data-yotpo-currency":e.currency,"data-yotpo-description":e.description})})}],661050);let l=n.U.div.withConfig({displayName:"yotpo-llm-schema__StyledVisuallyHidden",componentId:"sc-cf37619d-0"})`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
`;e.s(["f",0,({html:e})=>{let[a,r]=(0,i.useState)(!1);return((0,i.useEffect)(()=>r(!0),[]),!e||a)?null:(0,t.jsx)(l,{dangerouslySetInnerHTML:{__html:e}})}],85466)},720291,e=>{var t=e.i(760814);let i=t.m`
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
`;e.s(["f",0,i])},433540,e=>{var t=e.i(191788),i=e.i(869436),a=e.i(596639);e.s(["f",0,({products:e,sku:r})=>{let{userState:n}=(0,t.useContext)(a.q),[o,s]=(0,t.useState)(r),l=e.find(e=>e.code===r)||{};return(0,t.useEffect)(()=>{l?.code&&(async()=>{let e=await (0,i.i)(n);(0,i.z)("Product Viewed",{...(0,i.$)(l),...e?{userData:e}:{}})})()},[]),{selectedSku:o,setSelectedSku:s,product:l}}])},319197,944645,e=>{var t=e.i(191788),i=e.i(869436),a=e.i(207203);let r="vsOutOfStockWaitlistSubmitted";e.s(["k",0,r,"S",0,(e,t)=>({label:"Add to Cart",onClick:()=>{(0,i.t)("Add to Cart",window.location.pathname,{product_sku:e}),t(a.U[e]?.buyUrl||`/cart?cart=${encodeURIComponent(e)}`)}}),"H",0,(e,t,i)=>({label:"Learn More",url:a.U[e]?.pdpUrl,onClick:t?()=>{if(i?.isLoading)return;i?.setIsLoading&&i.setIsLoading(!0);let r=a.U[e]?.pdpUrl;r?t.push(r):i?.setIsLoading&&i.setIsLoading(!1)}:void 0})],944645);let n=()=>{try{return JSON.parse(localStorage.getItem("digioh_json")||"{}")?.[r]?"Waitlist Joined":"Join the Waitlist"}catch{return"Join the Waitlist"}};e.s(["f",0,e=>{let[i,a]=(0,t.useState)(n);return(0,t.useEffect)(()=>{if(!e||!window.localStorage)return;let t=setInterval(()=>{a(e=>{let t=n();return t!==e?t:e})},300);return()=>clearInterval(t)},[e]),i}],319197)},800119,e=>{let t=e=>{if(null==e||""===e)return null;let t="number"==typeof e?e:Number(e);return Number.isFinite(t)?t:null};e.s(["f",0,(e,i)=>{let a=t(e),r=t(i);return null===a||null===r||r<=0||a<=0?null:{"@type":"AggregateRating",ratingValue:String(a),reviewCount:String(r),bestRating:"5",worstRating:"1"}}])},740098,127498,e=>{var t=e.i(115669);let i=e=>{let t=e?e.recurringCycleLimit:null;return t&&t>1?t:null};e.s(["t",0,(e,t)=>e&&t?.code?.toUpperCase()===e.toUpperCase()?i(t):null,"G",0,i],127498);var a=e.i(546868),r=e.i(963738);let n=(e,t)=>{let a=i(t);return a?`${e} off your first ${a} months`:`${e} off with ${t.code.toUpperCase()}`},o=(e,i)=>{if(!e)return null;let r=e.value?.percentage;if(r)return`${Math.round(100*r)}%`;let n=(0,a.f)(e.value?.amount?.amount,i);return n?(0,t.o)(parseFloat(n),i):null};e.s(["f",0,(e,i,o)=>{if(!e)return{price:i};let s=e.value?.percentage;if(s)return{price:Number((0,r.y)(i,s)),discountTag:n(`${Math.round(100*s)}%`,e)};let l=(0,a.f)(e.value?.amount?.amount,o);if(l){let a=parseFloat(l);return{price:Math.max(0,i-a),discountTag:n((0,t.o)(a,o),e)}}return{price:i}},"X",0,o,"Y",0,(e,t)=>{let i=o(e,t);return i?`Save ${i}`:null}],740098)},109587,e=>{var t=e.i(391398);e.s(["f",0,function({pageTitle:e,pageDescription:i,canonicalUrl:a,imageUrl:r,ogImageAlt:n,ogImageWidth:o=2400,ogImageHeight:s=1260}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("meta",{name:"description",content:i},"desc"),(0,t.jsx)("link",{rel:"canonical",href:a},"canonical"),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"},"og:locale"),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"},"og:site_name"),(0,t.jsx)("meta",{property:"og:title",content:e},"og:title"),(0,t.jsx)("meta",{property:"og:description",content:i},"og:desc"),(0,t.jsx)("meta",{property:"og:url",content:a},"og:url"),(0,t.jsx)("meta",{property:"og:type",content:"website"},"og:type"),(0,t.jsx)("meta",{property:"og:image",content:r},"og:image"),(0,t.jsx)("meta",{property:"og:image:type",content:"image/png"},"og:image:type"),(0,t.jsx)("meta",{property:"og:image:width",content:`${o}`},"og:image:width"),(0,t.jsx)("meta",{property:"og:image:height",content:`${s}`},"og:image:height"),(0,t.jsx)("meta",{property:"og:image:alt",content:n||e},"og:image:alt"),(0,t.jsx)("meta",{name:"twitter:title",content:e},"twitter:title"),(0,t.jsx)("meta",{name:"twitter:description",content:i},"twitter:desc"),(0,t.jsx)("meta",{name:"twitter:url",content:a},"twitter:url"),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"},"twitter:card"),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"},"twitter:site"),(0,t.jsx)("meta",{name:"twitter:image",content:r},"twitter:image"),(0,t.jsx)("meta",{name:"twitter:image:alt",content:n||e},"twitter:image:alt")]})}])},546868,e=>{e.s(["f",0,(e,t)=>"USD"===t?e:null])},572905,e=>{var t={0:8203,1:8204,2:8205,3:8290,4:8291,5:8288,6:65279,7:8289,8:119155,9:119156,a:119157,b:119158,c:119159,d:119160,e:119161,f:119162},i={0:8203,1:8204,2:8205,3:65279},a={0:String.fromCodePoint(i[0]),1:String.fromCodePoint(i[1]),2:String.fromCodePoint(i[2]),3:String.fromCodePoint(i[3])},r=[,,,,].fill(String.fromCodePoint(i[0])).join(""),n=Object.fromEntries(Object.entries(a).map(e=>[e[1],+e[0]])),o=Object.fromEntries(Object.entries(t).map(e=>e.reverse())),s=`${Object.values(t).map(e=>`\\u{${e.toString(16)}}`).join("")}`,l=RegExp(`[${s}]{4,}`,"gu");function d(e){var t;return{cleaned:e.replace(l,""),encoded:(null==(t=e.match(l))?void 0:t[0])||""}}e.s(["Y",0,l,"O",0,function(e){return e&&JSON.parse(d(JSON.stringify(e)).cleaned)},"K",0,function(e){let t=e.match(l);if(t)return function(e,t=!1){let i=Array.from(e),a=1/0,s=-1;for(let e=0;e<i.length;++e)i[e]===r[0]&&i[e+1]===r[1]&&i[e+2]===r[2]&&i[e+3]===r[3]&&(a=Math.min(a,e),s=Math.max(s,e));if(-1===s)return function(e,t){var i;let a=[];for(let t=.5*e.length;t--;){let i=`${o[e[2*t].codePointAt(0)]}${o[e[2*t+1].codePointAt(0)]}`;a.unshift(String.fromCharCode(parseInt(i,16)))}let r=[],n=[a.join("")],s=10;for(;n.length;){let e=n.shift();try{if(r.push(JSON.parse(e)),t)break}catch(a){if(!s--)throw a;let t=+(null==(i=a.message.match(/\sposition\s(\d+)$/))?void 0:i[1]);if(!t)throw a;n.unshift(e.substring(0,t),e.substring(t))}}return r}(i,t);for(let e=a;e<=s;++e)if(!((i.length-e)%4))try{let a=i.slice(e+4),r=new Uint8Array(a.length/4);for(let e=0;e<r.length;e++)r[e]=n[a[4*e]]<<6|n[a[4*e+1]]<<4|n[a[4*e+2]]<<2|n[a[4*e+3]];let o=new TextDecoder().decode(r);if(t){let e=o.indexOf("\0");return -1===e&&(e=o.length),[JSON.parse(o.slice(0,e))]}return o.split("\0").filter(Boolean).map(e=>JSON.parse(e))}catch{}return[]}(t[0],!0)[0]},"y",0,d])},628085,e=>{var t=e.i(391398),i=e.i(958678),a=e.i(109587),r=e.i(800119);e.s(["default",0,function({productName:e,productImages:n,productDescription:o,productSku:s,productGtin:l,canonicalUrl:d,productPrice:c,salePrice:p,priceValidUntil:m,pageTitle:g,ogImageUrl:u,ogImageAlt:h,enableRecaptcha:f=!1,faqSchema:x,yotpoAverageScore:y,yotpoTotalReviews:v}){let w=function({productName:e,productImages:t,productDescription:i,productSku:a,productGtin:n,canonicalUrl:o,productPrice:s,salePrice:l,priceValidUntil:d,yotpoAverageScore:c,yotpoTotalReviews:p}){let m=(0,r.f)(c,p),g=!!l;return{"@context":"https://schema.org/","@type":"Product",name:e,image:t,description:i,sku:a,...n?{gtin:n}:{},...m?{aggregateRating:m}:{},brand:{"@type":"Brand",name:"Seed"},offers:{"@type":"Offer",url:o,price:g?l:s,priceCurrency:"USD",...g&&d?{priceValidUntil:d}:{},itemCondition:"http://schema.org/NewCondition",availability:"http://schema.org/InStock",acceptedPaymentMethod:[{"@type":"PaymentMethod",name:"Credit Card"},{"@type":"PaymentMethod",name:"PayPal"},{"@type":"PaymentMethod",name:"Apple Pay"},{"@type":"PaymentMethod",name:"Amazon Pay"}],priceSpecification:g?{"@type":"UnitPriceSpecification",priceType:"https://schema.org/StrikethroughPrice",price:s,priceCurrency:"USD"}:{"@type":"UnitPriceSpecification",price:s,priceCurrency:"USD",priceType:"http://schema.org/MSRP"},shippingDetails:{"@type":"OfferShippingDetails",shippingRate:{"@type":"MonetaryAmount",value:"0",currency:"USD"},shippingDestination:{"@type":"DefinedRegion",addressCountry:"US"},deliveryTime:{"@type":"ShippingDeliveryTime",businessDays:{"@type":"OpeningHoursSpecification",dayOfWeek:["http://schema.org/Monday","http://schema.org/Tuesday","http://schema.org/Wednesday","http://schema.org/Thursday","http://schema.org/Friday"]},handlingTime:{"@type":"QuantitativeValue",minValue:"0",maxValue:"1",unitCode:"d"},transitTime:{"@type":"QuantitativeValue",minValue:"3",maxValue:"8",unitCode:"d"}}},hasMerchantReturnPolicy:{"@type":"MerchantReturnPolicy",merchantReturnLink:"https://help.seed.com",description:"30 Day Money-Back Guarantee on First Order without Product Return",merchantReturnDays:"30",returnFees:"0"}}}}({productName:e,productImages:n,productDescription:o,productSku:s,productGtin:l,canonicalUrl:d,productPrice:c,salePrice:p,priceValidUntil:m,yotpoAverageScore:y,yotpoTotalReviews:v});return(0,t.jsxs)(i.default,{children:[(0,t.jsx)("title",{children:g}),(0,a.f)({pageTitle:g,pageDescription:o,canonicalUrl:d,imageUrl:u,ogImageAlt:h}),f&&(0,t.jsx)("script",{src:"https://www.google.com/recaptcha/api.js",async:!0,defer:!0}),(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(w)}}),x&&(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(x)}})]})}])}])})();

//# debugId=f9349493-2edc-5bb1-f239-91b8d6082609
//# sourceMappingURL=0r0uu1coyoxw7.js.map