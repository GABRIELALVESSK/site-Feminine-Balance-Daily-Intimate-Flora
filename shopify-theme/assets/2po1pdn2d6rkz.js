;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="12331f85-4bb3-5cc3-06d2-475a372ccbf7")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[245682,e=>{var i=e.i(391398),t=e.i(760814),r=e.i(401856),a=e.i(341949);let n=`
gap: var(--spacing-4);
svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}`,o={sm:t.m`
    ${r.u}
    padding: 1px var(--spacing-8);
    ${n}
  `,md:t.m`
    ${r._}
    padding: 2px 10px;
    ${n}
  `,lg:t.m`
    ${r._}
    padding: 3px 12px;
    gap: var(--spacing-8);
    svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
  `},s=t.U.span.withConfig({displayName:"styles__BadgeWrapper",componentId:"sc-f145f425-0"})`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  max-width: 100%;
  border-radius: var(--radius-full);
  background-color: ${({$color:e})=>({brand:"var(--fill-brand)","brand-inverse":"var(--fill-primary)",am:"var(--products-am-02-dark)",dm:"var(--products-dm-02-dark)",pm:"var(--products-pm-02-dark)",dvs:"var(--products-dvs-01-dark)","guidance-primary":"var(--guidance-primary)"})[e]};
  color: ${({$color:e})=>"guidance-primary"===e||"brand-inverse"===e?"var(--text-primary)":"var(--text-inverse-primary)"};

  ${({$sizeBase:e})=>o[e]}

  ${({$sizeTablet:e})=>e&&t.m`
      @media ${a.t} {
        ${o[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&t.m`
      @media ${a.o} {
        ${o[e]}
      }
    `}
`;e.s(["f",0,({color:e="guidance-primary",size:t={base:"sm",desktop:"md"},children:r,...a})=>{let n="string"==typeof t?t:t.base,o="string"==typeof t?void 0:t.tablet,l="string"==typeof t?void 0:t.desktop;return(0,i.jsx)(s,{$color:e,$sizeBase:n,$sizeTablet:o,$sizeDesktop:l,...a,children:r})}],245682)},417532,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(849850),a=e.i(852345),n=e.i(760814),o=e.i(487478),s=e.i(41158),l=e.i(401856),c=e.i(341949);let d=n.m`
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
`,u=n.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,h=n.m`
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
`,m=n.m`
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
`,f=n.m`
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
`,g=n.m`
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
`,y=n.m`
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
`,b={sm:n.m`
    ${l.N}
    height: 36px;
    padding: var(--spacing-8) var(--spacing-16);
    gap: var(--spacing-4);
  `,md:n.m`
    ${l.a}
    height: 48px;
    padding: var(--spacing-16) var(--spacing-24);
    gap: var(--spacing-8);
  `},x=n.m`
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
    ${d}
  }

  /* Doubled class so an ancestor's \`* { color }\` (e.g. the DS-01 Hero) can't
     tie the variant color and win on stylesheet order. */
  && {
    ${({$glass:e,$light:i,$outline:t})=>t&&i?y:t?v:e&&i?g:e?f:i?m:h}
  }

  ${({$sizeBase:e})=>b[e]}

  ${({$sizeTablet:e})=>e&&n.m`
      @media ${c.t} {
        ${b[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&n.m`
      @media ${c.o} {
        ${b[e]}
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
`,_=(0,n.U)(o.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${d}
  }
`,w=(0,n.U)(o.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${x}
`,j=(0,n.U)((0,o.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${x}
`,k={ease:a.J,duration:a.m},$={width:0,opacity:0,marginLeft:0,marginRight:0,transition:k},S={width:"auto",opacity:1,transition:k},C={hidden:$,visible:{...S,marginLeft:"var(--spacing-4)",transition:k}},N={hidden:$,visible:{...S,marginRight:"var(--spacing-4)",transition:k}},I={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},A=e=>(0,t.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:a,outline:n,size:o={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:c,onClick:d,children:p,animate:u,className:h,type:m="button","aria-label":f,"data-testid":g,"aria-describedby":v,"aria-expanded":y,"aria-pressed":b,"aria-controls":x,"aria-haspopup":k,"aria-busy":$})=>{let S=(0,r.f)(),U={$light:e,$glass:a,$outline:n,$sizeBase:"string"==typeof o?o:o.base,$sizeTablet:"string"==typeof o?void 0:o.tablet,$sizeDesktop:"string"==typeof o?void 0:o.desktop,$animate:u},P=p;if(u){let{leading:e,trailing:r,text:a}=(e=>{let i=t.Children.toArray(e),r=null,a=null,n=[];for(let[e,t]of i.entries())A(t)?0===e?r=t:a=t:n.push(t);return{leading:r,trailing:a,text:n}})(p);P=S?(0,i.jsxs)(i.Fragment,{children:[e,a,r]}):(0,i.jsxs)(i.Fragment,{children:[e&&(0,i.jsx)(_,{variants:N,children:e}),a,r&&(0,i.jsx)(_,{variants:C,children:r})]})}let R={"aria-label":f,"aria-describedby":v,"aria-expanded":y,"aria-pressed":b,"aria-controls":x,"aria-haspopup":k,"aria-busy":$},E=u&&!S?I:{};return s?(0,i.jsxs)(j,{...U,...E,...R,"data-testid":g,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:h,onClick:d,children:[P,l&&!f&&(0,i.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,i.jsx)(w,{...U,...E,...R,"data-testid":g,type:m,disabled:c,onClick:d,className:h,children:P})}],417532)},490948,687169,855695,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(689860),a=e.i(849850),n=e.i(572905),o=e.i(852345);let s={amount:.12,margin:"0px 0px -8% 0px"},l={...s,once:!0},c={below:{hidden:{y:24},visible:{y:0}},right:{hidden:{x:24},visible:{x:0}}},d={hidden:{opacity:0},visible:{opacity:1}},p=({hidden:e,visible:i},t)=>({hidden:{...e,transition:t.exit},visible:{...i,transition:t.enter}});e.s(["h",0,l,"i",0,e=>p(d,e),"H",0,({reducedMotion:e,duration:i,delay:t})=>e?{enter:{duration:0},exit:{duration:0}}:{enter:{duration:i,ease:o.J,delay:t},exit:{duration:i,ease:o.J}},"Y",0,(e,i)=>p({hidden:{backdropFilter:"blur(0px)"},visible:{backdropFilter:e}},i),"_",0,(e,i,t)=>p(i?c[e]:{hidden:{...c[e].hidden,...d.hidden},visible:{...c[e].visible,...d.visible}},t),"Z",0,()=>{let e=(0,t.useRef)(null),i=!!(0,a.f)(),n=(0,r.f)(e,s),[o,l]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{n&&l(!0)},[n]),{ref:e,isInView:n,hasEnteredView:o,reducedMotion:i}},"f",0,({once:e=!0}={})=>{let i=(0,t.useRef)(null),n=!!(0,a.f)(),o=(0,r.f)(i,{...l,once:e});return{ref:i,isRevealed:n||o,isInView:o,reducedMotion:n}}],687169);let u="decode-glyph-on",h="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",m=/[A-Za-z0-9]/,f=[],g=0,v=e=>{let i=0;for(let t=0;t<f.length;t+=1){let r=f[t],a=!0;e>=r.on&&(r.span.classList.add(u),e>=r.off?(r.final&&(r.span.textContent=r.final),a=!1):e>=r.nextSwap&&(r.span.textContent=h.charAt(Math.floor(Math.random()*h.length)),r.nextSwap=e+40)),a&&(f[i]=r,i+=1)}f.length=i,g=f.length?requestAnimationFrame(v):0};var y=e.i(760814);let b=y.m`
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
`,x=y.U.span.withConfig({displayName:"styles__DecodeRoot",componentId:"sc-349e25a7-0"})`
  ${b}
`,_=y.U.span.withConfig({displayName:"styles__Glyphs",componentId:"sc-349e25a7-1"})`
  ${b}
`,w=y.U.span.withConfig({displayName:"styles__Word",componentId:"sc-349e25a7-2"})`
  ${b}
  white-space: nowrap;
`,j=y.U.span.withConfig({displayName:"styles__Glyph",componentId:"sc-349e25a7-3"})`
  ${b}
  visibility: hidden;

  &.${u} {
    visibility: visible;
  }

  /* Also shows server-rendered glyphs before hydration under reduced motion. */
  @media (prefers-reduced-motion: reduce) {
    visibility: visible;
  }
`,k=(e,i)=>"char"in e?`${i}-${e.char}`:`${i}-${e.key}`,$=e=>"char"in e?e.char:e.node,S=({text:e,play:o,isPinned:s,...c})=>{let{ref:d,words:p,stega:h,signature:y,reducedMotion:b}=((e,i=!0,o=!1)=>{let s,c,d,p=(0,t.useRef)(null),h=!!(0,a.f)(),y=(0,r.f)(p,o?{once:!0,amount:l.amount}:l),b=Array.isArray(e)?e:[e],x=(s=[],c=null,d=()=>(c||(c=[],s.push(c)),c),b.forEach(e=>{"string"!=typeof e?d().push(e):(0,n.y)(e).cleaned.split(/[\t\n\r ]+/).forEach((e,i)=>{i>0&&(c=null),Array.from(e).forEach(e=>d().push({char:e,scrambles:m.test(e)}))})}),s),_=x.map(e=>e.map(e=>"char"in e?e.char:`{${e.key}}`).join("")).join(" "),w=b.map(e=>"string"==typeof e?(0,n.y)(e).encoded:"").join(""),j=(0,t.useRef)(x);j.current=x;let k=h||i&&y;return(0,t.useEffect)(()=>{let e=p.current;if(!h&&k&&e){var i;let t,r,a;return i=j.current,t=Array.from(e.querySelectorAll("[data-decode-glyph]")),r=0,a=performance.now(),i.forEach(i=>{i.forEach((i,n)=>{let o=t[r];if(r+=1,!o)return;let s="char"in i&&i.scrambles?i.char:null,l=a+35*n;f.push({owner:e,span:o,final:s,on:l,off:l+250*!!s,nextSwap:0})}),a+=(i.length-1)*35+112.5}),!g&&f.length&&(g=requestAnimationFrame(v)),()=>(e=>{let i=0;for(let t=0;t<f.length;t+=1){let r=f[t];r.owner===e?r.final&&(r.span.textContent=r.final):(f[i]=r,i+=1)}f.length=i,!f.length&&g&&(cancelAnimationFrame(g),g=0),e.querySelectorAll(`.${u}`).forEach(e=>e.classList.remove(u))})(e)}},[k,h,_]),{ref:p,words:x,stega:w,signature:_,isRevealed:k,reducedMotion:h}})(e,o,s);return(0,i.jsxs)(x,{ref:d,"data-decode":"",...c,children:[h||null,(0,i.jsx)(_,{"aria-hidden":"true",children:p.map((e,r)=>(0,i.jsxs)(t.Fragment,{children:[r>0&&" ",(0,i.jsx)(w,{children:e.map((e,t)=>(0,i.jsx)(j,{"data-decode-glyph":"",className:b?u:void 0,children:$(e)},k(e,t)))})]},`${r}-${e.length}`))},y),(0,i.jsx)("span",{className:"screenreader-only",children:p.map((e,r)=>(0,i.jsxs)(t.Fragment,{children:[r>0&&" ",e.map((e,r)=>(0,i.jsx)(t.Fragment,{children:$(e)},k(e,r)))]},`${r}-${e.length}`))})]})};e.s(["f",0,S],855695);var C=e.i(401856);let N=(e,i)=>i?"var(--guidance-primary)":e?"var(--text-inverse-primary)":"var(--text-primary)",I=y.U.p.withConfig({displayName:"styles__EyebrowRoot",componentId:"sc-aad4d12f-0"})`
  ${C.t}
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  margin: 0;
  color: ${({$light:e,$bright:i})=>N(e,i)};
  text-transform: uppercase;
`,A=y.U.span.withConfig({displayName:"styles__Dot",componentId:"sc-aad4d12f-1"})`
  flex-shrink: 0;
  /* Fixed bullet size from the "Mono Eyebrow" Figma spec */
  width: 9.72px;
  height: 9.72px;
  border-radius: var(--radius-full);
  background-color: ${({$light:e,$bright:i})=>N(e,i)};
  /* The bullet is taller than the uppercase cap height, so centering it on the
     line box leaves it dipping below the baseline. Nudge it up to sit optically
     centered on the caps. */
  transform: translateY(-0.5px);
`;e.s(["f",0,({text:e,play:t,circle:r=!0,light:a=!1,bright:n=!1,...o})=>(0,i.jsxs)(I,{$light:a,$bright:n,...o,children:[r&&(0,i.jsx)(A,{$light:a,$bright:n,"aria-hidden":"true"}),(0,i.jsx)(S,{text:e,play:t})]})],490948)},555789,433820,e=>{var i=e.i(391398),t=e.i(168489),r=e.i(760814);let a=r.U.div.withConfig({displayName:"fallback__FallbackBackground",componentId:"sc-c34d6415-0"})`
  position: absolute;
  inset: 0;
  background-color: var(--fill-neutral-dark);
  display: flex;
  align-items: center;
  justify-content: center;
`,n=r.U.svg.withConfig({displayName:"fallback__MarkSvg",componentId:"sc-c34d6415-1"})`
  display: block;
  flex-shrink: 0;
`,o=()=>(0,i.jsx)(a,{"aria-hidden":"true",children:(0,i.jsx)(n,{width:"13",height:"13",viewBox:"0 0 13.0044 13",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:(0,i.jsx)("path",{d:"M0 6.5C0 10.0933 2.90765 13 6.50216 13C10.0967 13 13.0044 10.0933 13.0044 6.5C13.0044 2.90668 10.0967 0 6.50216 0C2.90765 0 0 2.90668 0 6.5Z",fill:"var(--actions-inverse)"})})});e.s(["f",0,o],433820);var s=e.i(309675);let l={"16:9":r.m`
    aspect-ratio: 16 / 9;
  `,"1:1":r.m`
    aspect-ratio: 1 / 1;
  `,"3:4":r.m`
    aspect-ratio: 3 / 4;
  `,"4:3":r.m`
    aspect-ratio: 4 / 3;
  `,"3:2":r.m`
    aspect-ratio: 3 / 2;
  `,"5:4":r.m`
    aspect-ratio: 5 / 4;
  `,"4:5":r.m`
    aspect-ratio: 4 / 5;
  `},c=r.U.div.withConfig({displayName:"styles__Container",componentId:"sc-365fdf81-0"})`
  position: relative;
  overflow: hidden;
  width: 100%;
  ${({$aspectRatio:e})=>l[e]}
`,d=(0,r.U)(s.default).withConfig({displayName:"styles__StyledImage",componentId:"sc-365fdf81-1"})`
  object-fit: cover;
`,p=r.U.div.withConfig({displayName:"styles__VideoFill",componentId:"sc-365fdf81-2"})`
  position: absolute;
  inset: 0;

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
  }
`,u=(0,t.default)(()=>e.A(884178),{loadableGenerated:{modules:[373549]}});e.s(["f",0,({aspectRatio:e,playbackId:t,src:r,alt:a,className:n,...s})=>(0,i.jsx)(c,{$aspectRatio:e,className:n,children:null!=t?(0,i.jsx)(p,{children:(0,i.jsx)(u,{playbackId:t,height:"100%",width:"100%",muted:!0,autoPlay:!0,loop:!0,...s})}):null!=r?(0,i.jsx)(d,{src:r,alt:a??"",fill:!0}):(0,i.jsx)(o,{})})],555789)},82858,e=>{var i=e.i(391398);let t=[{icon:"gut-barrier",text:(0,i.jsxs)(i.Fragment,{children:["Reduced rumbling in the gut",(0,i.jsx)("sup",{children:"°"})]})},{icon:"gas",text:(0,i.jsxs)(i.Fragment,{children:["Alleviated excess gas",(0,i.jsx)("sup",{children:"°"})]})},{icon:"bloating",text:(0,i.jsxs)(i.Fragment,{children:["Less disruption from bloating",(0,i.jsx)("sup",{children:"°**"})]})}],r=[{icon:"gas",text:(0,i.jsxs)(i.Fragment,{children:["Less bloating after meals",(0,i.jsx)("sup",{children:"°"})]})},{icon:"digestive-health",text:(0,i.jsxs)(i.Fragment,{children:["Improved digestive comfort",(0,i.jsx)("sup",{children:"°"})]})},{icon:"regularity",text:(0,i.jsxs)(i.Fragment,{children:["More regular poops",(0,i.jsx)("sup",{children:"°"})]})}],a=[{icon:"sustained-relief",text:(0,i.jsxs)(i.Fragment,{children:["Feeling lighter more often",(0,i.jsx)("sup",{children:"°"})]})},{icon:"gas",text:(0,i.jsxs)(i.Fragment,{children:["Less gas",(0,i.jsx)("sup",{children:"°"})]})},{icon:"gut-immune-health",text:(0,i.jsxs)(i.Fragment,{children:["Healthier immune system response",(0,i.jsx)("sup",{children:"°††"})]})}],n=[{icon:"regularity-clock",text:(0,i.jsxs)(i.Fragment,{children:["Improved bowel movements",(0,i.jsx)("sup",{children:"°"})]})},{icon:"digestive-health",text:(0,i.jsxs)(i.Fragment,{children:["Reduced occasional constipation",(0,i.jsx)("sup",{children:"°"})]})},{icon:"regularity",text:(0,i.jsxs)(i.Fragment,{children:["Less food avoidance",(0,i.jsx)("sup",{children:"°"})]})}],o="I00mLU96d012xYcfMhHJvgUlqhfdq3y62guS7AAlHpKdE",s="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,ar_1:1,c_fill,w_680/member-experience/table_of_contents",l=[{chapterId:1,chapterLabel:"Week 01",headline:"Your journey starts here",benefits:t,valueDriver:{title:"You’ve earned 25% off",description:"Add another Seed formulation to your routine and save big.",playbackId:o},href:"/account/journey/ds-01/ch1"},{chapterId:2,chapterLabel:"Week 02",headline:"Your gut is finding its rhythm",benefits:r,valueDriver:{title:"Access to our experts",description:"Get your questions answered by Seed’s researchers with SciCare.",imageSrc:`${s}/value-driver-scicare.png`,imageAlt:"A hand holding coral, from Seed’s research"},href:"/account/journey/ds-01/ch2"},{chapterId:3,chapterLabel:"Month 01",headline:"Your consistency is showing",benefits:a,valueDriver:{title:"30 days free on OPEN",description:"Relax with breathwork + meditation, set to sounds from the microbiome.",imageSrc:`${s}/value-driver-seed-open.png`,imageAlt:"Seed × OPEN breathwork and meditation"},href:"/account/journey/ds-01/ch3"},{chapterId:4,chapterLabel:"Month 03",headline:"Your microbiome is thriving",benefits:n,valueDriver:{title:"Save up to $90/year",description:(0,i.jsxs)(i.Fragment,{children:["Get discounted 3- or 6-month refills with our Sustainable Refill Program.",(0,i.jsx)("sup",{children:"◊"})]}),imageSrc:`${s}/value-driver-srp.png`,imageAlt:"Refilling a Seed jar from a Sustainable Refill Program pouch"},href:"/account/journey/ds-01/ch4"}];e.s(["y",0,o,"p",0,l])},216586,e=>{e.s(["f",0,(e,i=!1)=>{i||window.scrollTo(0,0);let t=document.querySelector("header"),r=t&&t.querySelector(".item.active");t&&t.classList.remove("active"),r&&r.classList.remove("active");let a=document.querySelector("html"),n=a&&[...a.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));a.classList.remove(e)}a.removeAttribute("page-type"),e.page_type&&a.setAttribute("page-type",e.page_type),e.page_class&&a.classList.add(...e.page_class.split(" "));let o=new CustomEvent("drawer_close");window.dispatchEvent(o)}])},572905,e=>{var i={0:8203,1:8204,2:8205,3:8290,4:8291,5:8288,6:65279,7:8289,8:119155,9:119156,a:119157,b:119158,c:119159,d:119160,e:119161,f:119162},t={0:8203,1:8204,2:8205,3:65279},r={0:String.fromCodePoint(t[0]),1:String.fromCodePoint(t[1]),2:String.fromCodePoint(t[2]),3:String.fromCodePoint(t[3])},a=[,,,,].fill(String.fromCodePoint(t[0])).join(""),n=Object.fromEntries(Object.entries(r).map(e=>[e[1],+e[0]])),o=Object.fromEntries(Object.entries(i).map(e=>e.reverse())),s=`${Object.values(i).map(e=>`\\u{${e.toString(16)}}`).join("")}`,l=RegExp(`[${s}]{4,}`,"gu");function c(e){var i;return{cleaned:e.replace(l,""),encoded:(null==(i=e.match(l))?void 0:i[0])||""}}e.s(["Y",0,l,"O",0,function(e){return e&&JSON.parse(c(JSON.stringify(e)).cleaned)},"K",0,function(e){let i=e.match(l);if(i)return function(e,i=!1){let t=Array.from(e),r=1/0,s=-1;for(let e=0;e<t.length;++e)t[e]===a[0]&&t[e+1]===a[1]&&t[e+2]===a[2]&&t[e+3]===a[3]&&(r=Math.min(r,e),s=Math.max(s,e));if(-1===s)return function(e,i){var t;let r=[];for(let i=.5*e.length;i--;){let t=`${o[e[2*i].codePointAt(0)]}${o[e[2*i+1].codePointAt(0)]}`;r.unshift(String.fromCharCode(parseInt(t,16)))}let a=[],n=[r.join("")],s=10;for(;n.length;){let e=n.shift();try{if(a.push(JSON.parse(e)),i)break}catch(r){if(!s--)throw r;let i=+(null==(t=r.message.match(/\sposition\s(\d+)$/))?void 0:t[1]);if(!i)throw r;n.unshift(e.substring(0,i),e.substring(i))}}return a}(t,i);for(let e=r;e<=s;++e)if(!((t.length-e)%4))try{let r=t.slice(e+4),a=new Uint8Array(r.length/4);for(let e=0;e<a.length;e++)a[e]=n[r[4*e]]<<6|n[r[4*e+1]]<<4|n[r[4*e+2]]<<2|n[r[4*e+3]];let o=new TextDecoder().decode(a);if(i){let e=o.indexOf("\0");return -1===e&&(e=o.length),[JSON.parse(o.slice(0,e))]}return o.split("\0").filter(Boolean).map(e=>JSON.parse(e))}catch{}return[]}(i[0],!0)[0]},"y",0,c])},689860,e=>{var i=e.i(191788),t=e.i(890666);let r={some:0,all:1};e.s(["f",0,function(e,{root:a,margin:n,amount:o,once:s=!1,initial:l=!1}={}){let[c,d]=(0,i.useState)(l);return(0,i.useEffect)(()=>{if(!e.current||s&&c)return;let i={root:a&&a.current||void 0,margin:n,amount:o};return function(e,i,{root:a,margin:n,amount:o="some"}={}){let s=(0,t.f)(e),l=new WeakMap,c=new IntersectionObserver(e=>{e.forEach(e=>{let t=l.get(e.target);if(!!t!==e.isIntersecting)if(e.isIntersecting){let t=i(e.target,e);"function"==typeof t?l.set(e.target,t):c.unobserve(e.target)}else"function"==typeof t&&(t(e),l.delete(e.target))})},{root:a,rootMargin:n,threshold:"number"==typeof o?o:r[o]});return s.forEach(e=>c.observe(e)),()=>c.disconnect()}(e.current,()=>(d(!0),s?void 0:()=>d(!1)),i)},[a,e,n,s,o]),c}],689860)},711632,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(958678),a=e.i(470071),n=e.i(573099),o=e.i(245682),s=e.i(417532),l=e.i(490948),c=e.i(555789),d=e.i(855938),p=e.i(833874),u=e.i(869436),h=e.i(312895),m=e.i(329081),f=e.i(82858),g=e.i(115669),v=e.i(963738),y=e.i(808068),b=e.i(760814),x=e.i(401856),_=e.i(341949),w=e.i(148225);let j=b.U.div.withConfig({displayName:"styles__PageBackdrop",componentId:"sc-fd949eb1-0"})`
  background-color: var(--fill-brand);
`,k=b.U.div.withConfig({displayName:"styles__PageSurface",componentId:"sc-fd949eb1-1"})`
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
  background-color: var(--fill-primary);
`,$=b.U.div.withConfig({displayName:"styles__Page",componentId:"sc-fd949eb1-2"})`
  ${w.hT}
  margin: 0 auto;
  padding: var(--spacing-16);
`,S=b.U.section.withConfig({displayName:"styles__Hero",componentId:"sc-fd949eb1-3"})`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 757px;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background-color: var(--fill-brand);
  color: var(--text-inverse-primary);

  @media ${_.o} {
    min-height: 804px;
  }
`,C=b.U.img.withConfig({displayName:"styles__Photo",componentId:"sc-fd949eb1-4"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`,N=b.U.div.withConfig({displayName:"styles__Scrim",componentId:"sc-fd949eb1-5"})`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    transparent 21%,
    var(--scrim-dark-20) 27%,
    var(--scrim-dark-20) 46%,
    transparent 50%
  );

  @media ${_.o} {
    background: linear-gradient(
      90deg,
      var(--scrim-dark-20) 24%,
      transparent 36%
    );
  }
`,I=b.U.div.withConfig({displayName:"styles__Content",componentId:"sc-fd949eb1-6"})`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  gap: var(--spacing-24);
  padding: var(--spacing-16) var(--spacing-16) var(--spacing-40);

  @media ${_.o} {
    justify-content: center;
    padding: var(--spacing-48);
  }
`,A="582px",U=b.U.div.withConfig({displayName:"styles__Offer",componentId:"sc-fd949eb1-7"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-8);
`,P=b.U.h1.withConfig({displayName:"styles__Headline",componentId:"sc-fd949eb1-8"})`
  ${x.q}
  max-width: ${A};
  margin-bottom: var(--spacing-8);
  color: var(--text-inverse-primary);

  sup {
    font-size: 50%;
    line-height: 0;
    vertical-align: super;
    color: inherit;
  }

  @media ${_.o} {
    ${x.T}
  }
`,R=b.U.p.withConfig({displayName:"styles__Prices",componentId:"sc-fd949eb1-9"})`
  ${x.v}
  display: flex;
  gap: var(--spacing-8);
  color: var(--text-inverse-primary);
`,E=b.U.s.withConfig({displayName:"styles__OriginalPrice",componentId:"sc-fd949eb1-10"})`
  font: inherit;
  letter-spacing: inherit;
  color: var(--text-inverse-secondary);
`,F=b.U.span.withConfig({displayName:"styles__NoWrap",componentId:"sc-fd949eb1-11"})`
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  white-space: nowrap;
`,T=b.U.span.withConfig({displayName:"styles__SalePrice",componentId:"sc-fd949eb1-12"})`
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
`,O=b.U.p.withConfig({displayName:"styles__Footnote",componentId:"sc-fd949eb1-13"})`
  ${x.N}
  max-width: ${A};
  color: var(--text-inverse-secondary);
`,D=b.U.div.withConfig({displayName:"styles__Benefits",componentId:"sc-fd949eb1-14"})`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  padding: var(--spacing-16);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${x.Y};
  -webkit-backdrop-filter: ${x.Y};
`,Y=b.U.ul.withConfig({displayName:"styles__BenefitList",componentId:"sc-fd949eb1-15"})`
  display: flex;
  gap: var(--spacing-24);
  margin: 0 calc(-1 * var(--spacing-16));
  padding: 0 var(--spacing-16);
  list-style: none;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--spacing-16);
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media ${_.w} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    overflow: visible;
  }

  @media ${_.P} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,L=b.U.li.withConfig({displayName:"styles__Benefit",componentId:"sc-fd949eb1-16"})`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: var(--spacing-16);
  width: 290px;
  scroll-snap-align: start;

  @media ${_.w} {
    width: auto;
  }
`,B=b.U.div.withConfig({displayName:"styles__BenefitMedia",componentId:"sc-fd949eb1-17"})`
  flex-shrink: 0;
  width: 75px;
  overflow: hidden;
  border-radius: var(--radius-sm);
`,M=b.U.div.withConfig({displayName:"styles__BenefitCopy",componentId:"sc-fd949eb1-18"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  max-width: 235px;
`,q=b.U.p.withConfig({displayName:"styles__BenefitTitle",componentId:"sc-fd949eb1-19"})`
  ${x.w}
  color: var(--text-inverse-primary);
`,W=b.U.p.withConfig({displayName:"styles__BenefitDescription",componentId:"sc-fd949eb1-20"})`
  ${x.N}
  color: var(--text-inverse-secondary);

  sup {
    font-size: 64.5%;
    line-height: 0;
    vertical-align: baseline;
    color: inherit;
  }
`,H="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto",z={desktop:`${H}/c_crop,x_45,y_449,w_1718,h_981/v1791998306/subscription_benefits_hero.png`,mobile:`${H}/c_crop,x_836,y_424,w_617,h_1304/v1792091696/subscription_benefits_hero_mobile.png`},G="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,ar_1:1,c_fill,w_300",J=[{title:"25% off additional products",description:"Add another Seed formulation to your routine and save big.",playbackId:f.y,imageAlt:"Another Seed formulation joining a DS-01® routine"},{title:"30 days free on OPEN",description:"Relax with breathwork + meditation, set to sounds from the microbiome.",imageSrc:`${G}/member-experience/table_of_contents/value-driver-seed-open.png`,imageAlt:"Seed × OPEN breathwork and meditation"},{title:"Access to our experts",description:"Get your questions answered by Seed’s researchers with SciCare.",imageSrc:`${G}/member-experience/table_of_contents/value-driver-scicare.png`,imageAlt:"A hand holding coral, from Seed’s research"},{title:"Save up to $90/year",description:(0,i.jsxs)(i.Fragment,{children:["Get discounted 3- or 6-month refills with our Sustainable Refill Program.",(0,i.jsx)("sup",{children:"◊"})]}),imageSrc:`${G}/member-experience/table_of_contents/value-driver-srp.png`,imageAlt:"Refilling a Seed jar from a Sustainable Refill Program pouch"}],K=()=>{let{openCart:e}=(0,t.useContext)(d.$),{getProduct:r,currencyCode:a}=(0,t.useContext)(p.R),n=h.g.DAILY_SYNBIOTIC,f=Number(r(n)?.shopifyData?.price?.amount),b=(0,v.M)(f,25),x=Number.isFinite(f)&&f>0&&null!=b;return(0,i.jsx)(j,{children:(0,i.jsx)(k,{children:(0,i.jsx)($,{children:(0,i.jsxs)(S,{children:[(0,i.jsxs)("picture",{children:[(0,i.jsx)("source",{media:`(max-width: ${y.f.l-1}px)`,srcSet:z.mobile}),(0,i.jsx)(C,{src:z.desktop,alt:"A smiling person holding a DS-01® capsule outdoors"})]}),(0,i.jsx)(N,{"aria-hidden":"true"}),(0,i.jsxs)(I,{children:[(0,i.jsxs)(U,{children:[(0,i.jsxs)(P,{children:["Subscribe to"," ",(0,i.jsxs)(F,{children:["DS-01",(0,i.jsx)("sup",{children:"®"}),"+"]})," ","take ",25,"% off your first month."]}),(0,i.jsxs)(o.f,{children:["Save ",25,"%"]}),x&&(0,i.jsxs)(R,{children:[(0,i.jsx)(T,{children:(0,g.i)(b,a)}),(0,i.jsxs)(E,{children:[(0,i.jsx)("span",{className:"screenreader-only",children:"Regular price "}),(0,g.i)(f,a)]})]})]}),(0,i.jsx)(s.f,{light:!0,size:"md",onClick:()=>{let i=(0,m.c)()??"WELCOME25";(0,u.t)("Start Now","Subscription Benefits",{product_sku:n,promo_code:i,discount_percent:25}),e({skus:[n],promoCode:i})},children:"Start Now"}),(0,i.jsxs)(O,{children:["30-day supply delivered monthly.",(0,i.jsx)("br",{}),"Pause or cancel anytime."]})]}),(0,i.jsxs)(D,{children:[(0,i.jsx)(l.f,{text:"Included in your subscription",light:!0}),(0,i.jsx)(Y,{children:J.map(({title:e,description:t,playbackId:r,imageSrc:a,imageAlt:n})=>(0,i.jsxs)(L,{children:[(0,i.jsx)(B,{children:(0,i.jsx)(c.f,{aspectRatio:"1:1",playbackId:r,src:a,alt:n})}),(0,i.jsxs)(M,{children:[(0,i.jsx)(q,{children:e}),(0,i.jsx)(W,{children:t})]})]},e))})]})]})})})})};var V=e.i(816179),X=e.i(216586);let Q={page_type:"default",page_class:"page-subscription-benefits",page_name:"Subscription Benefits",page_title:"Subscribe to DS-01®",page_description:a.default.page_desc},Z={lines:["°These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.","◊ Save 10% on each shipment when you enroll in a 3-month plan. Save 15% on each shipment when you enroll in a 6-month plan."],renderLinesAsPrimary:!0},ee=Object.assign(()=>((0,t.useEffect)(()=>{(0,X.f)(Q)},[]),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.default,{children:[(0,i.jsx)("title",{children:`${n.default.brand} • ${Q.page_title}`}),(0,i.jsx)("meta",{name:"description",content:Q.page_description}),(0,i.jsx)("meta",{name:"robots",content:"noindex"})]}),(0,i.jsx)(K,{})]})),{getLayout:(e,i)=>(0,V.f)(e,{...i,footerDisclaimerConfig:Z})});e.s(["default",0,ee],711632)}],668533,(e,i,t)=>{let r="/subscription-benefits";(window.__NEXT_P=window.__NEXT_P||[]).push([r,()=>e.r(711632)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([r])})},470071,(e,i,t)=>{i.exports={account:"Settings",amount:"AMOUNT",banner_title:"Enroll in our Sustainable Refill Program",banner_title_ds:"Save up to $90 per year with 3 or 6 month refills.",banner_subtext_ds:"Receive DS-01® refills 3 or 6 months at a time with a <b>Sustainable Refill Program</b>—that's fewer shipments to track, fewer emissions created, and extra savings for you.",drawer_banner_button:"Switch Plans and Save",cancel_blurb_3:"If you can, please provide any additional feedback below, to help us and our collective community to learn, improve, and make a greater impact (optional):",cancel_blurb_4:"We know a lot about our bodies from centuries of research, but we also know that your experience is uniquely yours. In science, we call this N-of-1.",cancel_blurb_5:"It's easy to skip a delivery.",cancel_blurb_6:"We understand—sometimes, your refill comes too soon.",cancel_blurb_7:"Choose to skip a delivery below, or select a new next delivery date. You can reschedule at any time in your account, and you'll get a reminder 3 days before each new shipment so you can make future changes.",discount_blurb_1:"We value your membership in our ecosystem",discount_blurb_2:"We'd like to extend an offer of 20% off your next shipment.",discount_blurb_5:"To apply this discount and continue your subscription, click the button below.",discount_button_1:"Apply Discount & Keep Subscription",reschedule_button_1:"Reschedule My Shipment",delay_1:"Delay One Month",delay_2:"Delay Two Months",delay_3:"Select Next Date",charge:"CHARGE",date:"DATE",have_more:"Have more questions? Visit our <a href='https://help.seed.com'>FAQ</a>.",home:"Home",invalid_phone:"Please enter a valid phone number",invoice:"Invoice",see_you_go:"we don't want to see you go.",need_help:"Need Help?",next_shipment:"NEXT SHIPMENT",next_shipment2:"Next Shipment",no_active_subscriptions:"You do not have any active subscriptions.",no_subscription_title:"You don't have any active subscriptions.",order:"ORDER",order_history:"Order History",page_desc:"My Seed Account",products:"PRODUCTS",quantity:"QUANTITY",subscription:"ACTIVE SUBSCRIPTIONS",refer:"Refer",referral_fraud:"You are unable to participate in the Referral program. If you believe you are seeing this by mistake, please contact care@seed.com",referral_nosub:"After placing your first order, you'll unlock access to Seed's referral program. This is part of InnerCircle, our Loyalty Program open to all Seed members. Questions? Please contact care@seed.com",srp_enroll_cta:"Enroll Now",srp_enroll_cta2:"Save with Sustainable Refills",srp_unenroll_cta:"Unenroll from Savings",subscriptions:"Subscriptions",success_settings:"Success",success_subscription_cancelled:"Your subscription has been canceled.",cancellation_email_alert:"You'll receive an email confirming your cancellation in a few minutes.",cancellation_payment_processing_error:"Your payment is processing. Please try again in a few minutes to cancel future renewals. Your current order cannot be canceled or refunded.",success_subscription_ship_saved:"Success—your subscription details were updated and will take effect on your next billing cycle.",last_thoughts:"Thank you for letting us know.",teaser_message:"Something new is coming soon. Collect points now to save on what's next.",teaser_message_mobile:"Something new is coming soon.",tracking_number:"TRACKING",tracking_unavailable:"_",update_error:"We were unable to update your account information.  Please verify your information and try again.",points_expiration:"Your InnerCircle points will expire in 90 days. Reactivate your subscription within that time to keep your points.",update_payment_contact:"We are making some updates right now. To update your payment method, please contact our Care team."}}]);

//# debugId=12331f85-4bb3-5cc3-06d2-475a372ccbf7
//# sourceMappingURL=3r9i3h-y06_7n.js.map