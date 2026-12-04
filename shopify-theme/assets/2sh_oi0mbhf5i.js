;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="dd770187-601a-068a-5b98-88d19f6a7801")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,217211,744814,916891,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(760814),n=e.i(401856),a=e.i(341949),o=e.i(964717);let s={increase:"M14.1749 28.35C6.33492 28.35 -7.80895e-05 22.015 -7.80895e-05 14.175C-7.80895e-05 6.33505 6.33492 4.69089e-05 14.1749 4.69089e-05C22.0149 4.69089e-05 28.3499 6.33505 28.3499 14.175C28.3499 22.015 22.0149 28.35 14.1749 28.35ZM12.5649 8.82005L10.9199 10.465H16.5199L8.64492 18.305L9.86992 19.53L17.7099 11.655V17.255L19.3549 15.645V8.82005H12.5649Z",decrease:"M14.1749 28.35C6.33492 28.35 -7.80895e-05 22.015 -7.80895e-05 14.175C-7.80895e-05 6.33505 6.33492 4.69089e-05 14.1749 4.69089e-05C22.0149 4.69089e-05 28.3499 6.33505 28.3499 14.175C28.3499 22.015 22.0149 28.35 14.1749 28.35ZM19.3199 12.705L17.6749 11.06V16.625L9.83492 8.78505L8.64492 9.97505L16.5199 17.85H10.8849L12.5299 19.495H19.3199V12.705Z"},l=r.U.svg.withConfig({displayName:"callout-arrow__Svg",componentId:"sc-d09e3d04-0"})`
  flex-shrink: 0;
  color: var(--text-inverse-primary);

  /* Doubled class outranks the reset's svg:not(:root) { overflow: hidden } */
  && {
    overflow: visible;
  }

  /* A global * rule recolors the path, which would break currentColor */
  * {
    color: inherit;
  }
`,c=({direction:e})=>(0,i.jsx)(l,{width:"33",height:"24",viewBox:"-2.333 1.425 33 24","aria-hidden":"true",children:(0,i.jsx)("path",{d:s[e],fill:"currentColor"})});var d=e.i(741831),p=e.i(689860),m=e.i(849850);let u=r.U.div.withConfig({displayName:"chart-animation__Frame",componentId:"sc-2459d0c0-0"})`
  width: ${({$width:e})=>.9*e}px;
  max-width: 100%;
  aspect-ratio: ${({$width:e,$height:i})=>`${e} / ${i}`};

  svg {
    display: block;
  }

  @media ${a.o} {
    width: ${({$width:e,$desktopScale:i})=>e*i*.9}px;
  }
`,g=({chart:e,productName:r,active:n,replayKey:a,desktopScale:o})=>{var s;let l,c,g,h,f,[b,x]=(0,t.useState)(null),{containerRef:v,lottieRef:y}=(s=null!==b,l=(0,t.useRef)(null),c=(0,t.useRef)(null),g=(0,p.f)(l,{amount:.12,margin:"0px 0px -8% 0px"}),h=(0,m.f)(),f=(0,t.useRef)(!0),(0,t.useEffect)(()=>{f.current=!0},[a]),(0,t.useEffect)(()=>{let e=c.current;s&&e&&e.goToAndStop((e.getDuration(!0)??1)-1,!0)},[s]),(0,t.useEffect)(()=>{let e=c.current;if(!s||!e||h||!f.current||!n||!g)return;f.current=!1,e.goToAndStop(0,!0);let i=!1,t=setTimeout(()=>{i=!0,e.play()},80);return()=>{i||(clearTimeout(t),f.current=!0)}},[s,n,g,a,h]),{containerRef:l,lottieRef:c});return(0,t.useEffect)(()=>{fetch(`/lottie/cobiotics/${e.animation}.json`).then(e=>e.json()).then(x).catch(()=>{})},[e.animation]),(0,i.jsx)(u,{ref:v,$width:e.width,$height:e.height,$desktopScale:o,role:"img","aria-label":`Bar chart of ${e.name}: control compared with ${r}, ${e.finding}.`,children:b&&(0,i.jsx)(d.default,{lottieRef:y,animationData:b,loop:!1,autoplay:!1,"aria-hidden":"true"})})},h=r.U.section.withConfig({displayName:"cobiotics-microbiome-module__Module",componentId:"sc-804337bd-0"})`
  min-width: 0;
  margin: 0 var(--spacing-16);
  border-radius: var(--radius-xl);
  padding: var(--spacing-32) var(--spacing-16) var(--spacing-16);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  background-color: var(--fill-brand);

  sup {
    font-size: 0.645em;
    color: inherit;
  }

  @media ${a.o} {
    margin: 0;
    grid-column: 1 / -1;
    padding: var(--spacing-16);
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: 1fr auto auto auto 1fr;
    grid-template-areas:
      '. chart'
      'title chart'
      'subtitle chart'
      'callout chart'
      '. chart';
    column-gap: var(--spacing-16);
    row-gap: 0;
  }
`,f=r.m`
  @media ${a.o} {
    margin-left: var(--spacing-48);
    margin-right: var(--spacing-24);
  }
`,b=r.U.h2.withConfig({displayName:"cobiotics-microbiome-module__Title",componentId:"sc-804337bd-1"})`
  ${n.v};
  margin: 0;
  color: var(--text-inverse-primary);
  ${f};

  @media ${a.o} {
    ${n.S};
    grid-area: title;
    min-height: 200px;
    margin-bottom: var(--spacing-48);
    display: flex;
    align-items: center;
  }
`,x=r.U.p.withConfig({displayName:"cobiotics-microbiome-module__Subtitle",componentId:"sc-804337bd-2"})`
  ${n.a};
  margin: 0;
  color: var(--text-inverse-primary);
  ${f};

  @media ${a.o} {
    grid-area: subtitle;
    margin-bottom: var(--spacing-16);
  }
`,v=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__Carousel",componentId:"sc-804337bd-3"})`
  position: relative;
  min-width: 0;

  @media ${a.o} {
    display: contents;
  }
