;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="76bf96d5-248e-e18d-3eb6-7130966095ee")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,186233,189028,e=>{var t=e.i(292905),r=e.i(893930),i=e.i(285700),a=e.i(501257);async function n(){return await (await (0,a.j)("/api/external/loyalty/redemption/")).json()}async function o(){return await (await (0,a.j)("/api/external/loyalty/campaign/")).json()}async function s(){return await (await (0,a.j)("/api/external/loyalty/history/")).json()}async function l(){return await (await (0,a.j)("/api/external/loyalty/points/")).json()}async function c(){return await (await (0,a.j)("/api/external/loyalty/expiration/")).json()}async function d(e){return await (await (0,a.L)("/api/external/loyalty/redemption/",e)).json()}async function u(e){return await (await (0,a.L)("/ecommerce/purchase/loyalty-shopify/",e)).json()}async function p(e){return await (await (0,a.L)("/ecommerce/purchase/loyalty/",e)).json()}async function h(e){return await (0,a.L)("/api/external/loyalty/custom-action/",e)}e.s(["U",0,p,"a",0,d,"w",0,u],189028);let f=e=>{e.invalidateQueries({queryKey:["loyaltyPoints"]}),e.invalidateQueries({queryKey:["loyaltyHistory"]})};e.s(["T",0,()=>(0,r.f)({queryKey:["loyaltyCampaigns"],queryFn:()=>o()}),"m",0,()=>(0,r.f)({queryKey:["loyaltyHistory"],queryFn:()=>s()}),"k",0,()=>(0,r.f)({queryKey:["loyaltyPointExpiration"],queryFn:()=>c()}),"Z",0,()=>(0,r.f)({queryKey:["loyaltyPoints"],queryFn:()=>l()}),"P",0,()=>(0,r.f)({queryKey:["loyaltyRedemptions"],queryFn:()=>n()}),"x",0,()=>{let e=(0,i.d)();return(0,t.f)({mutationFn:async e=>{try{let t=await p(e);if(t)return t;throw Error("Coupon redemption checkout failed")}catch(e){throw Error(e instanceof Error?e.message:"Coupon redemption checkout failed")}},onSuccess:()=>{e.invalidateQueries({queryKey:["loyaltyPoints"]}),e.invalidateQueries({queryKey:["loyaltyHistory"]}),e.invalidateQueries({queryKey:["loyaltyRedemptions"]}),e.invalidateQueries({queryKey:["subscriptions"]}),e.invalidateQueries({queryKey:["subscriptionsV1"]})}})},"M",0,()=>{let e=(0,i.d)();return(0,t.f)({mutationFn:async e=>{try{let t=await d({redemptionOptionId:e});if(t)return t;throw Error(`Unexpected response status: ${t?.status}`)}catch(e){throw Error(e instanceof Error?e.message:"Redemption failed")}},onSuccess:()=>{f(e)}})},"S",0,()=>{let e=(0,i.d)();return(0,t.f)({mutationFn:async e=>{try{let t=await h({action_name:e});if(t)return t;throw Error("Failed to post Yotpo custom action")}catch(e){throw Error(e instanceof Error?e.message:"Custom action failed")}},onSuccess:()=>{f(e)}})}],186233)},245682,e=>{var t=e.i(391398),r=e.i(760814),i=e.i(401856),a=e.i(341949);let n=`
gap: var(--spacing-4);
svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}`,o={sm:r.m`
    ${i.u}
    padding: 1px var(--spacing-8);
    ${n}
  `,md:r.m`
    ${i._}
    padding: 2px 10px;
    ${n}
  `,lg:r.m`
    ${i._}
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
      @media ${a.t} {
        ${o[e]}
      }
    `}

  ${({$sizeDesktop:e})=>e&&r.m`
      @media ${a.o} {
        ${o[e]}
      }
    `}
`;e.s(["f",0,({color:e="guidance-primary",size:r={base:"sm",desktop:"md"},children:i,...a})=>{let n="string"==typeof r?r:r.base,o="string"==typeof r?void 0:r.tablet,l="string"==typeof r?void 0:r.desktop;return(0,t.jsx)(s,{$color:e,$sizeBase:n,$sizeTablet:o,$sizeDesktop:l,...a,children:i})}],245682)},417532,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(849850),a=e.i(852345),n=e.i(760814),o=e.i(487478),s=e.i(41158),l=e.i(401856),c=e.i(341949);let d=n.m`
  fill: currentColor;
  stroke: currentColor;
  color: currentColor;
  * {
    color: currentColor;
  }
`,u=n.m`
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.2s ease-in-out;
`,p=n.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,h=n.m`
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
`,f=n.m`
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
`,m=n.m`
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
`,g=n.m`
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
`,y=n.m`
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
`,v=n.m`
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
    ${({$glass:e,$light:t,$outline:r})=>r&&t?v:r?y:e&&t?g:e?m:t?f:h}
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
`,w=(0,n.U)(o.f.span).withConfig({displayName:"styles__IconWrapper",componentId:"sc-a309a1f4-0"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${d}
  }
`,j=(0,n.U)(o.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${x}
`,$=(0,n.U)((0,o.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${x}
`,k={ease:a.J,duration:a.m},A={width:0,opacity:0,marginLeft:0,marginRight:0,transition:k},C={width:"auto",opacity:1,transition:k},S={hidden:A,visible:{...C,marginLeft:"var(--spacing-4)",transition:k}},F={hidden:A,visible:{...C,marginRight:"var(--spacing-4)",transition:k}},_={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},I=e=>(0,r.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:a,outline:n,size:o={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:c,onClick:d,children:u,animate:p,className:h,type:f="button","aria-label":m,"data-testid":g,"aria-describedby":y,"aria-expanded":v,"aria-pressed":b,"aria-controls":x,"aria-haspopup":k,"aria-busy":A})=>{let C=(0,i.f)(),E={$light:e,$glass:a,$outline:n,$sizeBase:"string"==typeof o?o:o.base,$sizeTablet:"string"==typeof o?void 0:o.tablet,$sizeDesktop:"string"==typeof o?void 0:o.desktop,$animate:p},N=u;if(p){let{leading:e,trailing:i,text:a}=(e=>{let t=r.Children.toArray(e),i=null,a=null,n=[];for(let[e,r]of t.entries())I(r)?0===e?i=r:a=r:n.push(r);return{leading:i,trailing:a,text:n}})(u);N=C?(0,t.jsxs)(t.Fragment,{children:[e,a,i]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(w,{variants:F,children:e}),a,i&&(0,t.jsx)(w,{variants:S,children:i})]})}let q={"aria-label":m,"aria-describedby":y,"aria-expanded":v,"aria-pressed":b,"aria-controls":x,"aria-haspopup":k,"aria-busy":A},R=p&&!C?_:{};return s?(0,t.jsxs)($,{...E,...R,...q,"data-testid":g,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:h,onClick:d,children:[N,l&&!m&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)(j,{...E,...R,...q,"data-testid":g,type:f,disabled:c,onClick:d,className:h,children:N})}],417532)},490948,687169,855695,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(689860),a=e.i(849850),n=e.i(572905),o=e.i(852345);let s={amount:.12,margin:"0px 0px -8% 0px"},l={...s,once:!0},c={below:{hidden:{y:24},visible:{y:0}},right:{hidden:{x:24},visible:{x:0}}},d={hidden:{opacity:0},visible:{opacity:1}},u=({hidden:e,visible:t},r)=>({hidden:{...e,transition:r.exit},visible:{...t,transition:r.enter}});e.s(["h",0,l,"i",0,e=>u(d,e),"H",0,({reducedMotion:e,duration:t,delay:r})=>e?{enter:{duration:0},exit:{duration:0}}:{enter:{duration:t,ease:o.J,delay:r},exit:{duration:t,ease:o.J}},"Y",0,(e,t)=>u({hidden:{backdropFilter:"blur(0px)"},visible:{backdropFilter:e}},t),"_",0,(e,t,r)=>u(t?c[e]:{hidden:{...c[e].hidden,...d.hidden},visible:{...c[e].visible,...d.visible}},r),"Z",0,()=>{let e=(0,r.useRef)(null),t=!!(0,a.f)(),n=(0,i.f)(e,s),[o,l]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{n&&l(!0)},[n]),{ref:e,isInView:n,hasEnteredView:o,reducedMotion:t}},"f",0,({once:e=!0}={})=>{let t=(0,r.useRef)(null),n=!!(0,a.f)(),o=(0,i.f)(t,{...l,once:e});return{ref:t,isRevealed:n||o,isInView:o,reducedMotion:n}}],687169);let p="decode-glyph-on",h="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",f=/[A-Za-z0-9]/,m=[],g=0,y=e=>{let t=0;for(let r=0;r<m.length;r+=1){let i=m[r],a=!0;e>=i.on&&(i.span.classList.add(p),e>=i.off?(i.final&&(i.span.textContent=i.final),a=!1):e>=i.nextSwap&&(i.span.textContent=h.charAt(Math.floor(Math.random()*h.length)),i.nextSwap=e+40)),a&&(m[t]=i,t+=1)}m.length=t,g=m.length?requestAnimationFrame(y):0};var v=e.i(760814);let b=v.m`
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
`,x=v.U.span.withConfig({displayName:"styles__DecodeRoot",componentId:"sc-349e25a7-0"})`
  ${b}
`,w=v.U.span.withConfig({displayName:"styles__Glyphs",componentId:"sc-349e25a7-1"})`
  ${b}
`,j=v.U.span.withConfig({displayName:"styles__Word",componentId:"sc-349e25a7-2"})`
  ${b}
  white-space: nowrap;
`,$=v.U.span.withConfig({displayName:"styles__Glyph",componentId:"sc-349e25a7-3"})`
  ${b}
  visibility: hidden;

  &.${p} {
    visibility: visible;
  }

  /* Also shows server-rendered glyphs before hydration under reduced motion. */
  @media (prefers-reduced-motion: reduce) {
    visibility: visible;
  }
`,k=(e,t)=>"char"in e?`${t}-${e.char}`:`${t}-${e.key}`,A=e=>"char"in e?e.char:e.node,C=({text:e,play:o,isPinned:s,...c})=>{let{ref:d,words:u,stega:h,signature:v,reducedMotion:b}=((e,t=!0,o=!1)=>{let s,c,d,u=(0,r.useRef)(null),h=!!(0,a.f)(),v=(0,i.f)(u,o?{once:!0,amount:l.amount}:l),b=Array.isArray(e)?e:[e],x=(s=[],c=null,d=()=>(c||(c=[],s.push(c)),c),b.forEach(e=>{"string"!=typeof e?d().push(e):(0,n.y)(e).cleaned.split(/[\t\n\r ]+/).forEach((e,t)=>{t>0&&(c=null),Array.from(e).forEach(e=>d().push({char:e,scrambles:f.test(e)}))})}),s),w=x.map(e=>e.map(e=>"char"in e?e.char:`{${e.key}}`).join("")).join(" "),j=b.map(e=>"string"==typeof e?(0,n.y)(e).encoded:"").join(""),$=(0,r.useRef)(x);$.current=x;let k=h||t&&v;return(0,r.useEffect)(()=>{let e=u.current;if(!h&&k&&e){var t;let r,i,a;return t=$.current,r=Array.from(e.querySelectorAll("[data-decode-glyph]")),i=0,a=performance.now(),t.forEach(t=>{t.forEach((t,n)=>{let o=r[i];if(i+=1,!o)return;let s="char"in t&&t.scrambles?t.char:null,l=a+35*n;m.push({owner:e,span:o,final:s,on:l,off:l+250*!!s,nextSwap:0})}),a+=(t.length-1)*35+112.5}),!g&&m.length&&(g=requestAnimationFrame(y)),()=>(e=>{let t=0;for(let r=0;r<m.length;r+=1){let i=m[r];i.owner===e?i.final&&(i.span.textContent=i.final):(m[t]=i,t+=1)}m.length=t,!m.length&&g&&(cancelAnimationFrame(g),g=0),e.querySelectorAll(`.${p}`).forEach(e=>e.classList.remove(p))})(e)}},[k,h,w]),{ref:u,words:x,stega:j,signature:w,isRevealed:k,reducedMotion:h}})(e,o,s);return(0,t.jsxs)(x,{ref:d,"data-decode":"",...c,children:[h||null,(0,t.jsx)(w,{"aria-hidden":"true",children:u.map((e,i)=>(0,t.jsxs)(r.Fragment,{children:[i>0&&" ",(0,t.jsx)(j,{children:e.map((e,r)=>(0,t.jsx)($,{"data-decode-glyph":"",className:b?p:void 0,children:A(e)},k(e,r)))})]},`${i}-${e.length}`))},v),(0,t.jsx)("span",{className:"screenreader-only",children:u.map((e,i)=>(0,t.jsxs)(r.Fragment,{children:[i>0&&" ",e.map((e,i)=>(0,t.jsx)(r.Fragment,{children:A(e)},k(e,i)))]},`${i}-${e.length}`))})]})};e.s(["f",0,C],855695);var S=e.i(401856);let F=(e,t)=>t?"var(--guidance-primary)":e?"var(--text-inverse-primary)":"var(--text-primary)",_=v.U.p.withConfig({displayName:"styles__EyebrowRoot",componentId:"sc-aad4d12f-0"})`
  ${S.t}
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  margin: 0;
  color: ${({$light:e,$bright:t})=>F(e,t)};
  text-transform: uppercase;
`,I=v.U.span.withConfig({displayName:"styles__Dot",componentId:"sc-aad4d12f-1"})`
  flex-shrink: 0;
  /* Fixed bullet size from the "Mono Eyebrow" Figma spec */
  width: 9.72px;
  height: 9.72px;
  border-radius: var(--radius-full);
  background-color: ${({$light:e,$bright:t})=>F(e,t)};
  /* The bullet is taller than the uppercase cap height, so centering it on the
     line box leaves it dipping below the baseline. Nudge it up to sit optically
     centered on the caps. */
  transform: translateY(-0.5px);
`;e.s(["f",0,({text:e,play:r,circle:i=!0,light:a=!1,bright:n=!1,...o})=>(0,t.jsxs)(_,{$light:a,$bright:n,...o,children:[i&&(0,t.jsx)(I,{$light:a,$bright:n,"aria-hidden":"true"}),(0,t.jsx)(C,{text:e,play:r})]})],490948)},555789,433820,e=>{var t=e.i(391398),r=e.i(168489),i=e.i(760814);let a=i.U.div.withConfig({displayName:"fallback__FallbackBackground",componentId:"sc-c34d6415-0"})`
  position: absolute;
  inset: 0;
  background-color: var(--fill-neutral-dark);
  display: flex;
  align-items: center;
  justify-content: center;
`,n=i.U.svg.withConfig({displayName:"fallback__MarkSvg",componentId:"sc-c34d6415-1"})`
  display: block;
  flex-shrink: 0;
`,o=()=>(0,t.jsx)(a,{"aria-hidden":"true",children:(0,t.jsx)(n,{width:"13",height:"13",viewBox:"0 0 13.0044 13",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M0 6.5C0 10.0933 2.90765 13 6.50216 13C10.0967 13 13.0044 10.0933 13.0044 6.5C13.0044 2.90668 10.0967 0 6.50216 0C2.90765 0 0 2.90668 0 6.5Z",fill:"var(--actions-inverse)"})})});e.s(["f",0,o],433820);var s=e.i(309675);let l={"16:9":i.m`
    aspect-ratio: 16 / 9;
  `,"1:1":i.m`
    aspect-ratio: 1 / 1;
  `,"3:4":i.m`
    aspect-ratio: 3 / 4;
  `,"4:3":i.m`
    aspect-ratio: 4 / 3;
  `,"3:2":i.m`
    aspect-ratio: 3 / 2;
  `,"5:4":i.m`
    aspect-ratio: 5 / 4;
  `,"4:5":i.m`
    aspect-ratio: 4 / 5;
  `},c=i.U.div.withConfig({displayName:"styles__Container",componentId:"sc-365fdf81-0"})`
  position: relative;
  overflow: hidden;
  width: 100%;
  ${({$aspectRatio:e})=>l[e]}
`,d=(0,i.U)(s.default).withConfig({displayName:"styles__StyledImage",componentId:"sc-365fdf81-1"})`
  object-fit: cover;
`,u=i.U.div.withConfig({displayName:"styles__VideoFill",componentId:"sc-365fdf81-2"})`
  position: absolute;
  inset: 0;

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
  }
`,p=(0,r.default)(()=>e.A(884178),{loadableGenerated:{modules:[373549]}});e.s(["f",0,({aspectRatio:e,playbackId:r,src:i,alt:a,className:n,...s})=>(0,t.jsx)(c,{$aspectRatio:e,className:n,children:null!=r?(0,t.jsx)(u,{children:(0,t.jsx)(p,{playbackId:r,height:"100%",width:"100%",muted:!0,autoPlay:!0,loop:!0,...s})}):null!=i?(0,t.jsx)(d,{src:i,alt:a??"",fill:!0}):(0,t.jsx)(o,{})})],555789)},82858,e=>{var t=e.i(391398);let r=[{icon:"gut-barrier",text:(0,t.jsxs)(t.Fragment,{children:["Reduced rumbling in the gut",(0,t.jsx)("sup",{children:"°"})]})},{icon:"gas",text:(0,t.jsxs)(t.Fragment,{children:["Alleviated excess gas",(0,t.jsx)("sup",{children:"°"})]})},{icon:"bloating",text:(0,t.jsxs)(t.Fragment,{children:["Less disruption from bloating",(0,t.jsx)("sup",{children:"°**"})]})}],i=[{icon:"gas",text:(0,t.jsxs)(t.Fragment,{children:["Less bloating after meals",(0,t.jsx)("sup",{children:"°"})]})},{icon:"digestive-health",text:(0,t.jsxs)(t.Fragment,{children:["Improved digestive comfort",(0,t.jsx)("sup",{children:"°"})]})},{icon:"regularity",text:(0,t.jsxs)(t.Fragment,{children:["More regular poops",(0,t.jsx)("sup",{children:"°"})]})}],a=[{icon:"sustained-relief",text:(0,t.jsxs)(t.Fragment,{children:["Feeling lighter more often",(0,t.jsx)("sup",{children:"°"})]})},{icon:"gas",text:(0,t.jsxs)(t.Fragment,{children:["Less gas",(0,t.jsx)("sup",{children:"°"})]})},{icon:"gut-immune-health",text:(0,t.jsxs)(t.Fragment,{children:["Healthier immune system response",(0,t.jsx)("sup",{children:"°††"})]})}],n=[{icon:"regularity-clock",text:(0,t.jsxs)(t.Fragment,{children:["Improved bowel movements",(0,t.jsx)("sup",{children:"°"})]})},{icon:"digestive-health",text:(0,t.jsxs)(t.Fragment,{children:["Reduced occasional constipation",(0,t.jsx)("sup",{children:"°"})]})},{icon:"regularity",text:(0,t.jsxs)(t.Fragment,{children:["Less food avoidance",(0,t.jsx)("sup",{children:"°"})]})}],o="I00mLU96d012xYcfMhHJvgUlqhfdq3y62guS7AAlHpKdE",s="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,ar_1:1,c_fill,w_680/member-experience/table_of_contents",l=[{chapterId:1,chapterLabel:"Week 01",headline:"Your journey starts here",benefits:r,valueDriver:{title:"You’ve earned 25% off",description:"Add another Seed formulation to your routine and save big.",playbackId:o},href:"/account/journey/ds-01/ch1"},{chapterId:2,chapterLabel:"Week 02",headline:"Your gut is finding its rhythm",benefits:i,valueDriver:{title:"Access to our experts",description:"Get your questions answered by Seed’s researchers with SciCare.",imageSrc:`${s}/value-driver-scicare.png`,imageAlt:"A hand holding coral, from Seed’s research"},href:"/account/journey/ds-01/ch2"},{chapterId:3,chapterLabel:"Month 01",headline:"Your consistency is showing",benefits:a,valueDriver:{title:"30 days free on OPEN",description:"Relax with breathwork + meditation, set to sounds from the microbiome.",imageSrc:`${s}/value-driver-seed-open.png`,imageAlt:"Seed × OPEN breathwork and meditation"},href:"/account/journey/ds-01/ch3"},{chapterId:4,chapterLabel:"Month 03",headline:"Your microbiome is thriving",benefits:n,valueDriver:{title:"Save up to $90/year",description:(0,t.jsxs)(t.Fragment,{children:["Get discounted 3- or 6-month refills with our Sustainable Refill Program.",(0,t.jsx)("sup",{children:"◊"})]}),imageSrc:`${s}/value-driver-srp.png`,imageAlt:"Refilling a Seed jar from a Sustainable Refill Program pouch"},href:"/account/journey/ds-01/ch4"}];e.s(["y",0,o,"p",0,l])},295378,e=>{var t=e.i(760814);let r=t.q`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,i=t.U.div.withConfig({displayName:"spinner__SiteSpinner",componentId:"sc-a620cbf1-0"})`
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  animation: ${r} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,i])},125296,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(203828),a=e.i(596639),n=e.i(295378);e.s(["f",0,function(e,{loading:o}={}){return s=>{let{userState:l,isLoadingUser:c}=(0,r.useContext)(a.q),d=!!l?.email;return((0,r.useEffect)(()=>{if(!c&&!d){let e=encodeURIComponent(window.location.pathname+window.location.search+window.location.hash);i.default.push(`/login?redirect=${e}`)}},[c,d]),c||!d)?o?(0,t.jsx)(t.Fragment,{children:o}):(0,t.jsx)("div",{className:"container",style:{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(n.f,{})}):(0,t.jsx)(e,{...s,user:l})}}])},572905,e=>{var t={0:8203,1:8204,2:8205,3:8290,4:8291,5:8288,6:65279,7:8289,8:119155,9:119156,a:119157,b:119158,c:119159,d:119160,e:119161,f:119162},r={0:8203,1:8204,2:8205,3:65279},i={0:String.fromCodePoint(r[0]),1:String.fromCodePoint(r[1]),2:String.fromCodePoint(r[2]),3:String.fromCodePoint(r[3])},a=[,,,,].fill(String.fromCodePoint(r[0])).join(""),n=Object.fromEntries(Object.entries(i).map(e=>[e[1],+e[0]])),o=Object.fromEntries(Object.entries(t).map(e=>e.reverse())),s=`${Object.values(t).map(e=>`\\u{${e.toString(16)}}`).join("")}`,l=RegExp(`[${s}]{4,}`,"gu");function c(e){var t;return{cleaned:e.replace(l,""),encoded:(null==(t=e.match(l))?void 0:t[0])||""}}e.s(["Y",0,l,"O",0,function(e){return e&&JSON.parse(c(JSON.stringify(e)).cleaned)},"K",0,function(e){let t=e.match(l);if(t)return function(e,t=!1){let r=Array.from(e),i=1/0,s=-1;for(let e=0;e<r.length;++e)r[e]===a[0]&&r[e+1]===a[1]&&r[e+2]===a[2]&&r[e+3]===a[3]&&(i=Math.min(i,e),s=Math.max(s,e));if(-1===s)return function(e,t){var r;let i=[];for(let t=.5*e.length;t--;){let r=`${o[e[2*t].codePointAt(0)]}${o[e[2*t+1].codePointAt(0)]}`;i.unshift(String.fromCharCode(parseInt(r,16)))}let a=[],n=[i.join("")],s=10;for(;n.length;){let e=n.shift();try{if(a.push(JSON.parse(e)),t)break}catch(i){if(!s--)throw i;let t=+(null==(r=i.message.match(/\sposition\s(\d+)$/))?void 0:r[1]);if(!t)throw i;n.unshift(e.substring(0,t),e.substring(t))}}return a}(r,t);for(let e=i;e<=s;++e)if(!((r.length-e)%4))try{let i=r.slice(e+4),a=new Uint8Array(i.length/4);for(let e=0;e<a.length;e++)a[e]=n[i[4*e]]<<6|n[i[4*e+1]]<<4|n[i[4*e+2]]<<2|n[i[4*e+3]];let o=new TextDecoder().decode(a);if(t){let e=o.indexOf("\0");return -1===e&&(e=o.length),[JSON.parse(o.slice(0,e))]}return o.split("\0").filter(Boolean).map(e=>JSON.parse(e))}catch{}return[]}(t[0],!0)[0]},"y",0,c])},572699,e=>{class t{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return r(this.animations,"duration")}get iterationDuration(){return r(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function r(e,t){let r=0;for(let i=0;i<e.length;i++){let a=e[i][t];null!==a&&a>r&&(r=a)}return r}class i extends t{then(e,t){return this.finished.finally(e).then(()=>{})}}var a=e.i(875048),n=e.i(35860),o=e.i(581959),s=e.i(393670),l=e.i(397729),c=e.i(479048),d=e.i(921614),u=e.i(832523),p=e.i(18370),h=e.i(168549),f=e.i(488830),m=e.i(539602);function g(e,t){var r;let i;return(0,m.f)(e)?e[r=e.length,((t-0)%(i=r-0)+i)%i+0]:e}var y=e.i(890666);function v(e){return"object"==typeof e&&!Array.isArray(e)}function b(e,t,r,i){return null==e?[]:"string"==typeof e&&v(t)?(0,y.f)(e,r,i):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>null!=e):[e]}function x(e,t,r,i){return"number"==typeof t?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,e+parseFloat(t)):"<"===t?r:t.startsWith("<")?Math.max(0,r+parseFloat(t.slice(1))):i.get(t)??e}var w=e.i(149376);function j(e,t){return e.at!==t.at?e.at-t.at:null===e.value?1:null===t.value?-1:0}function $(e,t){return t.has(e)||t.set(e,{}),t.get(e)}function k(e,t){return t[e]||(t[e]=[]),t[e]}let A=e=>"number"==typeof e,C=e=>e.every(A);var S=e.i(162218),F=e.i(907663),_=e.i(976989),I=e.i(131245),E=e.i(429946),N=e.i(693351),q=e.i(530542),R=e.i(432767),O=e.i(38328);class U extends O.F{constructor(){super(...arguments),this.type="object"}readValueFromInstance(e,t){if(t in e){let r=e[t];if("string"==typeof r||"number"==typeof r)return r}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return(0,R.J)()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}}function P(e){let t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},r=(0,I.f)(e)&&!(0,E.f)(e)?new N.f(t):new q.f(t);r.mount(e),F.f.set(e,r)}function M(e){let t=new U({presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}});t.mount(e),F.f.set(e,t)}function L(e,t,r,i){let a=[];if((0,s.f)(e)||"number"==typeof e||"string"==typeof e&&!v(t))a.push((0,S.f)(e,v(t)&&t.default||t,r&&r.default||r));else{if(null==e)return a;let n=b(e,t,i),o=n.length;(0,f.k)(!!o,"No valid elements provided.","no-valid-elements");for(let e=0;e<o;e++){let i=n[e],s=i instanceof Element?P:M;F.f.has(i)||s(i);let l=F.f.get(i),c={...r};"delay"in c&&"function"==typeof c.delay&&(c.delay=c.delay(e,o)),a.push(...(0,_.f)(l,{...t,transition:c},{}))}}return a}let K=function(e={}){let{scope:t,reduceMotion:r}=e;return function(e,m,y){var v;let A,S=[];if(Array.isArray(e)&&e.some(Array.isArray)){let i,{onComplete:y,...F}=m||{};"function"==typeof y&&(A=y),v=void 0!==r?{reduceMotion:r,...F}:F,i=[],(function(e,{defaultTransition:t={},...r}={},i,n){let o=t.duration||.3,m=new Map,y=new Map,v={},A=new Map,S=0,F=0,_=0;for(let r=0;r<e.length;r++){let p=e[r];if("string"==typeof p){A.set(p,F);continue}if(!Array.isArray(p)){A.set(p.name,x(F,p.at,S,A));continue}let[m,j,N={}]=p;void 0!==N.at&&(F=x(F,N.at,S,A));let q=0,R=(e,r,i,s=0,p=0)=>{var m;let y=Array.isArray(m=e)?m:[m],{delay:v=0,times:b=(0,l.f)(y),type:x=t.type||"keyframes",repeat:j,repeatType:$,repeatDelay:k=0,...A}=r,{ease:S=t.ease||"easeOut",duration:I}=r,E="function"==typeof v?v(s,p):v,N=y.length,R=(0,c.f)(x)?x:n?.[x||"keyframes"];if(N<=2&&R){let e=100;2===N&&C(y)&&(e=Math.abs(y[1]-y[0]));let r={...t,...A};void 0!==I&&(r.duration=(0,h.Z)(I));let i=(0,d.f)(r,e,R);S=i.ease,I=i.duration}I??(I=o);let O=F+E;1===b.length&&0===b[0]&&(b[1]=1);let U=b.length-y.length;if(U>0&&(0,u.f)(b,U),1===y.length&&y.unshift(null),j){(0,f.k)(j<20,"Repeat count too high, must be less than 20","repeat-count-high"),I*=j+1;let e=[...y],t=[...b],r=[...S=Array.isArray(S)?[...S]:[S]];for(let i=0;i<j;i++){y.push(...e);for(let a=0;a<e.length;a++)b.push(t[a]+(i+1)),S.push(0===a?"linear":g(r,a-1))}for(let e=0;e<b.length;e++)b[e]=b[e]/(j+1)}let P=O+I;!function(e,t,r,i,n,o){for(let t=0;t<e.length;t++){let r=e[t];r.at>n&&r.at<o&&((0,a.i)(e,r),t--)}for(let a=0;a<t.length;a++)e.push({value:t[a],at:(0,w.f)(n,o,i[a]),easing:g(r,a)})}(i,y,S,b,O,P),q=Math.max(E+I,q),_=Math.max(P,_)};if((0,s.f)(m))R(j,N,k("default",$(m,y)));else{let e=b(m,j,i,v),t=e.length;for(let r=0;r<t;r++){let i=$(e[r],y);for(let e in j){var I,E;R(j[e],(I=N,E=e,I&&I[E]?{...I,...I[E]}:{...I}),k(e,i),r,t)}}}S=F,F+=q}return y.forEach((e,i)=>{for(let a in e){let n=e[a];n.sort(j);let o=[],s=[],l=[];for(let e=0;e<n.length;e++){let{at:t,value:r,easing:i}=n[e];o.push(r),s.push((0,p.f)(0,_,t)),l.push(i||"easeOut")}0!==s[0]&&(s.unshift(0),o.unshift(o[0]),l.unshift("easeInOut")),1!==s[s.length-1]&&(s.push(1),o.push(null)),m.has(i)||m.set(i,{keyframes:{},transition:{}});let c=m.get(i);c.keyframes[a]=o;let{type:d,...u}=t;c.transition[a]={...u,duration:_,ease:l,times:s,...r}}}),m})(e.map(e=>{if(Array.isArray(e)&&"function"==typeof e[0]){let t=e[0],r=(0,n.o)(0);return(r.on("change",t),1===e.length)?[r,[0,1]]:2===e.length?[r,[0,1],e[1]]:[r,e[1],e[2]]}return e}),v,t,{spring:o.f}).forEach(({keyframes:e,transition:t},r)=>{i.push(...L(r,e,t))}),S=i}else{let{onComplete:i,...a}=y||{};"function"==typeof i&&(A=i),S=L(e,m,void 0!==r?{reduceMotion:r,...a}:a,t)}let F=new i(S);return A&&F.finished.then(A),t&&(t.animations.push(F),F.finished.then(()=>{(0,a.i)(t.animations,F)})),F}}();e.s(["f",0,K],572699)},689860,e=>{var t=e.i(191788),r=e.i(890666);let i={some:0,all:1};e.s(["f",0,function(e,{root:a,margin:n,amount:o,once:s=!1,initial:l=!1}={}){let[c,d]=(0,t.useState)(l);return(0,t.useEffect)(()=>{if(!e.current||s&&c)return;let t={root:a&&a.current||void 0,margin:n,amount:o};return function(e,t,{root:a,margin:n,amount:o="some"}={}){let s=(0,r.f)(e),l=new WeakMap,c=new IntersectionObserver(e=>{e.forEach(e=>{let r=l.get(e.target);if(!!r!==e.isIntersecting)if(e.isIntersecting){let r=t(e.target,e);"function"==typeof r?l.set(e.target,r):c.unobserve(e.target)}else"function"==typeof r&&(r(e),l.delete(e.target))})},{root:a,rootMargin:n,threshold:"number"==typeof o?o:i[o]});return s.forEach(e=>c.observe(e)),()=>c.disconnect()}(e.current,()=>(d(!0),s?void 0:()=>d(!1)),t)},[a,e,n,s,o]),c}],689860)}])})();

//# debugId=76bf96d5-248e-e18d-3eb6-7130966095ee
//# sourceMappingURL=1v5r-mzb3s4ub.js.map