;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="93cabee3-5640-389f-c0e3-76ac395aaa18")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,113324,e=>{var t=e.i(391398),r=e.i(687169),i=e.i(760814),a=e.i(487478);let n=i.m`
  @media (prefers-reduced-motion: reduce) {
    opacity: 1 !important;
    transform: none !important;
  }
`,o=(0,i.U)(a.f.div).withConfig({displayName:"styles__FadeInRoot",componentId:"sc-272eb129-0"})`
  ${({$glass:e})=>e&&"position: relative;"}
  ${n}
`,s=(0,i.U)(a.f.div).withConfig({displayName:"styles__GlassLayer",componentId:"sc-272eb129-1"})`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
`,l=(0,i.U)(a.f.div).withConfig({displayName:"styles__GlassContent",componentId:"sc-272eb129-2"})`
  position: relative;
  height: 100%;
  ${n}
`,c=.9;e.s(["I",0,c,"U",0,({children:e,delayStep:i=0,duration:a=c,from:n="below",glass:d,revealed:p,...m})=>{let{ref:h,isInView:f,reducedMotion:g}=(0,r.f)({once:!1}),u=g||(p??f),v=(0,r.H)({reducedMotion:g,duration:a,delay:.08*i});return(0,t.jsx)(o,{ref:h,"data-fade-in":"","data-fade-in-delay":i||void 0,$glass:!!d,variants:(0,r._)(n,!!d,v),initial:"hidden",animate:u?"visible":"hidden",...m,children:d?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(s,{"aria-hidden":"true",variants:(0,r.Y)(d,v)}),(0,t.jsx)(l,{variants:(0,r.i)(v),children:e})]}):e})}],113324)},417532,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(849850),a=e.i(852345),n=e.i(760814),o=e.i(487478),s=e.i(41158),l=e.i(401856),c=e.i(341949);let d=n.m`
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
`,f=n.m`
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
`,g=n.m`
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
`,u=n.m`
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
    ${({$glass:e,$light:t,$outline:r})=>r&&t?y:r?v:e&&t?u:e?g:t?f:h}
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
`,$=(0,n.U)(o.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${x}
`,j=(0,n.U)((0,o.f)(s.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${x}
`,k={ease:a.J,duration:a.m},C={width:0,opacity:0,marginLeft:0,marginRight:0,transition:k},_={width:"auto",opacity:1,transition:k},N={hidden:C,visible:{..._,marginLeft:"var(--spacing-4)",transition:k}},I={hidden:C,visible:{..._,marginRight:"var(--spacing-4)",transition:k}},S={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},U=e=>(0,r.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:a,outline:n,size:o={base:"sm",desktop:"md"},href:s,newWindow:l,disabled:c,onClick:d,children:p,animate:m,className:h,type:f="button","aria-label":g,"data-testid":u,"aria-describedby":v,"aria-expanded":y,"aria-pressed":b,"aria-controls":x,"aria-haspopup":k,"aria-busy":C})=>{let _=(0,i.f)(),A={$light:e,$glass:a,$outline:n,$sizeBase:"string"==typeof o?o:o.base,$sizeTablet:"string"==typeof o?void 0:o.tablet,$sizeDesktop:"string"==typeof o?void 0:o.desktop,$animate:m},F=p;if(m){let{leading:e,trailing:i,text:a}=(e=>{let t=r.Children.toArray(e),i=null,a=null,n=[];for(let[e,r]of t.entries())U(r)?0===e?i=r:a=r:n.push(r);return{leading:i,trailing:a,text:n}})(p);F=_?(0,t.jsxs)(t.Fragment,{children:[e,a,i]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(w,{variants:I,children:e}),a,i&&(0,t.jsx)(w,{variants:N,children:i})]})}let E={"aria-label":g,"aria-describedby":v,"aria-expanded":y,"aria-pressed":b,"aria-controls":x,"aria-haspopup":k,"aria-busy":C},O=m&&!_?S:{};return s?(0,t.jsxs)(j,{...A,...O,...E,"data-testid":u,href:s,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,className:h,onClick:d,children:[F,l&&!g&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)($,{...A,...O,...E,"data-testid":u,type:f,disabled:c,onClick:d,className:h,children:F})}],417532)},490948,687169,855695,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(689860),a=e.i(849850),n=e.i(572905),o=e.i(852345);let s={amount:.12,margin:"0px 0px -8% 0px"},l={...s,once:!0},c={below:{hidden:{y:24},visible:{y:0}},right:{hidden:{x:24},visible:{x:0}}},d={hidden:{opacity:0},visible:{opacity:1}},p=({hidden:e,visible:t},r)=>({hidden:{...e,transition:r.exit},visible:{...t,transition:r.enter}});e.s(["h",0,l,"i",0,e=>p(d,e),"H",0,({reducedMotion:e,duration:t,delay:r})=>e?{enter:{duration:0},exit:{duration:0}}:{enter:{duration:t,ease:o.J,delay:r},exit:{duration:t,ease:o.J}},"Y",0,(e,t)=>p({hidden:{backdropFilter:"blur(0px)"},visible:{backdropFilter:e}},t),"_",0,(e,t,r)=>p(t?c[e]:{hidden:{...c[e].hidden,...d.hidden},visible:{...c[e].visible,...d.visible}},r),"Z",0,()=>{let e=(0,r.useRef)(null),t=!!(0,a.f)(),n=(0,i.f)(e,s),[o,l]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{n&&l(!0)},[n]),{ref:e,isInView:n,hasEnteredView:o,reducedMotion:t}},"f",0,({once:e=!0}={})=>{let t=(0,r.useRef)(null),n=!!(0,a.f)(),o=(0,i.f)(t,{...l,once:e});return{ref:t,isRevealed:n||o,isInView:o,reducedMotion:n}}],687169);let m="decode-glyph-on",h="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",f=/[A-Za-z0-9]/,g=[],u=0,v=e=>{let t=0;for(let r=0;r<g.length;r+=1){let i=g[r],a=!0;e>=i.on&&(i.span.classList.add(m),e>=i.off?(i.final&&(i.span.textContent=i.final),a=!1):e>=i.nextSwap&&(i.span.textContent=h.charAt(Math.floor(Math.random()*h.length)),i.nextSwap=e+40)),a&&(g[t]=i,t+=1)}g.length=t,u=g.length?requestAnimationFrame(v):0};var y=e.i(760814);let b=y.m`
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
`,x=y.U.span.withConfig({displayName:"styles__DecodeRoot",componentId:"sc-349e25a7-0"})`
  ${b}
`,w=y.U.span.withConfig({displayName:"styles__Glyphs",componentId:"sc-349e25a7-1"})`
  ${b}
`,$=y.U.span.withConfig({displayName:"styles__Word",componentId:"sc-349e25a7-2"})`
  ${b}
  white-space: nowrap;
`,j=y.U.span.withConfig({displayName:"styles__Glyph",componentId:"sc-349e25a7-3"})`
  ${b}
  visibility: hidden;

  &.${m} {
    visibility: visible;
  }

  /* Also shows server-rendered glyphs before hydration under reduced motion. */
  @media (prefers-reduced-motion: reduce) {
    visibility: visible;
  }
`,k=(e,t)=>"char"in e?`${t}-${e.char}`:`${t}-${e.key}`,C=e=>"char"in e?e.char:e.node,_=({text:e,play:o,isPinned:s,...c})=>{let{ref:d,words:p,stega:h,signature:y,reducedMotion:b}=((e,t=!0,o=!1)=>{let s,c,d,p=(0,r.useRef)(null),h=!!(0,a.f)(),y=(0,i.f)(p,o?{once:!0,amount:l.amount}:l),b=Array.isArray(e)?e:[e],x=(s=[],c=null,d=()=>(c||(c=[],s.push(c)),c),b.forEach(e=>{"string"!=typeof e?d().push(e):(0,n.y)(e).cleaned.split(/[\t\n\r ]+/).forEach((e,t)=>{t>0&&(c=null),Array.from(e).forEach(e=>d().push({char:e,scrambles:f.test(e)}))})}),s),w=x.map(e=>e.map(e=>"char"in e?e.char:`{${e.key}}`).join("")).join(" "),$=b.map(e=>"string"==typeof e?(0,n.y)(e).encoded:"").join(""),j=(0,r.useRef)(x);j.current=x;let k=h||t&&y;return(0,r.useEffect)(()=>{let e=p.current;if(!h&&k&&e){var t;let r,i,a;return t=j.current,r=Array.from(e.querySelectorAll("[data-decode-glyph]")),i=0,a=performance.now(),t.forEach(t=>{t.forEach((t,n)=>{let o=r[i];if(i+=1,!o)return;let s="char"in t&&t.scrambles?t.char:null,l=a+35*n;g.push({owner:e,span:o,final:s,on:l,off:l+250*!!s,nextSwap:0})}),a+=(t.length-1)*35+112.5}),!u&&g.length&&(u=requestAnimationFrame(v)),()=>(e=>{let t=0;for(let r=0;r<g.length;r+=1){let i=g[r];i.owner===e?i.final&&(i.span.textContent=i.final):(g[t]=i,t+=1)}g.length=t,!g.length&&u&&(cancelAnimationFrame(u),u=0),e.querySelectorAll(`.${m}`).forEach(e=>e.classList.remove(m))})(e)}},[k,h,w]),{ref:p,words:x,stega:$,signature:w,isRevealed:k,reducedMotion:h}})(e,o,s);return(0,t.jsxs)(x,{ref:d,"data-decode":"",...c,children:[h||null,(0,t.jsx)(w,{"aria-hidden":"true",children:p.map((e,i)=>(0,t.jsxs)(r.Fragment,{children:[i>0&&" ",(0,t.jsx)($,{children:e.map((e,r)=>(0,t.jsx)(j,{"data-decode-glyph":"",className:b?m:void 0,children:C(e)},k(e,r)))})]},`${i}-${e.length}`))},y),(0,t.jsx)("span",{className:"screenreader-only",children:p.map((e,i)=>(0,t.jsxs)(r.Fragment,{children:[i>0&&" ",e.map((e,i)=>(0,t.jsx)(r.Fragment,{children:C(e)},k(e,i)))]},`${i}-${e.length}`))})]})};e.s(["f",0,_],855695);var N=e.i(401856);let I=(e,t)=>t?"var(--guidance-primary)":e?"var(--text-inverse-primary)":"var(--text-primary)",S=y.U.p.withConfig({displayName:"styles__EyebrowRoot",componentId:"sc-aad4d12f-0"})`
  ${N.t}
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  margin: 0;
  color: ${({$light:e,$bright:t})=>I(e,t)};
  text-transform: uppercase;
`,U=y.U.span.withConfig({displayName:"styles__Dot",componentId:"sc-aad4d12f-1"})`
  flex-shrink: 0;
  /* Fixed bullet size from the "Mono Eyebrow" Figma spec */
  width: 9.72px;
  height: 9.72px;
  border-radius: var(--radius-full);
  background-color: ${({$light:e,$bright:t})=>I(e,t)};
  /* The bullet is taller than the uppercase cap height, so centering it on the
     line box leaves it dipping below the baseline. Nudge it up to sit optically
     centered on the caps. */
  transform: translateY(-0.5px);
`;e.s(["f",0,({text:e,play:r,circle:i=!0,light:a=!1,bright:n=!1,...o})=>(0,t.jsxs)(S,{$light:a,$bright:n,...o,children:[i&&(0,t.jsx)(U,{$light:a,$bright:n,"aria-hidden":"true"}),(0,t.jsx)(_,{text:e,play:r})]})],490948)},555789,433820,e=>{var t=e.i(391398),r=e.i(168489),i=e.i(760814);let a=i.U.div.withConfig({displayName:"fallback__FallbackBackground",componentId:"sc-c34d6415-0"})`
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
`,p=i.U.div.withConfig({displayName:"styles__VideoFill",componentId:"sc-365fdf81-2"})`
  position: absolute;
  inset: 0;

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
  }
`,m=(0,r.default)(()=>e.A(884178),{loadableGenerated:{modules:[373549]}});e.s(["f",0,({aspectRatio:e,playbackId:r,src:i,alt:a,className:n,...s})=>(0,t.jsx)(c,{$aspectRatio:e,className:n,children:null!=r?(0,t.jsx)(p,{children:(0,t.jsx)(m,{playbackId:r,height:"100%",width:"100%",muted:!0,autoPlay:!0,loop:!0,...s})}):null!=i?(0,t.jsx)(d,{src:i,alt:a??"",fill:!0}):(0,t.jsx)(o,{})})],555789)},109587,e=>{var t=e.i(391398);e.s(["f",0,function({pageTitle:e,pageDescription:r,canonicalUrl:i,imageUrl:a,ogImageAlt:n,ogImageWidth:o=2400,ogImageHeight:s=1260}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("meta",{name:"description",content:r},"desc"),(0,t.jsx)("link",{rel:"canonical",href:i},"canonical"),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"},"og:locale"),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"},"og:site_name"),(0,t.jsx)("meta",{property:"og:title",content:e},"og:title"),(0,t.jsx)("meta",{property:"og:description",content:r},"og:desc"),(0,t.jsx)("meta",{property:"og:url",content:i},"og:url"),(0,t.jsx)("meta",{property:"og:type",content:"website"},"og:type"),(0,t.jsx)("meta",{property:"og:image",content:a},"og:image"),(0,t.jsx)("meta",{property:"og:image:type",content:"image/png"},"og:image:type"),(0,t.jsx)("meta",{property:"og:image:width",content:`${o}`},"og:image:width"),(0,t.jsx)("meta",{property:"og:image:height",content:`${s}`},"og:image:height"),(0,t.jsx)("meta",{property:"og:image:alt",content:n||e},"og:image:alt"),(0,t.jsx)("meta",{name:"twitter:title",content:e},"twitter:title"),(0,t.jsx)("meta",{name:"twitter:description",content:r},"twitter:desc"),(0,t.jsx)("meta",{name:"twitter:url",content:i},"twitter:url"),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"},"twitter:card"),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"},"twitter:site"),(0,t.jsx)("meta",{name:"twitter:image",content:a},"twitter:image"),(0,t.jsx)("meta",{name:"twitter:image:alt",content:n||e},"twitter:image:alt")]})}])},572905,e=>{var t={0:8203,1:8204,2:8205,3:8290,4:8291,5:8288,6:65279,7:8289,8:119155,9:119156,a:119157,b:119158,c:119159,d:119160,e:119161,f:119162},r={0:8203,1:8204,2:8205,3:65279},i={0:String.fromCodePoint(r[0]),1:String.fromCodePoint(r[1]),2:String.fromCodePoint(r[2]),3:String.fromCodePoint(r[3])},a=[,,,,].fill(String.fromCodePoint(r[0])).join(""),n=Object.fromEntries(Object.entries(i).map(e=>[e[1],+e[0]])),o=Object.fromEntries(Object.entries(t).map(e=>e.reverse())),s=`${Object.values(t).map(e=>`\\u{${e.toString(16)}}`).join("")}`,l=RegExp(`[${s}]{4,}`,"gu");function c(e){var t;return{cleaned:e.replace(l,""),encoded:(null==(t=e.match(l))?void 0:t[0])||""}}e.s(["Y",0,l,"O",0,function(e){return e&&JSON.parse(c(JSON.stringify(e)).cleaned)},"K",0,function(e){let t=e.match(l);if(t)return function(e,t=!1){let r=Array.from(e),i=1/0,s=-1;for(let e=0;e<r.length;++e)r[e]===a[0]&&r[e+1]===a[1]&&r[e+2]===a[2]&&r[e+3]===a[3]&&(i=Math.min(i,e),s=Math.max(s,e));if(-1===s)return function(e,t){var r;let i=[];for(let t=.5*e.length;t--;){let r=`${o[e[2*t].codePointAt(0)]}${o[e[2*t+1].codePointAt(0)]}`;i.unshift(String.fromCharCode(parseInt(r,16)))}let a=[],n=[i.join("")],s=10;for(;n.length;){let e=n.shift();try{if(a.push(JSON.parse(e)),t)break}catch(i){if(!s--)throw i;let t=+(null==(r=i.message.match(/\sposition\s(\d+)$/))?void 0:r[1]);if(!t)throw i;n.unshift(e.substring(0,t),e.substring(t))}}return a}(r,t);for(let e=i;e<=s;++e)if(!((r.length-e)%4))try{let i=r.slice(e+4),a=new Uint8Array(i.length/4);for(let e=0;e<a.length;e++)a[e]=n[i[4*e]]<<6|n[i[4*e+1]]<<4|n[i[4*e+2]]<<2|n[i[4*e+3]];let o=new TextDecoder().decode(a);if(t){let e=o.indexOf("\0");return -1===e&&(e=o.length),[JSON.parse(o.slice(0,e))]}return o.split("\0").filter(Boolean).map(e=>JSON.parse(e))}catch{}return[]}(t[0],!0)[0]},"y",0,c])},689860,e=>{var t=e.i(191788),r=e.i(890666);let i={some:0,all:1};e.s(["f",0,function(e,{root:a,margin:n,amount:o,once:s=!1,initial:l=!1}={}){let[c,d]=(0,t.useState)(l);return(0,t.useEffect)(()=>{if(!e.current||s&&c)return;let t={root:a&&a.current||void 0,margin:n,amount:o};return function(e,t,{root:a,margin:n,amount:o="some"}={}){let s=(0,r.f)(e),l=new WeakMap,c=new IntersectionObserver(e=>{e.forEach(e=>{let r=l.get(e.target);if(!!r!==e.isIntersecting)if(e.isIntersecting){let r=t(e.target,e);"function"==typeof r?l.set(e.target,r):c.unobserve(e.target)}else"function"==typeof r&&(r(e),l.delete(e.target))})},{root:a,rootMargin:n,threshold:"number"==typeof o?o:i[o]});return s.forEach(e=>c.observe(e)),()=>c.disconnect()}(e.current,()=>(d(!0),s?void 0:()=>d(!1)),t)},[a,e,n,s,o]),c}],689860)}])})();

//# debugId=93cabee3-5640-389f-c0e3-76ac395aaa18
//# sourceMappingURL=04rwp6h9jmofi.js.map