`,y=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__Track",componentId:"sc-804337bd-4"})`
  display: grid;
  touch-action: pan-y pinch-zoom;

  @media ${a.o} {
    display: contents;
  }
`,w=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__SlideUnit",componentId:"sc-804337bd-5"})`
  grid-area: 1 / 1;
  min-width: 0;
  border: var(--stroke-default) solid var(--outline-light-20);
  border-radius: var(--radius-md);
  display: ${({$active:e})=>e?"flex":"none"};
  flex-direction: column;
  gap: var(--spacing-8);
  visibility: ${({$active:e})=>e?"visible":"hidden"};

  @media ${a.o} {
    display: contents;
  }
`,j=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__Callout",componentId:"sc-804337bd-6"})`
  padding: var(--spacing-16);
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-16);
  ${f};

  @media ${a.o} {
    grid-area: callout;
    border: var(--stroke-default) solid var(--outline-light-20);
    border-radius: var(--radius-md);
  }
`,C=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__CalloutContent",componentId:"sc-804337bd-7"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`,$=r.U.h3.withConfig({displayName:"cobiotics-microbiome-module__CalloutTitle",componentId:"sc-804337bd-8"})`
  ${n.r};
  margin: 0;
  color: var(--text-inverse-primary);

  @media ${a.o} {
    ${n.p};
  }
`,_=r.U.p.withConfig({displayName:"cobiotics-microbiome-module__CalloutDescription",componentId:"sc-804337bd-9"})`
  ${n.a};
  margin: 0;
  color: var(--text-inverse-primary);
`,I=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__ChartCard",componentId:"sc-804337bd-10"})`
  flex: 1;
  border-radius: var(--radius-md);
  padding: var(--spacing-24) var(--spacing-16)
    ${({$hasDots:e})=>e?"var(--spacing-48)":"var(--spacing-16)"};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-8);
  background-color: var(--fill-tertiary);

  @media ${a.o} {
    grid-area: chart;
    min-height: 518px;
    padding: var(--spacing-16) var(--spacing-24)
      ${({$hasDots:e})=>e?"var(--spacing-40)":"var(--spacing-16)"};
    justify-content: center;
    gap: var(--spacing-32);
  }
`,N=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__Toggle",componentId:"sc-804337bd-11"})`
  border-radius: var(--radius-full);
  padding: var(--spacing-4);
  display: flex;
  background-color: var(--color-primary-seed-green-10);

  @media ${a.o} {
    display: none;
  }
`,k=r.m`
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
`,S=r.U.button.withConfig({displayName:"cobiotics-microbiome-module__ToggleButton",componentId:"sc-804337bd-12"})`
  ${n.u};
  position: relative;
  border: 0;
  border-radius: var(--radius-full);
  padding: var(--spacing-4) var(--spacing-8);
  color: var(--text-primary);
  -webkit-tap-highlight-color: transparent;
  background-color: ${({$selected:e})=>e?"var(--fill-tertiary)":"transparent"};
  cursor: pointer;

  /* Extends the hit area to 44px tall without changing the pill */
  &::before {
    content: '';
    position: absolute;
    inset: -8px 0;
  }

  ${k};
`,U=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__Charts",componentId:"sc-804337bd-13"})`
  width: 100%;
  display: flex;
  justify-content: center;

  @media ${a.o} {
    justify-content: space-around;
  }
`,T=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__ChartSlot",componentId:"sc-804337bd-14"})`
  display: ${({$mobileHidden:e})=>e?"none":"block"};
  min-width: 0;

  @media ${a.o} {
    display: block;

    /* Figma's single-chart box ends at the plot, so trim the canvas's empty band */
    margin: ${({$single:e})=>e?"-20.14218px 0":"0"};
  }
`,M=r.U.figcaption.withConfig({displayName:"cobiotics-microbiome-module__Figcaption",componentId:"sc-804337bd-15"})`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);

  @media ${a.o} {
    padding: 0 var(--spacing-32);
  }
`,F=r.U.span.withConfig({displayName:"cobiotics-microbiome-module__FigureLabel",componentId:"sc-804337bd-16"})`
  ${n.t};
  color: var(--text-primary);
`,L=r.U.span.withConfig({displayName:"cobiotics-microbiome-module__Caption",componentId:"sc-804337bd-17"})`
  ${n.u};
  color: var(--text-primary);

  @media ${a.o} {
    ${n._};
  }
`,E=r.U.figure.withConfig({displayName:"cobiotics-microbiome-module__Figure",componentId:"sc-804337bd-18"})`
  margin: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-8);

  @media ${a.o} {
    gap: var(--spacing-32);
  }
`,P=r.U.div.withConfig({displayName:"cobiotics-microbiome-module__Dots",componentId:"sc-804337bd-19"})`
  position: absolute;
  right: var(--spacing-16);
  bottom: var(--spacing-16);
  padding: var(--spacing-8);
  display: flex;
  align-items: center;
  gap: var(--spacing-8);

  @media ${a.o} {
    position: static;
    grid-area: chart;
    align-self: end;
    justify-self: end;
    margin: 0 var(--spacing-24) var(--spacing-16) 0;
  }
