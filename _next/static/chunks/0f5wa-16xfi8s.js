;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="aa30ae04-8cfd-4741-5308-030c8b11462e")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,186233,189028,e=>{var t=e.i(292905),r=e.i(893930),n=e.i(285700),i=e.i(501257);async function a(){return await (await (0,i.j)("/api/external/loyalty/redemption/")).json()}async function o(){return await (await (0,i.j)("/api/external/loyalty/campaign/")).json()}async function s(){return await (await (0,i.j)("/api/external/loyalty/history/")).json()}async function l(){return await (await (0,i.j)("/api/external/loyalty/points/")).json()}async function c(){return await (await (0,i.j)("/api/external/loyalty/expiration/")).json()}async function d(e){return await (await (0,i.L)("/api/external/loyalty/redemption/",e)).json()}async function u(e){return await (await (0,i.L)("/ecommerce/purchase/loyalty-shopify/",e)).json()}async function f(e){return await (await (0,i.L)("/ecommerce/purchase/loyalty/",e)).json()}async function p(e){return await (0,i.L)("/api/external/loyalty/custom-action/",e)}e.s(["U",0,f,"a",0,d,"w",0,u],189028);let h=e=>{e.invalidateQueries({queryKey:["loyaltyPoints"]}),e.invalidateQueries({queryKey:["loyaltyHistory"]})};e.s(["T",0,()=>(0,r.f)({queryKey:["loyaltyCampaigns"],queryFn:()=>o()}),"m",0,()=>(0,r.f)({queryKey:["loyaltyHistory"],queryFn:()=>s()}),"k",0,()=>(0,r.f)({queryKey:["loyaltyPointExpiration"],queryFn:()=>c()}),"Z",0,()=>(0,r.f)({queryKey:["loyaltyPoints"],queryFn:()=>l()}),"P",0,()=>(0,r.f)({queryKey:["loyaltyRedemptions"],queryFn:()=>a()}),"x",0,()=>{let e=(0,n.d)();return(0,t.f)({mutationFn:async e=>{try{let t=await f(e);if(t)return t;throw Error("Coupon redemption checkout failed")}catch(e){throw Error(e instanceof Error?e.message:"Coupon redemption checkout failed")}},onSuccess:()=>{e.invalidateQueries({queryKey:["loyaltyPoints"]}),e.invalidateQueries({queryKey:["loyaltyHistory"]}),e.invalidateQueries({queryKey:["loyaltyRedemptions"]}),e.invalidateQueries({queryKey:["subscriptions"]}),e.invalidateQueries({queryKey:["subscriptionsV1"]})}})},"M",0,()=>{let e=(0,n.d)();return(0,t.f)({mutationFn:async e=>{try{let t=await d({redemptionOptionId:e});if(t)return t;throw Error(`Unexpected response status: ${t?.status}`)}catch(e){throw Error(e instanceof Error?e.message:"Redemption failed")}},onSuccess:()=>{h(e)}})},"S",0,()=>{let e=(0,n.d)();return(0,t.f)({mutationFn:async e=>{try{let t=await p({action_name:e});if(t)return t;throw Error("Failed to post Yotpo custom action")}catch(e){throw Error(e instanceof Error?e.message:"Custom action failed")}},onSuccess:()=>{h(e)}})}],186233)},113324,e=>{var t=e.i(391398),r=e.i(687169),n=e.i(760814),i=e.i(487478);let a=n.m`
  @media (prefers-reduced-motion: reduce) {
    opacity: 1 !important;
    transform: none !important;
  }
`,o=(0,n.U)(i.f.div).withConfig({displayName:"styles__FadeInRoot",componentId:"sc-272eb129-0"})`
  ${({$glass:e})=>e&&"position: relative;"}
  ${a}
`,s=(0,n.U)(i.f.div).withConfig({displayName:"styles__GlassLayer",componentId:"sc-272eb129-1"})`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
`,l=(0,n.U)(i.f.div).withConfig({displayName:"styles__GlassContent",componentId:"sc-272eb129-2"})`
  position: relative;
  height: 100%;
  ${a}
`,c=.9;e.s(["I",0,c,"U",0,({children:e,delayStep:n=0,duration:i=c,from:a="below",glass:d,revealed:u,...f})=>{let{ref:p,isInView:h,reducedMotion:m}=(0,r.f)({once:!1}),g=m||(u??h),y=(0,r.H)({reducedMotion:m,duration:i,delay:.08*n});return(0,t.jsx)(o,{ref:p,"data-fade-in":"","data-fade-in-delay":n||void 0,$glass:!!d,variants:(0,r._)(a,!!d,y),initial:"hidden",animate:g?"visible":"hidden",...f,children:d?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(s,{"aria-hidden":"true",variants:(0,r.Y)(d,y)}),(0,t.jsx)(l,{variants:(0,r.i)(y),children:e})]}):e})}],113324)},245682,e=>{var t=e.i(391398),r=e.i(760814),n=e.i(401856),i=e.i(341949);let a=`
gap: var(--spacing-4);
svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}`,o={sm:r.m`
    ${n.u}
    padding: 1px var(--spacing-8);
    ${a}
  `,md:r.m`
    ${n._}
    padding: 2px 10px;
    ${a}
  `,lg:r.m`
    ${n._}
    padding: 3px 12px;
    gap: var(--spacing-8);
    svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
  `},s=r.U.span.withConfig({displayName:"styles__BadgeWrapper",componentId:"sc-f145f425-0"})`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  max-width: 100%;
  border-radius: var(--radius-full);
  background-color: ${({$color:e})=>({brand:"var(--fill-brand)","brand-inverse":"var(--fill-primary)",am:"var(--products-am-02-dark)",dm:"var(--products-dm-02-dark)",pm:"var(--products-pm-02-dark)",dvs:"var(--products-dvs-01-dark)","guidance-primary":"var(--guidance-primary)"})[e]};
  color: ${({$color:e})=>"guidance-primary"===e||"brand-inverse"===e?"var(--text-primary)":"var(--text-inverse-primary)"};

  ${({$sizeBase:e})=>o[e]}

  ${({$sizeTablet:e})=>e&&r.m`
      @media ${i.t} {
        ${o[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&r.m`
      @media ${i.o} {
        ${o[e]}
      }
    `}
`;e.s(["f",0,({color:e="guidance-primary",size:r={base:"sm",desktop:"md"},children:n,...i})=>{let a="string"==typeof r?r:r.base,o="string"==typeof r?void 0:r.tablet,l="string"==typeof r?void 0:r.desktop;return(0,t.jsx)(s,{$color:e,$sizeBase:a,$sizeTablet:o,$sizeDesktop:l,...i,children:n})}],245682)},417532,e=>{var t=e.i(391398),r=e.i(191788),n=e.i(849850),i=e.i(852345),a=e.i(760814),o=e.i(487478),s=e.i(41158),l=e.i(401856),c=e.i(341949);let d=a.m`
  fill: currentColor;
  stroke: currentColor;
  color: currentColor;
  * {
    color: currentColor;
  }
`,u=a.m`
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.2s ease-in-out;
`,f=a.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,p=a.m`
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
`,h=a.m`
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
`,m=a.m`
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
`,g=a.m`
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
`,y=a.m`
  background-color: transparent;
  color: var(--actions-primary);
  border: var(--stroke-default) solid var(--actions-primary);
  ${f}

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
`,v=a.m`
  background-color: transparent;
  color: var(--actions-inverse);
  border: var(--stroke-default) solid var(--actions-inverse);
  ${f}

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
`,b={sm:a.m`
    ${l.N}
    height: 36px;
    padding: var(--spacing-8) var(--spacing-16);
    gap: var(--spacing-4);
  `,md:a.m`
    ${l.a}
    height: 48px;
    padding: var(--spacing-16) var(--spacing-24);
    gap: var(--spacing-8);
  `},x=a.m`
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
    ${({$glass:e,$light:t,$outline:r})=>r&&t?v:r?y:e&&t?g:e?m:t?h:p}
  }

  ${({$sizeBase:e})=>b[e]}

  ${({$sizeTablet:e})=>e&&a.m`
      @media ${c.t} {
        ${b[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&a.m`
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

  ${({$animate:e})=>e&&a.m`
      gap: 0;
    `}
`,w=(0,a.U)(o.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${d}
  }
`,k=(0,a.U)(o.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${x}
`,$=(0,a.U)((0,o.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${x}
`,j={ease:i.J,duration:i.m},C={width:0,opacity:0,marginLeft:0,marginRight:0,transition:j},E={width:"auto",opacity:1,transition:j},A={hidden:C,visible:{...E,marginLeft:"var(--spacing-4)",transition:j}},S={hidden:C,visible:{...E,marginRight:"var(--spacing-4)",transition:j}},I={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},_=e=>(0,r.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:i,outline:a,size:o={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:c,onClick:d,children:u,animate:f,className:p,type:h="button","aria-label":m,"data-testid":g,"aria-describedby":y,"aria-expanded":v,"aria-pressed":b,"aria-controls":x,"aria-haspopup":j,"aria-busy":C})=>{let E=(0,n.f)(),N={$light:e,$glass:i,$outline:a,$sizeBase:"string"==typeof o?o:o.base,$sizeTablet:"string"==typeof o?void 0:o.tablet,$sizeDesktop:"string"==typeof o?void 0:o.desktop,$animate:f},F=u;if(f){let{leading:e,trailing:n,text:i}=(e=>{let t=r.Children.toArray(e),n=null,i=null,a=[];for(let[e,r]of t.entries())_(r)?0===e?n=r:i=r:a.push(r);return{leading:n,trailing:i,text:a}})(u);F=E?(0,t.jsxs)(t.Fragment,{children:[e,i,n]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(w,{variants:S,children:e}),i,n&&(0,t.jsx)(w,{variants:A,children:n})]})}let P={"aria-label":m,"aria-describedby":y,"aria-expanded":v,"aria-pressed":b,"aria-controls":x,"aria-haspopup":j,"aria-busy":C},L=f&&!E?I:{};return s?(0,t.jsxs)($,{...N,...L,...P,"data-testid":g,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:p,onClick:d,children:[F,l&&!m&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)(k,{...N,...L,...P,"data-testid":g,type:h,disabled:c,onClick:d,className:p,children:F})}],417532)},490948,687169,855695,e=>{var t=e.i(391398),r=e.i(191788),n=e.i(689860),i=e.i(849850),a=e.i(572905),o=e.i(852345);let s={amount:.12,margin:"0px 0px -8% 0px"},l={...s,once:!0},c={below:{hidden:{y:24},visible:{y:0}},right:{hidden:{x:24},visible:{x:0}}},d={hidden:{opacity:0},visible:{opacity:1}},u=({hidden:e,visible:t},r)=>({hidden:{...e,transition:r.exit},visible:{...t,transition:r.enter}});e.s(["h",0,l,"i",0,e=>u(d,e),"H",0,({reducedMotion:e,duration:t,delay:r})=>e?{enter:{duration:0},exit:{duration:0}}:{enter:{duration:t,ease:o.J,delay:r},exit:{duration:t,ease:o.J}},"Y",0,(e,t)=>u({hidden:{backdropFilter:"blur(0px)"},visible:{backdropFilter:e}},t),"_",0,(e,t,r)=>u(t?c[e]:{hidden:{...c[e].hidden,...d.hidden},visible:{...c[e].visible,...d.visible}},r),"Z",0,()=>{let e=(0,r.useRef)(null),t=!!(0,i.f)(),a=(0,n.f)(e,s),[o,l]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{a&&l(!0)},[a]),{ref:e,isInView:a,hasEnteredView:o,reducedMotion:t}},"f",0,({once:e=!0}={})=>{let t=(0,r.useRef)(null),a=!!(0,i.f)(),o=(0,n.f)(t,{...l,once:e});return{ref:t,isRevealed:a||o,isInView:o,reducedMotion:a}}],687169);let f="decode-glyph-on",p="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",h=/[A-Za-z0-9]/,m=[],g=0,y=e=>{let t=0;for(let r=0;r<m.length;r+=1){let n=m[r],i=!0;e>=n.on&&(n.span.classList.add(f),e>=n.off?(n.final&&(n.span.textContent=n.final),i=!1):e>=n.nextSwap&&(n.span.textContent=p.charAt(Math.floor(Math.random()*p.length)),n.nextSwap=e+40)),i&&(m[t]=n,t+=1)}m.length=t,g=m.length?requestAnimationFrame(y):0};var v=e.i(760814);let b=v.m`
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
`,x=v.U.span.withConfig({displayName:"styles__DecodeRoot",componentId:"sc-349e25a7-0"})`
  ${b}
`,w=v.U.span.withConfig({displayName:"styles__Glyphs",componentId:"sc-349e25a7-1"})`
  ${b}
`,k=v.U.span.withConfig({displayName:"styles__Word",componentId:"sc-349e25a7-2"})`
  ${b}
  white-space: nowrap;
`,$=v.U.span.withConfig({displayName:"styles__Glyph",componentId:"sc-349e25a7-3"})`
  ${b}
  visibility: hidden;

  &.${f} {
    visibility: visible;
  }

  /* Also shows server-rendered glyphs before hydration under reduced motion. */
  @media (prefers-reduced-motion: reduce) {
    visibility: visible;
  }
`,j=(e,t)=>"char"in e?`${t}-${e.char}`:`${t}-${e.key}`,C=e=>"char"in e?e.char:e.node,E=({text:e,play:o,isPinned:s,...c})=>{let{ref:d,words:u,stega:p,signature:v,reducedMotion:b}=((e,t=!0,o=!1)=>{let s,c,d,u=(0,r.useRef)(null),p=!!(0,i.f)(),v=(0,n.f)(u,o?{once:!0,amount:l.amount}:l),b=Array.isArray(e)?e:[e],x=(s=[],c=null,d=()=>(c||(c=[],s.push(c)),c),b.forEach(e=>{"string"!=typeof e?d().push(e):(0,a.y)(e).cleaned.split(/[\t\n\r ]+/).forEach((e,t)=>{t>0&&(c=null),Array.from(e).forEach(e=>d().push({char:e,scrambles:h.test(e)}))})}),s),w=x.map(e=>e.map(e=>"char"in e?e.char:`{${e.key}}`).join("")).join(" "),k=b.map(e=>"string"==typeof e?(0,a.y)(e).encoded:"").join(""),$=(0,r.useRef)(x);$.current=x;let j=p||t&&v;return(0,r.useEffect)(()=>{let e=u.current;if(!p&&j&&e){var t;let r,n,i;return t=$.current,r=Array.from(e.querySelectorAll("[data-decode-glyph]")),n=0,i=performance.now(),t.forEach(t=>{t.forEach((t,a)=>{let o=r[n];if(n+=1,!o)return;let s="char"in t&&t.scrambles?t.char:null,l=i+35*a;m.push({owner:e,span:o,final:s,on:l,off:l+250*!!s,nextSwap:0})}),i+=(t.length-1)*35+112.5}),!g&&m.length&&(g=requestAnimationFrame(y)),()=>(e=>{let t=0;for(let r=0;r<m.length;r+=1){let n=m[r];n.owner===e?n.final&&(n.span.textContent=n.final):(m[t]=n,t+=1)}m.length=t,!m.length&&g&&(cancelAnimationFrame(g),g=0),e.querySelectorAll(`.${f}`).forEach(e=>e.classList.remove(f))})(e)}},[j,p,w]),{ref:u,words:x,stega:k,signature:w,isRevealed:j,reducedMotion:p}})(e,o,s);return(0,t.jsxs)(x,{ref:d,"data-decode":"",...c,children:[p||null,(0,t.jsx)(w,{"aria-hidden":"true",children:u.map((e,n)=>(0,t.jsxs)(r.Fragment,{children:[n>0&&" ",(0,t.jsx)(k,{children:e.map((e,r)=>(0,t.jsx)($,{"data-decode-glyph":"",className:b?f:void 0,children:C(e)},j(e,r)))})]},`${n}-${e.length}`))},v),(0,t.jsx)("span",{className:"screenreader-only",children:u.map((e,n)=>(0,t.jsxs)(r.Fragment,{children:[n>0&&" ",e.map((e,n)=>(0,t.jsx)(r.Fragment,{children:C(e)},j(e,n)))]},`${n}-${e.length}`))})]})};e.s(["f",0,E],855695);var A=e.i(401856);let S=(e,t)=>t?"var(--guidance-primary)":e?"var(--text-inverse-primary)":"var(--text-primary)",I=v.U.p.withConfig({displayName:"styles__EyebrowRoot",componentId:"sc-aad4d12f-0"})`
  ${A.t}
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  margin: 0;
  color: ${({$light:e,$bright:t})=>S(e,t)};
  text-transform: uppercase;
`,_=v.U.span.withConfig({displayName:"styles__Dot",componentId:"sc-aad4d12f-1"})`
  flex-shrink: 0;
  /* Fixed bullet size from the "Mono Eyebrow" Figma spec */
  width: 9.72px;
  height: 9.72px;
  border-radius: var(--radius-full);
  background-color: ${({$light:e,$bright:t})=>S(e,t)};
  /* The bullet is taller than the uppercase cap height, so centering it on the
     line box leaves it dipping below the baseline. Nudge it up to sit optically
     centered on the caps. */
  transform: translateY(-0.5px);
`;e.s(["f",0,({text:e,play:r,circle:n=!0,light:i=!1,bright:a=!1,...o})=>(0,t.jsxs)(I,{$light:i,$bright:a,...o,children:[n&&(0,t.jsx)(_,{$light:i,$bright:a,"aria-hidden":"true"}),(0,t.jsx)(E,{text:e,play:r})]})],490948)},116895,e=>{var t=e.i(391398),r=e.i(191788),n=e.i(849850),i=e.i(760814);let a="2.6s cubic-bezier(0.75, 0, 0.25, 1) infinite",o=i.q`
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(${42}px); }
`,s=i.q`
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(-${42}px); }
`,l=i.U.svg.withConfig({displayName:"styles__Svg",componentId:"sc-cb39c88a-0"})`
  display: block;
  color: inherit;
`,c=i.U.circle.withConfig({displayName:"styles__Dot",componentId:"sc-cb39c88a-1"})`
  fill: currentColor;
  animation: ${a};
  animation-play-state: ${({$static:e})=>e?"paused":"running"};

  &:nth-of-type(1) {
    animation-name: ${o};
  }
  &:nth-of-type(2) {
    animation-name: ${s};
  }
`,d=i.U.span.withConfig({displayName:"styles__HtmlFrame",componentId:"sc-cb39c88a-2"})`
  display: block;
  position: relative;
  width: ${({$size:e})=>102*e}px;
  height: ${({$size:e})=>60*e}px;

  &,
  & * {
    color: inherit;
  }
`,u=i.U.span.withConfig({displayName:"styles__HtmlCanvas",componentId:"sc-cb39c88a-3"})`
  position: absolute;
  top: 0;
  left: 0;
  width: ${102}px;
  height: ${60}px;
  transform: scale(${({$size:e})=>e});
  transform-origin: top left;
`,f=i.U.span.withConfig({displayName:"styles__HtmlDot",componentId:"sc-cb39c88a-4"})`
  position: absolute;
  top: ${13}px;
  left: ${({$first:e})=>e?9:59}px;
  width: ${34}px;
  height: ${34}px;
  border-radius: var(--radius-full);
  background: currentColor;
  animation: ${({$first:e})=>e?o:s} ${a};
  animation-play-state: ${({$static:e})=>e?"paused":"running"};
  will-change: transform;
`,p="u">typeof navigator&&"Apple Computer, Inc."===navigator.vendor;e.s(["f",0,({size:e=1,label:i="Loading",className:a,composited:o=p})=>{let s=`gloopy-goo-${(0,r.useId)()}`,h=!!(0,n.f)();return o?(0,t.jsx)(d,{$size:e,role:"status","aria-label":i,className:a,children:(0,t.jsxs)(u,{$size:e,children:[(0,t.jsx)(f,{$first:!0,$static:h}),(0,t.jsx)(f,{$first:!1,$static:h})]})}):(0,t.jsxs)(l,{width:102*e,height:60*e,viewBox:"0 0 102 60",role:"status","aria-label":i,className:a,children:[(0,t.jsx)("defs",{children:(0,t.jsxs)("filter",{id:s,children:[(0,t.jsx)("feGaussianBlur",{in:"SourceGraphic",stdDeviation:"6",result:"blur"}),(0,t.jsx)("feColorMatrix",{in:"blur",mode:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10",result:"goo"}),(0,t.jsx)("feBlend",{in:"SourceGraphic",in2:"goo"})]})}),(0,t.jsxs)("g",{filter:`url(#${s})`,children:[(0,t.jsx)(c,{$static:h,cx:26,cy:30,r:17}),(0,t.jsx)(c,{$static:h,cx:76,cy:30,r:17})]})]})}],116895)},555789,433820,e=>{var t=e.i(391398),r=e.i(168489),n=e.i(760814);let i=n.U.div.withConfig({displayName:"fallback__FallbackBackground",componentId:"sc-c34d6415-0"})`
  position: absolute;
  inset: 0;
  background-color: var(--fill-neutral-dark);
  display: flex;
  align-items: center;
  justify-content: center;
`,a=n.U.svg.withConfig({displayName:"fallback__MarkSvg",componentId:"sc-c34d6415-1"})`
  display: block;
  flex-shrink: 0;
`,o=()=>(0,t.jsx)(i,{"aria-hidden":"true",children:(0,t.jsx)(a,{width:"13",height:"13",viewBox:"0 0 13.0044 13",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M0 6.5C0 10.0933 2.90765 13 6.50216 13C10.0967 13 13.0044 10.0933 13.0044 6.5C13.0044 2.90668 10.0967 0 6.50216 0C2.90765 0 0 2.90668 0 6.5Z",fill:"var(--actions-inverse)"})})});e.s(["f",0,o],433820);var s=e.i(309675);let l={"16:9":n.m`
    aspect-ratio: 16 / 9;
  `,"1:1":n.m`
    aspect-ratio: 1 / 1;
  `,"3:4":n.m`
    aspect-ratio: 3 / 4;
  `,"4:3":n.m`
    aspect-ratio: 4 / 3;
  `,"3:2":n.m`
    aspect-ratio: 3 / 2;
  `,"5:4":n.m`
    aspect-ratio: 5 / 4;
  `,"4:5":n.m`
    aspect-ratio: 4 / 5;
  `},c=n.U.div.withConfig({displayName:"styles__Container",componentId:"sc-365fdf81-0"})`
  position: relative;
  overflow: hidden;
  width: 100%;
  ${({$aspectRatio:e})=>l[e]}
`,d=(0,n.U)(s.default).withConfig({displayName:"styles__StyledImage",componentId:"sc-365fdf81-1"})`
  object-fit: cover;
`,u=n.U.div.withConfig({displayName:"styles__VideoFill",componentId:"sc-365fdf81-2"})`
  position: absolute;
  inset: 0;

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
  }
`,f=(0,r.default)(()=>e.A(884178),{loadableGenerated:{modules:[373549]}});e.s(["f",0,({aspectRatio:e,playbackId:r,src:n,alt:i,className:a,...s})=>(0,t.jsx)(c,{$aspectRatio:e,className:a,children:null!=r?(0,t.jsx)(u,{children:(0,t.jsx)(f,{playbackId:r,height:"100%",width:"100%",muted:!0,autoPlay:!0,loop:!0,...s})}):null!=n?(0,t.jsx)(d,{src:n,alt:i??"",fill:!0}):(0,t.jsx)(o,{})})],555789)},605981,859050,e=>{var t=e.i(391398),r=e.i(760814),n=e.i(401856);let i=r.U.div.withConfig({displayName:"styles__Row",componentId:"sc-5454dd65-0"})`
  display: flex;
  flex-direction: column;
  padding: var(--spacing-8, 8px) var(--spacing-16, 16px);
  border-radius: var(--radius-md, 16px);
  opacity: ${({$disabled:e})=>e?"var(--disabled)":"1"};

  &:not(:has(input:disabled)):hover {
    background: var(--state-layer-dark-hovered);
  }
  &:has(input:focus-visible) {
    background: var(--state-layer-dark-focused);
  }
  &:not(:has(input:disabled)):active {
    background: var(--state-layer-dark-pressed);
  }
`,a=r.U.div.withConfig({displayName:"styles__TopRow",componentId:"sc-5454dd65-1"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: ${({$leadingCheckbox:e})=>e?"flex-start":"space-between"};
  gap: var(--spacing-16);
  padding: var(--spacing-4, 4px) 0;
`,o=r.U.div.withConfig({displayName:"styles__TextBlock",componentId:"sc-5454dd65-2"})`
  display: flex;
  flex-direction: column;
`,s=r.U.label.withConfig({displayName:"styles__HeadingLabel",componentId:"sc-5454dd65-3"})``,l=r.U.span.withConfig({displayName:"styles__Heading",componentId:"sc-5454dd65-4"})`
  ${n.w}
`,c=r.U.span.withConfig({displayName:"styles__Subcopy",componentId:"sc-5454dd65-5"})`
  ${n._}
  color: var(--text-secondary);
  padding: var(--spacing-4, 4px) 0;
  ${({$leadingCheckbox:e})=>e?r.m`
          padding-top: 0;
          padding-left: calc(20px + var(--spacing-16));
        `:r.m`
          padding-right: calc(20px + var(--spacing-16));
        `}
`,d=r.U.div.withConfig({displayName:"styles__RadioInputWrapper",componentId:"sc-5454dd65-6"})`
  position: relative;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--fill-primary);
  border: 1px solid ${({$error:e})=>e?"var(--text-error)":"var(--outline-neutral)"};

  &:has(input:checked) {
    border-color: var(--outline-primary);
    ${({$type:e})=>"checkbox"===e?r.m`
            background-color: var(--text-primary);

            &::after {
              content: '';
              display: block;
              width: 5px;
              height: 9px;
              border: 1.5px solid var(--fill-bright);
              border-top: none;
              border-left: none;
              transform: rotate(45deg) translateY(-1px);
            }
          `:r.m`
            &::after {
              content: '';
              display: block;
              width: 12px;
              height: 12px;
              border-radius: 50%;
              background-color: var(--fill-brand);
            }
          `}
  }

  &:has(input:focus-visible) {
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }
`,u=r.U.input.withConfig({displayName:"styles__StyledRadioInput",componentId:"sc-5454dd65-7"})`
  appearance: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  cursor: pointer;
  border-radius: 50%;

  &:disabled {
    cursor: not-allowed;
  }
`;e.s(["D",0,l,"h",0,s,"H",0,d,"z",0,i,"Z",0,u,"k",0,c,"Y",0,o,"e",0,a],859050),e.s(["f",0,({value:e="",checked:r,onChange:n,heading:f,secondaryText:p,disabled:h=!1,error:m=!1,id:g,leadingCheckbox:y=!0,type:v="radio"})=>{let b=`radio-${g??e}`,x=(0,t.jsx)(d,{$error:m,$type:v,children:(0,t.jsx)(u,{type:v,value:e,checked:r,onChange:n??(()=>{}),id:b,disabled:h})}),w=f?(0,t.jsx)(s,{htmlFor:b,children:(0,t.jsx)(l,{children:f})}):null;return y?(0,t.jsxs)(i,{$disabled:h,children:[(0,t.jsxs)(a,{$leadingCheckbox:!0,children:[x,w]}),p&&(0,t.jsx)(c,{$leadingCheckbox:!0,children:p})]}):(0,t.jsxs)(i,{$disabled:h,children:[(0,t.jsxs)(a,{$leadingCheckbox:!1,children:[(0,t.jsx)(o,{children:w}),x]}),p&&(0,t.jsx)(c,{$leadingCheckbox:!1,children:p})]})}],605981)},82858,e=>{var t=e.i(391398);let r=[{icon:"gut-barrier",text:(0,t.jsxs)(t.Fragment,{children:["Reduced rumbling in the gut",(0,t.jsx)("sup",{children:"°"})]})},{icon:"gas",text:(0,t.jsxs)(t.Fragment,{children:["Alleviated excess gas",(0,t.jsx)("sup",{children:"°"})]})},{icon:"bloating",text:(0,t.jsxs)(t.Fragment,{children:["Less disruption from bloating",(0,t.jsx)("sup",{children:"°**"})]})}],n=[{icon:"gas",text:(0,t.jsxs)(t.Fragment,{children:["Less bloating after meals",(0,t.jsx)("sup",{children:"°"})]})},{icon:"digestive-health",text:(0,t.jsxs)(t.Fragment,{children:["Improved digestive comfort",(0,t.jsx)("sup",{children:"°"})]})},{icon:"regularity",text:(0,t.jsxs)(t.Fragment,{children:["More regular poops",(0,t.jsx)("sup",{children:"°"})]})}],i=[{icon:"sustained-relief",text:(0,t.jsxs)(t.Fragment,{children:["Feeling lighter more often",(0,t.jsx)("sup",{children:"°"})]})},{icon:"gas",text:(0,t.jsxs)(t.Fragment,{children:["Less gas",(0,t.jsx)("sup",{children:"°"})]})},{icon:"gut-immune-health",text:(0,t.jsxs)(t.Fragment,{children:["Healthier immune system response",(0,t.jsx)("sup",{children:"°††"})]})}],a=[{icon:"regularity-clock",text:(0,t.jsxs)(t.Fragment,{children:["Improved bowel movements",(0,t.jsx)("sup",{children:"°"})]})},{icon:"digestive-health",text:(0,t.jsxs)(t.Fragment,{children:["Reduced occasional constipation",(0,t.jsx)("sup",{children:"°"})]})},{icon:"regularity",text:(0,t.jsxs)(t.Fragment,{children:["Less food avoidance",(0,t.jsx)("sup",{children:"°"})]})}],o="I00mLU96d012xYcfMhHJvgUlqhfdq3y62guS7AAlHpKdE",s="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,ar_1:1,c_fill,w_680/member-experience/table_of_contents",l=[{chapterId:1,chapterLabel:"Week 01",headline:"Your journey starts here",benefits:r,valueDriver:{title:"You’ve earned 25% off",description:"Add another Seed formulation to your routine and save big.",playbackId:o},href:"/account/journey/ds-01/ch1"},{chapterId:2,chapterLabel:"Week 02",headline:"Your gut is finding its rhythm",benefits:n,valueDriver:{title:"Access to our experts",description:"Get your questions answered by Seed’s researchers with SciCare.",imageSrc:`${s}/value-driver-scicare.png`,imageAlt:"A hand holding coral, from Seed’s research"},href:"/account/journey/ds-01/ch2"},{chapterId:3,chapterLabel:"Month 01",headline:"Your consistency is showing",benefits:i,valueDriver:{title:"30 days free on OPEN",description:"Relax with breathwork + meditation, set to sounds from the microbiome.",imageSrc:`${s}/value-driver-seed-open.png`,imageAlt:"Seed × OPEN breathwork and meditation"},href:"/account/journey/ds-01/ch3"},{chapterId:4,chapterLabel:"Month 03",headline:"Your microbiome is thriving",benefits:a,valueDriver:{title:"Save up to $90/year",description:(0,t.jsxs)(t.Fragment,{children:["Get discounted 3- or 6-month refills with our Sustainable Refill Program.",(0,t.jsx)("sup",{children:"◊"})]}),imageSrc:`${s}/value-driver-srp.png`,imageAlt:"Refilling a Seed jar from a Sustainable Refill Program pouch"},href:"/account/journey/ds-01/ch4"}];e.s(["y",0,o,"p",0,l])},4912,834014,e=>{var t=e.i(391398),r=e.i(191788),n=e.i(114168),i=({condition:e,fallback:t,children:n,...i})=>e?r.default.createElement(r.Suspense,{fallback:t,...i},n):r.default.createElement(r.default.Fragment,null,t),a=r.default.lazy(()=>e.A(555482)),o=e=>{let{style:t,className:n,onIntersection:i,placeholder:a}=e,o=r.default.useRef(null),s=(e=>{let[t,n]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{if("function"==typeof IntersectionObserver){let t=new IntersectionObserver(([e])=>{n(e.isIntersecting)},void 0);return e.current&&t.observe(e.current),()=>{t.disconnect()}}},[e,void 0]),t})(o);return(0,r.useEffect)(()=>{s&&i&&i()},[s,i]),r.default.createElement(r.default.Fragment,null,r.default.createElement("mux-player",{ref:o,"data-mux-player-react-lazy-placeholder":!0,placeholder:null!=a?a:"",style:{"--mux-player-react-lazy-placeholder":a?`url('${a}');`:"",...t},className:n||"",nohotkeys:!0,"aria-hidden":!0,tabIndex:-1},r.default.createElement("div",{"data-mux-player-react-lazy-placeholder-overlay":!0})),r.default.createElement("style",null,`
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
      `))},s="viewport",l=r.default.forwardRef((e,t)=>{let{loading:n=s,...l}=e,c=(()=>{let[e,t]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{"u">typeof window&&t(!0)},[]),e})(),[d,u]=(0,r.useState)(()=>n!==s);return r.default.createElement(i,{condition:c&&d,fallback:r.default.createElement(o,{style:l.style,className:l.className,placeholder:l.placeholder,onIntersection:()=>u(!0)})},r.default.createElement(a,{...l,ref:t}))});e.s(["f",0,l],834014);var c=e.i(760814);let d=(0,r.lazy)(()=>e.A(319148)),u=(e,t,r)=>`https://image.mux.com/${e}/thumbnail.webp?${r?`width=${r}&`:""}time=${t}`,f=c.U.div.withConfig({displayName:"mux-player__MuxWrapper",componentId:"sc-5ee63904-0"})`
  mux-player,
  mux-video {
    --media-background-color: transparent !important;
  }
`;e.s(["default",0,({wrapperPosition:e,isManuallyControlled:i=!1,paused:a,videoRefs:o,index:s,posterTime:c=0,posterWidth:p,deferUntilNearView:h=!1,height:m,width:g,lazy:y=!0,...v})=>{let[b,x]=(0,r.useState)(!1),[w,k]=(0,r.useState)(i),{ref:$,inView:j}=(0,n.E)({threshold:.1}),{ref:C,inView:E}=(0,n.E)({rootMargin:"100%",triggerOnce:!0,skip:!h}),A=!h||E,S=(0,r.useCallback)(e=>{$(e),C(e)},[$,C]),I=(0,r.useRef)(!1),_=(0,r.useRef)(null),N=()=>{if(null!==_.current&&void 0!==s){let e=_?.current?.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video");e&&o&&!o.current[s]&&(o.current[s]=e)}};(0,r.useEffect)(()=>{function e(){"visible"!==document.visibilityState?k(!0):I.current||i||a||k(!1)}return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},[i,a]),(0,r.useEffect)(()=>{j?I.current||i||a||k(!1):k(!0)},[j,i,a]);let F=v.poster||u(v.playbackId,c,p),{loading:P,...L}=v,R=w||!!a,U={...p?{poster:F}:{},ref:_,paused:R,onPause:e=>{j&&"visible"===document.visibilityState&&!a&&(I.current=!0,k(!0)),v.onPause&&e&&v.onPause(e)},onPlay:()=>{I.current=!1,k(!1)},onPlaying:()=>{x(!0),R&&_.current?.pause()},onLoadedData:()=>{y||N(),i&&x(!0)}};return(0,t.jsxs)(f,{ref:S,style:{...m&&{height:m},...g&&{width:g},...e&&{position:e}},children:[y?(0,t.jsx)(l,{...v,...U,onCanPlay:()=>{N()}}):A?(0,t.jsx)(r.Suspense,{fallback:null,children:(0,t.jsx)(d,{...L,...U,onCanPlay:()=>{N()},style:{...v.style,...m&&{height:m}}})}):null,A&&!b&&(0,t.jsx)("img",{src:F,alt:"Loading thumbnail for video",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}})]})},"getMuxPosterUrl",0,u],4912)},295378,e=>{var t=e.i(760814);let r=t.q`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,n=t.U.div.withConfig({displayName:"spinner__SiteSpinner",componentId:"sc-a620cbf1-0"})`
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  animation: ${r} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,n])},779986,738496,e=>{var t=e.i(391398),r=e.i(191788),n=e.i(309675);let i=()=>{if("u"<typeof navigator)return!1;let e=navigator.userAgent.toLowerCase();return!(e.includes("windows")||e.includes("win32")||e.includes("win64")||e.includes("firefox"))&&(!!(/iphone|ipad|ipod/i.test(e)||e.includes("android")&&e.includes("chrome")||(e.includes("macintosh")||e.includes("mac os x"))&&(e.includes("safari")&&!e.includes("chrome")||e.includes("chrome")))||!1)};e.s(["f",0,i],738496),e.s(["f",0,({fallbackSrc:e,alt:a,src:o,width:s,height:l,loop:c=!0,muted:d=!0,playsInline:u=!0,...f})=>{let[p,h]=(0,r.useState)(!0);return((0,r.useEffect)(()=>{i()||h(!1)},[]),p)?(0,t.jsx)("video",{src:o,width:s,height:l,loop:c,muted:d,playsInline:u,...f}):(0,t.jsx)(n.default,{src:e,alt:a,width:"number"==typeof s?s:parseInt(s||"0"),height:"number"==typeof l?l:parseInt(l||"0"),className:f.className,"data-testid":f["data-testid"]})}],779986)},125296,e=>{var t=e.i(391398),r=e.i(191788),n=e.i(203828),i=e.i(596639),a=e.i(295378);e.s(["f",0,function(e,{loading:o}={}){return s=>{let{userState:l,isLoadingUser:c}=(0,r.useContext)(i.q),d=!!l?.email;return((0,r.useEffect)(()=>{if(!c&&!d){let e=encodeURIComponent(window.location.pathname+window.location.search+window.location.hash);n.default.push(`/login?redirect=${e}`)}},[c,d]),c||!d)?o?(0,t.jsx)(t.Fragment,{children:o}):(0,t.jsx)("div",{className:"container",style:{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(a.f,{})}):(0,t.jsx)(e,{...s,user:l})}}])},95976,e=>{e.s(["C",0,(e,t=!1)=>{let r=["Sun","Mon","Tue","Wed","Thur","Fri","Sat"][e.getDay()],n=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][e.getMonth()],i=e.getDate(),a=e.getFullYear();return t?`${n} ${i}, ${a}`:`${r}, ${n} ${i}, ${a}`},"I",0,e=>{if("string"==typeof e){let t=e.match(/^(\d{4})-(\d{2})-(\d{2})/);if(t){let[,e,r,n]=t;return new Date(Number(e),Number(r)-1,Number(n))}}return new Date(e)}])},546868,e=>{e.s(["f",0,(e,t)=>"USD"===t?e:null])},530628,e=>{var t=e.i(191788),r=e.i(287969);e.i(305969);var n=parseInt(t.default.version)>=19,i={className:"class",classname:"class",htmlFor:"for",crossOrigin:"crossorigin",viewBox:"viewBox",playsInline:"playsinline",autoPlay:"autoplay",playbackRate:"playbackrate"};function a(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}var o=Object.prototype.hasOwnProperty,s=(e,t,r)=>!((e,t)=>{if(Object.is(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1;if(Array.isArray(e))return!!Array.isArray(t)&&e.length===t.length&&e.some((e,r)=>t[r]===e);let r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(let n=0;n<r.length;n++)if(!o.call(t,r[n])||!Object.is(e[r[n]],t[r[n]]))return!1;return!0})(t,e[r]),l=(e,t,r)=>{e[r]=t},c=(e,r,n,i=l,a=s)=>(0,t.useEffect)(()=>{let t=null==n?void 0:n.current;t&&a(t,r,e)&&i(t,r,e)},[null==n?void 0:n.current,r]),d=(()=>{try{return"3.11.7"}catch{}return"UNKNOWN"})(),u=(e,r,n)=>(0,t.useEffect)(()=>{let t=null==r?void 0:r.current;if(t&&n)return t.addEventListener(e,n),()=>{t.removeEventListener(e,n)}},[null==r?void 0:r.current,n,e]),f=t.default.forwardRef(({children:e,...r},a)=>t.default.createElement("mux-player",{suppressHydrationWarning:!0,...((e={})=>{let{ref:t,...r}=e;return Object.entries(r).reduce((e,[t,r])=>{let a=((e,t)=>{if(!(!n&&"boolean"==typeof t&&!t)){let r,n;if(r=e,null!=(n=i)&&r in n)return i[e];if(void 0!==t)return/[A-Z]/.test(e)?e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`):e}})(t,r);if(!a)return e;let o=n||"boolean"!=typeof r?r:"";return e[a]=o,e},{})})(r),ref:a},e)),p="mux-player-react",h=t.default.forwardRef((e,n)=>{var i;let o=(0,t.useRef)(null),l=function(...e){return t.useCallback(function(...e){return t=>{let r=!1,n=e.map(e=>{let n=a(e,t);return r||"function"!=typeof n||(r=!0),n});if(r)return()=>{for(let t=0;t<n.length;t++){let r=n[t];"function"==typeof r?r():a(e[t],null)}}}}(...e),e)}(o,n),[h]=((e,t)=>{let{onAbort:r,onCanPlay:n,onCanPlayThrough:i,onEmptied:a,onLoadStart:o,onLoadedData:l,onLoadedMetadata:d,onProgress:f,onDurationChange:p,onVolumeChange:h,onRateChange:m,onResize:g,onWaiting:y,onPlay:v,onPlaying:b,onTimeUpdate:x,onPause:w,onSeeking:k,onSeeked:$,onStalled:j,onSuspend:C,onEnded:E,onError:A,onCuePointChange:S,onChapterChange:I,metadata:_,tokens:N,paused:F,playbackId:P,playbackRates:L,currentTime:R,themeProps:U,extraSourceParams:O,castCustomData:M,_hlsConfig:W,...T}=t;return c("tokens",N,e),c("playbackId",P,e),c("playbackRates",L,e),c("metadata",_,e),c("extraSourceParams",O,e),c("_hlsConfig",W,e),c("themeProps",U,e),c("castCustomData",M,e),c("paused",F,e,(e,t)=>{null!=t&&(t?e.pause():e.play())},(e,t,r)=>(!e.hasAttribute("autoplay")||!!e.hasPlayed)&&s(e,t,r)),c("currentTime",R,e,(e,t)=>{null!=t&&(e.currentTime=t)}),u("abort",e,r),u("canplay",e,n),u("canplaythrough",e,i),u("emptied",e,a),u("loadstart",e,o),u("loadeddata",e,l),u("loadedmetadata",e,d),u("progress",e,f),u("durationchange",e,p),u("volumechange",e,h),u("ratechange",e,m),u("resize",e,g),u("waiting",e,y),u("play",e,v),u("playing",e,b),u("timeupdate",e,x),u("pause",e,w),u("seeking",e,k),u("seeked",e,$),u("stalled",e,j),u("suspend",e,C),u("ended",e,E),u("error",e,A),u("cuepointchange",e,S),u("chapterchange",e,I),[T]})(o,e),[m]=(0,t.useState)(null!=(i=e.playerInitTime)?i:(0,r.f)());return t.default.createElement(f,{ref:l,defaultHiddenCaptions:e.defaultHiddenCaptions,playerSoftwareName:p,playerSoftwareVersion:d,playerInitTime:m,...h})});e.s(["U",0,h,"N",0,p,"j",0,d])},572905,e=>{var t={0:8203,1:8204,2:8205,3:8290,4:8291,5:8288,6:65279,7:8289,8:119155,9:119156,a:119157,b:119158,c:119159,d:119160,e:119161,f:119162},r={0:8203,1:8204,2:8205,3:65279},n={0:String.fromCodePoint(r[0]),1:String.fromCodePoint(r[1]),2:String.fromCodePoint(r[2]),3:String.fromCodePoint(r[3])},i=[,,,,].fill(String.fromCodePoint(r[0])).join(""),a=Object.fromEntries(Object.entries(n).map(e=>[e[1],+e[0]])),o=Object.fromEntries(Object.entries(t).map(e=>e.reverse())),s=`${Object.values(t).map(e=>`\\u{${e.toString(16)}}`).join("")}`,l=RegExp(`[${s}]{4,}`,"gu");function c(e){var t;return{cleaned:e.replace(l,""),encoded:(null==(t=e.match(l))?void 0:t[0])||""}}e.s(["Y",0,l,"O",0,function(e){return e&&JSON.parse(c(JSON.stringify(e)).cleaned)},"K",0,function(e){let t=e.match(l);if(t)return function(e,t=!1){let r=Array.from(e),n=1/0,s=-1;for(let e=0;e<r.length;++e)r[e]===i[0]&&r[e+1]===i[1]&&r[e+2]===i[2]&&r[e+3]===i[3]&&(n=Math.min(n,e),s=Math.max(s,e));if(-1===s)return function(e,t){var r;let n=[];for(let t=.5*e.length;t--;){let r=`${o[e[2*t].codePointAt(0)]}${o[e[2*t+1].codePointAt(0)]}`;n.unshift(String.fromCharCode(parseInt(r,16)))}let i=[],a=[n.join("")],s=10;for(;a.length;){let e=a.shift();try{if(i.push(JSON.parse(e)),t)break}catch(n){if(!s--)throw n;let t=+(null==(r=n.message.match(/\sposition\s(\d+)$/))?void 0:r[1]);if(!t)throw n;a.unshift(e.substring(0,t),e.substring(t))}}return i}(r,t);for(let e=n;e<=s;++e)if(!((r.length-e)%4))try{let n=r.slice(e+4),i=new Uint8Array(n.length/4);for(let e=0;e<i.length;e++)i[e]=a[n[4*e]]<<6|a[n[4*e+1]]<<4|a[n[4*e+2]]<<2|a[n[4*e+3]];let o=new TextDecoder().decode(i);if(t){let e=o.indexOf("\0");return -1===e&&(e=o.length),[JSON.parse(o.slice(0,e))]}return o.split("\0").filter(Boolean).map(e=>JSON.parse(e))}catch{}return[]}(t[0],!0)[0]},"y",0,c])},572699,e=>{class t{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return r(this.animations,"duration")}get iterationDuration(){return r(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function r(e,t){let r=0;for(let n=0;n<e.length;n++){let i=e[n][t];null!==i&&i>r&&(r=i)}return r}class n extends t{then(e,t){return this.finished.finally(e).then(()=>{})}}var i=e.i(875048),a=e.i(35860),o=e.i(581959),s=e.i(393670),l=e.i(397729),c=e.i(479048),d=e.i(921614),u=e.i(832523),f=e.i(18370),p=e.i(168549),h=e.i(488830),m=e.i(539602);function g(e,t){var r;let n;return(0,m.f)(e)?e[r=e.length,((t-0)%(n=r-0)+n)%n+0]:e}var y=e.i(890666);function v(e){return"object"==typeof e&&!Array.isArray(e)}function b(e,t,r,n){return null==e?[]:"string"==typeof e&&v(t)?(0,y.f)(e,r,n):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>null!=e):[e]}function x(e,t,r,n){return"number"==typeof t?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,e+parseFloat(t)):"<"===t?r:t.startsWith("<")?Math.max(0,r+parseFloat(t.slice(1))):n.get(t)??e}var w=e.i(149376);function k(e,t){return e.at!==t.at?e.at-t.at:null===e.value?1:null===t.value?-1:0}function $(e,t){return t.has(e)||t.set(e,{}),t.get(e)}function j(e,t){return t[e]||(t[e]=[]),t[e]}let C=e=>"number"==typeof e,E=e=>e.every(C);var A=e.i(162218),S=e.i(907663),I=e.i(976989),_=e.i(131245),N=e.i(429946),F=e.i(693351),P=e.i(530542),L=e.i(432767),R=e.i(38328);class U extends R.F{constructor(){super(...arguments),this.type="object"}readValueFromInstance(e,t){if(t in e){let r=e[t];if("string"==typeof r||"number"==typeof r)return r}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return(0,L.J)()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}}function O(e){let t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},r=(0,_.f)(e)&&!(0,N.f)(e)?new F.f(t):new P.f(t);r.mount(e),S.f.set(e,r)}function M(e){let t=new U({presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}});t.mount(e),S.f.set(e,t)}function W(e,t,r,n){let i=[];if((0,s.f)(e)||"number"==typeof e||"string"==typeof e&&!v(t))i.push((0,A.f)(e,v(t)&&t.default||t,r&&r.default||r));else{if(null==e)return i;let a=b(e,t,n),o=a.length;(0,h.k)(!!o,"No valid elements provided.","no-valid-elements");for(let e=0;e<o;e++){let n=a[e],s=n instanceof Element?O:M;S.f.has(n)||s(n);let l=S.f.get(n),c={...r};"delay"in c&&"function"==typeof c.delay&&(c.delay=c.delay(e,o)),i.push(...(0,I.f)(l,{...t,transition:c},{}))}}return i}let T=function(e={}){let{scope:t,reduceMotion:r}=e;return function(e,m,y){var v;let C,A=[];if(Array.isArray(e)&&e.some(Array.isArray)){let n,{onComplete:y,...S}=m||{};"function"==typeof y&&(C=y),v=void 0!==r?{reduceMotion:r,...S}:S,n=[],(function(e,{defaultTransition:t={},...r}={},n,a){let o=t.duration||.3,m=new Map,y=new Map,v={},C=new Map,A=0,S=0,I=0;for(let r=0;r<e.length;r++){let f=e[r];if("string"==typeof f){C.set(f,S);continue}if(!Array.isArray(f)){C.set(f.name,x(S,f.at,A,C));continue}let[m,k,F={}]=f;void 0!==F.at&&(S=x(S,F.at,A,C));let P=0,L=(e,r,n,s=0,f=0)=>{var m;let y=Array.isArray(m=e)?m:[m],{delay:v=0,times:b=(0,l.f)(y),type:x=t.type||"keyframes",repeat:k,repeatType:$,repeatDelay:j=0,...C}=r,{ease:A=t.ease||"easeOut",duration:_}=r,N="function"==typeof v?v(s,f):v,F=y.length,L=(0,c.f)(x)?x:a?.[x||"keyframes"];if(F<=2&&L){let e=100;2===F&&E(y)&&(e=Math.abs(y[1]-y[0]));let r={...t,...C};void 0!==_&&(r.duration=(0,p.Z)(_));let n=(0,d.f)(r,e,L);A=n.ease,_=n.duration}_??(_=o);let R=S+N;1===b.length&&0===b[0]&&(b[1]=1);let U=b.length-y.length;if(U>0&&(0,u.f)(b,U),1===y.length&&y.unshift(null),k){(0,h.k)(k<20,"Repeat count too high, must be less than 20","repeat-count-high"),_*=k+1;let e=[...y],t=[...b],r=[...A=Array.isArray(A)?[...A]:[A]];for(let n=0;n<k;n++){y.push(...e);for(let i=0;i<e.length;i++)b.push(t[i]+(n+1)),A.push(0===i?"linear":g(r,i-1))}for(let e=0;e<b.length;e++)b[e]=b[e]/(k+1)}let O=R+_;!function(e,t,r,n,a,o){for(let t=0;t<e.length;t++){let r=e[t];r.at>a&&r.at<o&&((0,i.i)(e,r),t--)}for(let i=0;i<t.length;i++)e.push({value:t[i],at:(0,w.f)(a,o,n[i]),easing:g(r,i)})}(n,y,A,b,R,O),P=Math.max(N+_,P),I=Math.max(O,I)};if((0,s.f)(m))L(k,F,j("default",$(m,y)));else{let e=b(m,k,n,v),t=e.length;for(let r=0;r<t;r++){let n=$(e[r],y);for(let e in k){var _,N;L(k[e],(_=F,N=e,_&&_[N]?{..._,..._[N]}:{..._}),j(e,n),r,t)}}}A=S,S+=P}return y.forEach((e,n)=>{for(let i in e){let a=e[i];a.sort(k);let o=[],s=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:r,easing:n}=a[e];o.push(r),s.push((0,f.f)(0,I,t)),l.push(n||"easeOut")}0!==s[0]&&(s.unshift(0),o.unshift(o[0]),l.unshift("easeInOut")),1!==s[s.length-1]&&(s.push(1),o.push(null)),m.has(n)||m.set(n,{keyframes:{},transition:{}});let c=m.get(n);c.keyframes[i]=o;let{type:d,...u}=t;c.transition[i]={...u,duration:I,ease:l,times:s,...r}}}),m})(e.map(e=>{if(Array.isArray(e)&&"function"==typeof e[0]){let t=e[0],r=(0,a.o)(0);return(r.on("change",t),1===e.length)?[r,[0,1]]:2===e.length?[r,[0,1],e[1]]:[r,e[1],e[2]]}return e}),v,t,{spring:o.f}).forEach(({keyframes:e,transition:t},r)=>{n.push(...W(r,e,t))}),A=n}else{let{onComplete:n,...i}=y||{};"function"==typeof n&&(C=n),A=W(e,m,void 0!==r?{reduceMotion:r,...i}:i,t)}let S=new n(A);return C&&S.finished.then(C),t&&(t.animations.push(S),S.finished.then(()=>{(0,i.i)(t.animations,S)})),S}}();e.s(["f",0,T],572699)},733491,e=>{var t=e.i(965151),r=e.i(125014),n=e.i(282269),i=e.i(597596),a=e.i(488830);function o(e,t){[...t].reverse().forEach(r=>{let n=e.getVariant(r);n&&(0,i.f)(e,n),e.variantChildren&&e.variantChildren.forEach(e=>{o(e,t)})})}function s(){let e=!1,t=new Set,r={subscribe:e=>(t.add(e),()=>void t.delete(e)),start(r,i){(0,a.k)(e,"controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");let o=[];return t.forEach(e=>{o.push((0,n.f)(e,r,{transitionOverride:i}))}),Promise.all(o)},set:r=>((0,a.k)(e,"controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."),t.forEach(e=>{var t,n;t=e,Array.isArray(n=r)?o(t,n):"string"==typeof n?o(t,[n]):(0,i.f)(t,n)})),stop(){t.forEach(e=>{e.values.forEach(e=>e.stop())})},mount:()=>(e=!0,()=>{e=!1,r.stop()})};return r}e.s(["f",0,function(){let e=(0,t.f)(s);return(0,r.f)(e.mount,[]),e}],733491)},689860,e=>{var t=e.i(191788),r=e.i(890666);let n={some:0,all:1};e.s(["f",0,function(e,{root:i,margin:a,amount:o,once:s=!1,initial:l=!1}={}){let[c,d]=(0,t.useState)(l);return(0,t.useEffect)(()=>{if(!e.current||s&&c)return;let t={root:i&&i.current||void 0,margin:a,amount:o};return function(e,t,{root:i,margin:a,amount:o="some"}={}){let s=(0,r.f)(e),l=new WeakMap,c=new IntersectionObserver(e=>{e.forEach(e=>{let r=l.get(e.target);if(!!r!==e.isIntersecting)if(e.isIntersecting){let r=t(e.target,e);"function"==typeof r?l.set(e.target,r):c.unobserve(e.target)}else"function"==typeof r&&(r(e),l.delete(e.target))})},{root:i,rootMargin:a,threshold:"number"==typeof o?o:n[o]});return s.forEach(e=>c.observe(e)),()=>c.disconnect()}(e.current,()=>(d(!0),s?void 0:()=>d(!1)),t)},[i,e,a,s,o]),c}],689860)},221383,e=>{var t=e.i(329239),r=e.i(125014),n=e.i(550534);e.s(["f",0,function(e,i){let a=(0,n.f)(i()),o=()=>a.set(i());return o(),(0,r.f)(()=>{let r=()=>t.y.preRender(o,!1,!0),n=e.map(e=>e.on("change",r));return()=>{n.forEach(e=>e()),(0,t.Y)(o)}}),a}])},550534,e=>{var t=e.i(35860),r=e.i(191788),n=e.i(487167),i=e.i(965151);e.s(["f",0,function(e){let a=(0,i.f)(()=>(0,t.o)(e)),{isStatic:o}=(0,r.useContext)(n.f);if(o){let[,t]=(0,r.useState)(e);(0,r.useEffect)(()=>a.on("change",t),[])}return a}])},58521,e=>{var t=e.i(915329),r=e.i(35860),n=e.i(488830),i=e.i(191788),a=e.i(226006),o=e.i(329239);function s(e,t){let r,n=()=>{let{currentTime:n}=t,i=(null===n?0:n.value)/100;r!==i&&e(i),r=i};return o.y.preUpdate(n,!0),()=>(0,o.Y)(n)}function l(e){return!("u"<typeof window)&&(e?(0,t.G)():(0,t.a)())}var c=e.i(159469),d=e.i(18370),u=e.i(523238);let f=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),p={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function h(e,t,r,n){let i=r[t],{length:a,position:o}=p[t],s=i.current,l=r.time;i.current=Math.abs(e[`scroll${o}`]),i.scrollLength=e[`scroll${a}`]-e[`client${a}`],i.offset.length=0,i.offset[0]=0,i.offset[1]=i.scrollLength,i.progress=(0,d.f)(0,i.scrollLength,i.current);let c=n-l;i.velocity=c>50?0:(0,u.f)(i.current-s,c)}var m=e.i(199742),g=e.i(397729),y=e.i(978720),v=e.i(109153);let b={start:0,center:.5,end:1};function x(e,t,r=0){let n=0;if(e in b&&(e=b[e]),"string"==typeof e){let t=parseFloat(e);e.endsWith("px")?n=t:e.endsWith("%")?e=t/100:e.endsWith("vw")?n=t/100*document.documentElement.clientWidth:e.endsWith("vh")?n=t/100*document.documentElement.clientHeight:e=t}return"number"==typeof e&&(n=t*e),r+n}let w=[0,0],k=[[0,0],[1,1]],$={x:0,y:0},j=new WeakMap,C=new WeakMap,E=new WeakMap,A=new WeakMap,S=new WeakMap,I=e=>e===document.scrollingElement?window:e;function _(e,{container:t=document.scrollingElement,trackContentSize:r=!1,...n}={}){if(!t)return a.f;let i=E.get(t);i||(i=new Set,E.set(t,i));let s=function(e,t,r,n={}){return{measure:t=>{!function(e,t=e,r){if(r.x.targetOffset=0,r.y.targetOffset=0,t!==e){let n=t;for(;n&&n!==e;)r.x.targetOffset+=n.offsetLeft,r.y.targetOffset+=n.offsetTop,n=n.offsetParent}r.x.targetLength=t===e?t.scrollWidth:t.clientWidth,r.y.targetLength=t===e?t.scrollHeight:t.clientHeight,r.x.containerLength=e.clientWidth,r.y.containerLength=e.clientHeight}(e,n.target,r),h(e,"x",r,t),h(e,"y",r,t),r.time=t,(n.offset||n.target)&&function(e,t,r){let{offset:n=k}=r,{target:i=e,axis:a="y"}=r,o="y"===a?"height":"width",s=i!==e?function(e,t){let r={x:0,y:0},n=e;for(;n&&n!==t;)if((0,v.f)(n))r.x+=n.offsetLeft,r.y+=n.offsetTop,n=n.offsetParent;else if("svg"===n.tagName){let e=n.getBoundingClientRect(),t=(n=n.parentElement).getBoundingClientRect();r.x+=e.left-t.left,r.y+=e.top-t.top}else if(n instanceof SVGGraphicsElement){let{x:e,y:t}=n.getBBox();r.x+=e,r.y+=t;let i=null,a=n.parentNode;for(;!i;)"svg"===a.tagName&&(i=a),a=n.parentNode;n=i}else break;return r}(i,e):$,l=i===e?{width:e.scrollWidth,height:e.scrollHeight}:"getBBox"in i&&"svg"!==i.tagName?i.getBBox():{width:i.clientWidth,height:i.clientHeight},c={width:e.clientWidth,height:e.clientHeight};t[a].offset.length=0;let d=!t[a].interpolate,u=n.length;for(let e=0;e<u;e++){let r=function(e,t,r,n){let i=Array.isArray(e)?e:w,a=0;return"number"==typeof e?i=[e,e]:"string"==typeof e&&(i=(e=e.trim()).includes(" ")?e.split(" "):[e,b[e]?e:"0"]),(a=x(i[0],r,n))-x(i[1],t)}(n[e],c[o],l[o],s[a]);d||r===t[a].interpolatorOffsets[e]||(d=!0),t[a].offset[e]=r}d&&(t[a].interpolate=(0,m.f)(t[a].offset,(0,g.f)(n),{clamp:!1}),t[a].interpolatorOffsets=[...t[a].offset]),t[a].progress=(0,y.f)(0,1,t[a].interpolate(t[a].current))}(e,r,n)},notify:()=>t(r)}}(t,e,{time:0,x:f(),y:f()},n);if(i.add(s),!j.has(t)){let e=()=>{for(let e of i)e.measure(o.I.timestamp);o.y.preUpdate(r)},r=()=>{for(let e of i)e.notify()},n=()=>o.y.read(e);j.set(t,n);let a=I(t);window.addEventListener("resize",n),t!==document.documentElement&&C.set(t,(0,c.f)(t,n)),a.addEventListener("scroll",n),n()}if(r&&!S.has(t)){let e=j.get(t),r={width:t.scrollWidth,height:t.scrollHeight};A.set(t,r);let n=o.y.read(()=>{let n=t.scrollWidth,i=t.scrollHeight;(r.width!==n||r.height!==i)&&(e(),r.width=n,r.height=i)},!0);S.set(t,n)}let l=j.get(t);return o.y.read(l,!1,!0),()=>{(0,o.Y)(l);let e=E.get(t);if(!e||(e.delete(s),e.size))return;let r=j.get(t);j.delete(t),r&&(I(t).removeEventListener("scroll",r),C.get(t)?.(),window.removeEventListener("resize",r));let n=S.get(t);n&&((0,o.Y)(n),S.delete(t)),A.delete(t)}}let N=[[[[0,1],[1,1]],"entry"],[[[0,0],[1,0]],"exit"],[[[1,0],[0,1]],"cover"],[k,"contain"]],F={start:0,end:1};function P(e){if(!e)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(let[t,r]of N)if(function(e,t){let r=function(e){if(2!==e.length)return;let t=[];for(let r of e)if(Array.isArray(r))t.push(r);else{if("string"!=typeof r)return;let e=function(e){let t=e.trim().split(/\s+/);if(2!==t.length)return;let r=F[t[0]],n=F[t[1]];if(void 0!==r&&void 0!==n)return[r,n]}(r);if(!e)return;t.push(e)}return t}(e);if(!r)return!1;for(let e=0;e<2;e++){let n=r[e],i=t[e];if(n[0]!==i[0]||n[1]!==i[1])return!1}return!0}(e,t))return{rangeStart:`${r} 0%`,rangeEnd:`${r} 100%`}}let L=new Map;function R(e){let t={value:0},r=_(r=>{t.value=100*r[e.axis].progress},e);return{currentTime:t,cancel:r}}function U({source:e,container:t,...r}){let{axis:n}=r;e&&(t=e);let i=L.get(t);i||(i=new Map,L.set(t,i));let a=r.target??"self",o=i.get(a);o||(o={},i.set(a,o));let s=n+(r.offset??[]).join(",");return o[s]||(r.target&&l(r.target)?P(r.offset)?o[s]=new ViewTimeline({subject:r.target,axis:n}):o[s]=R({container:t,...r}):l()?o[s]=new ScrollTimeline({source:t,axis:n}):o[s]=R({container:t,...r})),o[s]}function O(e,{axis:t="y",container:r=document.scrollingElement,...n}={}){var i,o;let c,d,u;if(!r)return a.f;let f={axis:t,container:r,...n};return"function"==typeof e?(i=e,o=f,2===i.length?_(e=>{i(e[o.axis].progress,e)},o):s(i,U(o))):(c=U(f),d=f.target?P(f.offset):void 0,u=f.target?l(f.target)&&!!d:l(),e.attachTimeline({timeline:u?c:void 0,...d&&u&&{rangeStart:d.rangeStart,rangeEnd:d.rangeEnd},observe:e=>(e.pause(),s(t=>{e.time=e.iterationDuration*t},c))}))}var M=e.i(965151),W=e.i(125014);let T=()=>({scrollX:(0,r.o)(0),scrollY:(0,r.o)(0),scrollXProgress:(0,r.o)(0),scrollYProgress:(0,r.o)(0)}),q=e=>!!e&&!e.current;function D(e,t,r,n){return{factory:i=>O(i,{...t,axis:e,container:r?.current||void 0,target:n?.current||void 0}),times:[0,1],keyframes:[0,1],ease:e=>e,duration:1}}e.s(["f",0,function({container:e,target:r,...a}={}){var o;let s=(0,M.f)(T);o=a.offset,!("u"<typeof window)&&(r?(0,t.G)()&&!!P(o):(0,t.a)())&&(s.scrollXProgress.accelerate=D("x",a,e,r),s.scrollYProgress.accelerate=D("y",a,e,r));let l=(0,i.useRef)(null),c=(0,i.useRef)(!1),d=(0,i.useCallback)(()=>(l.current=O((e,{x:t,y:r})=>{s.scrollX.set(t.current),s.scrollXProgress.set(t.progress),s.scrollY.set(r.current),s.scrollYProgress.set(r.progress)},{...a,container:e?.current||void 0,target:r?.current||void 0}),()=>{l.current?.()}),[e,r,JSON.stringify(a.offset)]);return(0,W.f)(()=>{if(c.current=!1,!(q(e)||q(r)))return d();c.current=!0},[d]),(0,i.useEffect)(()=>c.current?((0,n.k)(!q(e),"Container ref is defined but not hydrated","use-scroll-ref"),(0,n.k)(!q(r),"Target ref is defined but not hydrated","use-scroll-ref"),d()):void 0,[d]),s}],58521)},763700,e=>{e.i(35860);var t=e.i(29727),r=e.i(393670),n=e.i(329239);function i(e){return"number"==typeof e?e:parseFloat(e)}var a=e.i(191788),o=e.i(487167),s=e.i(550534),l=e.i(582732);e.s(["f",0,function(e,c={}){return function(e,c={}){let{isStatic:d}=(0,a.useContext)(o.f),u=()=>(0,r.f)(e)?e.get():e;if(d)return(0,l.f)(u);let f=(0,s.f)(u());return(0,a.useInsertionEffect)(()=>(function(e,a,o={}){let s,l=e.get(),c=null,d=l,u="string"==typeof l?l.replace(/[\d.-]/g,""):void 0,f=()=>{c&&(c.stop(),c=null),e.animation=void 0},p=()=>{(()=>{let r=i(e.get()),n=i(d);if(r===n)return f();let a=c?c.getGeneratorVelocity():e.getVelocity();f(),c=new t.f({keyframes:[r,n],velocity:a,type:"spring",restDelta:.001,restSpeed:.01,...o,onUpdate:s})})(),e.animation=c??void 0,e.events.animationStart?.notify(),c?.then(()=>{e.animation=void 0,e.events.animationComplete?.notify()})};if(e.attach((e,t)=>{d=e,s=e=>{var r,n;return t((r=e,(n=u)?r+n:r))},n.y.postRender(p)},f),(0,r.f)(a)){let t=!0===o.skipInitialAnimation,r=a.on("change",r=>{var n,i,a,o;t?(t=!1,e.jump((n=r,(i=u)?n+i:n),!1)):e.set((a=r,(o=u)?a+o:a))}),n=e.on("destroy",r);return()=>{r(),n()}}return f})(f,e,c),[f,JSON.stringify(c)]),f}(e,{type:"spring",...c})}],763700)},582732,e=>{var t=e.i(404180),r=e.i(965151),n=e.i(221383),i=e.i(35860);function a(e,t){let i=(0,r.f)(()=>[]);return(0,n.f)(e,()=>{i.length=0;let r=e.length;for(let t=0;t<r;t++)i[t]=e[t].get();return t(i)})}e.s(["f",0,function e(o,s,l,c){if("function"==typeof o){let e;return i.I.current=[],o(),e=(0,n.f)(i.I.current,o),i.I.current=void 0,e}if(void 0!==l&&!Array.isArray(l)&&"function"!=typeof s){var d=o,u=s,f=l,p=c;let t=(0,r.f)(()=>Object.keys(f)),n=(0,r.f)(()=>({}));for(let r of t)n[r]=e(d,u,f[r],p);return n}let h="function"==typeof s?s:(0,t.f)(s,l,c),m=Array.isArray(o)?a(o,h):a([o],([e])=>h(e)),g=Array.isArray(o)?void 0:o.accelerate;return g&&!g.isTransformed&&"function"!=typeof s&&Array.isArray(l)&&c?.clamp!==!1&&(m.accelerate={...g,times:s,keyframes:l,isTransformed:!0,...c?.ease?{ease:c.ease}:{}}),m}],582732)},404180,e=>{var t=e.i(199742);e.s(["f",0,function(...e){let r=!Array.isArray(e[0]),n=r?0:-1,i=e[0+n],a=e[1+n],o=e[2+n],s=e[3+n],l=(0,t.f)(a,o,s);return r?l(i):l}])}])})();

//# debugId=aa30ae04-8cfd-4741-5308-030c8b11462e
//# sourceMappingURL=07rqcsczk2mve.js.map