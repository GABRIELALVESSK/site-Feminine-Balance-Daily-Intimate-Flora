;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="b3caefd4-c21b-fd2a-dbaf-c3d28db3b96c")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,417532,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(849850),a=e.i(852345),n=e.i(760814),o=e.i(487478),l=e.i(41158),s=e.i(401856),c=e.i(341949);let d=n.m`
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
`,f=n.m`
  transition:
    opacity 0.2s ease-in-out,
    border-color 0.2s ease-in-out;
`,p=n.m`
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
`,g=n.m`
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
  backdrop-filter: ${s.Y};
  -webkit-backdrop-filter: ${s.Y};
  ${u}

  &:hover, &:active, &:focus {
    color: var(--text-inverse-primary);
  }
  &:focus-visible {
    outline: var(--stroke-default) solid var(--scrim-glass-dark-35);
  }
`,h=n.m`
  background-color: var(--scrim-glass-dark-08);
  color: var(--text-primary);
  border: none;
  backdrop-filter: ${s.Y};
  -webkit-backdrop-filter: ${s.Y};
  ${u}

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
`,y=n.m`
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
`,b={sm:n.m`
    ${s.N}
    height: 36px;
    padding: var(--spacing-8) var(--spacing-16);
    gap: var(--spacing-4);
  `,md:n.m`
    ${s.a}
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
    ${({$glass:e,$light:t,$outline:r})=>r&&t?y:r?v:e&&t?h:e?m:t?g:p}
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
`,k=(0,n.U)(o.f.button).withConfig({displayName:"styles__ButtonWrapper",componentId:"sc-a309a1f4-1"})`
  ${x}
`,$=(0,n.U)((0,o.f)(l.default)).withConfig({displayName:"styles__LinkWrapper",componentId:"sc-a309a1f4-2"})`
  ${x}
`,E={ease:a.J,duration:a.m},j={width:0,opacity:0,marginLeft:0,marginRight:0,transition:E},S={width:"auto",opacity:1,transition:E},C={hidden:j,visible:{...S,marginLeft:"var(--spacing-4)",transition:E}},L={hidden:j,visible:{...S,marginRight:"var(--spacing-4)",transition:E}},W={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},I=e=>(0,r.isValidElement)(e)&&"string"!=typeof e.type;e.s(["f",0,({light:e,glass:a,outline:n,size:o={base:"sm",desktop:"md"},href:l,newWindow:s,disabled:c,onClick:d,children:u,animate:f,className:p,type:g="button","aria-label":m,"data-testid":h,"aria-describedby":v,"aria-expanded":y,"aria-pressed":b,"aria-controls":x,"aria-haspopup":E,"aria-busy":j})=>{let S=(0,i.f)(),A={$light:e,$glass:a,$outline:n,$sizeBase:"string"==typeof o?o:o.base,$sizeTablet:"string"==typeof o?void 0:o.tablet,$sizeDesktop:"string"==typeof o?void 0:o.desktop,$animate:f},P=u;if(f){let{leading:e,trailing:i,text:a}=(e=>{let t=r.Children.toArray(e),i=null,a=null,n=[];for(let[e,r]of t.entries())I(r)?0===e?i=r:a=r:n.push(r);return{leading:i,trailing:a,text:n}})(u);P=S?(0,t.jsxs)(t.Fragment,{children:[e,a,i]}):(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(w,{variants:L,children:e}),a,i&&(0,t.jsx)(w,{variants:C,children:i})]})}let N={"aria-label":m,"aria-describedby":v,"aria-expanded":y,"aria-pressed":b,"aria-controls":x,"aria-haspopup":E,"aria-busy":j},z=f&&!S?W:{};return l?(0,t.jsxs)($,{...A,...z,...N,"data-testid":h,href:l,target:s?"_blank":void 0,rel:s?"noopener noreferrer":void 0,className:p,onClick:d,children:[P,s&&!m&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,t.jsx)(k,{...A,...z,...N,"data-testid":h,type:g,disabled:c,onClick:d,className:p,children:P})}],417532)},667758,e=>{var t=e.i(391398),r=e.i(760814),i=e.i(401856),a=e.i(341949);let n={xl:r.m`
    ${i.q}
    --pill-border-width: 3px;
    padding: 9px 12px;
    line-height: 100%;
  `,lg:r.m`
    ${i.v}
    --pill-border-width: 2.5px;
    padding: 6px 12px;
    line-height: 100%;
  `,md:r.m`
    ${i.L}
    --pill-border-width: 2px;
    padding: 4px 10px;
    line-height: 100%;
  `,sm:r.m`
    ${i.a}
    --pill-border-width: 1.75px;
    padding: 3.5px 8px;
    line-height: 100%;
  `,xs:r.m`
    ${i.m}
    --pill-border-width: 1.25px;
    padding: 3px 6px;
    line-height: 100%;
  `,xxs:r.m`
    ${i.x}
    --pill-border-width: 1.25px;
    padding: 1.5px 6px;
  `},o=r.U.sup.withConfig({displayName:"styles__RegisteredMark",componentId:"sc-183990fe-0"})`
  top: -0.2em;
`,l=r.U.span.withConfig({displayName:"styles__PillWrapper",componentId:"sc-183990fe-1"})`
  display: inline-flex;
  align-items: center;
  ${({$light:e})=>e?"--pill-text: var(--text-inverse-primary); --pill-border: var(--outline-light);":"--pill-text: var(--text-primary); --pill-border: var(--outline-primary);"}
  color: var(--pill-text);
  border: var(--pill-border-width, 1px) solid var(--pill-border);
  border-radius: var(--radius-full);
  font-family: 'Seed Sans';
  width: fit-content;
  height: fit-content;
  sup {
    font-size: 64.5%;
    vertical-align: baseline;
    color: var(--pill-text);
  }
  ${({$sizeBase:e})=>n[e]}
  ${({$sizeTablet:e})=>e&&r.m`
      @media ${a.t} {
        ${n[e]}
      }
    `}
  ${({$sizeDesktop:e})=>e&&r.m`
      @media ${a.o} {
        ${n[e]}
      }
    `}
  ${({$visibility:e})=>e&&`visibility: ${e};`}
`;e.s(["f",0,({light:e,trademark:r,registered:i,size:a={base:"xs",desktop:"sm"},visibility:n,children:s,...c})=>{let{base:d,tablet:u,desktop:f}="string"==typeof a?{base:a}:a;return(0,t.jsxs)(l,{$light:e,$sizeBase:d,$sizeTablet:u,$sizeDesktop:f,$visibility:n,...c,children:[s,r&&(0,t.jsx)("sup",{children:"™"}),i&&(0,t.jsx)(o,{children:"®"})]})}],667758)},4912,834014,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(114168),a=({condition:e,fallback:t,children:i,...a})=>e?r.default.createElement(r.Suspense,{fallback:t,...a},i):r.default.createElement(r.default.Fragment,null,t),n=r.default.lazy(()=>e.A(555482)),o=e=>{let{style:t,className:i,onIntersection:a,placeholder:n}=e,o=r.default.useRef(null),l=(e=>{let[t,i]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{if("function"==typeof IntersectionObserver){let t=new IntersectionObserver(([e])=>{i(e.isIntersecting)},void 0);return e.current&&t.observe(e.current),()=>{t.disconnect()}}},[e,void 0]),t})(o);return(0,r.useEffect)(()=>{l&&a&&a()},[l,a]),r.default.createElement(r.default.Fragment,null,r.default.createElement("mux-player",{ref:o,"data-mux-player-react-lazy-placeholder":!0,placeholder:null!=n?n:"",style:{"--mux-player-react-lazy-placeholder":n?`url('${n}');`:"",...t},className:i||"",nohotkeys:!0,"aria-hidden":!0,tabIndex:-1},r.default.createElement("div",{"data-mux-player-react-lazy-placeholder-overlay":!0})),r.default.createElement("style",null,`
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
      `))},l="viewport",s=r.default.forwardRef((e,t)=>{let{loading:i=l,...s}=e,c=(()=>{let[e,t]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{"u">typeof window&&t(!0)},[]),e})(),[d,u]=(0,r.useState)(()=>i!==l);return r.default.createElement(a,{condition:c&&d,fallback:r.default.createElement(o,{style:s.style,className:s.className,placeholder:s.placeholder,onIntersection:()=>u(!0)})},r.default.createElement(n,{...s,ref:t}))});e.s(["f",0,s],834014);var c=e.i(760814);let d=(0,r.lazy)(()=>e.A(319148)),u=(e,t,r)=>`https://image.mux.com/${e}/thumbnail.webp?${r?`width=${r}&`:""}time=${t}`,f=c.U.div.withConfig({displayName:"mux-player__MuxWrapper",componentId:"sc-5ee63904-0"})`
  mux-player,
  mux-video {
    --media-background-color: transparent !important;
  }
`;e.s(["default",0,({wrapperPosition:e,isManuallyControlled:a=!1,paused:n,videoRefs:o,index:l,posterTime:c=0,posterWidth:p,deferUntilNearView:g=!1,height:m,width:h,lazy:v=!0,...y})=>{let[b,x]=(0,r.useState)(!1),[w,k]=(0,r.useState)(a),{ref:$,inView:E}=(0,i.E)({threshold:.1}),{ref:j,inView:S}=(0,i.E)({rootMargin:"100%",triggerOnce:!0,skip:!g}),C=!g||S,L=(0,r.useCallback)(e=>{$(e),j(e)},[$,j]),W=(0,r.useRef)(!1),I=(0,r.useRef)(null),A=()=>{if(null!==I.current&&void 0!==l){let e=I?.current?.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video");e&&o&&!o.current[l]&&(o.current[l]=e)}};(0,r.useEffect)(()=>{function e(){"visible"!==document.visibilityState?k(!0):W.current||a||n||k(!1)}return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},[a,n]),(0,r.useEffect)(()=>{E?W.current||a||n||k(!1):k(!0)},[E,a,n]);let P=y.poster||u(y.playbackId,c,p),{loading:N,...z}=y,_=w||!!n,M={...p?{poster:P}:{},ref:I,paused:_,onPause:e=>{E&&"visible"===document.visibilityState&&!n&&(W.current=!0,k(!0)),y.onPause&&e&&y.onPause(e)},onPlay:()=>{W.current=!1,k(!1)},onPlaying:()=>{x(!0),_&&I.current?.pause()},onLoadedData:()=>{v||A(),a&&x(!0)}};return(0,t.jsxs)(f,{ref:L,style:{...m&&{height:m},...h&&{width:h},...e&&{position:e}},children:[v?(0,t.jsx)(s,{...y,...M,onCanPlay:()=>{A()}}):C?(0,t.jsx)(r.Suspense,{fallback:null,children:(0,t.jsx)(d,{...z,...M,onCanPlay:()=>{A()},style:{...y.style,...m&&{height:m}}})}):null,C&&!b&&(0,t.jsx)("img",{src:P,alt:"Loading thumbnail for video",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}})]})},"getMuxPosterUrl",0,u],4912)},779986,738496,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(309675);let a=()=>{if("u"<typeof navigator)return!1;let e=navigator.userAgent.toLowerCase();return!(e.includes("windows")||e.includes("win32")||e.includes("win64")||e.includes("firefox"))&&(!!(/iphone|ipad|ipod/i.test(e)||e.includes("android")&&e.includes("chrome")||(e.includes("macintosh")||e.includes("mac os x"))&&(e.includes("safari")&&!e.includes("chrome")||e.includes("chrome")))||!1)};e.s(["f",0,a],738496),e.s(["f",0,({fallbackSrc:e,alt:n,src:o,width:l,height:s,loop:c=!0,muted:d=!0,playsInline:u=!0,...f})=>{let[p,g]=(0,r.useState)(!0);return((0,r.useEffect)(()=>{a()||g(!1)},[]),p)?(0,t.jsx)("video",{src:o,width:l,height:s,loop:c,muted:d,playsInline:u,...f}):(0,t.jsx)(i.default,{src:e,alt:n,width:"number"==typeof l?l:parseInt(l||"0"),height:"number"==typeof s?s:parseInt(s||"0"),className:f.className,"data-testid":f["data-testid"]})}],779986)},109587,e=>{var t=e.i(391398);e.s(["f",0,function({pageTitle:e,pageDescription:r,canonicalUrl:i,imageUrl:a,ogImageAlt:n,ogImageWidth:o=2400,ogImageHeight:l=1260}){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("meta",{name:"description",content:r},"desc"),(0,t.jsx)("link",{rel:"canonical",href:i},"canonical"),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"},"og:locale"),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"},"og:site_name"),(0,t.jsx)("meta",{property:"og:title",content:e},"og:title"),(0,t.jsx)("meta",{property:"og:description",content:r},"og:desc"),(0,t.jsx)("meta",{property:"og:url",content:i},"og:url"),(0,t.jsx)("meta",{property:"og:type",content:"website"},"og:type"),(0,t.jsx)("meta",{property:"og:image",content:a},"og:image"),(0,t.jsx)("meta",{property:"og:image:type",content:"image/png"},"og:image:type"),(0,t.jsx)("meta",{property:"og:image:width",content:`${o}`},"og:image:width"),(0,t.jsx)("meta",{property:"og:image:height",content:`${l}`},"og:image:height"),(0,t.jsx)("meta",{property:"og:image:alt",content:n||e},"og:image:alt"),(0,t.jsx)("meta",{name:"twitter:title",content:e},"twitter:title"),(0,t.jsx)("meta",{name:"twitter:description",content:r},"twitter:desc"),(0,t.jsx)("meta",{name:"twitter:url",content:i},"twitter:url"),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"},"twitter:card"),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"},"twitter:site"),(0,t.jsx)("meta",{name:"twitter:image",content:a},"twitter:image"),(0,t.jsx)("meta",{name:"twitter:image:alt",content:n||e},"twitter:image:alt")]})}])},107647,e=>{e.s(["f",0,e=>{switch(e.split("-")[0]?.toLowerCase()){case"pds":return{code:"PDS-08",name:"Pediatric Synbiotic",trademark:"registered"};case"vs":return{code:"VS-01",name:"Vaginal Synbiotic",trademark:"trademark"};case"am":return{code:"AM-02",name:"Energy + Focus",trademark:"registered"};case"pm":return{code:"PM-02",name:"Sleep + Restore",trademark:"registered"};case"dm":return{code:"DM-02",name:"Daily Multivitamin",trademark:"registered"};default:return{code:"FEMININE BALANCE",name:"Daily Feminine Balance",trademark:"registered"}}}])},733491,e=>{var t=e.i(965151),r=e.i(125014),i=e.i(282269),a=e.i(597596),n=e.i(488830);function o(e,t){[...t].reverse().forEach(r=>{let i=e.getVariant(r);i&&(0,a.f)(e,i),e.variantChildren&&e.variantChildren.forEach(e=>{o(e,t)})})}function l(){let e=!1,t=new Set,r={subscribe:e=>(t.add(e),()=>void t.delete(e)),start(r,a){(0,n.k)(e,"controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");let o=[];return t.forEach(e=>{o.push((0,i.f)(e,r,{transitionOverride:a}))}),Promise.all(o)},set:r=>((0,n.k)(e,"controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."),t.forEach(e=>{var t,i;t=e,Array.isArray(i=r)?o(t,i):"string"==typeof i?o(t,[i]):(0,a.f)(t,i)})),stop(){t.forEach(e=>{e.values.forEach(e=>e.stop())})},mount:()=>(e=!0,()=>{e=!1,r.stop()})};return r}e.s(["f",0,function(){let e=(0,t.f)(l);return(0,r.f)(e.mount,[]),e}],733491)},689860,e=>{var t=e.i(191788),r=e.i(890666);let i={some:0,all:1};e.s(["f",0,function(e,{root:a,margin:n,amount:o,once:l=!1,initial:s=!1}={}){let[c,d]=(0,t.useState)(s);return(0,t.useEffect)(()=>{if(!e.current||l&&c)return;let t={root:a&&a.current||void 0,margin:n,amount:o};return function(e,t,{root:a,margin:n,amount:o="some"}={}){let l=(0,r.f)(e),s=new WeakMap,c=new IntersectionObserver(e=>{e.forEach(e=>{let r=s.get(e.target);if(!!r!==e.isIntersecting)if(e.isIntersecting){let r=t(e.target,e);"function"==typeof r?s.set(e.target,r):c.unobserve(e.target)}else"function"==typeof r&&(r(e),s.delete(e.target))})},{root:a,rootMargin:n,threshold:"number"==typeof o?o:i[o]});return l.forEach(e=>c.observe(e)),()=>c.disconnect()}(e.current,()=>(d(!0),l?void 0:()=>d(!1)),t)},[a,e,n,l,o]),c}],689860)},221383,e=>{var t=e.i(329239),r=e.i(125014),i=e.i(550534);e.s(["f",0,function(e,a){let n=(0,i.f)(a()),o=()=>n.set(a());return o(),(0,r.f)(()=>{let r=()=>t.y.preRender(o,!1,!0),i=e.map(e=>e.on("change",r));return()=>{i.forEach(e=>e()),(0,t.Y)(o)}}),n}])},550534,e=>{var t=e.i(35860),r=e.i(191788),i=e.i(487167),a=e.i(965151);e.s(["f",0,function(e){let n=(0,a.f)(()=>(0,t.o)(e)),{isStatic:o}=(0,r.useContext)(i.f);if(o){let[,t]=(0,r.useState)(e);(0,r.useEffect)(()=>n.on("change",t),[])}return n}])},58521,e=>{var t=e.i(915329),r=e.i(35860),i=e.i(488830),a=e.i(191788),n=e.i(226006),o=e.i(329239);function l(e,t){let r,i=()=>{let{currentTime:i}=t,a=(null===i?0:i.value)/100;r!==a&&e(a),r=a};return o.y.preUpdate(i,!0),()=>(0,o.Y)(i)}function s(e){return!("u"<typeof window)&&(e?(0,t.G)():(0,t.a)())}var c=e.i(159469),d=e.i(18370),u=e.i(523238);let f=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),p={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function g(e,t,r,i){let a=r[t],{length:n,position:o}=p[t],l=a.current,s=r.time;a.current=Math.abs(e[`scroll${o}`]),a.scrollLength=e[`scroll${n}`]-e[`client${n}`],a.offset.length=0,a.offset[0]=0,a.offset[1]=a.scrollLength,a.progress=(0,d.f)(0,a.scrollLength,a.current);let c=i-s;a.velocity=c>50?0:(0,u.f)(a.current-l,c)}var m=e.i(199742),h=e.i(397729),v=e.i(978720),y=e.i(109153);let b={start:0,center:.5,end:1};function x(e,t,r=0){let i=0;if(e in b&&(e=b[e]),"string"==typeof e){let t=parseFloat(e);e.endsWith("px")?i=t:e.endsWith("%")?e=t/100:e.endsWith("vw")?i=t/100*document.documentElement.clientWidth:e.endsWith("vh")?i=t/100*document.documentElement.clientHeight:e=t}return"number"==typeof e&&(i=t*e),r+i}let w=[0,0],k=[[0,0],[1,1]],$={x:0,y:0},E=new WeakMap,j=new WeakMap,S=new WeakMap,C=new WeakMap,L=new WeakMap,W=e=>e===document.scrollingElement?window:e;function I(e,{container:t=document.scrollingElement,trackContentSize:r=!1,...i}={}){if(!t)return n.f;let a=S.get(t);a||(a=new Set,S.set(t,a));let l=function(e,t,r,i={}){return{measure:t=>{!function(e,t=e,r){if(r.x.targetOffset=0,r.y.targetOffset=0,t!==e){let i=t;for(;i&&i!==e;)r.x.targetOffset+=i.offsetLeft,r.y.targetOffset+=i.offsetTop,i=i.offsetParent}r.x.targetLength=t===e?t.scrollWidth:t.clientWidth,r.y.targetLength=t===e?t.scrollHeight:t.clientHeight,r.x.containerLength=e.clientWidth,r.y.containerLength=e.clientHeight}(e,i.target,r),g(e,"x",r,t),g(e,"y",r,t),r.time=t,(i.offset||i.target)&&function(e,t,r){let{offset:i=k}=r,{target:a=e,axis:n="y"}=r,o="y"===n?"height":"width",l=a!==e?function(e,t){let r={x:0,y:0},i=e;for(;i&&i!==t;)if((0,y.f)(i))r.x+=i.offsetLeft,r.y+=i.offsetTop,i=i.offsetParent;else if("svg"===i.tagName){let e=i.getBoundingClientRect(),t=(i=i.parentElement).getBoundingClientRect();r.x+=e.left-t.left,r.y+=e.top-t.top}else if(i instanceof SVGGraphicsElement){let{x:e,y:t}=i.getBBox();r.x+=e,r.y+=t;let a=null,n=i.parentNode;for(;!a;)"svg"===n.tagName&&(a=n),n=i.parentNode;i=a}else break;return r}(a,e):$,s=a===e?{width:e.scrollWidth,height:e.scrollHeight}:"getBBox"in a&&"svg"!==a.tagName?a.getBBox():{width:a.clientWidth,height:a.clientHeight},c={width:e.clientWidth,height:e.clientHeight};t[n].offset.length=0;let d=!t[n].interpolate,u=i.length;for(let e=0;e<u;e++){let r=function(e,t,r,i){let a=Array.isArray(e)?e:w,n=0;return"number"==typeof e?a=[e,e]:"string"==typeof e&&(a=(e=e.trim()).includes(" ")?e.split(" "):[e,b[e]?e:"0"]),(n=x(a[0],r,i))-x(a[1],t)}(i[e],c[o],s[o],l[n]);d||r===t[n].interpolatorOffsets[e]||(d=!0),t[n].offset[e]=r}d&&(t[n].interpolate=(0,m.f)(t[n].offset,(0,h.f)(i),{clamp:!1}),t[n].interpolatorOffsets=[...t[n].offset]),t[n].progress=(0,v.f)(0,1,t[n].interpolate(t[n].current))}(e,r,i)},notify:()=>t(r)}}(t,e,{time:0,x:f(),y:f()},i);if(a.add(l),!E.has(t)){let e=()=>{for(let e of a)e.measure(o.I.timestamp);o.y.preUpdate(r)},r=()=>{for(let e of a)e.notify()},i=()=>o.y.read(e);E.set(t,i);let n=W(t);window.addEventListener("resize",i),t!==document.documentElement&&j.set(t,(0,c.f)(t,i)),n.addEventListener("scroll",i),i()}if(r&&!L.has(t)){let e=E.get(t),r={width:t.scrollWidth,height:t.scrollHeight};C.set(t,r);let i=o.y.read(()=>{let i=t.scrollWidth,a=t.scrollHeight;(r.width!==i||r.height!==a)&&(e(),r.width=i,r.height=a)},!0);L.set(t,i)}let s=E.get(t);return o.y.read(s,!1,!0),()=>{(0,o.Y)(s);let e=S.get(t);if(!e||(e.delete(l),e.size))return;let r=E.get(t);E.delete(t),r&&(W(t).removeEventListener("scroll",r),j.get(t)?.(),window.removeEventListener("resize",r));let i=L.get(t);i&&((0,o.Y)(i),L.delete(t)),C.delete(t)}}let A=[[[[0,1],[1,1]],"entry"],[[[0,0],[1,0]],"exit"],[[[1,0],[0,1]],"cover"],[k,"contain"]],P={start:0,end:1};function N(e){if(!e)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(let[t,r]of A)if(function(e,t){let r=function(e){if(2!==e.length)return;let t=[];for(let r of e)if(Array.isArray(r))t.push(r);else{if("string"!=typeof r)return;let e=function(e){let t=e.trim().split(/\s+/);if(2!==t.length)return;let r=P[t[0]],i=P[t[1]];if(void 0!==r&&void 0!==i)return[r,i]}(r);if(!e)return;t.push(e)}return t}(e);if(!r)return!1;for(let e=0;e<2;e++){let i=r[e],a=t[e];if(i[0]!==a[0]||i[1]!==a[1])return!1}return!0}(e,t))return{rangeStart:`${r} 0%`,rangeEnd:`${r} 100%`}}let z=new Map;function _(e){let t={value:0},r=I(r=>{t.value=100*r[e.axis].progress},e);return{currentTime:t,cancel:r}}function M({source:e,container:t,...r}){let{axis:i}=r;e&&(t=e);let a=z.get(t);a||(a=new Map,z.set(t,a));let n=r.target??"self",o=a.get(n);o||(o={},a.set(n,o));let l=i+(r.offset??[]).join(",");return o[l]||(r.target&&s(r.target)?N(r.offset)?o[l]=new ViewTimeline({subject:r.target,axis:i}):o[l]=_({container:t,...r}):s()?o[l]=new ScrollTimeline({source:t,axis:i}):o[l]=_({container:t,...r})),o[l]}function R(e,{axis:t="y",container:r=document.scrollingElement,...i}={}){var a,o;let c,d,u;if(!r)return n.f;let f={axis:t,container:r,...i};return"function"==typeof e?(a=e,o=f,2===a.length?I(e=>{a(e[o.axis].progress,e)},o):l(a,M(o))):(c=M(f),d=f.target?N(f.offset):void 0,u=f.target?s(f.target)&&!!d:s(),e.attachTimeline({timeline:u?c:void 0,...d&&u&&{rangeStart:d.rangeStart,rangeEnd:d.rangeEnd},observe:e=>(e.pause(),l(t=>{e.time=e.iterationDuration*t},c))}))}var T=e.i(965151),O=e.i(125014);let B=()=>({scrollX:(0,r.o)(0),scrollY:(0,r.o)(0),scrollXProgress:(0,r.o)(0),scrollYProgress:(0,r.o)(0)}),Y=e=>!!e&&!e.current;function H(e,t,r,i){return{factory:a=>R(a,{...t,axis:e,container:r?.current||void 0,target:i?.current||void 0}),times:[0,1],keyframes:[0,1],ease:e=>e,duration:1}}e.s(["f",0,function({container:e,target:r,...n}={}){var o;let l=(0,T.f)(B);o=n.offset,!("u"<typeof window)&&(r?(0,t.G)()&&!!N(o):(0,t.a)())&&(l.scrollXProgress.accelerate=H("x",n,e,r),l.scrollYProgress.accelerate=H("y",n,e,r));let s=(0,a.useRef)(null),c=(0,a.useRef)(!1),d=(0,a.useCallback)(()=>(s.current=R((e,{x:t,y:r})=>{l.scrollX.set(t.current),l.scrollXProgress.set(t.progress),l.scrollY.set(r.current),l.scrollYProgress.set(r.progress)},{...n,container:e?.current||void 0,target:r?.current||void 0}),()=>{s.current?.()}),[e,r,JSON.stringify(n.offset)]);return(0,O.f)(()=>{if(c.current=!1,!(Y(e)||Y(r)))return d();c.current=!0},[d]),(0,a.useEffect)(()=>c.current?((0,i.k)(!Y(e),"Container ref is defined but not hydrated","use-scroll-ref"),(0,i.k)(!Y(r),"Target ref is defined but not hydrated","use-scroll-ref"),d()):void 0,[d]),l}],58521)},582732,e=>{var t=e.i(404180),r=e.i(965151),i=e.i(221383),a=e.i(35860);function n(e,t){let a=(0,r.f)(()=>[]);return(0,i.f)(e,()=>{a.length=0;let r=e.length;for(let t=0;t<r;t++)a[t]=e[t].get();return t(a)})}e.s(["f",0,function e(o,l,s,c){if("function"==typeof o){let e;return a.I.current=[],o(),e=(0,i.f)(a.I.current,o),a.I.current=void 0,e}if(void 0!==s&&!Array.isArray(s)&&"function"!=typeof l){var d=o,u=l,f=s,p=c;let t=(0,r.f)(()=>Object.keys(f)),i=(0,r.f)(()=>({}));for(let r of t)i[r]=e(d,u,f[r],p);return i}let g="function"==typeof l?l:(0,t.f)(l,s,c),m=Array.isArray(o)?n(o,g):n([o],([e])=>g(e)),h=Array.isArray(o)?void 0:o.accelerate;return h&&!h.isTransformed&&"function"!=typeof l&&Array.isArray(s)&&c?.clamp!==!1&&(m.accelerate={...h,times:l,keyframes:s,isTransformed:!0,...c?.ease?{ease:c.ease}:{}}),m}],582732)},404180,e=>{var t=e.i(199742);e.s(["f",0,function(...e){let r=!Array.isArray(e[0]),i=r?0:-1,a=e[0+i],n=e[1+i],o=e[2+i],l=e[3+i],s=(0,t.f)(n,o,l);return r?s(a):s}])}])})();

//# debugId=b3caefd4-c21b-fd2a-dbaf-c3d28db3b96c
//# sourceMappingURL=3rm3i7u3j2c_j.js.map