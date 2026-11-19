;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="1a0b763a-cffb-55a0-dd7d-0bc2d32094d7")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,4912,834014,e=>{"use strict";var t=e.i(391398),a=e.i(191788),l=e.i(114168),r=({condition:e,fallback:t,children:l,...r})=>e?a.default.createElement(a.Suspense,{fallback:t,...r},l):a.default.createElement(a.default.Fragment,null,t),n=a.default.lazy(()=>e.A(555482)),o=e=>{let{style:t,className:l,onIntersection:r,placeholder:n}=e,o=a.default.useRef(null),i=(e=>{let[t,l]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{if("function"==typeof IntersectionObserver){let t=new IntersectionObserver(([e])=>{l(e.isIntersecting)},void 0);return e.current&&t.observe(e.current),()=>{t.disconnect()}}},[e,void 0]),t})(o);return(0,a.useEffect)(()=>{i&&r&&r()},[i,r]),a.default.createElement(a.default.Fragment,null,a.default.createElement("mux-player",{ref:o,"data-mux-player-react-lazy-placeholder":!0,placeholder:null!=n?n:"",style:{"--mux-player-react-lazy-placeholder":n?`url('${n}');`:"",...t},className:l||"",nohotkeys:!0,"aria-hidden":!0,tabIndex:-1},a.default.createElement("div",{"data-mux-player-react-lazy-placeholder-overlay":!0})),a.default.createElement("style",null,`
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
      `))},i="viewport",c=a.default.forwardRef((e,t)=>{let{loading:l=i,...c}=e,s=(()=>{let[e,t]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{"u">typeof window&&t(!0)},[]),e})(),[u,d]=(0,a.useState)(()=>l!==i);return a.default.createElement(r,{condition:s&&u,fallback:a.default.createElement(o,{style:c.style,className:c.className,placeholder:c.placeholder,onIntersection:()=>d(!0)})},a.default.createElement(n,{...c,ref:t}))});e.s(["f",0,c],834014);var s=e.i(760814);let u=(0,a.lazy)(()=>e.A(319148)),d=(e,t,a)=>`https://image.mux.com/${e}/thumbnail.webp?${a?`width=${a}&`:""}time=${t}`,p=s.U.div.withConfig({displayName:"mux-player__MuxWrapper",componentId:"sc-5ee63904-0"})`
  mux-player,
  mux-video {
    --media-background-color: transparent !important;
  }
`;e.s(["default",0,({wrapperPosition:e,isManuallyControlled:r=!1,paused:n,videoRefs:o,index:i,posterTime:s=0,posterWidth:f,deferUntilNearView:m=!1,height:y,width:h,lazy:v=!0,...b})=>{let[g,k]=(0,a.useState)(!1),[x,E]=(0,a.useState)(r),{ref:j,inView:w}=(0,l.E)({threshold:.1}),{ref:P,inView:S}=(0,l.E)({rootMargin:"100%",triggerOnce:!0,skip:!m}),z=!m||S,I=(0,a.useCallback)(e=>{j(e),P(e)},[j,P]),R=(0,a.useRef)(!1),C=(0,a.useRef)(null),N=()=>{if(null!==C.current&&void 0!==i){let e=C?.current?.shadowRoot?.querySelector("mux-video")?.shadowRoot?.querySelector("video");e&&o&&!o.current[i]&&(o.current[i]=e)}};(0,a.useEffect)(()=>{function e(){"visible"!==document.visibilityState?E(!0):R.current||r||n||E(!1)}return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},[r,n]),(0,a.useEffect)(()=>{w?R.current||r||n||E(!1):E(!0)},[w,r,n]);let O=b.poster||d(b.playbackId,s,f),{loading:$,..._}=b,A=x||!!n,L={...f?{poster:O}:{},ref:C,paused:A,onPause:e=>{w&&"visible"===document.visibilityState&&!n&&(R.current=!0,E(!0)),b.onPause&&e&&b.onPause(e)},onPlay:()=>{R.current=!1,E(!1)},onPlaying:()=>{k(!0),A&&C.current?.pause()},onLoadedData:()=>{v||N(),r&&k(!0)}};return(0,t.jsxs)(p,{ref:I,style:{...y&&{height:y},...h&&{width:h},...e&&{position:e}},children:[v?(0,t.jsx)(c,{...b,...L,onCanPlay:()=>{N()}}):z?(0,t.jsx)(a.Suspense,{fallback:null,children:(0,t.jsx)(u,{..._,...L,onCanPlay:()=>{N()},style:{...b.style,...y&&{height:y}}})}):null,z&&!g&&(0,t.jsx)("img",{src:O,alt:"Loading thumbnail for video",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}})]})},"getMuxPosterUrl",0,d],4912)},373549,function(e){e.n(e.i(4912))},555482,e=>{e.v(t=>Promise.all(["static/chunks/32c-2hix_ed6-.js","static/chunks/3gzvi-gfv_ah3.js"].map(t=>e.l(t))).then(()=>t(481953)))},319148,e=>{e.v(t=>Promise.all(["static/chunks/011d2ejnfjfsq.js","static/chunks/3gzvi-gfv_ah3.js"].map(t=>e.l(t))).then(()=>t(436777)))}]);

//# debugId=1a0b763a-cffb-55a0-dd7d-0bc2d32094d7
//# sourceMappingURL=234smd1b4uu0t.js.map