`,A=r.U.button.withConfig({displayName:"cobiotics-microbiome-module__Dot",componentId:"sc-804337bd-20"})`
  position: relative;
  border: 0;
  border-radius: var(--radius-full);
  padding: 0;
  width: ${({$active:e})=>e?"var(--spacing-16)":"var(--spacing-8)"};
  height: var(--spacing-8);
  background-color: ${({$active:e})=>e?"var(--fill-brand)":"var(--scrim-dark-20)"};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: width 0.3s ease;

  /* 8px dots sit 8px apart, so the hit area grows vertically only */
  &::before {
    content: '';
    position: absolute;
    inset: -18px -4px;
  }

  ${k};

  @media ${a.o} {
    background-color: ${({$active:e})=>e?"var(--fill-brand)":"var(--scrim-glass-dark-35)"};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,B=r.U.button.withConfig({displayName:"cobiotics-microbiome-module__Arrow",componentId:"sc-804337bd-21"})`
  display: none;

  @media ${a.o} {
    position: relative;
    grid-area: chart;
    align-self: center;
    justify-self: ${({$side:e})=>"previous"===e?"start":"end"};
    margin: 0 var(--spacing-24);
    border: 0;
    padding: 0;
    display: flex;
    color: var(--actions-primary);
    background: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    /* Grows the 16px icon to a 44px hit area */
    &::before {
      content: '';
      position: absolute;
      inset: -14px;
    }

    ${k};
  }
`;e.s(["f",0,({content:e})=>{let{productName:r,title:n,subtitle:a,slides:s}=e,[l,d]=(0,t.useState)(0),[p,m]=(0,t.useState)(0),u=s.length>1,f=(0,t.useRef)(null),k=(0,t.useRef)(null),O=(0,t.useRef)(null),z=(0,t.useRef)(null),D=s.length-1;(0,t.useEffect)(()=>{let e="previous"===z.current?k.current:"next"===z.current?O.current:null;z.current=null,e?.focus()},[l]);let R=e=>{let i=l+e;0===i&&(z.current="next"),i===D&&(z.current="previous"),d(i)};return(0,i.jsxs)(h,{children:[(0,i.jsx)(b,{children:n}),(0,i.jsx)(x,{children:a}),(0,i.jsxs)(v,{children:[(0,i.jsx)(y,{onTouchStart:u?e=>{let i=e.touches[0];f.current={x:i.clientX,y:i.clientY}}:void 0,onTouchEnd:u?e=>{let i=f.current;if(f.current=null,!i)return;let t=e.changedTouches[0],r=t.clientX-i.x,n=t.clientY-i.y,a=Math.abs(r)>=44,o=Math.abs(r)>=1.3*Math.abs(n);a&&o&&d(Math.min(Math.max(l+(r<0?1:-1),0),D))}:void 0,children:s.map((e,t)=>{let n=t===l,a=e.charts.length>1;return(0,i.jsxs)(w,{$active:n,children:[(0,i.jsxs)(j,{children:[(0,i.jsx)(c,{direction:e.direction}),(0,i.jsxs)(C,{children:[(0,i.jsx)($,{children:e.title}),(0,i.jsx)(_,{children:e.description})]})]}),(0,i.jsxs)(I,{$hasDots:u,children:[a&&(0,i.jsx)(N,{role:"group","aria-label":"Choose a bacterial group",children:e.charts.map((e,t)=>(0,i.jsx)(S,{type:"button",$selected:t===p,"aria-pressed":t===p,onClick:()=>m(t),children:e.name},e.name))}),(0,i.jsxs)(E,{children:[(0,i.jsx)(U,{children:e.charts.map((e,t)=>(0,i.jsx)(T,{$mobileHidden:a&&t!==p,$single:!a,children:(0,i.jsx)(g,{chart:e,productName:r,active:n,replayKey:`${l}-${p}`,desktopScale:a?1.21:1.412})},e.name))}),(0,i.jsxs)(M,{children:[(0,i.jsx)(F,{children:e.figure}),(0,i.jsx)(L,{children:e.caption})]})]})]})]},e.figure)})}),l>0&&(0,i.jsx)(B,{ref:k,type:"button",$side:"previous","aria-label":"Previous result",onClick:()=>R(-1),children:(0,i.jsx)(o.f,{name:"chevron-left",size:"md"})}),l<D&&(0,i.jsx)(B,{ref:O,type:"button",$side:"next","aria-label":"Next result",onClick:()=>R(1),children:(0,i.jsx)(o.f,{name:"chevron-right",size:"md"})}),u&&(0,i.jsx)(P,{role:"group","aria-label":"Study results",children:s.map((e,t)=>(0,i.jsx)(A,{type:"button",$active:t===l,"aria-label":`Show result ${t+1} of ${s.length}`,"aria-current":t===l?"true":void 0,onClick:()=>d(t)},e.figure))})]})]})}],217211);let O={productName:"DM-02",title:"Your gut microbiome shapes how the body produces, metabolizes, and absorbs nutrients.",subtitle:(0,i.jsxs)(i.Fragment,{children:["In a pre-clinical study, DM-02",(0,i.jsx)("sup",{children:"®"})," was shown to:",(0,i.jsx)("sup",{children:"†"})]}),slides:[{direction:"increase",title:(0,i.jsxs)(i.Fragment,{children:["Increase levels of B Vitamin-producing gut microbes",(0,i.jsx)("sup",{children:"°"})]}),description:"Microbes produce vitamins that humans can’t produce on their own.",charts:[{name:"Oscillibacter",animation:"oscillibacter-compare",width:240,height:250,finding:"7-fold change"},{name:"Lawsonibacter",animation:"lawsonibacter-compare",width:240,height:250,finding:"5-fold change"}],figure:"FIG. 01",caption:(0,i.jsxs)(i.Fragment,{children:["DM-02",(0,i.jsx)("sup",{children:"®"})," increased two native bacterial groups associated with vitamin B production after a GI simulation.",(0,i.jsx)("sup",{children:"°†"})]})},{direction:"decrease",title:(0,i.jsxs)(i.Fragment,{children:["Lower colonic pH",(0,i.jsx)("sup",{children:"°"})]}),description:"Lower colonic ph aids in absorption of minerals and electrolytes.",charts:[{name:"pH",animation:"ph-compare",width:240,height:250,finding:"3% decrease"}],figure:"FIG. 02",caption:(0,i.jsxs)(i.Fragment,{children:["DM-02",(0,i.jsx)("sup",{children:"®"})," reduced colonic pH across donor microbiomes after a GI simulation.",(0,i.jsx)("sup",{children:"†"})]})},{direction:"increase",title:(0,i.jsxs)(i.Fragment,{children:["Increase beneficial short-chain fatty acids",(0,i.jsx)("sup",{children:"°"})]}),description:"Produced by beneficial bacteria to support the gut, brain, and immune system.",charts:[{name:"SCFA",animation:"scfa-compare",width:240,height:250,finding:"9% increase"}],figure:"FIG. 03",caption:(0,i.jsxs)(i.Fragment,{children:["DM-02",(0,i.jsx)("sup",{children:"®"})," increased total SCFA production across donor microbiomes after a GI simulation.",(0,i.jsx)("sup",{children:"†"})]})}]},z={productName:"AM-02",title:"Your gut microbiome shapes how you feel, think, and perform every day.",subtitle:(0,i.jsxs)(i.Fragment,{children:["In a pre-clinical study, AM-02",(0,i.jsx)("sup",{children:"®"})," was shown to:",(0,i.jsx)("sup",{children:"†"})]}),slides:[{direction:"increase",title:(0,i.jsxs)(i.Fragment,{children:["Increase acetate production",(0,i.jsx)("sup",{children:"°"})]}),description:"A beneficial compound produced by gut bacteria that acts through the gut-brain axis and can impact brain health.",charts:[{name:"Acetate",animation:"acetate-compare",width:240,height:250,finding:"12% increase"}],figure:"FIG. 01",caption:(0,i.jsxs)(i.Fragment,{children:["AM-02",(0,i.jsx)("sup",{children:"®"})," increased acetate levels across healthy donor microbiomes after a GI simulation.",(0,i.jsx)("sup",{children:"†"})]})}]},D={productName:"PM-02",title:"Your gut microbiome is closely linked to the body’s biological clock.",subtitle:(0,i.jsxs)(i.Fragment,{children:["In a pre-clinical study, PM-02",(0,i.jsx)("sup",{children:"®"})," was shown to:"]}),slides:[{direction:"increase",title:(0,i.jsxs)(i.Fragment,{children:["Increase butyrate",(0,i.jsx)("sup",{children:"°†"})]}),description:"A short-chain fatty acid made by gut bacteria that may play a role in circadian-rhythm regulation.",charts:[{name:"Butyrate",animation:"butyrate-compare",width:240,height:250,finding:"20% increase"}],figure:"FIG. 01",caption:(0,i.jsxs)(i.Fragment,{children:["PM-02",(0,i.jsx)("sup",{children:"®"})," increased butyrate levels across healthy donor microbiomes after a GI simulation.",(0,i.jsx)("sup",{children:"†"})]})},{direction:"increase",title:(0,i.jsxs)(i.Fragment,{children:["Increase tryptophan availability",(0,i.jsx)("sup",{children:"°†"})]}),description:"An essential amino acid substrate in the production of natural melatonin.",charts:[{name:"Tryptophan",animation:"tryptophan-compare",width:260,height:250,finding:"48% increase"}],figure:"FIG. 02",caption:(0,i.jsxs)(i.Fragment,{children:["PM-02",(0,i.jsx)("sup",{children:"®"})," increased average tryptophan abundance across healthy donor microbiomes after a GI simulation.",(0,i.jsx)("sup",{children:"†"})]})}]};e.s(["I",0,z,"s",0,O,"G",0,D],744814);var R=e.i(833874),G=e.i(114168),q=e.i(190431),X=e.i(233267),H=e.i(869436),V=e.i(855938);let W=r.U.div.withConfig({displayName:"product-bundle__BundleWrapper",componentId:"sc-164bce1b-0"})`
  margin: 0.5rem;
  border-radius: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  background-color: var(--fill-brand);
  overflow: hidden;
  transition:
    margin 0.5s,
    border-radius 0.5s;

  &.visible {
    margin: 0;
    border-radius: 0;
  }

  @media ${a.o} {
    margin: 2rem;

    &.visible {
      margin: 0;
    }
  }

  * {
    color: white;
  }
`,Y=r.U.div.withConfig({displayName:"product-bundle__BundleContent",componentId:"sc-164bce1b-1"})`
  padding: 2rem 0;
  display: flex;
  flex-direction: column-reverse;
  justify-content: center;
  align-items: flex-start;

  @media ${a.o} {
    padding: 8.125rem 3.5rem 3.5rem;
    flex-direction: row;
  }
`,J=r.U.div.withConfig({displayName:"product-bundle__BundleTextWrapper",componentId:"sc-164bce1b-2"})`
  max-width: 32.5rem;
  padding: 0 1.5rem;

  @media ${a.o} {
    padding: 0;
    margin-top: 2rem;
  }

  p {
    margin-bottom: 0.75rem;
  }
`,K=r.U.h2.withConfig({displayName:"product-bundle__BundleContentTitle",componentId:"sc-164bce1b-3"})`
  margin-bottom: 1.5rem;
  font-size: 32px;
  font-weight: 350;
  letter-spacing: -0.64px;
  text-wrap: auto;
`,Z=(0,r.U)(X.f).withConfig({displayName:"product-bundle__AddBundleToCart",componentId:"sc-164bce1b-4"})`
  appearance: none;
  margin-bottom: 7.25rem;
  margin-top: 1.5rem;
  border: 0;
  border-radius: 6.25rem;
  padding: 1rem 1.5rem;
  height: 3rem;
  display: inline-flex;
  align-items: center;
  background-color: var(--fill-primary);
  color: var(--text-primary);
  cursor: pointer;
  text-decoration: none;

  @media ${a.o} {
    margin-bottom: 0;
  }
`,Q=r.U.div.withConfig({displayName:"product-bundle__BundleImageWrapper",componentId:"sc-164bce1b-5"})`
  position: relative;
`,ee=r.U.span.withConfig({displayName:"product-bundle__BundleLabel",componentId:"sc-164bce1b-6"})`
  position: absolute;
  top: -4rem;
  left: 32%;
  transform: translateX(-50%);
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  line-height: 110%;
  letter-spacing: 0.24px;
  text-transform: uppercase;
  opacity: 0;
  transition:
    opacity 0.5s 0.5s,
    top 0.5s 0.5s;

  .visible & {
    top: -3rem;
    opacity: 1;
  }

  &::before {
    content: '';
    position: absolute;
    top: 150%;
    left: 50%;
    height: 2rem;
    border-left: 1px dotted var(--outline-neutral);

    @media ${a.o} {
      height: 2.5rem;
    }
  }

  &::after {
    content: '';
    position: absolute;
    top: calc(150% + 2rem);
    left: 50%;
    transform: translate(-50%, -50%);
    border-radius: 100%;
    width: 5px;
    height: 5px;
    background: var(--fill-primary);

    @media ${a.o} {
      top: calc(150% + 2.5rem);
    }
  }

  &:nth-of-type(2) {
    top: -2.5rem;
    left: 69%;
    transition:
      opacity 0.5s 1s,
      top 0.5s 1s;

    .visible & {
      top: -2rem;
    }

    @media ${a.o} {
      top: -0.5rem;

      .visible & {
        top: 0.5rem;
      }
    }
  }
`;e.s(["f",0,function({productInfo:e,bundleModule:r,product:n}){let{getProductByGID:a}=(0,t.useContext)(R.R),o=(0,t.useMemo)(()=>e?.upsellProduct?.value?a(e.upsellProduct.value):null,[e]),{ref:s,inView:l}=(0,G.E)({threshold:.5,triggerOnce:!1}),c=r.image,d=(0,q.f)({mediaItem:c??{},mediaSize:"large"}),{openCart:p}=(0,t.useContext)(V.$);return o?(0,i.jsx)(W,{ref:s,className:l?"visible":"",children:(0,i.jsxs)(Y,{children:[(0,i.jsxs)(Q,{children:[(0,i.jsx)(ee,{children:r.imageLabels?.[0]}),(0,i.jsx)(ee,{children:r.imageLabels?.[1]}),(0,i.jsx)("img",{src:d.src,ref:d.ref,style:d.blurStyles,alt:c?.alt})]}),(0,i.jsxs)(J,{children:[(0,i.jsx)(K,{children:r.title}),(0,i.jsxs)("p",{children:[(0,i.jsx)("b",{children:e.title}),":"," ",r.productText]}),(0,i.jsxs)("p",{children:[(0,i.jsx)("b",{children:o.name}),":"," ",r.upsellProductText]}),(0,i.jsx)(Z,{href:`/cart?cart=${n.productSku},${o.productSku}`,onClick:e=>{e.preventDefault(),(0,H.t)("Product Bundle CTA",window.location.pathname,{}),p({skus:[n.productSku,o.productSku]})},children:"Add Bundle - Save 25%"})]})]})}):null}],916891)},718690,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(760814),n=e.i(572905),a=e.i(341949),o=e.i(114168),s=e.i(869436);let l=r.U.div.withConfig({displayName:"nutrient-cycles__CyclesContainer",componentId:"sc-63f6e08c-0"})`
  position: relative;
  margin: 1.5rem auto 0;
  border-radius: 100px;
  padding: 0.5rem;
  width: fit-content;
  display: flex;
  justify-content: center;
  background-color: var(--color-neutral-frosted-glass-t8);
`,c=r.U.button.withConfig({displayName:"nutrient-cycles__CyclesButton",componentId:"sc-63f6e08c-1"})`
  position: relative;
  appearance: none;
  border: 0;
  padding: 0.625rem 1.125rem;
  width: 5.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  z-index: 2;
`,d=r.U.span.withConfig({displayName:"nutrient-cycles__CyclesButtonOverlay",componentId:"sc-63f6e08c-2"})`
  position: absolute;
  top: 0.5rem;
  bottom: 0.5rem;
  left: 0;
  border-radius: 100px;
  width: 5.75rem;
  transform: translateX(0.5rem);
  background-color: white;
  transition: left 0.2s;
`,p=({allCycles:e,selectedTile:t,goToNewVideo:r})=>{let n=null!=t,a=n?Math.max(0,Math.min(t,Object.values(e).length-1)):0;return(0,i.jsxs)(l,{children:[Object.values(e).map((e,n)=>(0,i.jsxs)(c,{onClick:()=>{r(e.cardIndex),(0,s.z)("Button Clicked",{buttonName:"Day/Night selector: "+e.label,location:"PDP"})},"cycle-selected":n===t?"selected":"",children:[(0,i.jsx)("img",{src:e.icon?.url,alt:`Icon for ${e.label} cycle`}),(0,i.jsx)("span",{children:e.label})]},`nutrient-cycle-${e.label}`)),(0,i.jsx)(d,{style:{opacity:+!!n,left:`calc(5.75rem * ${a})`}})]})},m=r.U.div.withConfig({displayName:"product-nutrients__ProductNutrientsContainer",componentId:"sc-2131d166-0"})`
  padding-bottom: 3.5rem;
  background-color: var(--fill-secondary);

  @media ${a.o} {
    padding-bottom: 5rem;
  }

  * {
    color: var(--text-primary);
  }

  @media ${a.o} {
    &.nutrients--compact .nutrients__content {
      margin-left: auto;
    }
  }
`,u=r.U.div.withConfig({displayName:"product-nutrients__CardWrapper",componentId:"sc-2131d166-1"})`
  padding: 0.75rem 1rem 0;
  display: flex;
  align-items: center;
  overflow: auto;
  scroll-snap-type: x mandatory;
  -webkit-scroll-snap-type: x mandatory;
  overflow-x: auto;
  gap: 1rem;
  scrollbar-width: none;

  @media ${a.o} {
    margin-left: 0;
    padding: 0.5rem 1rem 0.5rem calc((100vw - 1280px) / 2);
    scroll-snap-type: none;
    -webkit-scroll-snap-type: none;
    cursor: grab;

    &.mini {
      margin: auto;
      padding: 0 5rem;
      max-width: 80rem;
      width: 100%;
      box-sizing: content-box;
    }
  }

  &::-webkit-scrollbar {
    display: none;
  }

  &.is-dragging {
    cursor: grabbing;

    * {
      user-select: none;
    }
  }
`,g=r.U.div.withConfig({displayName:"product-nutrients__NutrientCard",componentId:"sc-2131d166-2"})`
  position: relative;
  backdrop-filter: blur(10.85301399230957px);
  border-radius: 1.5rem;
  border: 1px solid var(--outline-primary-10);
  padding: 1rem 1.5rem;
  width: 20rem;
  flex-shrink: 0;
  min-height: 21.1875rem;
  display: flex;
  flex-direction: column;
  background-color: var(--fill-primary);
  box-sizing: content-box;
  transition: padding 0.05s 0.05s;

  &.selected {
    padding: 1.5rem;
    transition: padding 0.05s;
  }

  @media ${a.o} {
    scroll-snap-align: start;
    -webkit-scroll-snap-align: start;
  }
`,h=r.U.p.withConfig({displayName:"product-nutrients__NutrientInfo",componentId:"sc-2131d166-3"})`
  font-size: 14px;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.07px;
`,f=r.U.h3.withConfig({displayName:"product-nutrients__CardTitle",componentId:"sc-2131d166-4"})`
  margin-bottom: 0.5rem;
  font-size: 24px;
  font-weight: 350;
  line-height: 120%;
  letter-spacing: -0.36px;

  &.mini {
    font-size: 16px;
  }
`,b=r.U.p.withConfig({displayName:"product-nutrients__CardSubtitle",componentId:"sc-2131d166-5"})`
  margin-bottom: 1rem;
  font-size: 12px;
  font-weight: 400;
  line-height: 110%;
  text-transform: uppercase;
`,x=r.U.video.withConfig({displayName:"product-nutrients__NutrientVideo",componentId:"sc-2131d166-6"})`
  margin: var(--spacing-16) auto 0;
  width: 294px;
  max-width: 100%;
  min-height: 208px;
  flex: 1 1 0;
  object-fit: cover;
`,v=r.U.div.withConfig({displayName:"product-nutrients__ContentsWrapper",componentId:"sc-2131d166-7"})`
  margin: auto;
  padding: 3.5rem 1rem 2.5rem;
  max-width: 1280px;
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 2.5rem;
  box-sizing: content-box;

  @media ${a.o} {
    padding: 5rem;
  }

  @media (${a.P}) {
    flex-wrap: nowrap;
  }
`,y=r.U.h2.withConfig({displayName:"product-nutrients__NutrientsTitle",componentId:"sc-2131d166-8"})`
  max-width: 37.5rem;
  font-size: 32px;
  font-weight: 350;
  line-height: 110%;
  text-wrap: unset;
  letter-spacing: -0.96px;

  @media ${a.o} {
    font-size: 48px;
  }
`,w=r.U.p.withConfig({displayName:"product-nutrients__NutrientsContent",componentId:"sc-2131d166-9"})`
  max-width: 26.875rem;
`,j=r.U.div.withConfig({displayName:"product-nutrients__ExclusiveTag",componentId:"sc-2131d166-10"})`
  position: absolute;
  left: 1.5rem;
  top: 0;
  transform: translateY(-50%);
  border-radius: 1rem;
  padding: 0 8px;
  height: 20px;
  display: flex;
  align-items: center;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
  background-color: var(--guidance-primary);
`,C=r.U.div.withConfig({displayName:"product-nutrients__CardColorTag",componentId:"sc-2131d166-11"})`
  margin-bottom: 0.5rem;
  flex-shrink: 0;
  width: 1rem;
  height: 0rem;
  opacity: 0;
  transition: all 0.1s;

  &.tag-visible {
    height: 1rem;
    opacity: 1;
  }

  @media ${a.j} {
    display: none;
  }
`,$=r.U.div.withConfig({displayName:"product-nutrients__ChartImageWrapper",componentId:"sc-2131d166-12"})`
  margin: 2.625rem auto 0;
  max-width: 80rem;
  padding: 1rem;
`,_=r.U.div.withConfig({displayName:"product-nutrients__CardIndicatorWrapper",componentId:"sc-2131d166-13"})`
  margin-top: 2rem;
  padding: 0 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;

  @media ${a.o} {
    display: none;
  }
`,I=r.U.div.withConfig({displayName:"product-nutrients__CardIndicator",componentId:"sc-2131d166-14"})`
  border-radius: 0.5rem;
  width: 0.5rem;
  height: 0.5rem;
  background-color: var(--fill-secondary);
  transition: all 0.2s;

  &.selected {
    width: 1rem;
    background-color: var(--fill-brand);
  }
`,N=e=>e?.chartImage?.url?e.chartImage:null;e.s(["f",0,({productInfo:e,nutrients:r})=>{let a=(0,t.useMemo)(()=>{let e=r?.overviewChart;return e?.url?{url:e.url,alt:e.alt??""}:null},[r]),[s,l]=(0,t.useState)(()=>null!=a?null:0),[c,d]=(0,t.useState)(()=>N(r?.cards?.[0])),[k,S]=(0,t.useState)(!1),U=(0,t.useRef)(null),T=(0,t.useRef)({active:!1,startX:0,startScrollLeft:0,hasDragged:!1});(0,t.useEffect)(()=>{if(null===s||!r?.cards?.[s])return;let e=N(r.cards[s]);e&&d(e)},[s,r]),(0,t.useEffect)(()=>{if(a||null===s)return;let e=document.querySelector(`[nutrient-card="${s}"]`);e?.querySelector("video")?.play()},[a,s]);let M=(e,i=!1)=>{let t=null!==s?document.querySelector(`[nutrient-card="${s}"]`):null,r=document.querySelector(`[nutrient-card="${e}"]`);t?.querySelector("video")?.pause(),r?.querySelector("video")?.play(),i&&r?.scrollIntoView({inline:"center",behavior:"smooth",block:"nearest"}),l(e)},F=()=>{a&&!T.current.active&&l(e=>(null!==e&&document.querySelector(`[nutrient-card="${e}"]`)?.querySelector("video")?.pause(),null))},L=()=>{let e=document.querySelectorAll(".visible[nutrient-card]");if(1===e.length){let i=e[0].getAttribute("nutrient-card");if(null===i)return;M(parseInt(i,10))}},E=(0,t.useRef)(L);E.current=L;let P=(0,t.useCallback)(e=>{if(0!==e.button)return;let i=U.current;if(!i)return;T.current={active:!0,startX:e.pageX,startScrollLeft:i.scrollLeft,hasDragged:!1},S(!0),i.style.scrollSnapType="none",i.style.setProperty("-webkit-scroll-snap-type","none");let t=e=>{let t=T.current;if(!t.active)return;let r=e.pageX-t.startX;Math.abs(r)>5&&(t.hasDragged=!0),i.scrollLeft=t.startScrollLeft-r},r=()=>{window.removeEventListener("mousemove",t),window.removeEventListener("mouseup",r),T.current.active=!1,S(!1),i.style.scrollSnapType="",i.style.removeProperty("-webkit-scroll-snap-type"),E.current(),T.current.hasDragged=!1};window.addEventListener("mousemove",t),window.addEventListener("mouseup",r)},[]);if((0,t.useLayoutEffect)(()=>{if(!r||!e)return;let i=U.current;if(!i)return;let t=()=>E.current();return i.addEventListener("scrollend",t),()=>i.removeEventListener("scrollend",t)},[r,e]),!r||!e)return null;let A=r.cards.reduce((e,i,t)=>(i.cycle&&(e[i.cycle]={label:i.cycle,icon:i.cycleIcon,cardIndex:t}),e),{}),B=a&&null===s?a:c,O=B?(0,i.jsx)($,{children:(0,i.jsx)("img",{src:B.url,alt:B.alt})}):null;return(0,i.jsx)(m,{className:`${r.cards.length<4?"nutrients--compact":""}`,children:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(v,{children:[(0,i.jsx)(y,{children:r.title}),r.content?(0,i.jsx)(w,{className:"nutrients__content",children:r.content}):null]}),(0,i.jsx)(u,{ref:U,onMouseDown:P,onMouseLeave:a?F:void 0,onBlur:a?e=>{if(!a||T.current.active)return;let i=e.relatedTarget;i&&e.currentTarget.contains(i)||F()}:void 0,onTouchEnd:L,className:`${r.cards.length<=4?"mini":""} ${k?"is-dragging":""}`,children:r.cards.map((t,r)=>(0,i.jsx)(o.z,{threshold:.5,children:({inView:a,ref:o})=>(0,i.jsxs)(g,{className:`${s===r?"selected":""} ${a?"visible":"not-visible"}`,"nutrient-card":r,onMouseEnter:()=>{T.current.active||M(r)},onFocus:()=>M(r),ref:o,tabIndex:0,children:[!0===t.isExclusive&&(0,i.jsxs)(j,{children:[e.shortTitle," Exclusive"]}),!0!==t.isExclusive&&t.selectedTagColor&&(0,i.jsx)(C,{style:{backgroundColor:t.selectedTagColor},className:s===r?"tag-visible":""}),(0,i.jsx)(f,{className:`${(0,n.O)(t.title).length>40?"mini":""}`,children:t.title}),(0,i.jsx)(h,{children:t.description}),(0,i.jsx)(x,{loop:!0,muted:!0,playsInline:!0,children:(t.video?.sources||[]).map(e=>(0,i.jsx)("source",{src:e.url},`nutrient-${t._key}-source-${e.url}`))}),(0,i.jsx)(b,{children:t.subtitle}),(0,i.jsx)(h,{children:t.subcontent})]})},`nutrient-card-${t._key}`))}),(0,i.jsx)(_,{children:r.cards.map((e,t)=>(0,i.jsx)(I,{className:`${s===t?"selected":""}`},`nutrient-indicator-${e._key}`))}),Object.values(A).length>0&&(0,i.jsx)(p,{allCycles:A,selectedTile:s,goToNewVideo:M}),O]})})}],718690)},572905,e=>{var i={0:8203,1:8204,2:8205,3:8290,4:8291,5:8288,6:65279,7:8289,8:119155,9:119156,a:119157,b:119158,c:119159,d:119160,e:119161,f:119162},t={0:8203,1:8204,2:8205,3:65279},r={0:String.fromCodePoint(t[0]),1:String.fromCodePoint(t[1]),2:String.fromCodePoint(t[2]),3:String.fromCodePoint(t[3])},n=[,,,,].fill(String.fromCodePoint(t[0])).join(""),a=Object.fromEntries(Object.entries(r).map(e=>[e[1],+e[0]])),o=Object.fromEntries(Object.entries(i).map(e=>e.reverse())),s=`${Object.values(i).map(e=>`\\u{${e.toString(16)}}`).join("")}`,l=RegExp(`[${s}]{4,}`,"gu");function c(e){var i;return{cleaned:e.replace(l,""),encoded:(null==(i=e.match(l))?void 0:i[0])||""}}e.s(["Y",0,l,"O",0,function(e){return e&&JSON.parse(c(JSON.stringify(e)).cleaned)},"K",0,function(e){let i=e.match(l);if(i)return function(e,i=!1){let t=Array.from(e),r=1/0,s=-1;for(let e=0;e<t.length;++e)t[e]===n[0]&&t[e+1]===n[1]&&t[e+2]===n[2]&&t[e+3]===n[3]&&(r=Math.min(r,e),s=Math.max(s,e));if(-1===s)return function(e,i){var t;let r=[];for(let i=.5*e.length;i--;){let t=`${o[e[2*i].codePointAt(0)]}${o[e[2*i+1].codePointAt(0)]}`;r.unshift(String.fromCharCode(parseInt(t,16)))}let n=[],a=[r.join("")],s=10;for(;a.length;){let e=a.shift();try{if(n.push(JSON.parse(e)),i)break}catch(r){if(!s--)throw r;let i=+(null==(t=r.message.match(/\sposition\s(\d+)$/))?void 0:t[1]);if(!i)throw r;a.unshift(e.substring(0,i),e.substring(i))}}return n}(t,i);for(let e=r;e<=s;++e)if(!((t.length-e)%4))try{let r=t.slice(e+4),n=new Uint8Array(r.length/4);for(let e=0;e<n.length;e++)n[e]=a[r[4*e]]<<6|a[r[4*e+1]]<<4|a[r[4*e+2]]<<2|a[r[4*e+3]];let o=new TextDecoder().decode(n);if(i){let e=o.indexOf("\0");return -1===e&&(e=o.length),[JSON.parse(o.slice(0,e))]}return o.split("\0").filter(Boolean).map(e=>JSON.parse(e))}catch{}return[]}(i[0],!0)[0]},"y",0,c])},689860,e=>{var i=e.i(191788),t=e.i(890666);let r={some:0,all:1};e.s(["f",0,function(e,{root:n,margin:a,amount:o,once:s=!1,initial:l=!1}={}){let[c,d]=(0,i.useState)(l);return(0,i.useEffect)(()=>{if(!e.current||s&&c)return;let i={root:n&&n.current||void 0,margin:a,amount:o};return function(e,i,{root:n,margin:a,amount:o="some"}={}){let s=(0,t.f)(e),l=new WeakMap,c=new IntersectionObserver(e=>{e.forEach(e=>{let t=l.get(e.target);if(!!t!==e.isIntersecting)if(e.isIntersecting){let t=i(e.target,e);"function"==typeof t?l.set(e.target,t):c.unobserve(e.target)}else"function"==typeof t&&(t(e),l.delete(e.target))})},{root:n,rootMargin:a,threshold:"number"==typeof o?o:r[o]});return s.forEach(e=>c.observe(e)),()=>c.disconnect()}(e.current,()=>(d(!0),s?void 0:()=>d(!1)),i)},[n,e,a,s,o]),c}],689860)}])})();

//# debugId=dd770187-601a-068a-5b98-88d19f6a7801
//# sourceMappingURL=1o0ob8lnmz6tm.js.map