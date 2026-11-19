;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="5e8a6c8a-2297-5280-36ef-6215a411c9db")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,417532,e=>{var i=e.i(391398),a=e.i(191788),t=e.i(849850),o=e.i(852345),n=e.i(760814),r=e.i(487478),s=e.i(41158),l=e.i(401856),d=e.i(341949);let c=n.m`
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
`,v=n.m`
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
`,x={sm:n.m`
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
    ${({$glass:e,$light:i,$outline:a})=>a&&i?y:a?v:e&&i?f:e?h:i?g:u}
  }

  ${({$sizeBase:e})=>x[e]}

  ${({$sizeTablet:e})=>e&&n.m`
      @media ${d.t} {
        ${x[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&n.m`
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

  ${({$animate:e})=>e&&n.m`
      gap: 0;
    `}
`,_=(0,n.U)(r.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${c}
  }
`,w=(0,n.U)(r.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${b}
`,C=(0,n.U)((0,r.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${b}
`,j={ease:o.J,duration:o.m},k={width:0,opacity:0,marginLeft:0,marginRight:0,transition:j},I={width:"auto",opacity:1,transition:j},U={hidden:k,visible:{...I,marginLeft:"var(--spacing-4)",transition:j}},N={hidden:k,visible:{...I,marginRight:"var(--spacing-4)",transition:j}},$={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},z=e=>(0,a.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:o,outline:n,size:r={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:d,onClick:c,children:p,animate:m,className:u,type:g="button","aria-label":h,"data-testid":f,"aria-describedby":v,"aria-expanded":y,"aria-pressed":x,"aria-controls":b,"aria-haspopup":j,"aria-busy":k})=>{let I=(0,t.f)(),P={$light:e,$glass:o,$outline:n,$sizeBase:"string"==typeof r?r:r.base,$sizeTablet:"string"==typeof r?void 0:r.tablet,$sizeDesktop:"string"==typeof r?void 0:r.desktop,$animate:m},A=p;if(m){let{leading:e,trailing:t,text:o}=(e=>{let i=a.Children.toArray(e),t=null,o=null,n=[];for(let[e,a]of i.entries())z(a)?0===e?t=a:o=a:n.push(a);return{leading:t,trailing:o,text:n}})(p);A=I?(0,i.jsxs)(i.Fragment,{children:[e,o,t]}):(0,i.jsxs)(i.Fragment,{children:[e&&(0,i.jsx)(_,{variants:N,children:e}),o,t&&(0,i.jsx)(_,{variants:U,children:t})]})}let D={"aria-label":h,"aria-describedby":v,"aria-expanded":y,"aria-pressed":x,"aria-controls":b,"aria-haspopup":j,"aria-busy":k},S=m&&!I?$:{};return s?(0,i.jsxs)(C,{...P,...S,...D,"data-testid":f,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:u,onClick:c,children:[A,l&&!h&&(0,i.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,i.jsx)(w,{...P,...S,...D,"data-testid":f,type:g,disabled:d,onClick:c,className:u,children:A})}],417532)},546421,e=>{var i=e.i(391398),a=e.i(191788),t=e.i(760814),o=e.i(97984),n=e.i(964717),r=e.i(114307),s=e.i(816416),l=e.i(869436);let d=t.U.div.withConfig({displayName:"accordion__Container",componentId:"sc-e556808e-0"})``,c=t.U.button.withConfig({displayName:"accordion__AccordionItemContainer",componentId:"sc-e556808e-1"})`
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
`,p=(0,t.U)(o.Z).withConfig({displayName:"accordion__AccordionItemTitle",componentId:"sc-e556808e-2"})`
  --fw: 500;
`,m=(0,t.U)(o.Z).withConfig({displayName:"accordion__AccordionItemContent",componentId:"sc-e556808e-3"})``,u=t.U.div.withConfig({displayName:"accordion__AccordionTitleContainer",componentId:"sc-e556808e-4"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`,g=t.U.div.withConfig({displayName:"accordion__AccordionTitleInner",componentId:"sc-e556808e-5"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--spacing-8);
`,h=(0,t.U)(r.f).withConfig({displayName:"accordion__AccordionLabel",componentId:"sc-e556808e-6"})`
  width: fit-content;
`,f=t.U.span.withConfig({displayName:"accordion__OpenSidebarButton",componentId:"sc-e556808e-7"})`
  display: inline-flex;
  margin-top: 1rem;
  align-items: center;
  gap: 0.5rem;
  text-decoration: underline;
  font-weight: 500;
  color: var(--fill-brand);
  cursor: pointer;
`,v=({title:e,content:a,expanded:t=!1,onClick:o,showLabel:r=!1,displayContentAsHTML:l,displayTitleAsHTML:d=!1,titleInnerExtraClasses:v="",contentCTA:y=!1,contentCTACallback:x=!1})=>(0,i.jsxs)(c,{"data-is-open":t,onClick:o,children:[(0,i.jsxs)(u,{children:[(0,i.jsxs)(g,{className:`${v}`,children:[d&&(0,i.jsx)(p,{dangerouslySetInnerHTML:(0,s.f)(e)}),!d&&(0,i.jsx)(p,{children:e}),r&&(0,i.jsx)(h,{size:"small",color:"seedgreen",children:"DM-02® Exclusive"})]}),t?(0,i.jsx)(n.f,{name:"minus",size:"md"}):(0,i.jsx)(n.f,{name:"plus",size:"md"})]}),t&&!l&&(0,i.jsx)(m,{children:a}),t&&l&&(0,i.jsx)("div",{dangerouslySetInnerHTML:(0,s.f)(a)}),t&&y&&"function"==typeof x&&(0,i.jsxs)(f,{onClick:e=>{e.stopPropagation(),x()},tabIndex:0,role:"button",children:[y,(0,i.jsx)(n.f,{name:"arrow-right",size:"md"})]})]});e.s(["f",0,({items:e,displayContentAsHTML:t=!1,displayTitleAsHTML:o=!1,initialItem:n=0,titleInnerExtraClasses:r="",contentCTA:s=!1,contentCTACallback:c=!1})=>{let[p,m]=(0,a.useState)(n);return(0,a.useEffect)(()=>{m(n)},[e]),(0,i.jsx)(d,{children:e.map((a,n)=>(0,i.jsx)(v,{expanded:n===p,onClick:()=>(i=>{if(m(i===p?-1:i),e[i]?.accordionEvent){let a=e[i].accordionEvent,t=i===p?"Contract":"Expand";(0,l.z)("Button Clicked",{buttonName:`${t} ${a.buttonName}`,question:a.question,location:a.location||"PDP"})}})(n),displayContentAsHTML:t,displayTitleAsHTML:o,titleInnerExtraClasses:r,contentCTA:s,contentCTACallback:c,...a},n))})}])},652914,e=>{var i=e.i(760814),a=e.i(309675),t=e.i(97984),o=e.i(114307),n=e.i(341949);let r=i.U.div.withConfig({displayName:"product-card.styles__ProductCardContainer",componentId:"sc-aa7e2cd7-0"})`
  display: flex;
  flex-direction: column;
  background-color: var(--fill-secondary);
  border-radius: var(--radius-xl);
  padding: var(--spacing-16);
  gap: var(--spacing-16);

  @media ${n.o} {
    flex-direction: row-reverse;
  }
`,s=i.U.div.withConfig({displayName:"product-card.styles__ProductImageContainer",componentId:"sc-aa7e2cd7-1"})`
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
`,l=(0,i.U)(o.f).withConfig({displayName:"product-card.styles__ProductCardLabel",componentId:"sc-aa7e2cd7-2"})`
  position: absolute;
  top: var(--spacing-8);
  left: var(--spacing-8);
  width: max-content;
`,d=(0,i.U)(a.default).withConfig({displayName:"product-card.styles__ProductImage",componentId:"sc-aa7e2cd7-3"})`
  border-radius: var(--radius-md);
  object-fit: contain;
  margin: auto;
`,c=i.U.div.withConfig({displayName:"product-card.styles__ContentContainer",componentId:"sc-aa7e2cd7-4"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);

  @media ${n.o} {
    flex: 1 0 0;
    margin: auto;
    padding: 0 var(--spacing-16);
    min-width: 344px;
  }
`,p=i.U.div.withConfig({displayName:"product-card.styles__ProductInfoContainer",componentId:"sc-aa7e2cd7-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
`,m=i.U.div.withConfig({displayName:"product-card.styles__ProductHeaderContainer",componentId:"sc-aa7e2cd7-6"})`
  display: flex;
  gap: var(--spacing-8);
  align-items: center;

  @media ${n.o} {
    flex-direction: column;
    align-items: flex-start;
  }
`,u=i.U.div.withConfig({displayName:"product-card.styles__ProductPriceContainer",componentId:"sc-aa7e2cd7-7"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);

  & > span {
    width: fit-content;
  }
`,g=i.U.div.withConfig({displayName:"product-card.styles__PriceDetailsContainer",componentId:"sc-aa7e2cd7-8"})`
  display: flex;
  gap: 4px;
`,h=(0,i.U)(t.K).withConfig({displayName:"product-card.styles__CrossedOutPrice",componentId:"sc-aa7e2cd7-9"})`
  color: var(--text-disabled);
  text-decoration: line-through;
`,f=i.U.div.withConfig({displayName:"product-card.styles__ActionContainer",componentId:"sc-aa7e2cd7-10"})`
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
`,v=(0,i.U)(t.P).withConfig({displayName:"product-card.styles__LearnMore",componentId:"sc-aa7e2cd7-11"})`
  font-size: var(--spacing-16);
  text-decoration: underline;
  align-self: center;
  text-underline-offset: var(--spacing-8);
  cursor: pointer;
`;i.U.h2.withConfig({displayName:"product-card.styles__ProductName",componentId:"sc-aa7e2cd7-12"})``,e.s(["E",0,f,"y",0,c,"K",0,h,"m",0,v,"Y",0,g,"s",0,r,"j",0,l,"S",0,m,"W",0,d,"D",0,s,"N",0,p,"U",0,u])},350216,4187,530080,46163,61364,e=>{var i=e.i(391398),a=e.i(191788),t=e.i(869436),o=e.i(855938),n=e.i(833874),r=e.i(115669),s=e.i(546868),l=e.i(652914),d=e.i(97984),c=e.i(285003),p=e.i(667758),m=e.i(114307);let u=({marginRight:e,overflow:a})=>(0,i.jsx)("svg",{width:"20",height:"10",viewBox:"0 0 20 10",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:{marginRight:e,overflow:a},children:(0,i.jsx)("path",{d:"M4.85996 9.72C2.17196 9.72 -4.48972e-05 7.548 -4.48972e-05 4.86C-4.48972e-05 2.172 2.17196 -3.09944e-06 4.85996 -3.09944e-06V9.72ZM13.9792 9.72C12.8992 9.72 11.9032 9.372 11.0992 8.784C10.5592 8.376 10.2952 7.992 9.69521 7.992C9.09521 7.992 8.83121 8.376 8.29121 8.772C7.48721 9.372 6.49121 9.72 5.41121 9.72H4.83521V-3.09944e-06H5.41121C6.49121 -3.09944e-06 7.48721 0.347997 8.29121 0.935997C8.83121 1.344 9.09521 1.728 9.69521 1.728C10.2952 1.728 10.5592 1.344 11.0992 0.947997C11.9032 0.347997 12.8992 -3.09944e-06 13.9792 -3.09944e-06H14.5552V9.72H13.9792ZM14.526 -3.09944e-06C17.214 -3.09944e-06 19.386 2.172 19.386 4.86C19.386 7.548 17.214 9.72 14.526 9.72V-3.09944e-",fill:"#1C3A13"})});var g=e.i(760814),h=e.i(366998);let f=g.U.div.withConfig({displayName:"product-card__ViacapMarker",componentId:"sc-51d28043-0"})`
  width: var(--spacing-8);
  height: var(--spacing-8);
  background: var(--fill-brand);
  border-radius: var(--spacing-8);
`,v=g.U.div.withConfig({displayName:"product-card__ViacapContainer",componentId:"sc-51d28043-1"})`
  display: flex;
  align-items: center;
  gap: 6px;
  position: absolute;
  top: var(--spacing-16);
  left: var(--spacing-16);
`,y=g.U.span.withConfig({displayName:"product-card__ViacapText",componentId:"sc-51d28043-2"})`
  font-family: var(--ff-sans-mono, ${h.f.mono});
  font-size: 12px;
  font-weight: 400;
  line-height: 110%;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: var(--fill-brand);
`;e.s(["f",0,({productName:e,productSku:g,productDescription:h,productAlphaCode:x,productAlphaCodeTrademark:b,productAlphaCodeRegistered:_,productImageUrl:w,price:C,salePrice:j,showNewPill:k=!1,showDiscountGlob:I=!1,newPillColor:U,showDiscountPill:N=!1,discountText:$,learnMoreAction:z,showCapsuleImage:P,capsuleImageUrl:A,isMember:D=!1,couponInfo:S,showCapsulePill:T=!1})=>{let{openCart:q}=(0,a.useContext)(o.$),{currencyCode:M,getFormattedProductPrice:E}=(0,a.useContext)(n.R),F=(0,s.f)(j,M),R=D?S||"MEMBER25":"";return(0,i.jsxs)(l.s,{id:g,children:[(0,i.jsxs)(l.D,{className:"capsule-image",children:[T&&(0,i.jsxs)(v,{children:[(0,i.jsx)(f,{}),(0,i.jsx)(y,{children:"VIACAP® Technology"})]}),P&&(0,i.jsx)(l.W,{src:A,alt:`${e} capsule`,className:"capsule-image",fill:!0})]}),(0,i.jsxs)(l.D,{children:[k&&(0,i.jsx)(l.j,{size:"small",color:U||"snowwhite",children:"New"}),(0,i.jsx)(l.W,{src:w,alt:e,fill:!0,className:"product-image"})]}),(0,i.jsxs)(l.y,{children:[(0,i.jsxs)(l.N,{children:[(0,i.jsxs)(l.S,{children:[x&&(0,i.jsx)(p.f,{trademark:b,registered:_,size:"sm",children:x}),(0,i.jsx)(d._,{children:e})]}),(0,i.jsx)(d.Z,{children:h})]}),(0,i.jsxs)(l.U,{children:[N&&I&&(0,i.jsxs)(m.f,{size:"small",color:"seedgreen",padding:"0px 8px",children:[(0,i.jsx)("span",{style:{marginRight:"4px"},children:(0,i.jsx)(u,{})}),$]})," ",N&&!I&&(0,i.jsx)(m.f,{size:"small",color:"seedgreen",children:$}),(0,i.jsx)(l.Y,{children:F?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(d.K,{children:(0,r.i)(F,M)}),(0,i.jsx)(l.K,{children:(0,r.i)(C,M)})]}):(0,i.jsx)(d.K,{children:"USD"===M?C:E(g)||C})})]}),(0,i.jsxs)(l.E,{children:[(0,i.jsx)(c.f,{color:"seedgreen",size:"large",label:"Add to Cart",onClick:()=>{(0,t.t)("Add to Cart",window.location.pathname,{product_sku:g}),q({skus:[g],promoCode:R||void 0})}}),(0,i.jsx)(l.m,{onClick:z,children:"Learn More"})]})]})]})}],350216);var x=e.i(341949);let b=g.U.div.withConfig({displayName:"product-highlights__HighlightsContainer",componentId:"sc-56e67f9f-0"})`
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);

  @media ${x.t} {
    gap: var(--spacing-32);
  }

  @media ${x.o} {
    gap: var(--spacing-40);
  }
`,_=g.U.div.withConfig({displayName:"product-highlights__FactsContainer",componentId:"sc-56e67f9f-1"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
`,w=g.U.div.withConfig({displayName:"product-highlights__FactContainer",componentId:"sc-56e67f9f-2"})`
  display: flex;
  gap: var(--spacing-24);
`,C=(0,g.U)(d.Z).withConfig({displayName:"product-highlights__FactText",componentId:"sc-56e67f9f-3"})`
  align-self: center;
  --fw: 500;
  @media ${x.t} {
    --fw: 350;
  }
`;e.s(["f",0,({title:e,facts:a})=>(0,i.jsxs)(b,{children:[(0,i.jsx)(d.t,{children:e}),(0,i.jsx)(_,{children:a.map(({svgChild:e,text:a},t)=>(0,i.jsxs)(w,{children:[e,(0,i.jsx)(C,{children:a})]},t))})]})],4187);var j=e.i(309675);let k=g.U.div.withConfig({displayName:"quick-add__Container",componentId:"sc-63b2e963-0"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 130px;
  background: var(--scrim-glass-dark-08);
  padding: var(--spacing-8) var(--spacing-8) var(--spacing-8) var(--spacing-24);
  width: 100%;
`,I=g.U.div.withConfig({displayName:"quick-add__ProductInfo",componentId:"sc-63b2e963-1"})`
  display: flex;
  gap: var(--spacing-8);
`,U=g.U.div.withConfig({displayName:"quick-add__ProductName",componentId:"sc-63b2e963-2"})`
  display: flex;
  flex-direction: column;
  align-self: center;
`,N=g.U.div.withConfig({displayName:"quick-add__ImageContainer",componentId:"sc-63b2e963-3"})`
  position: relative;
  width: 48px;
  height: 48px;
`,$=g.U.div.withConfig({displayName:"quick-add__ButtonContainer",componentId:"sc-63b2e963-4"})`
  flex-basis: 45%;
  min-width: 0;
  & > a {
    width: 100%;
  }
`;e.s(["f",0,({image:e,productAlphaCode:n,productName:r,productSku:s,location:l="New Product Pre-sale Drawer",isMember:p=!1})=>{let{openCart:m}=(0,a.useContext)(o.$),u=p?"MEMBER25":"";return(0,i.jsxs)(k,{children:[(0,i.jsxs)(I,{children:[(0,i.jsx)(N,{children:(0,i.jsx)(j.default,{src:e,alt:r,fill:!0,style:{objectFit:"contain"}})}),(0,i.jsxs)(U,{children:[(0,i.jsx)(d.Z,{children:n}),(0,i.jsx)(d.Z,{children:r})]})]}),(0,i.jsx)($,{children:(0,i.jsx)(c.f,{color:"seedgreen",size:"large",label:"Add to Cart",onClick:()=>{(0,t.t)("Add to Cart in Drawer",l,{product_sku:s}),m({skus:[s],promoCode:u||void 0})}})})]})}],530080);let z=g.U.div.withConfig({displayName:"timeline__TimelineWrapper",componentId:"sc-9fae3507-0"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);
  align-items: flex-start;
  position: relative;
`,P=g.U.div.withConfig({displayName:"timeline__TimelineItem",componentId:"sc-9fae3507-1"})`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--spacing-24);
  align-items: start;
  position: relative;
`,A=g.U.div.withConfig({displayName:"timeline__MarkerGroup",componentId:"sc-9fae3507-2"})`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: var(--spacing-8);
  height: 100%;
`,D=g.U.div.withConfig({displayName:"timeline__Marker",componentId:"sc-9fae3507-3"})`
  width: var(--spacing-8);
  height: var(--spacing-8);
  background: var(--fill-brand);
  border-radius: var(--spacing-8);
  z-index: 2;
`,S=g.U.div.withConfig({displayName:"timeline__Connector",componentId:"sc-9fae3507-4"})`
  position: absolute;
  top: var(--spacing-8);
  left: 50%;
  transform: translateX(-50%);
  width: 1px;
  height: calc(100% - var(--spacing-8) + var(--spacing-32));
  background: var(--fill-brand);
  z-index: 1;
`,T=g.U.div.withConfig({displayName:"timeline__ContentContainer",componentId:"sc-9fae3507-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  height: 100%;
`,q=g.U.div.withConfig({displayName:"timeline__TitleContainer",componentId:"sc-9fae3507-6"})`
  display: flex;
  gap: var(--spacing-8);
  align-items: center;
`,M=g.U.div.withConfig({displayName:"timeline__DescriptionContainer",componentId:"sc-9fae3507-7"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`,E=(0,g.U)(d.Z).withConfig({displayName:"timeline__Title",componentId:"sc-9fae3507-8"})`
  font-weight: 500;
  line-height: 1.4;
`,F=(0,g.U)(d.Z).withConfig({displayName:"timeline__Desc",componentId:"sc-9fae3507-9"})``,R=g.U.div.withConfig({displayName:"timeline__BulletsContainer",componentId:"sc-9fae3507-10"})`
  padding: 0;
  margin: 0;
`,H=(0,g.U)(d.Z).withConfig({displayName:"timeline__BulletPoint",componentId:"sc-9fae3507-11"})`
  position: relative;
  padding-left: var(--spacing-16);
  &::before {
    content: '•';
    position: absolute;
    left: 0;
    color: var(--fill-brand);
    font-size: var(--spacing-fixed-2);
    top: 0;
  }
`,B=({descriptions:e})=>(0,i.jsx)(R,{children:e.map((e,a)=>(0,i.jsx)(H,{children:e},a))}),L=({items:e,labelColor:a})=>(0,i.jsx)(z,{children:e.map((t,o)=>(0,i.jsxs)(P,{children:[(0,i.jsxs)(A,{children:[(0,i.jsx)(D,{}),o<e.length-1&&(0,i.jsx)(S,{})]}),(0,i.jsxs)(T,{children:[(0,i.jsxs)(q,{children:[(0,i.jsx)(m.f,{size:"small",color:a,children:t.label}),(0,i.jsx)(E,{children:t.title})]}),(0,i.jsxs)(M,{children:[t.description.length>1?(0,i.jsx)(B,{descriptions:t.description}):(0,i.jsx)(F,{children:t.description[0]}),t.warning?(0,i.jsx)(d.Q,{children:t.warning}):null]})]})]},o))}),W=g.U.div.withConfig({displayName:"benefit-timeline__TimelineContainer",componentId:"sc-161f0446-0"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);

  @media ${x.t} {
    gap: var(--spacing-32);
  }
`,V=g.U.div.withConfig({displayName:"benefit-timeline__TimelineHeader",componentId:"sc-161f0446-1"})`
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`;e.s(["f",0,({title:e,description:a,labelColor:t,timelineItems:o})=>(0,i.jsxs)(W,{children:[(0,i.jsxs)(V,{children:[(0,i.jsx)(d.t,{children:e}),(0,i.jsx)(d.Z,{children:a})]}),(0,i.jsx)(L,{labelColor:t,items:o})]})],46163);var Z=e.i(546421);let Q=g.U.div.withConfig({displayName:"ingredients__Container",componentId:"sc-1f01b286-0"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);
`;e.s(["f",0,({title:e,ingredients:a})=>(0,i.jsxs)(Q,{children:[(0,i.jsx)(d.t,{children:e}),(0,i.jsx)(Z.f,{items:a.map(({name:e,description:i,showLabel:a})=>({title:e,content:i,showLabel:a}))})]})],61364)},743252,e=>{var i=e.i(391398),a=e.i(478767);let t={dm:{productName:"Daily Multivitamin",productDescription:"Helps cover daily nutrient gaps for your body and microbiome with 100% daily value of 20 essential vitamins and minerals.*",productAlphaCode:"DM-02",productAlphaCodeTrademark:!0,productImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757607067/dm_product_2x.png",salePrice:"29.99",salePrice30:"27.99",newPillColor:"dmprimary",capsuleDrawerImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756331999/dm_capsule.png",capsuleImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757608634/dm_capsule_2x.png",jarImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757171979/dm_jar_only.png",drawerTitle:"The multivitamin reinvented for your body + your microbiome.",aboutProduct:"DM-02® is designed for daily use to replenish your body’s essential nutrient levels and support overall systemic health.*",facts:[{svgChild:(0,i.jsx)(a.f,{name:"micronutrient-synthesis",color:"dark"}),text:"Helps Fill Nutrient Gaps*"},{svgChild:(0,i.jsx)(a.f,{name:"nutrient-absorption",color:"dark"}),text:"Optimized for Absorption*"},{svgChild:(0,i.jsx)(a.f,{name:"feeds-the-microbiome",color:"dark"}),text:"Nourishes Your Microbiome*"},{svgChild:(0,i.jsx)(a.f,{name:"whole-body-support",color:"dark"}),text:"Whole Body Support"}],timelineData:[{label:"Week 1",title:"Helps Fill Nutrient Gaps*",description:["Replenishes 20 essential daily nutrients","Supports cellular health and energy production","Fuels microbial metabolism"]},{label:"Week 4",title:"Promotes Immune Function*",description:["Reinforces daily immune defences","Protects against environmental stress","Provides antioxidants for skin barrier function"]},{label:"Week 8",title:"Continued Healthy Aging Support*",description:["Helps protect against free radical damage","Replenishes nutrients that decline with age like CoQ10 and PQQ","Supports healthy hair, skin, and nails"]}],ingredientSectionTitle:"Bioavailable nutrients that work harder for your body.",ingredients:[{name:"Cellular Energy Complex",description:"Supports cellular and mitochondrial function with a blend of CoQ10, PQQ, MK-7, and spermidine.",showLabel:!0},{name:"Vitamin A",description:"A fat-soluble vitamin that supports immune defense and bone health maintenance."},{name:"Vitamin C",description:"Promotes collagen production and supports immune health."},{name:"Vitamin D3",description:"Supports calcium absorption, bone health, and muscular function."},{name:"Vitamin E",description:"Protects cells from oxidative damage caused by free radicals."},{name:"Vitamin K1",description:"Essential for bone health, mitochondrial function, and blood clotting."},{name:"B Vitamins",description:"Promote energy and nutrient metabolism and support NAD+ levels."},{name:"Iodine, Zinc, Selenium, Copper, Manganese, Chromium, and Molybdenum",description:"Supports tissue formation, immune function, and cellular energy production."}],supplementFactsImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756760424/dm_supplement_facts.png",lifestyleImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757609177/dm_lifestyle_2x.png"},am:{productName:"Energy + Focus",productDescription:"Delivers steady, caffeine-free energy to enhance focus, sharpen attention, and help fight mental fatigue.*",productAlphaCode:"AM-02",productAlphaCodeTrademark:!0,productImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757608488/am_product_2x.png",salePrice:"26.24",salePrice30:"24.49",newPillColor:"amprimary",capsuleDrawerImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756410758/am_capsule.png",capsuleImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757608635/am_capsule_2x.png",jarImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757171979/am_jar_only.png",drawerTitle:"Harness the gut-brain connection for sharper focus and steady energy.*",aboutProduct:"AM-02® is designed for daily use, working with your body and gut microbiome to enhance focus and restore optimal energy levels.*",facts:[{svgChild:(0,i.jsx)(a.f,{name:"sustained-energy",color:"dark"}),text:"Fast-Acting, Sustained Energy"},{svgChild:(0,i.jsx)(a.f,{name:"caffeine-free",color:"dark"}),text:"Caffeine-Free"},{svgChild:(0,i.jsx)(a.f,{name:"mental-clarity",color:"dark"}),text:"Cognitive Performance"}],timelineData:[{label:"Day 1",title:"Rapid Focus + Energy",description:["Focus and attention begin to improve within 1 hour, with mental benefits continuing for up to 6 hours.*"]},{label:"Week 4",title:"Improved Stress Response",description:["Tolerance for stress and daily disruptions increases, allowing the brain to stay agile during cognitive tasks.*"]},{label:"Week 8",title:"Enhanced Cognitive Support",description:["Activates the prefrontal cortex of the brain to support peak cognitive function with ongoing use.*"]}],ingredientSectionTitle:"Energy that peaks without the crash.",ingredients:[{name:"SoWell™ Methylliberine",description:"A fast-acting nootropic compound derived from kucha, a wild pu’er tea. Reaches peak efficacy within 1 hour.*"},{name:"CereBoost® Ginseng Root",description:"A clinically proven adaptogen that promotes focus and calming sensations during daily stress. Peaks after 1 hour and lasts for up to 6.*"},{name:"TeaCrine® Theacrine",description:"A natural, tea-derived compound with a molecular structure similar to caffeine. Gently activates after 2 hours and lasts for up to 6.*"}],supplementFactsImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756760424/am_supplement_facts.png",lifestyleImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757344067/am_lifestyle.png"},pm:{productName:"Sleep + Restore",productDescription:"Provides non-habit forming support for deep, restorative sleep and refreshed mornings.*",productAlphaCode:"PM-02",productAlphaCodeTrademark:!0,productImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757608489/pm_product_2x.png",salePrice:"26.24",salePrice30:"24.49",newPillColor:"pmprimary",capsuleDrawerImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756410758/pm_capsule.png",capsuleImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757608634/pm_capsule_2x.png",jarImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757171978/pm_jar_only.png",drawerTitle:"Helps you fall asleep faster and sleep better over time—without excess.*",aboutProduct:"PM-02® is designed for nightly use, working with the body and gut microbiome to support restorative sleep and a regulated circadian rhythm.*",facts:[{svgChild:(0,i.jsx)(a.f,{name:"deep-restful-sleep",color:"dark"}),text:"Deep, Restful Sleep"},{svgChild:(0,i.jsx)(a.f,{name:"restorative-sleep",color:"dark"}),text:"Restore Overnight"},{svgChild:(0,i.jsx)(a.f,{name:"refreshed-mornings",color:"dark"}),text:"Wake Up Refreshed"}],timelineData:[{label:"Day 1",title:"Fall Asleep Faster",description:["Supports faster sleep onset and minimizes sleep disruptions.*"]},{label:"Week 4",title:"Feel Ready for Sleep",description:["Ashwagandha helps reduce cortisol levels, encouraging calm and relaxation before sleep.*"]},{label:"Week 8+",title:"Deep, Restful Sleep",description:["Regulates your natural sleep-wake cycle and improves sleep quality for active recovery overnight.*"],warning:"†In individuals experiencing altered sleep schedules."}],ingredientSectionTitle:"Melatonin designed to work with your biology.",ingredients:[{name:"Bioidentical Melatonin",description:"Clinically informed dose that mimics the amount your body naturally produces, gently releasing throughout the night to help you stay asleep.*"},{name:"Shoden® Ashwagandha",description:"A clinically studied adaptogen that lowers cortisol levels, enhances stress resilience, and supports deep, restorative sleep.*"},{name:"Pyrroloquinoline Quinone—PQQ",description:"A superior antioxidant for cellular health that supports brain health and cognitive function.*"}],supplementFactsImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756760424/pm_supplement_facts.png",lifestyleImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757344091/pm_lifestyle.png"}};e.s(["q",0,t,"I",0,{backgroundDesktop:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756829908/mlp_hero.png",alt:"Default Hero image"},backgroundMobile:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756829908/mlp_hero_mobile.png",alt:"Default Hero image"},title:"Nutrition, Energy, and Sleep—Advanced by Microbiome Science",subhead:"Breakthrough formulations engineered for your body and the 38 trillion microbes that power it."}])},206427,e=>{var i=e.i(391398),a=e.i(191788),t=e.i(760814),o=e.i(604785),n=e.i(341949),r=e.i(417532),s=e.i(964717);let l=t.U.div.withConfig({displayName:"Drawer__DrawerOverlay",componentId:"sc-7529ce8a-0"})`
  display: ${({$show:e})=>e?"block":"none"};
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: #00000066;
  z-index: 15; // Increase the z-index so it's higher than the navbar
`,d=t.U.div.withConfig({displayName:"Drawer__DrawerContainer",componentId:"sc-7529ce8a-1"})`
  position: fixed;
  right: 0;
  top: 0;
  width: 45%;
  max-width: 594px;
  height: 100%;
  background: ${({$backgroundColor:e})=>e||"var(--fill-bright)"};
  z-index: 20;
  transform: translateX(${({$show:e})=>e?"0%":"100%"});
  transition: transform 0.3s ease-out;
  overflow-y: auto;
  @media ${n.v} {
    width: 100%;
    max-width: 100%;
  }
`,c=t.U.div.withConfig({displayName:"Drawer__CloseButtonWrap",componentId:"sc-7529ce8a-2"})`
  position: absolute;
  top: 15px;
  right: 15px;
`,p=t.U.div.withConfig({displayName:"Drawer__ChildrenContainer",componentId:"sc-7529ce8a-3"})`
  padding: 76px 24px 0;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media ${n.o} {
    padding: 76px 32px 0;
  }
`;e.s(["f",0,({show:e,onClose:t,children:n,backgroundColor:m})=>{let[u,g]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{let i=i=>{e&&"Escape"===i.key&&t()};return document.addEventListener("keydown",i),()=>{document.removeEventListener("keydown",i)}},[e,t]),(0,a.useEffect)(()=>{let i=document.querySelector("header"),a=document.querySelector("#footer-content");return document.body.style.overflow=e?"hidden":"unset",i.style.zIndex=e?"1":"10",a.style.zIndex=e?"0":"3",()=>{document.body.style.overflow="unset"}},[e]),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(d,{"data-testid":"drawercontainer",$show:e,$backgroundColor:m,children:[u?(0,i.jsx)(o.f,{}):null,(0,i.jsx)(c,{"data-testid":"drawer-close-button",children:(0,i.jsx)(r.f,{glass:!0,size:"sm","aria-label":"Close drawer",onClick:t,children:(0,i.jsx)(s.f,{name:"close"})})}),(0,i.jsx)(p,{children:n(g)})]}),(0,i.jsx)(l,{$show:e,onClick:t})]})}])},604785,e=>{var i=e.i(391398),a=e.i(760814);let t=a.U.div.withConfig({displayName:"loading-spinner__LoadingSpinnerBackground",componentId:"sc-6d4c24ce-0"})`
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
`,o=a.U.div.withConfig({displayName:"loading-spinner__Spinner",componentId:"sc-6d4c24ce-1"})`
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
`;e.s(["f",0,()=>(0,i.jsx)(t,{children:(0,i.jsx)(o,{})})])},109587,e=>{var i=e.i(391398);e.s(["f",0,function({pageTitle:e,pageDescription:a,canonicalUrl:t,imageUrl:o,ogImageAlt:n,ogImageWidth:r=2400,ogImageHeight:s=1260}){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("meta",{name:"description",content:a},"desc"),(0,i.jsx)("link",{rel:"canonical",href:t},"canonical"),(0,i.jsx)("meta",{property:"og:locale",content:"en_US"},"og:locale"),(0,i.jsx)("meta",{property:"og:site_name",content:"Seed"},"og:site_name"),(0,i.jsx)("meta",{property:"og:title",content:e},"og:title"),(0,i.jsx)("meta",{property:"og:description",content:a},"og:desc"),(0,i.jsx)("meta",{property:"og:url",content:t},"og:url"),(0,i.jsx)("meta",{property:"og:type",content:"website"},"og:type"),(0,i.jsx)("meta",{property:"og:image",content:o},"og:image"),(0,i.jsx)("meta",{property:"og:image:type",content:"image/png"},"og:image:type"),(0,i.jsx)("meta",{property:"og:image:width",content:`${r}`},"og:image:width"),(0,i.jsx)("meta",{property:"og:image:height",content:`${s}`},"og:image:height"),(0,i.jsx)("meta",{property:"og:image:alt",content:n||e},"og:image:alt"),(0,i.jsx)("meta",{name:"twitter:title",content:e},"twitter:title"),(0,i.jsx)("meta",{name:"twitter:description",content:a},"twitter:desc"),(0,i.jsx)("meta",{name:"twitter:url",content:t},"twitter:url"),(0,i.jsx)("meta",{name:"twitter:card",content:"summary_large_image"},"twitter:card"),(0,i.jsx)("meta",{name:"twitter:site",content:"@seedhealth"},"twitter:site"),(0,i.jsx)("meta",{name:"twitter:image",content:o},"twitter:image"),(0,i.jsx)("meta",{name:"twitter:image:alt",content:n||e},"twitter:image:alt")]})}])},216586,e=>{e.s(["f",0,(e,i=!1)=>{i||window.scrollTo(0,0);let a=document.querySelector("header"),t=a&&a.querySelector(".item.active");a&&a.classList.remove("active"),t&&t.classList.remove("active");let o=document.querySelector("html"),n=o&&[...o.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));o.classList.remove(e)}o.removeAttribute("page-type"),e.page_type&&o.setAttribute("page-type",e.page_type),e.page_class&&o.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])},546868,e=>{e.s(["f",0,(e,i)=>"USD"===i?e:null])}])})();

//# debugId=5e8a6c8a-2297-5280-36ef-6215a411c9db
//# sourceMappingURL=32jwtgl71xz2f.js.map