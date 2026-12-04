;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="f6694cdc-b4fb-5dc7-f811-4af663bff03a")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[760121,(e,t,i)=>{var a=e.r(191788),n="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},s=a.useState,o=a.useEffect,r=a.useLayoutEffect,l=a.useDebugValue;function d(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!n(e,i)}catch(e){return!0}}var c="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var i=t(),a=s({inst:{value:i,getSnapshot:t}}),n=a[0].inst,c=a[1];return r(function(){n.value=i,n.getSnapshot=t,d(n)&&c({inst:n})},[e,i,t]),o(function(){return d(n)&&c({inst:n}),e(function(){d(n)&&c({inst:n})})},[e]),l(i),i};i.useSyncExternalStore=void 0!==a.useSyncExternalStore?a.useSyncExternalStore:c},378864,(e,t,i)=>{var a=e.r(191788),n=e.r(890979),s="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},o=n.useSyncExternalStore,r=a.useRef,l=a.useEffect,d=a.useMemo,c=a.useDebugValue;i.useSyncExternalStoreWithSelector=function(e,t,i,a,n){var p=r(null);if(null===p.current){var h={hasValue:!1,value:null};p.current=h}else h=p.current;var m=o(e,(p=d(function(){function e(e){if(!l){if(l=!0,o=e,e=a(e),void 0!==n&&h.hasValue){var t=h.value;if(n(t,e))return r=t}return r=e}if(t=r,s(o,e))return t;var i=a(e);return void 0!==n&&n(t,i)?(o=e,t):(o=e,r=i)}var o,r,l=!1,d=void 0===i?null:i;return[function(){return e(t())},null===d?void 0:function(){return e(d())}]},[t,i,a,n]))[0],p[1]);return l(function(){h.hasValue=!0,h.value=m},[m]),c(m),m}},890979,(e,t,i)=>{t.exports=e.r(760121)},191604,(e,t,i)=>{t.exports=e.r(378864)},386060,e=>{var t=e.i(391398),i=e.i(125296),a=e.i(491671),n=e.i(795650),s=e.i(191788),o=e.i(689860),r=e.i(550534),l=e.i(410414),d=e.i(849850),c=e.i(309675),p=e.i(530628),h=e.i(855695),m=e.i(964717),u=e.i(760814),f=e.i(487478),g=e.i(41158),y=e.i(401856);let x=[.8,0,.2,1],v=e=>({duration:1.49,times:[0,.537,1],ease:[x,"linear"],repeat:1/0,delay:e}),b=[.2,0,0,1],w=[.7,0,.84,0],j="easeInOut",_=(e,t,i)=>({duration:4,times:e,ease:t,repeat:1/0,delay:i}),k=[w,w],C=({$light:e})=>e?"var(--text-inverse-primary)":"var(--text-primary)",I=u.m`
  display: inline-flex;
  flex-direction: ${({$vertical:e})=>e?"column":"row"};
  align-items: center;
  /* Horizontal: gap 8 (spec). Vertical: gap 16 between dot/line track and label (spec). */
  gap: ${({$vertical:e})=>e?"var(--spacing-16)":"var(--spacing-8)"};
  padding: 0;
  border: none;
  background: none;
  text-decoration: none;
  color: ${C};

  /* Re-assert inherit so the global \`a *\` link color doesn't override the light variant. */
  & * {
    color: inherit;
  }

  svg {
    fill: currentColor;
    stroke: currentColor;
    color: currentColor;
  }
`,$=u.m`
  cursor: pointer;

  &:hover {
    opacity: var(--hover);
  }

  &:active {
    opacity: var(--active);
  }

  &:focus-visible {
    opacity: var(--focused);
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }

  &:disabled {
    opacity: var(--disabled);
    cursor: not-allowed;
  }

  &:hover,
  &:active,
  &:focus-visible {
    color: ${C};
  }

  & *,
  &:hover *,
  &:active *,
  &:focus-visible * {
    color: inherit;
  }
`,N=u.m`
  ${I}
  ${$}
`,U=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-1f4be9a9-0"})`
  ${I}
`,S=(0,u.U)(g.default).withConfig({displayName:"styles__LinkRoot",componentId:"sc-1f4be9a9-1"})`
  ${N}
`,M=u.U.button.withConfig({displayName:"styles__ButtonRoot",componentId:"sc-1f4be9a9-2"})`
  ${N}
`,E=(0,u.U)(f.f.span).withConfig({displayName:"styles__Label",componentId:"sc-1f4be9a9-3"})`
  ${y.t}
  /* MonoSmReg sets its own color (--text-primary); inherit so the root's light/dark wins. */
  color: inherit;
  text-transform: uppercase;
  white-space: nowrap;
`,R=u.U.span.withConfig({displayName:"styles__IconSlot",componentId:"sc-1f4be9a9-4"})`
  display: inline-flex;
  align-items: center;
`,z=(0,u.U)(R).withConfig({displayName:"styles__IconConveyor",componentId:"sc-1f4be9a9-5"})`
  position: relative;
  overflow: hidden;
`,T=(0,u.U)((0,f.f)(R)).withConfig({displayName:"styles__ConveyorIcon",componentId:"sc-1f4be9a9-6"})`
  ${({$overlay:e})=>e&&u.m`
      position: absolute;
      inset: 0;
    `}
`,L=u.U.div.withConfig({displayName:"styles__Track",componentId:"sc-1f4be9a9-7"})`
  position: relative;
  width: var(--spacing-8);
  height: calc(var(--spacing-8) + var(--spacing-16) + ${112}px);
`,P=(0,u.U)(f.f.span).withConfig({displayName:"styles__Dot",componentId:"sc-1f4be9a9-8"})`
  position: absolute;
  top: 0;
  left: 0;
  width: var(--spacing-8);
  height: var(--spacing-8);
  border-radius: var(--radius-full);
  background-color: currentColor;
`,B=(0,u.U)(f.f.span).withConfig({displayName:"styles__Line",componentId:"sc-1f4be9a9-9"})`
  position: absolute;
  top: calc(var(--spacing-8) + var(--spacing-16));
  left: calc(50% - 0.75px);
  width: 1.5px;
  height: ${112}px;
  background-color: currentColor;
  transform-origin: top center;
`,A=(0,u.U)(f.f.span).withConfig({displayName:"styles__Arrowhead",componentId:"sc-1f4be9a9-10"})`
  position: absolute;
  /* Pull the chevron down so its V-tip sits on the line's end (the icon has padding above its tip). */
  bottom: -6px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
`,F=({label:e="Scroll to explore",labelPlay:i,vertical:a=!1,light:n,animate:o=!0,animationDelay:r=0,href:l,newWindow:c,onClick:p,disabled:u=!1,className:f,"aria-label":g,...y})=>{let x=(0,d.f)(),w=o&&!x&&!u,[C,I]=(0,s.useState)(!1),$=(0,s.useMemo)(()=>({dot:((e=0)=>({opacity:[0,1,1,0,0],scale:[0,1,1,1,1],y:[0,0,0,40,40],transition:_([0,.1,.6,.72,1],[b,b,...k],e)}))(r),line:((e=0)=>({opacity:[0,1,1,1,0,0],scaleY:[0,0,1,1,1,1],y:[0,0,0,0,40,40],transition:_([0,.045,.195,.6,.72,1],[j,j,j,...k],e)}))(r),arrowhead:((e=0)=>({opacity:[0,0,1,1,0,0],y:[-112,-112,0,0,40,40],transition:_([0,.045,.195,.6,.72,1],["linear",j,j,...k],e)}))(r),label:((e=0)=>({opacity:[0,0,1,1,0,0],y:[-16,-16,0,0,40,40],transition:_([0,.095,.195,.6,.72,1],[b,b,b,...k],e)}))(r),trailingExit:((e=0)=>({x:["0%","100%","100%"],transition:v(e)}))(r),trailingEnter:((e=0)=>({x:["-150%","0%","0%"],transition:v(e)}))(r)}),[r]),N=a?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(L,{"aria-hidden":"true",children:[(0,t.jsx)(P,{animate:w?$.dot:void 0}),(0,t.jsx)(B,{animate:w?$.line:void 0}),(0,t.jsx)(A,{animate:w?$.arrowhead:void 0,children:(0,t.jsx)(m.f,{name:"chevron-down"})})]}),(0,t.jsx)(E,{animate:w?$.label:void 0,onUpdate:w&&!C?e=>{Number(e.opacity)>0&&I(!0)}:void 0,children:(0,t.jsx)(h.f,{text:e,play:(i??!0)&&(!w||C),isPinned:!0})})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(E,{children:(0,t.jsx)(h.f,{text:e,play:i})}),w?(0,t.jsxs)(z,{"aria-hidden":"true","data-entrance-arrow":!0,children:[(0,t.jsx)(T,{animate:$.trailingExit,children:(0,t.jsx)(m.f,{name:"arrow-right"})}),(0,t.jsx)(T,{$overlay:!0,animate:$.trailingEnter,children:(0,t.jsx)(m.f,{name:"arrow-right"})})]}):(0,t.jsx)(R,{"aria-hidden":"true","data-entrance-arrow":!0,children:(0,t.jsx)(m.f,{name:"arrow-right"})})]});return l&&!u?(0,t.jsxs)(S,{$light:n,$vertical:a,href:l,target:c?"_blank":void 0,rel:c?"noopener noreferrer":void 0,prefetch:!1,onClick:p,className:f,"aria-label":g,...y,children:[N,c&&!g&&(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):p||u?(0,t.jsx)(M,{$light:n,$vertical:a,type:"button",onClick:p,disabled:u,className:f,"aria-label":g,...y,children:N}):(0,t.jsx)(U,{$light:n,$vertical:a,className:f,"aria-label":g,...y,children:N})};var Y=e.i(341949),q=e.i(935703),D=e.i(596639),H=e.i(16196),W=e.i(58521);let O=u.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-6c3b17e3-0"})`
  position: relative;
  min-height: 100vh;
`,V=(0,s.createContext)(null),G=()=>(0,s.useContext)(V),Q=({chapterId:e,children:i})=>{let{setActiveChapterId:a,setActiveScrollMotionValue:n}=(0,H.w)(),{wrapperRef:o,scrollYProgress:r}=(()=>{let e=(0,s.useRef)(null),{scrollYProgress:t}=(0,W.f)({target:e,offset:["start start","end end"]});return{wrapperRef:e,scrollYProgress:t}})();return(e=>{let{resolveDeepLink:t,getSectionAnchor:i}=(0,H.w)();(0,s.useEffect)(()=>{let a=new URLSearchParams(window.location.search).get(H.Y);if(null==a)return;let n=(0,H.T)(e,a),s=null==n?null:i(n);if(!s)return void t();let o=s.closest("[data-reveal-panel]")?.previousElementSibling?.querySelector(":scope > [data-reveal-runway]"),r=()=>o?o.getBoundingClientRect().bottom-window.innerHeight:s.getBoundingClientRect().top,l=e=>window.scrollTo(0,Math.max(0,window.scrollY+e));if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){l(r()),t();return}let d=!1,c=0,p=performance.now(),h=()=>{if(!d){if(performance.now()-p>=3e3){l(r()),t();return}l(.3*r()),c=window.requestAnimationFrame(h)}};return c=window.requestAnimationFrame(h),()=>{d=!0,window.cancelAnimationFrame(c)}},[e,t,i])})(e),(0,s.useEffect)(()=>{let e=window.history.scrollRestoration;e&&(window.history.scrollRestoration="manual"),window.scrollTo(0,0);let t=window.requestAnimationFrame(()=>window.scrollTo(0,0));return()=>{window.cancelAnimationFrame(t),e&&(window.history.scrollRestoration=e)}},[]),(0,s.useEffect)(()=>(a(e),n(r),()=>{a(null),n(null)}),[e,r,a,n]),(0,t.jsx)(V.Provider,{value:r,children:(0,t.jsx)(O,{ref:o,children:i})})},X=(0,s.createContext)(null),Z=({children:e})=>{let[i,a]=(0,s.useState)(!1),n=(0,s.useCallback)(()=>a(e=>!e),[]);return(0,t.jsx)(X.Provider,{value:{isPaused:i,togglePause:n},children:e})},J=()=>{let e=(0,s.useContext)(X);if(!e)throw Error("useChapterMedia must be used within a ChapterMediaProvider");return e};var K=e.i(572699),ee=e.i(329239),et=e.i(195358),ei=e.i(393670),ea=e.i(221383);function en(e,...t){let i=e.length;return(0,ea.f)(t.filter(ei.f),function(){let a="";for(let n=0;n<i;n++){a+=e[n];let i=t[n];i&&(a+=(0,ei.f)(i)?i.get():i)}return a})}var es=e.i(582732),eo=e.i(573425),er=e.i(119844),el=e.i(852345);let ed=null,ec=()=>(ed||(Object.assign((ed=document.createElement("div")).style,{position:"fixed",top:"0",left:"0",width:"0",height:"100vh",visibility:"hidden",pointerEvents:"none"}),ed.style.setProperty("height","100lvh"),document.body.appendChild(ed)),ed.offsetHeight||window.innerHeight),ep=Math.round((1.5-1.1)*1e3),eh=(0,et.f)(...el.J),em=e=>{let{top:t,height:i}=e.getBoundingClientRect(),a=window.scrollY+t-ec();return{start:a,end:a+i}},eu=(0,s.createContext)(null),ef=()=>(0,s.useContext)(eu),eg=()=>ef()?.isVisible??!0,ey="not all and (hover: hover) and (pointer: fine)",ex=u.Q`
  main.site-content {
    overflow: clip;
  }
`,ev=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-55c20084-0"})`
  position: relative;
`,eb=u.U.div.withConfig({displayName:"styles__Panel",componentId:"sc-55c20084-1"})`
  position: relative;
  z-index: ${({$zIndex:e})=>e};
  pointer-events: none;

  ${({$hasPrev:e})=>e&&u.m`
      margin-top: -${200}vh;
      margin-top: -${200}lvh;

      @media ${ey} {
        margin-top: -${500}vh;
        margin-top: -${500}lvh;
      }
    `}
`,ew=u.U.div.withConfig({displayName:"styles__Lead",componentId:"sc-55c20084-2"})`
  height: ${200}vh;
  height: ${200}lvh;

  @media ${ey} {
    height: ${500}vh;
    height: ${500}lvh;
  }
`,ej=u.U.div.withConfig({displayName:"styles__Runway",componentId:"sc-55c20084-3"})`
  height: ${100}vh;
  height: ${100}lvh;

  @media ${ey} {
    height: ${400}vh;
    height: ${400}lvh;
  }
`,e_=(0,u.U)(f.f.div).withConfig({displayName:"styles__Pinned",componentId:"sc-55c20084-4"})`
  position: sticky;
  min-height: 100vh;
  min-height: 100lvh;
  /* The section itself stays clickable after wipe */
  pointer-events: auto;

  ${({$holdIn:e})=>e&&u.m`
      bottom: calc(-1 * var(--section-reveal-overhang, 0px));
    `}

  ${({$holdOut:e})=>e&&u.m`
      top: calc(-1 * var(--section-reveal-overhang, 0px));
      will-change: clip-path;
    `}
`,ek=({children:e,index:i,count:a,incomingProgress:n,onProgress:o,onRevealMotionValues:d})=>{let c=i>0,p=i<a-1,h=(0,s.useRef)(null),m=(0,s.useRef)(null);(0,s.useEffect)(()=>{let e=h.current;if(!e)return;let t=()=>{let t=Math.max(0,e.offsetHeight-ec());e.style.setProperty("--section-reveal-overhang",`${t}px`)};t();let i=new ResizeObserver(t);return i.observe(e),window.addEventListener("resize",t,{passive:!0}),()=>{i.disconnect(),window.removeEventListener("resize",t)}},[h]);let{clipPath:u,revealProgress:f,isRevealed:g,gateOutgoing:y,revealNext:x,requestReveal:v}=(e=>{var t;let i,a,n,o,d,c,p,h,m,u,f,g,y,x,v,b,{mask:w,gateOutgoing:j,revealNext:_,requestReveal:k}=(i=(0,r.f)(0),(0,s.useEffect)(()=>{let t=e?.current;if(!t)return;let a=()=>{let{start:e,end:a}=em(t),n=(window.scrollY-e)/(a-e);i.set(Math.min(1,Math.max(0,n)))},n=()=>ee.y.read(a);a(),window.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n,{passive:!0});let s=new ResizeObserver(n);return s.observe(document.body),()=>{(0,ee.Y)(a),s.disconnect(),window.removeEventListener("scroll",n),window.removeEventListener("resize",n)}},[i,e]),t=i,a=(0,r.f)(0),n=(0,eo.x)(),o=(0,s.useRef)({revealed:!1,progress:0}),d=(0,s.useRef)(null),c=(0,s.useRef)(null),p=(0,s.useRef)(!1),h=(0,s.useRef)(null),m=()=>{let t=e?.current;return t?em(t):null},u=e=>{let t=m();return t?1===e?t.start:t.end:null},f=e=>{o.current.revealed=e,a.set(+!!e)},g=(e,{primed:i=!1,moving:s=!1}={})=>{let r=m();if(!r||(0,er.L)())return void f(1===e);let l=1===e?r.start:r.end,y=1===e?r.end:r.start,x=()=>1===e&&p.current,v=s&&!window.matchMedia("(hover: hover) and (pointer: fine)").matches,b=(i=!0)=>{let n,s;h.current=null,w.lock(),i&&w.park();let r=+(1===e),l=i=>{if(!v)return i;let a=t.get();return 1===e?Math.max(i,Math.min(1,Math.max(0,2*a-1))):Math.min(i,Math.min(1,2*a))},p=a.get(),m=v?t.on("change",()=>a.set(l(p))):void 0,u=!1,f=()=>{d.current=null,o.current={revealed:1===e,progress:r},w.release(y),c.current=1===e?-1:1},g=()=>{if(!u){if(u=!0,x.stop(),m?.(),clearTimeout(b),a.set(r),v){let e,t,i,a,n;t=window.scrollY,i=performance.now(),a=()=>{window.removeEventListener("scroll",n),f()},n=()=>{let n=window.scrollY,s=performance.now(),o=Math.abs(n-t)/Math.max(1,s-i);t=n,i=s,void 0!==e&&o<=.12||(clearTimeout(e),e=setTimeout(a,200))},window.addEventListener("scroll",n,{passive:!0}),n(),s=()=>{clearTimeout(e),window.removeEventListener("scroll",n)};return}n=setTimeout(f,ep)}},x=(0,K.f)(p,r,{duration:1.1,ease:eh,onUpdate:e=>{p=e,a.set(l(e))},onComplete:g}),b=setTimeout(g,1200);d.current=()=>{d.current=null,x.stop(),m?.(),clearTimeout(b),clearTimeout(n),s?.(),w.release()}},w=((e,t,{inFlight:i,farY:a,onIntent:n,onJump:s,onOverrun:o,onUnderrun:r,onReverse:l})=>{e?.stop();let d=!1,c=!1,p=()=>{Math.abs(window.scrollY-t)>2&&window.scrollTo({top:t,behavior:"instant"})},h=ec()/2,m=a>t?1:-1,u=window.scrollY,f=0,g=i?()=>{let e=window.scrollY,i=e-u,n=Math.abs(i);u=e,f=i*m<0?f+n:0,(e-a)*m>2?o():(t-e)*m>2?r():f>=44?l():n>=2*h&&!c&&s()}:()=>{let e=Math.abs(window.scrollY-t);if(!(e<=2)){if(e>=h&&!c)return void s();p()}};i||p();let y=0,x=null,v=null,b=e=>{c||(y=0,x=null,n(e))},w=e=>{if(e.cancelable&&e.preventDefault(),!d)return;let t=1===e.deltaMode?16*e.deltaY:2===e.deltaMode?e.deltaY*window.innerHeight:e.deltaY;!(2>Math.abs(t))&&Math.abs(y+=t)>=20&&b(y>0?1:-1)},j=e=>{v=e.touches[0]??null,x=d?v:null},_=e=>{if(e.cancelable&&e.preventDefault(),v=e.touches[0]??null,!d||!x||!v)return;let t=x.clientY-v.clientY,i=x.clientX-v.clientX;Math.abs(t)>=44&&Math.abs(t)>Math.abs(i)&&b(t>0?1:-1)},k=()=>{v=null,x=null},C=e=>{let t=(0,er.n)(e);!(!t||(0,er.Z)(e.target))&&(e.preventDefault(),d&&b(t))};return window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("wheel",w,{passive:!1}),window.addEventListener("touchstart",j,{passive:!0}),window.addEventListener("touchmove",_,{passive:!1}),window.addEventListener("touchend",k),window.addEventListener("touchcancel",k),window.addEventListener("keydown",C),{park:p,arm:()=>{d=!0,y=0,x=v},lock:()=>{c=!0},release:t=>{window.removeEventListener("scroll",g),window.removeEventListener("wheel",w),window.removeEventListener("touchstart",j),window.removeEventListener("touchmove",_),window.removeEventListener("touchend",k),window.removeEventListener("touchcancel",k),window.removeEventListener("keydown",C),void 0!==t&&Math.abs(window.scrollY-t)>2&&window.scrollTo({top:t,behavior:"instant"}),e?.start()}}})(n,l,{inFlight:v,farY:y,onIntent:t=>{if(t!==e)d.current?.(l),c.current=e;else if(x()){let t=u(e);null!==t&&t>l+2&&d.current?.()}else b()},onJump:()=>{d.current?.()},onOverrun:()=>{d.current?.(),o.current.progress=+(1===e),f(1===e)},onUnderrun:()=>{d.current?.(),o.current.progress=+(1!==e),f(1!==e)},onReverse:()=>{d.current?.(),g(1===e?-1:1,{primed:!0,moving:!0})}});if((i||v)&&!x())return void b(!v);h.current=()=>b();let j=setTimeout(w.arm,800);d.current=t=>{d.current=null,h.current=null,clearTimeout(j),o.current.progress=+(1!==e),w.release(t)}},y=(0,s.useRef)(0),x=(e,t=!1)=>{let i=window.scrollY,a=i-y.current;if(y.current=i,d.current)return;let n=o.current,s=n.progress;if(n.progress=e,t){f(e>=.5);let t=n.revealed?-1:1,i=u(t);null!==i&&2>=Math.abs(window.scrollY-i)&&(c.current=t);return}let r=n.revealed?-1:1;if(!(a*r>0&&(1===r?e>s:e<s)))return;let l=1===r?e>=1:e<=0,p=c.current;if(c.current=null,l)f(1===r);else if(p===r){let e=u(r);if((null===e?0:(window.scrollY-e)*r)<20){c.current=p;return}g(r,{primed:!0,moving:!0})}else g(r,{moving:!0})},(0,s.useEffect)(()=>{let e=()=>{let e=c.current;if(null===e)return;let t=u(e);null!==t&&(t-window.scrollY)*e>2&&(c.current=null)};return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)},[]),(0,l.f)(t,"change",e=>x(e)),(0,s.useEffect)(()=>(x(t.get(),!0),()=>d.current?.()),[t]),v=(0,s.useCallback)(e=>{p.current=e},[]),(b=(0,s.useRef)(g)).current=g,{mask:a,gateOutgoing:v,revealNext:(0,s.useCallback)(()=>{let t=e?.current;!t||o.current.revealed||(0,er.L)()||t.getBoundingClientRect().top>2*ec()||(d.current?.(),b.current(1,{primed:!0}))},[e]),requestReveal:(0,s.useCallback)(()=>{o.current.revealed||(h.current?h.current():d.current||(c.current=null,b.current(1,{primed:!0})))},[])}),[C,I]=(0,s.useState)(0);(0,s.useEffect)(()=>{let e=()=>I(ec());return e(),window.addEventListener("resize",e,{passive:!0}),()=>window.removeEventListener("resize",e)},[]);let $=(0,es.f)(w,e=>e*C),N=(0,es.f)(w,[0,.3],[0,1]),U=en`calc(var(--radius-xl, 32px) * ${N})`,S=en`inset(0px 0px ${$}px 0px round 0px 0px ${U} ${U})`,M=(0,es.f)(w,e=>100*e),[E,R]=(0,s.useState)(!1);return(0,l.f)(w,"change",e=>{R(e>=1)}),{clipPath:S,revealProgress:M,isRevealed:E,gateOutgoing:j,revealNext:_,requestReveal:k}})(p?m:null);(0,s.useEffect)(()=>{0===i&&d?.({revealProgress:f})},[i,d,f]),(0,s.useEffect)(()=>{p&&o(i,f)},[p,i,o,f]);let b=(e=>{let t=(0,r.f)(0),i=e??t,[a,n]=(0,s.useState)(!1);return(0,s.useEffect)(()=>{n(i.get()>=100)},[i]),(0,l.f)(i,"change",e=>{n(e>=100)}),a})(n),w=(0,s.useMemo)(()=>({outgoingProgress:p?f:null,isRevealed:p&&g,incomingProgress:n,isVisible:!c||b,gateOutgoing:y,revealNext:x,requestReveal:p?v:null}),[y,p,c,b,n,g,x,v,f]);return(0,t.jsxs)(eb,{$zIndex:a-i,$hasPrev:c,"data-reveal-panel":"",children:[c&&(0,t.jsx)(ew,{}),(0,t.jsx)(e_,{ref:h,$holdIn:c,$holdOut:p,style:p?{clipPath:u}:void 0,inert:p&&g||void 0,children:(0,t.jsx)(eu.Provider,{value:w,children:e})}),p&&(0,t.jsx)(ej,{ref:m,"data-reveal-runway":""})]})},eC=({children:e,onRevealMotionValues:i,className:a})=>{let n=(0,d.f)(),o=s.Children.toArray(e),[r,l]=(0,s.useState)([]),c=(0,s.useCallback)((e,t)=>l(i=>{if(i[e]===t)return i;let a=[...i];return a[e]=t,a}),[]);return n?(0,t.jsx)(ev,{className:a,children:o}):(0,t.jsxs)(ev,{className:a,children:[(0,t.jsx)(ex,{}),o.map((e,a)=>(0,t.jsx)(ek,{index:a,count:o.length,incomingProgress:r[a-1]??null,onProgress:c,onRevealMotionValues:i,children:e},a))]})},eI=()=>{let e=(0,eo.x)(),t=(0,s.useRef)(e);return(0,s.useEffect)(()=>{t.current=e},[e]),(0,s.useCallback)(e=>{let i=t.current;i?i.scrollTo(e,{immediate:!0,force:!0}):window.scrollTo({top:e,behavior:"instant"})},[])},e$="data-journey-entrance",eN=s.useLayoutEffect;var eU=e.i(687169);let eS=e=>Math.min(110,Math.max(40,450/Math.max(1,e-1))),eM=u.m`
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
`,eE=u.U.h2.withConfig({displayName:"styles__Root",componentId:"sc-b04f95b0-0"})`
  margin: 0;
`,eR=u.U.span.withConfig({displayName:"styles__WordMask",componentId:"sc-b04f95b0-1"})`
  ${eM}
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  padding-bottom: 0.16em;
  margin-bottom: -0.16em;
`,ez=(0,u.U)(f.f.span).withConfig({displayName:"styles__Word",componentId:"sc-b04f95b0-2"})`
  ${eM}
  display: inline-block;

  @media (prefers-reduced-motion: reduce) {
    transform: none !important;
  }
`,eT="130%",eL=({text:e,level:i,play:a,...n})=>{let{ref:r,isRevealed:l,cascadeNodes:c,staggerMs:p,reducedMotion:h}=((e,t=!0)=>{var i;let a,n,r,l=(0,s.useRef)(null),c=!!(0,d.f)(),p=(0,o.f)(l,eU.h),h=(i=Array.isArray(e)?e:[e],a=[],n=!1,r=e=>{a.push({...e,breakBefore:n}),n=!1},i.forEach(e=>{"string"!=typeof e?r(e):e.split("\n").forEach((e,t)=>{t>0&&(n=!0),e.trim().split(/\s+/).filter(Boolean).forEach(e=>r({word:e}))})}),a);return{ref:l,isRevealed:c||t&&p,cascadeNodes:h,staggerMs:eS(h.length),reducedMotion:c}})(e,a);return(0,t.jsx)(eE,{as:i,ref:r,...n,children:c.map((e,i)=>(0,t.jsxs)(s.Fragment,{children:[i>0&&" ",i>0&&e.breakBefore&&(0,t.jsx)("br",{}),(0,t.jsx)(eR,{children:(0,t.jsxs)(ez,{initial:{y:eT},animate:{y:l?0:eT},transition:h||!l?{duration:0}:{duration:.6,ease:el.u,delay:i*p/1e3},children:["word"in e&&e.word,"node"in e&&e.node]})})]},"word"in e?`${i}-${e.word}`:`${i}-${e.key}`))})},eP="cubic-bezier(0.16, 1, 0.3, 1)",eB="cubic-bezier(0.7, 0, 0.84, 0)",eA=el.u,eF="cubic-bezier(0.33, 1, 0.68, 1)",eY="cubic-bezier(0.65, 0, 0.35, 1)",eq=[.76,0,.24,1];var eD=e.i(855368);let eH=u.Q`
  main {
    ${eD.Q}
    background-color: var(--fill-brand);
  }

  // Header lives in the layout, so it's toggled globally from here based on scroll.
  header[role='banner'] {
    ${({$navHidden:e})=>e&&u.m`
        transform: translateY(calc(-100% - var(--spacing-8)));
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      `}

    @media (prefers-reduced-motion: no-preference) {
      // Held with no transition until the entrance's beat, so the release is
      // the header's first move instead of a second slide.
      transition: ${({$navHidden:e,$entranceActive:t})=>t?"none":e?`transform 0.65s ${eB},
             opacity 0.42s ${eB},
             visibility 0s linear 0.65s`:`transform 0.65s ${eP} 0.22s,
             opacity 0.42s ${eP} 0.22s,
             visibility 0s linear 0.22s`};
    }
  }
`,eW=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-d713a70d-0"})`
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100lvh;
`,eO=u.U.section.withConfig({displayName:"styles__Hero",componentId:"sc-d713a70d-1"})`
  position: sticky;
  top: 0;
  z-index: 1;
  height: 100vh;
  height: 100lvh;
  width: 100%;
`,eV=u.U.div.withConfig({displayName:"styles__HeroSurface",componentId:"sc-d713a70d-2"})`
  position: absolute;
  inset: 0;
  background-color: var(--fill-primary);
`,eG=u.U.div.withConfig({displayName:"styles__BackgroundMedia",componentId:"sc-d713a70d-3"})`
  position: absolute;
  inset: 0;
  bottom: auto;
  height: 100vh;
  height: 100lvh;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
    --media-background-color: transparent;
  }

  // Scrim over the video/poster so the copy stays legible
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--color-dark-opacity-20);
    opacity: var(--scrim-opacity, 1);
  }
`,eQ=u.m`
  visibility: ${({$visible:e})=>e?"visible":"hidden"};

  @media (prefers-reduced-motion: no-preference) {
    transition: ${({$visible:e})=>e?"opacity 0.42s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.22s":"opacity 0.28s cubic-bezier(0.55, 0.085, 0.68, 0.53), visibility 0s linear 0.28s"};
  }
`,eX=u.U.div.withConfig({displayName:"styles__HeroContent",componentId:"sc-d713a70d-4"})`
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--spacing-32);
  right: var(--spacing-32);
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;

  // Short viewports: full-box centering can push copy under the header or corner
  // controls, so center within the cleared region instead. Its bottom tracks the
  // visible viewport so the in-flow scroll hint lines up with the fixed controls.
  @media (max-height: 799px) {
    top: 48px;
    bottom: 0;
    bottom: calc(100lvh - 100dvh);
  }

  @media ${Y.o} {
    left: var(--spacing-48);
    right: var(--spacing-48);
  }
`,eZ=u.U.div.withConfig({displayName:"styles__CopyLockup",componentId:"sc-d713a70d-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  max-width: 420px;

  @media (max-height: 799px) {
    margin: auto 0;
  }

  @media ${Y.o} {
    max-width: 550px;
  }
`,eJ=u.U.div.withConfig({displayName:"styles__Copy",componentId:"sc-d713a70d-6"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  width: 100%;

  @media ${Y.o} {
    gap: var(--spacing-16);
  }
`,eK=u.U.p.withConfig({displayName:"styles__Greeting",componentId:"sc-d713a70d-7"})`
  ${y.r}
  color: var(--text-${({$light:e})=>e?"primary":"inverse-primary"});

  @media ${Y.o} {
    ${y.p}
  }
`,e0=(0,u.U)(eL).withConfig({displayName:"styles__Headline",componentId:"sc-d713a70d-8"})`
  ${y.T}
  color: var(
    --text-${({$light:e})=>e?"primary":"inverse-primary"}
  );

  @media ${Y.o} {
    ${y.g}
  }
`,e1=u.U.p.withConfig({displayName:"styles__Subcopy",componentId:"sc-d713a70d-9"})`
  ${y.l}
  margin: 0;
  color: var(
    --text-${({$light:e})=>e?"primary":"inverse-primary"}
  );

  sup {
    color: var(
      --text-${({$light:e})=>e?"primary":"inverse-primary"}
    );
  }

  // The lockup opens to 550px on desktop for the headline; the subcopy holds
  // the narrower measure from the designs.
  @media ${Y.o} {
    max-width: 420px;
  }
`,e2="27.4px",e5=u.U.div.withConfig({displayName:"styles__ScrollHintSlot",componentId:"sc-d713a70d-10"})`
  position: absolute;
  bottom: ${e2};
  bottom: calc(100lvh - 100dvh + ${e2});
  left: 50%;
  transform: translateX(-50%);
  pointer-events: ${({$visible:e})=>e?"auto":"none"};
  opacity: ${({$visible:e})=>+!!e};
  ${eQ}

  // Back in HeroContent's flex flow here, so it can't overlap a shorter CopyLockup.
  @media (max-height: 799px) {
    position: static;
    left: auto;
    transform: none;
    align-self: center;
    margin-bottom: ${e2};
  }
`,e8=u.Q`
  @media (prefers-reduced-motion: no-preference) {
    :root[data-journey-entrance='armed'] [data-entrance],
    :root[data-journey-entrance='armed'] [data-entrance] *,
    :root[data-journey-entrance='armed'] [data-entrance='media']::after {
      animation-play-state: paused !important;
    }

    :root[data-journey-entrance] [data-entrance='media'] mux-player,
    :root[data-journey-entrance] [data-entrance='media'] img {
      animation: journey-entrance-media 2s ${eY} 0.08s backwards;
    }

    :root[data-journey-entrance] [data-entrance='media']::after {
      animation: journey-entrance-scrim 1.35s ${eY} 0.12s backwards;
    }

    :root[data-journey-entrance] [data-entrance='copy'] {
      animation: journey-entrance-rise-24 0.72s ${eF} 0.82s backwards;
    }

    :root[data-journey-entrance] [data-entrance='scroll-cue'] {
      animation: journey-entrance-rise-16 0.72s ${eF} 0.98s backwards;
    }
  }

  @keyframes journey-entrance-media {
    from { filter: blur(34px); transform: scale(1.055); }
    to { filter: blur(0px); transform: scale(1); }
  }

  @keyframes journey-entrance-scrim {
    from { opacity: 0; }
  }

  @keyframes journey-entrance-rise-24 {
    from { opacity: 0; transform: translateY(24px); }
  }

  @keyframes journey-entrance-rise-16 {
    from { opacity: 0; transform: translateY(16px); }
  }
`,e4=(0,s.memo)(eH),e3=(0,s.memo)(e8),e7=({headline:e,subcopy:i,backgroundPlaybackId:a,backgroundMobilePlaybackId:n,backgroundPosterSrc:h})=>{let{isPaused:m}=J(),{isEntranceComplete:u}=(0,H.w)(),{userState:f}=(0,s.useContext)(D.q),g=((e=new Date)=>{let t=e.getHours();return t<12?"Good morning":t<18?"Good afternoon":"Good evening"})(),y=f?.firstName?`${g}, ${f.firstName}`:g,x=G(),v=(0,r.f)(0),b=(0,q.f)(Y.j),[w,j]=(0,s.useState)(!1),_=ef(),k=(0,r.f)(0),C=_?.outgoingProgress??k,[I,$]=(0,s.useState)(!1);(0,l.f)(C,"change",e=>{let t=e>0;$(e=>e===t?e:t)});let N=(0,s.useRef)(null),U=(0,s.useRef)(null),S=(0,s.useRef)(null),M=(0,o.f)(S,{amount:"all"}),E=(0,s.useRef)(!1),R=(0,d.f)(),[z,T]=(0,s.useState)(!0),L=(0,s.useCallback)(()=>T(!1),[]),P=!R&&z,[B,A]=(0,s.useState)(!1),W=(0,s.useCallback)(()=>A(!0),[]),{markLandingSettled:O,markScrollCuePlaced:V,isScrollCuePlaced:Q}=(0,H.w)(),[X,Z]=(0,s.useState)(!1),K=(0,s.useCallback)(()=>Z(!0),[]),ee=(0,s.useCallback)(()=>{L(),W(),K(),V(),O()},[L,W,K,V,O]);(0,s.useEffect)(()=>{R&&u&&(K(),V(),O())},[R,u,K,V,O]);let{start:et,skip:ei,isRunning:ea}=(({enabled:e,onSiteHeaderRelease:t,onCopyLockupDrop:i,onScrollCueDecode:a,onComplete:n})=>{let o=(0,s.useRef)([]),r=(0,s.useRef)(!1),l=(0,s.useRef)(!1),d=(0,s.useRef)(!1),c=(0,s.useRef)({onSiteHeaderRelease:t,onCopyLockupDrop:i,onScrollCueDecode:a,onComplete:n});c.current={onSiteHeaderRelease:t,onCopyLockupDrop:i,onScrollCueDecode:a,onComplete:n};let p=(0,s.useCallback)(()=>{o.current.forEach(window.clearTimeout),o.current=[]},[]),h=(0,s.useCallback)(()=>{d.current||(d.current=!0,p(),document.documentElement.removeAttribute(e$),c.current.onComplete())},[p]);eN(()=>{e&&!d.current&&(r.current=!0,document.documentElement.setAttribute(e$,"armed"))},[e]);let m=(0,s.useCallback)(()=>{!r.current||l.current||d.current||(l.current=!0,document.documentElement.setAttribute(e$,"running"),o.current.push(window.setTimeout(()=>c.current.onSiteHeaderRelease(),420),window.setTimeout(()=>c.current.onCopyLockupDrop(),820),window.setTimeout(()=>c.current.onScrollCueDecode(),1720),window.setTimeout(h,2080)))},[h]),u=(0,s.useCallback)(()=>r.current&&!d.current,[]);return(0,s.useEffect)(()=>()=>{p(),document.documentElement.removeAttribute(e$)},[p]),{start:m,skip:h,isRunning:u}})({enabled:!R,onSiteHeaderRelease:L,onCopyLockupDrop:W,onScrollCueDecode:V,onComplete:ee});(0,l.f)(x??v,"change",e=>{let t=e>.02;E.current=t,t&&ea()&&ei(),j(e=>e===t?e:t)});let en=_?.requestReveal,es=eI(),[eo,er]=(0,s.useState)(!1);(0,s.useEffect)(()=>{let e=N.current;if(e&&e.readyState<2){let t=()=>er(!0);e.addEventListener("loadeddata",t,{once:!0});let i=window.setTimeout(t,900);return()=>{e.removeEventListener("loadeddata",t),window.clearTimeout(i)}}er(!0)},[]),(0,s.useEffect)(()=>{!R&&eo&&u&&(K(),E.current?ei():et())},[eo,u,R,K,ei,et]);let el=!!(a||h),ed=b&&n?n:a;return(0,t.jsx)(t.Fragment,{children:(0,t.jsxs)(eW,{ref:U,children:[(0,t.jsx)(e3,{}),(0,t.jsx)(e4,{$navHidden:w||I||P,$entranceActive:P}),(0,t.jsx)(eO,{children:(0,t.jsxs)(eV,{children:[(0,t.jsx)(eG,{"aria-hidden":!0,"data-entrance":"media",children:ed?(0,t.jsx)(p.U,{ref:N,playbackId:ed,poster:h,preload:"auto",loop:!0,muted:!0,paused:m||!u},ed):h&&(0,t.jsx)(c.default,{alt:"",src:h,fill:!0})}),(0,t.jsxs)(eX,{children:[(0,t.jsxs)(eZ,{"data-entrance":"copy",children:[(0,t.jsx)(eK,{$light:!el,children:y}),(0,t.jsxs)(eJ,{children:[(0,t.jsx)(e0,{level:"h1",text:e,play:B,$light:!el}),(0,t.jsx)(e1,{$light:!el,children:i})]})]}),(0,t.jsx)(e5,{ref:S,$visible:!w&&M,children:X&&(0,t.jsx)(F,{vertical:!0,light:el,labelPlay:Q,animationDelay:1.7,onClick:()=>{if(en)return void en();let e=U.current;e&&es(window.scrollY+e.getBoundingClientRect().bottom)},"data-entrance":"scroll-cue"})})]})]})})]})})},e6=u.U.div.withConfig({displayName:"styles__Sentinel",componentId:"sc-da3f3ee7-0"})`
  height: 0;
`,e9=e=>{let t=(0,s.useRef)(null),i=(0,s.useRef)(e);i.current=e;let a=ef()?.outgoingProgress??null;return(0,s.useEffect)(()=>{if(a){if(a.get()>=25)return void i.current();let e=a.on("change",t=>{t<25||(e(),i.current())});return e}let e=t.current;if(!e)return;let n=new IntersectionObserver(([e])=>{e.isIntersecting||e.boundingClientRect.top>=0||(n.disconnect(),i.current())},{rootMargin:"25% 0px 0px 0px"});return n.observe(e),()=>n.disconnect()},[a]),t},te=(e,t)=>{let{registerSectionAnchor:i}=(0,H.w)();(0,s.useEffect)(()=>(i(e,t.current),()=>i(e,null)),[i,e,t])},tt=({section:e,children:i})=>{let a=(0,s.useRef)(null);return te(e,a),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e6,{ref:a,"aria-hidden":"true"}),i]})},ti=({section:e,children:i})=>{let{reportSectionReached:a}=(0,H.w)(),n=e9(()=>a(e));return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e6,{ref:n,"aria-hidden":"true"}),i]})},ta=({children:e})=>{let{reportChapterCompleted:i}=(0,H.w)(),a=e9(i);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e6,{ref:a,"aria-hidden":"true"}),e]})},tn=({section:e,children:i})=>{let{reportSectionReached:a}=(0,H.w)(),n=e9(()=>a(e));return te(e,n),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e6,{ref:n,"aria-hidden":"true"}),i]})},ts=e=>{let t=(0,r.f)(e),i=(0,s.useRef)(null),a=(0,s.useCallback)(e=>{i.current?.(),t.set(e.get()),i.current=e.on("change",e=>t.set(e))},[t]);return(0,s.useEffect)(()=>()=>i.current?.(),[]),[t,a]},to=()=>{let[e,t]=ts(0),[i,a]=ts(1),[n,o]=ts(1),[l,d]=ts(1),c=(0,r.f)(!1),p=(0,s.useCallback)(e=>t(e.revealProgress),[t]),h=(0,s.useCallback)(e=>c.set(e),[c]);return{signals:(0,s.useMemo)(()=>({revealProgress:e,lightSectionProgress:i,mediaFreeSectionProgress:n,hiddenSectionProgress:l,isEnderNavVisible:c}),[l,c,i,n,e]),publishReveal:p,publishLightSection:a,publishMediaFreeSection:o,publishHiddenSection:d,publishEnderNav:h}};var tr=e.i(417532),tl=e.i(929946);let td="cubic-bezier(0.25, 0.46, 0.45, 0.94)",tc="cubic-bezier(0.55, 0.085, 0.68, 0.53)",tp=u.U.nav.withConfig({displayName:"styles__Wrapper",componentId:"sc-3211a622-0"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-16);
  position: relative;
  width: 100%;
`,th=u.U.span.withConfig({displayName:"styles__LeadingIconStack",componentId:"sc-3211a622-1"})`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  /* The global span rule paints bare spans black; keep the Button's glass colour. */
  color: inherit;
`,tm=u.U.span.withConfig({displayName:"styles__LeadingIconFade",componentId:"sc-3211a622-2"})`
  position: absolute;
  inset: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  opacity: ${({$active:e})=>+!!e};
  transform: scale(${({$active:e})=>e?1:.86});

  @media (prefers-reduced-motion: no-preference) {
    transition: ${({$active:e,$mode:t})=>"chapters"===t?e?`opacity 0.42s ${td} 0.22s, transform 0.42s ${td} 0.22s`:`opacity 0.3s ${tc} 0.12s, transform 0.3s ${tc} 0.12s`:e?`opacity 0.44s ${td} 0.42s, transform 0.44s ${td} 0.42s`:`opacity 0.26s ${tc}, transform 0.26s ${tc}`};
  }
`,tu=u.U.div.withConfig({displayName:"styles__StepperSlot",componentId:"sc-3211a622-3"})`
  flex: 1 0 0;
  min-width: 0;
`,tf=u.U.div.withConfig({displayName:"styles__HiddenControlSlot",componentId:"sc-3211a622-4"})`
  visibility: hidden;
  pointer-events: none;
`,tg=({timeline:e=!1,light:i=!1,onClick:a,"aria-label":n="Open navigation",disabled:s=!1})=>(0,t.jsx)(tr.f,{glass:!0,light:i,size:"sm",onClick:a,"aria-label":n,disabled:s,children:(0,t.jsxs)(th,{children:[(0,t.jsx)(tm,{$mode:"chapters",$active:!e,children:(0,t.jsx)(m.f,{name:"table-of-contents",size:"sm"})}),(0,t.jsx)(tm,{$mode:"back",$active:e,children:(0,t.jsx)(m.f,{name:"arrow-left",size:"sm"})})]})}),ty=({progress:e,light:i=!1,menuAriaLabel:a="Back to landing",videoPaused:n,onMenuClick:s,onToggleVideo:o,hideTrailingButton:r=!1,hideLeadingButton:l=!1,...d})=>{let c=(0,t.jsx)(tr.f,{glass:!0,size:"sm",onClick:o,"aria-label":n?"Play video":"Pause video","aria-pressed":n,children:(0,t.jsx)(m.f,{name:n?"play":"pause",size:"sm"})}),p=(0,t.jsx)(tg,{timeline:!0,light:i,onClick:s,"aria-label":a});return(0,t.jsxs)(tp,{"aria-label":"Timeline navigation",...d,children:[l?(0,t.jsx)(tf,{children:p}):p,(0,t.jsx)(tu,{children:(0,t.jsx)(tl.f,{variety:"bar",progress:e,light:i,fluid:!0})}),r?(0,t.jsx)(tf,{children:c}):c]})},tx=(0,u.U)(f.f.div).withConfig({displayName:"styles__DockedSlot",componentId:"sc-8d25d194-0"})`
  position: fixed;
  left: var(--spacing-16);
  right: var(--spacing-16);
  bottom: var(--spacing-16);
  z-index: 10;
`,tv=(0,u.U)(f.f.div).withConfig({displayName:"styles__VideoControlSlot",componentId:"sc-8d25d194-1"})`
  position: fixed;
  right: var(--spacing-16);
  bottom: var(--spacing-16);
  z-index: 10;
`,tb=(0,u.U)(f.f.div).withConfig({displayName:"styles__MenuControlSlot",componentId:"sc-8d25d194-2"})`
  position: fixed;
  left: var(--spacing-16);
  bottom: var(--spacing-16);
  z-index: 10;
`,tw=Math.round(100/26),tj={duration:.65,delay:.42,ease:eA},t_={duration:0,delay:0},tk={duration:.65,delay:.22,ease:eA},tC={opacity:0,y:24},tI={opacity:1,y:0},t$={duration:.4,ease:eA},tN=({signals:e,onBackToLanding:i})=>{let{revealProgress:a,lightSectionProgress:n,mediaFreeSectionProgress:o,hiddenSectionProgress:c,isEnderNavVisible:p}=e,{setIsBottomsheetOpen:h}=(0,H.w)(),{isPaused:u,togglePause:f}=J(),{isEntranceComplete:g}=(0,H.w)(),y=(0,d.f)(),x=G(),v=(0,r.f)(0),b=x??v,[w,j]=(0,s.useState)(tw),[_,k]=(0,s.useState)(!1);(0,l.f)(b,"change",e=>{j(Math.max(tw,Math.round(100*e))),k(e>.02)}),(0,s.useEffect)(()=>{j(Math.max(tw,Math.round(100*b.get()))),k(b.get()>.02)},[b]);let[C,I]=(0,s.useState)(!1);(0,l.f)(a,"change",e=>{I(e>=2)}),(0,s.useEffect)(()=>{I(a.get()>=2)},[a]);let $=y?_:C,[N,U]=(0,s.useState)(!1);(0,l.f)(n,"change",e=>{U(e<1)}),(0,s.useEffect)(()=>{U(1>n.get())},[n]);let[S,M]=(0,s.useState)(!1);(0,l.f)(o,"change",e=>{M(e<1)}),(0,s.useEffect)(()=>{M(1>o.get())},[o]);let[E,R]=(0,s.useState)(!1);(0,l.f)(p,"change",R),(0,s.useEffect)(()=>{R(p.get())},[p]);let[z,T]=(0,s.useState)(!1);(0,l.f)(c,"change",e=>{T(e<1)}),(0,s.useEffect)(()=>{T(1>c.get())},[c]);let L=(0,s.useRef)(!1);(0,s.useEffect)(()=>{z&&(L.current=!0)},[z]);let P=eI(),B=$&&N,A=$&&S;if(E)return null;let F=y?t_:tj,Y=y?t_:t$,q={...tC,transitionEnd:{visibility:"hidden"},transition:Y},D=e=>({...tI,visibility:"visible",transition:L.current?Y:e}),W=e=>e?tC:z?q:D(F),O=$&&g&&!z?D(y?t_:tk):q;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(tx,{initial:tC,animate:O,children:(0,t.jsx)(ty,{progress:w,light:B,videoPaused:u,onToggleVideo:f,hideTrailingButton:!0,hideLeadingButton:!0})}),(0,t.jsx)(tb,{initial:tC,animate:W(!g),transition:F,children:(0,t.jsx)(tg,{timeline:$,light:B,onClick:$?()=>{P(0),i?.()}:()=>h(!0),"aria-label":$?"Back to landing":void 0})}),(0,t.jsx)(tv,{initial:tC,animate:W(!g),transition:F,children:(0,t.jsx)(tr.f,{glass:!0,light:B,disabled:A,size:"sm",onClick:f,"aria-label":u?"Play video":"Pause video","aria-pressed":u,children:(0,t.jsx)(m.f,{name:u?"play":"pause",size:"sm"})})})]})},tU=(e,{enter:t,exit:i,throughViewport:a=!1})=>{let n=(0,d.f)(),s=(t+i)/2,o=t<=0?0:a?s:Math.min(t+.025,i),r=i>=1?1:a?s:Math.max(i-.025,o),l=[t,o,r,i].map((e,t)=>e+1e-6*t),c=(0,es.f)(e,l,a?[1,1,1,1]:[+(t<=0),1,1,+(i>=1)]),p=(0,es.f)(c,e=>e),h=a?"0vh":"0px",m=a?"-100vh":"-28px",u=(0,es.f)(e,l,[t<=0?h:a?"100vh":"28px",h,h,i>=1?h:m]);return{opacity:p,y:(0,es.f)(u,e=>n?h:e),settledAt:o,fadeOutStart:r}},tS=(e,t=!0)=>{let i=(0,s.useRef)(null),[a,n]=(0,s.useState)(!1),o=()=>{if(!t)return;let e=i.current?.querySelector("[data-fade-in] > *");if(!e)return;let{top:a}=e.getBoundingClientRect(),s=window.innerHeight;n(e=>a<.7*s||!(a>=s)&&e)};return(0,l.f)(e,"change",()=>ee.y.postRender(o)),(0,s.useEffect)(()=>(ee.y.postRender(o),()=>(0,ee.Y)(o))),{ref:i,revealed:a}},tM={enterFrame:35,exitFrame:100},tE={enterFrame:100,exitFrame:250},tR={enterFrame:250,exitFrame:360},tz={enterFrame:410,exitFrame:459},tT={enterFrame:410,exitFrame:459},tL={enterFrame:461,exitFrame:520},tP={enterFrame:469,exitFrame:520},tB={zoomStartFrame:389,zoomByFrame:399,unzoomStartFrame:tP.enterFrame,unzoomByFrame:tP.exitFrame},tA={shiftedByFrame:35,returnStartFrame:tB.zoomStartFrame,recenteredByFrame:tB.zoomByFrame},tF=[{marker:"01",lead:"Refillable glass jar – ",tail:"Yours forever"},{marker:"02",lead:"Travel vial – ",tail:"Gut health on the go"},{marker:"03",lead:"DS-01® Daily Synbiotic – ",tail:"24 scientifically studied strains + prebiotic 30-day supply"}],tY="member-experience/chapter1/welcome_kit",tq=e=>Array.from({length:e},(e,t)=>t+1),tD={desktop:{folder:`${tY}/desktop-sequence`,frames:tq(570),maxWidth:1920},mobile:{folder:`${tY}/mobile-sequence`,frames:tq(567),maxWidth:1080}},tH=[640,960,1280,1600,1920],tW=(e,t)=>{let{frames:i}=tD[e],a=i[0];return Math.min(Math.max((t-a)/(i[i.length-1]-a),0),1)},tO=(e,t,{enterFrame:i,exitFrame:a},n=!1)=>{let o=tW(t,i),r=tW(t,a),d=(o+r)/2,c="desktop"===t,p=c?1.5:1,h=Math.max(0,d-(d-o)*p),m=Math.min(1,d+(r-d)*p),{opacity:u,y:f,settledAt:g,fadeOutStart:y}=tU(e,{enter:h,exit:m,throughViewport:c}),x=((e,{enter:t,settledAt:i,fadeOutStart:a,exit:n})=>{let o=(0,s.useCallback)((e,s)=>e>=i&&e<=a||!(e<t)&&!(e>n)&&s,[t,i,a,n]),[r,d]=(0,s.useState)(()=>o(e.get(),!1));return(0,s.useEffect)(()=>{d(t=>o(e.get(),t))},[e,o]),(0,l.f)(e,"change",e=>{d(t=>o(e,t))}),r})(e,{enter:h,settledAt:c?h:g,fadeOutStart:c?m:y,exit:m}),v=((e,{enter:t,exit:i})=>{let a=[t,Math.min(t+.025,i),Math.max(i-.025,t),i].map((e,t)=>e+1e-6*t);return(0,es.f)(e,a,[0,1,1,0])})(e,{enter:o,exit:r}),{ref:b,revealed:w}=tS(e,n);return{ref:b,opacity:u,y:f,fadeProgress:v,isShowing:x,revealed:w}},tV=[32,8,2,1],tG="20vw";var tQ=e.i(741831),tX=e.i(113324);let tZ=u.Q`
  main.site-content {
    overflow: clip;
  }
`,tJ=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-735cac95-0"})`
  position: relative;
  height: ${700}vh;
  background-color: var(--fill-neutral-light);

  @media ${Y.o} {
    height: ${1e3}vh;
  }
`,tK=u.U.div.withConfig({displayName:"styles__Viewport",componentId:"sc-735cac95-1"})`
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;
  overflow: hidden;
  background-color: var(--color-neutral-cool-neutral-40);
`,t0=(0,u.U)(f.f.div).withConfig({displayName:"styles__SequenceStage",componentId:"sc-735cac95-2"})`
  position: absolute;
  inset: 0;

  @media ${Y.o} {
    inset: auto;
    left: calc(50% - ${74}vh);
    top: calc(50% - ${74}vh);
    width: ${148}vh;
    height: ${148}vh;
  }
`,t1=u.U.canvas.withConfig({displayName:"styles__SequenceCanvas",componentId:"sc-735cac95-3"})`
  display: block;
  width: 100%;
  height: 100%;
  opacity: ${({$isReady:e})=>+!!e};
  transition: opacity 0.4s ease;
`,t2=(0,u.U)(f.f.div).withConfig({displayName:"styles__BeatLayer",componentId:"sc-735cac95-4"})`
  position: absolute;
  inset: 0;
  pointer-events: none;

  & > * {
    pointer-events: auto;
  }
`,t5=(0,u.U)(tX.U).withConfig({displayName:"styles__RevealLayer",componentId:"sc-735cac95-5"})`
  position: absolute;
  inset: 0;
  pointer-events: none;

  & > * {
    pointer-events: auto;
  }
`,t8=u.m`
  position: absolute;
  left: var(--spacing-32);
  right: var(--spacing-32);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);

  @media ${Y.o} {
    left: 80px;
    right: auto;
    width: 450px;
    top: 50%;
    bottom: auto;
    transform: translateY(-50%);
  }
`,t4=u.m`
  bottom: 85px;
  height: 199px;
`,t3=u.U.div.withConfig({displayName:"styles__IntroLockup",componentId:"sc-735cac95-6"})`
  ${t8}
  ${t4}

  @media ${Y.o} {
    bottom: 127px;
    height: auto;
  }
`,t7=(0,u.U)(f.f.div).withConfig({displayName:"styles__GlassBlurGradient",componentId:"sc-735cac95-7"})`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 337px;
  pointer-events: none;
  background-color: rgba(235, 235, 235, 0.2);
  backdrop-filter: ${y.Y};
  -webkit-backdrop-filter: ${y.Y};
  mask-image: linear-gradient(to bottom, transparent 0, black 93px);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, black 93px);

  @media ${Y.o} {
    display: none;
  }
`,t6=u.U.div.withConfig({displayName:"styles__IncludesLockup",componentId:"sc-735cac95-8"})`
  ${t8}
  ${t4}

  @media ${Y.o} {
    bottom: 127px;
    height: auto;
  }
`,t9=u.U.div.withConfig({displayName:"styles__HowToLockup",componentId:"sc-735cac95-9"})`
  ${t8}
  ${t4}

  @media ${Y.o} {
    bottom: auto;
    height: auto;
  }
`,ie=u.U.div.withConfig({displayName:"styles__GutScienceLockup",componentId:"sc-735cac95-10"})`
  ${t8}
  top: 58px;

  @media ${Y.o} {
    top: 50%;
  }
`,it=u.U.p.withConfig({displayName:"styles__Eyebrow",componentId:"sc-735cac95-11"})`
  ${y.t}
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  text-transform: uppercase;
  color: var(--text-primary);

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: var(--radius-full);
    background-color: var(--fill-brand);
  }
`,ii=(0,u.U)(eL).withConfig({displayName:"styles__DisplayHeadline",componentId:"sc-735cac95-12"})`
  ${y.o}
  color: var(--text-primary);

  @media ${Y.o} {
    ${y.g}
  }
`,ia=(0,u.U)(eL).withConfig({displayName:"styles__HowToTitle",componentId:"sc-735cac95-13"})`
  ${y.v}
  color: var(--text-primary);

  @media ${Y.o} {
    ${y.S}
  }
`,is=u.U.span.withConfig({displayName:"styles__HowToSeven",componentId:"sc-735cac95-14"})`
  ${y.v}
  border: 2px solid var(--text-primary);
  border-radius: var(--radius-full);
  height: var(--spacing-32);
  width: var(--spacing-32);
  margin: 0 var(--spacing-8);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  vertical-align: middle;
  color: inherit;
`,io=u.U.p.withConfig({displayName:"styles__BodyCopy",componentId:"sc-735cac95-15"})`
  ${y.a}
  color: var(--text-primary);
`,ir=u.U.ol.withConfig({displayName:"styles__IncludesList",componentId:"sc-735cac95-16"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  margin: 0;
  padding: 0;
  list-style: none;
`,il=u.U.li.withConfig({displayName:"styles__IncludesItem",componentId:"sc-735cac95-17"})`
  display: flex;
  gap: var(--spacing-16);
  color: var(--text-primary);
`,id=u.U.span.withConfig({displayName:"styles__IncludesMarker",componentId:"sc-735cac95-18"})`
  ${y.t}
  padding: var(--spacing-4) 0;
`,ic=u.U.span.withConfig({displayName:"styles__IncludesText",componentId:"sc-735cac95-19"})`
  ${y.a}
  color: inherit;

  b {
    ${y.w}
  }

  @media ${Y.o} {
    ${y.l}

    b {
      ${y.r}
    }
  }
`,ip=(0,u.U)(eL).withConfig({displayName:"styles__DifferenceLead",componentId:"sc-735cac95-20"})`
  ${y.o}
  position: absolute;
  left: var(--spacing-32);
  top: calc(50% - 220.5px);
  color: var(--text-primary);

  @media ${Y.o} {
    ${y.g}
    left: 120px;
    top: calc(50% - 170px);
  }
`,ih=(0,u.U)(eL).withConfig({displayName:"styles__DifferenceTail",componentId:"sc-735cac95-21"})`
  ${y.o}
  position: absolute;
  right: var(--spacing-32);
  // dvh tracks the live viewport (unlike Viewport's stable 100lvh), matching
  // the docked timeline bar's own fixed positioning, with a 16px clearance.
  top: calc(100dvh - 254px);
  text-align: left;
  color: var(--text-primary);

  @media ${Y.o} {
    ${y.g}
    right: 121px;
    top: calc(50% + 17px);
  }
`,im=u.m`
  position: absolute;
  left: var(--spacing-32);
  right: var(--spacing-32);
  top: 246px;
  height: 408px;
  border-radius: 12px;
  overflow: hidden;

  @media ${Y.o} {
    left: calc(50% + 245px);
    right: auto;
    top: calc(50% - 222px);
    width: 355px;
    height: 444px;
    border-radius: var(--radius-md);
  }

  // Matches the calc() above exactly at 1440px, then holds that margin fixed
  // instead of letting it keep growing with the viewport.
  @media ${Y.i} {
    left: auto;
    right: 120px;
  }
`,iu=(0,u.U)(tX.U).withConfig({displayName:"styles__BacteriaCard",componentId:"sc-735cac95-22"})`
  ${im}
`,ig=(0,u.U)(f.f.div).withConfig({displayName:"styles__ScrubbedBacteriaCard",componentId:"sc-735cac95-23"})`
  ${im}
`,iy=(0,u.U)(f.f.div).withConfig({displayName:"styles__ScrubbedBacteriaBlur",componentId:"sc-735cac95-24"})`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
`,ix=(0,u.U)(f.f.div).withConfig({displayName:"styles__ScrubbedBacteriaContent",componentId:"sc-735cac95-25"})`
  position: relative;
  height: 100%;
`,iv=u.U.div.withConfig({displayName:"styles__BacteriaSurface",componentId:"sc-735cac95-26"})`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.3);

  @media ${Y.o} {
    background-color: var(--scrim-dark-50);
  }
`,ib=u.U.div.withConfig({displayName:"styles__BacteriaCardHeader",componentId:"sc-735cac95-27"})`
  position: absolute;
  top: 21px;
  left: var(--spacing-24);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`,iw=u.U.p.withConfig({displayName:"styles__BacteriaFigLabel",componentId:"sc-735cac95-28"})`
  ${y.t}
  text-transform: uppercase;
  color: var(--text-inverse-primary);
`,ij=u.U.p.withConfig({displayName:"styles__BacteriaCardTitle",componentId:"sc-735cac95-29"})`
  ${y.a}
  color: var(--text-inverse-primary);
`,i_=(0,u.U)(tQ.default).withConfig({displayName:"styles__BacteriaClusterLottie",componentId:"sc-735cac95-30"})`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 206px;
  height: 185px;
  mix-blend-mode: screen;
`,ik=u.U.p.withConfig({displayName:"styles__BacteriaStrainLabel",componentId:"sc-735cac95-31"})`
  ${y.t}
  position: absolute;
  left: var(--spacing-24);
  bottom: 18px;
  text-transform: uppercase;
  color: var(--text-inverse-primary);
  font-style: italic;

  @media ${Y.o} {
    bottom: var(--spacing-24);
  }
`,iC={key:"reg",node:(0,t.jsx)(eD.A,{children:"®"})},iI=["DS-01",iC," Daily Synbiotic"],i$=["How to take DS-01",iC],iN=["In just",{key:"seven",node:(0,t.jsx)(is,{children:"7"})},"days..."],iU=({progress:e,variant:i,enterFrame:a,exitFrame:n,withGlass:s=!1,fadeIn:o=!1,children:r})=>{let l=o&&"desktop"===i,{ref:d,opacity:c,y:p,fadeProgress:h,isShowing:m,revealed:u}=tO(e,i,{enterFrame:a,exitFrame:n},l),f=(0,es.f)(h,e=>`blur(${(37.5*e).toFixed(2)}px)`),g=(0,es.f)(h,e=>`rgba(235, 235, 235, ${(.2*e).toFixed(3)})`),y="function"==typeof r?r(l?u:m):r;return(0,t.jsxs)(t.Fragment,{children:[s&&(0,t.jsx)(t7,{"aria-hidden":"true",style:{backdropFilter:f,WebkitBackdropFilter:f,backgroundColor:g}}),(0,t.jsx)(t2,{ref:d,style:{opacity:c,y:p},children:l?(0,t.jsx)(t5,{revealed:u,duration:.55,children:y}):y})]})},iS=({progress:e,variant:i,enterFrame:a,exitFrame:n,children:o})=>{let l,c,p="desktop"===i,{ref:h,y:m,fadeProgress:u,revealed:f}=tO(e,i,{enterFrame:a,exitFrame:n},p),g=(l=(0,d.f)(),c=(0,r.f)(24),(0,s.useEffect)(()=>{c.set(24*!l)},[c,l]),{y:(0,es.f)([u,c],([e,t])=>(1-e)*t),blur:(0,es.f)(u,[0,1],["blur(0px)","blur(10px)"]),opacity:u});return p?(0,t.jsx)(t2,{ref:h,style:{y:m},children:(0,t.jsx)(iu,{glass:y.Y,revealed:f,duration:.55,children:o})}):(0,t.jsx)(t2,{children:(0,t.jsxs)(ig,{style:{y:g.y},children:[(0,t.jsx)(iy,{"aria-hidden":"true",style:{backdropFilter:g.blur,WebkitBackdropFilter:g.blur}}),(0,t.jsx)(ix,{style:{opacity:g.opacity},children:o})]})})},iM=({onScrollProgress:e})=>{let i=(0,s.useRef)(null),a=(0,d.f)(),{scrollYProgress:n}=(0,W.f)({target:i,offset:["start start","end end"]});(0,s.useEffect)(()=>{e?.(n)},[e,n]);let o=(0,q.f)(Y.j),r=o?"mobile":"desktop",[c,p]=(0,s.useState)(null);(0,s.useEffect)(()=>{fetch("/lottie/ch-01-beneficial-bacteria.json").then(e=>e.json()).then(p).catch(()=>{})},[]);let m=(0,s.useRef)(null),[u,f]=(0,s.useState)(!1);(0,l.f)(n,"change",e=>{e>=tW(r,tP.enterFrame)&&f(!0)});let[g,y]=(0,s.useState)(null);(0,s.useEffect)(()=>{y(((e,t,i=1)=>{let{maxWidth:a}=tD[e],n=Math.min(t*i,a);return Math.min(tH.find(e=>e>=n)??a,a)})(r,window.innerWidth,window.devicePixelRatio))},[r]);let x=(0,s.useMemo)(()=>g?((e,t)=>{let{folder:i,frames:a}=tD[e];return a.map(e=>`https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,w_${t}/${i}/${String(e).padStart(4,"0")}`)})(r,g):[],[r,g]),[v,b]=(0,s.useState)(1);(0,s.useEffect)(()=>{b(Math.max(1,window.innerWidth/(1.48*window.innerHeight)))},[r]);let{scale:w,marginTop:j}=((e,{zoomStart:t,zoomBy:i,unzoomStart:a,unzoomBy:n},s,o)=>{let r=[0,t,i,a,n].map((e,t)=>e+1e-6*t);return{scale:(0,es.f)(e,r,o?[1,1,s,s,1]:[1,1,1,1,1]),marginTop:(0,es.f)(e,r,o?["0vh","0vh","14.22vh","14.22vh","0vh"]:["0vh","0vh","0vh","0vh","0vh"])}})(n,{zoomStart:tW(r,tB.zoomStartFrame),zoomBy:tW(r,tB.zoomByFrame),unzoomStart:tW(r,tB.unzoomStartFrame),unzoomBy:tW(r,tB.unzoomByFrame)},v,!o),{x:_}=((e,{shiftedBy:t,returnStart:i,returnedBy:a},n)=>{let s=[0,t,i,a].map((e,t)=>e+1e-6*t);return{x:(0,es.f)(e,s,n?["0vw",tG,tG,"0vw"]:["0vw","0vw","0vw","0vw"])}})(n,{shiftedBy:tW(r,tA.shiftedByFrame),returnStart:tW(r,tA.returnStartFrame),returnedBy:tW(r,tA.recenteredByFrame)},!o),{canvasRef:k,isFirstFrameReady:C}=(({urls:e,progress:t,frameTimes:i,enabled:a=!0})=>{let n=(0,s.useRef)(null),o=(0,s.useRef)([]),r=(0,s.useRef)(0),d=(0,s.useRef)(null),[c,p]=(0,s.useState)(!1),h=(0,s.useCallback)(()=>{let e=n.current,t=e?.getContext("2d");if(!e||!t)return;let i=o.current,a=r.current,s=null;for(let e=0;e<i.length&&!(s=i[a-e]??i[a+e]??null);e+=1);if(!s)return;let{width:l,height:d}=e;if(0===l||0===d)return;let c=Math.max(l/s.naturalWidth,d/s.naturalHeight),p=s.naturalWidth*c,h=s.naturalHeight*c;t.drawImage(s,(l-p)/2,(d-h)/2,p,h)},[]),m=(0,s.useCallback)(()=>{null==d.current&&(d.current=requestAnimationFrame(()=>{d.current=null,h()}))},[h]);return(0,l.f)(t,"change",t=>{let a=Math.min(Math.max(t,0),1);r.current=i?((e,t)=>{let i=0,a=e.length-1;for(;i<a;){let n=Math.ceil((i+a)/2);e[n]<=t?i=n:a=n-1}return i})(i,a):Math.round(a*(e.length-1)),m()}),(0,s.useEffect)(()=>{let e=n.current;if(!e)return;let t=()=>{let t=Math.min(window.devicePixelRatio||1,2),{width:i,height:a}=e.getBoundingClientRect();e.width=Math.round(i*t),e.height=Math.round(a*t),m()};t();let i=new ResizeObserver(t);return i.observe(e),()=>i.disconnect()},[m]),(0,s.useEffect)(()=>{var t;let i,n;if(!a||0===e.length)return;let s=!1;o.current=Array(e.length).fill(null);let l=(t=e.length,i=new Set,n=[],tV.forEach(e=>{for(let a=0;a<t;a+=e)i.has(a)||(i.add(a),n.push(a))}),i.has(t-1)||n.push(t-1),n),d=0,c=()=>{if(s||d>=l.length)return;let t=l[d];d+=1;let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let a=!1,n=()=>!a&&(a=!0,clearTimeout(h),!0),h=setTimeout(()=>{n()&&(i.src="",s||c())},15e3);i.onload=()=>{n()&&!s&&(o.current[t]=i,0===t&&p(!0),Math.abs(t-r.current)<tV[0]&&m(),c())},i.onerror=()=>{n()&&(s||c())},i.src=e[t]};for(let e=0;e<6;e+=1)c();return()=>{s=!0,o.current=[],p(!1)}},[e,a,m]),(0,s.useEffect)(()=>()=>{null!=d.current&&cancelAnimationFrame(d.current)},[]),{canvasRef:n,isFirstFrameReady:c}})({urls:x,progress:n,frameTimes:(0,s.useMemo)(()=>(e=>{let{frames:t}=tD[e],i=t[0],a=t[t.length-1];return t.map(e=>(e-i)/(a-i))})(r),[r])});return(0,t.jsxs)(tJ,{ref:i,"aria-label":"Your welcome kit",children:[(0,t.jsx)(tZ,{}),(0,t.jsxs)(tK,{children:[(0,t.jsx)(t0,{"aria-hidden":"true",style:{x:_,scale:w,marginTop:j},children:(0,t.jsx)(t1,{ref:k,$isReady:C})}),(0,t.jsx)(iU,{progress:n,variant:r,...tM,children:e=>(0,t.jsxs)(t3,{children:[(0,t.jsx)(it,{children:(0,t.jsx)(h.f,{text:iI,play:e})}),(0,t.jsx)(ii,{level:"h2",text:"What's in your welcome kit?",play:e})]})}),(0,t.jsx)(iU,{progress:n,variant:r,...tE,fadeIn:!0,withGlass:!0,children:e=>(0,t.jsxs)(t6,{children:[(0,t.jsx)(it,{children:(0,t.jsx)(h.f,{text:"Includes",play:e})}),(0,t.jsx)(ir,{children:tF.map(({marker:e,lead:i,tail:a})=>(0,t.jsxs)(il,{children:[(0,t.jsx)(id,{"aria-hidden":"true",children:e}),(0,t.jsxs)(ic,{children:[(0,t.jsx)("b",{children:i}),a]})]},e))})]})}),(0,t.jsx)(iU,{progress:n,variant:r,...tR,fadeIn:!0,withGlass:!0,children:e=>(0,t.jsxs)(t9,{children:[(0,t.jsx)(it,{children:(0,t.jsx)(h.f,{text:i$,play:e})}),(0,t.jsx)(ia,{level:"h2",text:"Take 2 capsules daily, anytime with or without food.",play:e}),(0,t.jsx)(io,{children:"If you are prone to digestive sensitivity, start with 1 capsule for the first 3 days. When ready, progress to the full dose of 2 capsules per day."})]})}),(0,t.jsx)(iU,{progress:n,variant:r,...tz,children:e=>(0,t.jsx)(ip,{level:"h2",text:"Feel the\ndifference",play:e})}),(0,t.jsx)(iU,{progress:n,variant:r,...tT,children:e=>(0,t.jsx)(ih,{level:"p",text:"of a\nhealthy\ngut.",play:e})}),(0,t.jsx)(iU,{progress:n,variant:r,...tL,fadeIn:!0,children:e=>(0,t.jsxs)(ie,{children:[(0,t.jsx)(it,{children:(0,t.jsx)(h.f,{text:"Gut Science",play:e})}),(0,t.jsx)(ia,{level:"h2",text:iN,play:e}),(0,t.jsx)(io,{children:"24 scientifically studied strains work to replenish beneficial bacteria and transform your microbiome."})]})}),(0,t.jsxs)(iS,{progress:n,variant:r,...tP,children:[(0,t.jsx)(iv,{"aria-hidden":"true"}),(0,t.jsxs)(ib,{children:[(0,t.jsx)(iw,{children:"Fig. 01"}),(0,t.jsx)(ij,{children:"Beneficial Bacteria"})]}),c&&u&&(0,t.jsx)(i_,{lottieRef:m,animationData:c,loop:!0,autoplay:!a,onDOMLoaded:()=>{let e=m.current;a&&e&&e.goToAndStop((e.getDuration(!0)??1)-1,!0)}}),(0,t.jsxs)(ik,{children:["Lactobacillus crispatus",(0,t.jsx)("br",{}),"SD-LCR01-IT"]})]})]})]})},iE=[0,.25,.5,.75,1],iR=[0,1,2].map(e=>({enter:iE[e],exit:(iE[e+1]+iE[e+2])/2})),iz=e=>iR.map(({enter:t,exit:i})=>e>=t&&e<i);var iT=e.i(490948);let iL=u.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-ab9360f3-0"})`
  position: absolute;
  inset: 0;
  width: 100vw;
  height: 100vh;
  height: 100lvh;
  overflow: hidden;
  background: var(--fill-primary);
`,iP=u.U.div.withConfig({displayName:"styles__VideoFill",componentId:"sc-ab9360f3-1"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
  }
`,iB=({playbackId:e,mobilePlaybackId:i,isMobile:a=!1,paused:n=!1,playerProps:s,...o})=>{let r=a&&i?i:e;return(0,t.jsx)(iL,{...o,children:(0,t.jsx)(iP,{children:(0,t.jsx)(p.U,{playbackId:r,autoPlay:!0,muted:!0,loop:!0,paused:n,...s},r)})})},iA=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-bbd5d25a-0"})`
  position: relative;
  height: 400vh;
  background: var(--fill-primary);
`,iF=u.U.div.withConfig({displayName:"styles__Stage",componentId:"sc-bbd5d25a-1"})`
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;
  width: 100%;
  overflow: hidden;
`,iY=(0,u.U)(iB).withConfig({displayName:"styles__VideoLayer",componentId:"sc-bbd5d25a-2"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
`,iq=u.U.div.withConfig({displayName:"styles__Scrim",componentId:"sc-bbd5d25a-3"})`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background-color: var(--scrim-dark-20);
  background-image: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.4) 6%,
    rgba(0, 0, 0, 0) 50%,
    rgba(0, 0, 0, 0.4) 94%
  );
`,iD=u.U.div.withConfig({displayName:"styles__ProgressiveBlur",componentId:"sc-bbd5d25a-4"})`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 54%;
  z-index: 2;
  pointer-events: none;
`,iH=u.U.div.withConfig({displayName:"styles__BlurLayer",componentId:"sc-bbd5d25a-5"})`
  position: absolute;
  inset: 0;
  backdrop-filter: blur(${({$blur:e})=>e});
  -webkit-backdrop-filter: blur(${({$blur:e})=>e});
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black ${({$maskStart:e})=>e}
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black ${({$maskStart:e})=>e}
  );
`,iW=(0,u.U)(f.f.div).withConfig({displayName:"styles__HeadlineBlock",componentId:"sc-bbd5d25a-6"})`
  position: absolute;
  top: 50%;
  left: var(--spacing-40);
  right: var(--spacing-40);
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  will-change: opacity, transform;

  @media ${Y.o} {
    left: var(--spacing-80);
    right: auto;
    /* Figma box is 600px, but web font metrics run ~6px wider — the extra
       room keeps "From day one, DS-01®" on the first line as designed. */
    width: 620px;
  }
`,iO=(0,u.U)(eL).withConfig({displayName:"styles__Headline",componentId:"sc-bbd5d25a-7"})`
  ${y.o}
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.g}
  }
`,iV=(0,u.U)(f.f.div).withConfig({displayName:"styles__CardSlot",componentId:"sc-bbd5d25a-8"})`
  position: absolute;
  top: 50%;
  left: var(--spacing-32);
  right: var(--spacing-32);
  z-index: 3;
  display: flex;
  justify-content: flex-start;
  will-change: transform;

  @media ${Y.o} {
    left: var(--spacing-80);
    right: auto;
  }
`,iG=(0,u.U)(tX.U).withConfig({displayName:"styles__Card",componentId:"sc-bbd5d25a-9"})`
  width: 100%;
  border-radius: var(--radius-md);
  overflow: hidden;

  @media ${Y.o} {
    width: 480px;
    height: 480px;
  }
`,iQ=u.U.div.withConfig({displayName:"styles__CardSurface",componentId:"sc-bbd5d25a-10"})`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--spacing-40);
  border-radius: var(--radius-md);
  background: var(--scrim-glass-light-10);
  border: 1px solid var(--outline-light-20);

  @media ${Y.o} {
    justify-content: center;
    align-items: center;
    padding: 0 var(--spacing-40);
  }
`,iX=u.U.p.withConfig({displayName:"styles__CardCopy",componentId:"sc-bbd5d25a-11"})`
  ${y.L}
  margin: 0;
  color: var(--text-inverse-primary);

  /* The app's global strong rule sets its own size/color — reset to the
     card's own type and only lift the weight to Seed Sans Medium. */
  strong {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    font-weight: ${y.p.fontWeight};
    font-style: normal;
  }

  @media ${Y.o} {
    ${y.S}
    width: 400px;
    text-align: left;
  }
`,iZ=u.U.span.withConfig({displayName:"styles__Counter",componentId:"sc-bbd5d25a-12"})`
  ${y.t}
  text-transform: uppercase;
  color: var(--text-inverse-primary);
  margin-top: var(--spacing-24);

  @media ${Y.o} {
    position: absolute;
    bottom: var(--spacing-40);
    left: var(--spacing-40);
    margin-top: 0;
  }
`,iJ=["From day one,",{key:"ds-01",node:(0,t.jsxs)(eD.n,{children:["DS-01",(0,t.jsx)(eD.A,{children:"®"})]})},"begins working with your body."],iK=({playbackId:e,mobilePlaybackId:i})=>{let a=(0,q.f)(959),{isPaused:n}=J(),{rootRef:o,headlineTransform:r,cardTransforms:d,cardRevealed:c}=(e=>{let t=(0,s.useRef)(null),i=eg(),[a,n]=(0,s.useState)(()=>iz(0)),[o,r]=(0,s.useState)(0);(0,s.useEffect)(()=>{let e=()=>r(window.innerHeight);return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);let d=o||900,{scrollYProgress:c}=(0,W.f)({target:t,offset:["start start","end end"]});(0,l.f)(c,"change",e=>{let t=iz(e);n(e=>e.every((e,i)=>e===t[i])?e:t)});let p=a.map(e=>i&&e),h=(0,es.f)(c,[0,.25],[0,-(.5*d+160)]),m=en`translateY(calc(-50% + ${h}px))`,u=(0,s.useMemo)(()=>{let t=.5*d,i=e?t+360:t+300+116,a=e?-(t+360):-(t+160+116),n=(e,t)=>iE.map((i,n)=>n<e?t:n===e?0:a);return[n(1,e?t+360:t+300),n(2,i),n(3,i)]},[d,e]),f=(0,es.f)(c,iE,u[0]),g=(0,es.f)(c,iE,u[1]),y=(0,es.f)(c,iE,u[2]);return{rootRef:t,headlineTransform:m,cardTransforms:[en`translateY(calc(-50% + ${f}px))`,en`translateY(calc(-50% + ${g}px))`,en`translateY(calc(-50% + ${y}px))`],cardRevealed:p}})(a),p=eg();return(0,t.jsx)(iA,{ref:o,children:(0,t.jsxs)(iF,{children:[(0,t.jsx)(iY,{playbackId:e,mobilePlaybackId:i,isMobile:a,paused:n}),(0,t.jsx)(iq,{}),(0,t.jsxs)(iD,{children:[(0,t.jsx)(iH,{$blur:"2px",$maskStart:"40%"}),(0,t.jsx)(iH,{$blur:"6px",$maskStart:"65%"}),(0,t.jsx)(iH,{$blur:"12px",$maskStart:"85%"})]}),(0,t.jsxs)(iW,{style:{transform:r},children:[(0,t.jsx)(iT.f,{text:"Gut Science",play:p,light:!0}),(0,t.jsx)(iO,{level:"h2",text:iJ,play:p})]}),(0,t.jsx)(iV,{style:{transform:d[0]},children:(0,t.jsx)(iG,{glass:y.W,revealed:c[0],children:(0,t.jsxs)(iQ,{children:[(0,t.jsxs)(iX,{children:[(0,t.jsx)("strong",{children:"Billions of live bacteria"})," are delivered daily, designed to survive and thrive."]}),(0,t.jsx)(iZ,{children:"1 / 3"})]})})}),(0,t.jsx)(iV,{style:{transform:d[1]},children:(0,t.jsx)(iG,{glass:y.W,revealed:c[1],children:(0,t.jsxs)(iQ,{children:[(0,t.jsxs)(iX,{children:["Unlike other probiotics,"," ",(0,t.jsxs)("strong",{children:[(0,t.jsxs)(eD.n,{children:["DS-01",(0,t.jsx)(eD.A,{children:"®"})]})," ","is engineered to survive"]})," ","the journey through stomach acid and reach your colon alive.",(0,t.jsx)(eD.A,{children:"*"})]}),(0,t.jsx)(iZ,{children:"2 / 3"})]})})}),(0,t.jsx)(iV,{style:{transform:d[2]},children:(0,t.jsx)(iG,{glass:y.W,revealed:c[2],children:(0,t.jsxs)(iQ,{children:[(0,t.jsxs)(iX,{children:[(0,t.jsx)("strong",{children:"Strengthening your gut microbiome each day."}),(0,t.jsx)(eD.A,{children:"°"})]}),(0,t.jsx)(iZ,{children:"3 / 3"})]})})})]})})};var i0=e.i(114168),i1=e.i(834014),i2=e.i(478767);let i5=()=>window.innerWidth,i8=1.6,i4=2e3,i3=[.65,0,.35,1],i7=(e,t=i4,i=1e3*i8)=>{let a=(0,d.f)(),n=(0,s.useRef)(null),[o,r]=(0,s.useState)(!1),[l,c]=(0,s.useState)(!1);return(0,s.useEffect)(()=>{if(!e){null!==n.current&&Date.now()-n.current<t&&(n.current=null);return}if(a){r(!0),c(!0);return}n.current??=Date.now();let s=Date.now()-n.current,o=e=>Math.max(0,e-s),l=setTimeout(()=>r(!0),o(t)),d=setTimeout(()=>c(!0),o(t+i));return()=>{clearTimeout(l),clearTimeout(d)}},[e,t,i,a]),{play:o,settled:l}},i6=1,i9=(e,t=i6)=>{let[i,a]=(0,s.useState)(!1),[n,o]=(0,s.useState)(!1),[r,l]=(0,s.useState)(!1);return(0,s.useEffect)(()=>{let i=e.current;if(!i)return;let n=()=>{let e=i.getBoundingClientRect(),n=window.innerHeight;a(e.top<=2&&e.bottom>=n-2),o(e.top<=2&&e.bottom>0),e.top<=n*t&&l(!0)};return n(),window.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n,{passive:!0}),()=>{window.removeEventListener("scroll",n),window.removeEventListener("resize",n)}},[e,t]),{isPinned:i,isVisible:n,hasApproached:r}},ae=2e3,at=1.6,ai=({holdMs:e=ae,morphSeconds:t=at}={})=>{let i=(0,s.useRef)(null),a=eI(),{hasApproached:n}=i9(i,2),[o,l]=(0,s.useState)(!1),d=eg(),c=o&&d,{play:p,settled:h}=i7(c,e,1e3*t),m=(0,r.f)(0),u=(0,r.f)(0),f=(0,s.useRef)(1/0),g=(0,s.useRef)(!1);return(0,s.useEffect)(()=>{let e=i.current;if(!e)return;let t=!0,a=()=>{let i=-e.getBoundingClientRect().top;t&&(t=!1,i>0&&(f.current=0)),i>=0&&!g.current&&(g.current=!0,l(!0));let a=Math.min(Math.max(i,0),f.current);m.set(a);let n=window.innerHeight,s=Number.isFinite(f.current)?a:Math.ceil(a/n)*n;s!==u.get()&&u.set(s)};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a,{passive:!0}),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[m,u]),(0,s.useEffect)(()=>{if(!h)return;let e=m.get();f.current=0,m.set(0),u.set(0),e>0&&a(window.scrollY-e)},[h,m,u,a]),{trackRef:i,hasApproached:n,hasArrived:c,play:p,settled:h,morphDuration:t,hold:m,spacerHeight:u}},aa=4e3,an=(e,t=aa)=>{let i=(0,s.useRef)(null),[a,n]=(0,s.useState)(!1);return(0,s.useEffect)(()=>{if(!e||a)return;i.current??=Date.now();let s=setTimeout(()=>n(!0),Math.max(0,t-(Date.now()-i.current)));return()=>clearTimeout(s)},[e,t,a]),a};var as=e.i(186233),ao=e.i(869436);let ar=()=>{let{activeChapterId:e}=(0,H.w)();return(0,s.useCallback)((t,i={})=>{let a=e?`Journey Chapter ${e}`:"Journey";(0,ao.t)(t,a,i)},[e])},al=e=>{let{mutate:t}=(0,as.S)(),i=ar();return()=>{i("Learn + Earn"),t(e)}};var ad=e.i(813108),ac=e.i(444578),ap=e.i(555789);let ah=e=>"light"===e||"glass-light"===e,am=e=>"glass-dark"===e||"glass-light"===e,au=(0,u.U)(f.f.div).withConfig({displayName:"styles__Wrapper",componentId:"sc-d5bb3e6a-0"})`
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  /* Size container so the entrance can place the asset with cqw at any width. */
  container-type: inline-size;
  border-radius: var(--radius-md);
  ${({$color:e})=>!am(e)&&`box-shadow: ${y.y.offsetX} ${y.y.offsetY} ${y.y.blur} ${y.y.spread} ${y.y.color};`}
  padding: var(--spacing-8) var(--spacing-16) var(--spacing-8) var(--spacing-8);
  gap: ${({$media:e})=>e?"var(--spacing-16)":"var(--spacing-4)"};
  width: 343px;
  min-width: 343px;
  background-color: ${({$color:e})=>"glass-dark"===e?"var(--scrim-glass-dark-35)":"glass-light"===e?"var(--scrim-glass-light-20)":"light"===e?"var(--fill-primary)":"var(--fill-brand)"};
  color: ${({$color:e})=>ah(e)?"var(--text-primary)":"var(--text-inverse-primary)"};
  ${({$color:e})=>am(e)&&`backdrop-filter: ${y.Y}; -webkit-backdrop-filter: ${y.Y};`}
`,af=(0,u.U)(f.f.div).withConfig({displayName:"styles__LeadingIconWrap",componentId:"sc-d5bb3e6a-1"})`
  display: flex;
  align-items: center;
  padding: var(--spacing-8);
  border-radius: var(--radius-full);
  flex-shrink: 0;
`,ag=u.U.div.withConfig({displayName:"styles__IconCircle",componentId:"sc-d5bb3e6a-2"})`
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--spacing-24);
  height: var(--spacing-24);
  border-radius: var(--radius-full);
  padding: var(--spacing-4);
  flex-shrink: 0;
  background-color: ${({$color:e})=>ah(e)?"var(--fill-brand)":"var(--fill-primary)"};

  svg {
    fill: currentColor;
    color: ${({$color:e})=>ah(e)?"var(--fill-primary)":"var(--fill-brand)"};
  }
`,ay=(0,u.U)(f.f.div).withConfig({displayName:"styles__TextWrap",componentId:"sc-d5bb3e6a-3"})`
  flex: 1;
  min-width: 0;
  /* 5px bottom is Figma-spec optical alignment; no spacing token maps to this value */
  padding: var(--spacing-4) 0 5px;
`,ax=u.U.p.withConfig({displayName:"styles__ToastHeadline",componentId:"sc-d5bb3e6a-4"})`
  ${y.w}
  color: ${({$color:e})=>ah(e)?"var(--text-primary)":"var(--text-inverse-primary)"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,av=u.U.p.withConfig({displayName:"styles__Message",componentId:"sc-d5bb3e6a-5"})`
  ${y._}
  color: ${({$color:e})=>ah(e)?"var(--text-primary)":"var(--text-inverse-primary)"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ab=(0,u.U)(f.f.div).withConfig({displayName:"styles__MediaWrap",componentId:"sc-d5bb3e6a-6"})`
  /* 75px is the Figma-spec fixed image size; no spacing token maps to this value */
  width: 75px;
  height: 75px;
  border-radius: var(--radius-sm);
  overflow: clip;
  flex-shrink: 0;
`,aw=(0,u.U)(f.f.div).withConfig({displayName:"styles__ContentWrap",componentId:"sc-d5bb3e6a-7"})`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`,aj=u.U.a.withConfig({displayName:"styles__LinkWrap",componentId:"sc-d5bb3e6a-8"})`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-16);
  color: inherit;
  text-decoration: none;
`,a_=u.U.span.withConfig({displayName:"styles__BadgePill",componentId:"sc-d5bb3e6a-9"})`
  ${y.u}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 0 var(--spacing-8) 1px;
  border-radius: var(--radius-full);
  background-color: var(--guidance-primary);
  color: var(--text-primary);
  width: fit-content;
  white-space: nowrap;
`,ak=u.U.div.withConfig({displayName:"styles__HeadlineGroup",componentId:"sc-d5bb3e6a-10"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  min-width: 0;
`,aC=({$color:e})=>ah(e)?"var(--text-primary)":"var(--text-inverse-primary)",aI=({$color:e})=>ah(e)?"var(--text-secondary)":"var(--text-inverse-secondary)",a$=u.U.p.withConfig({displayName:"styles__Title",componentId:"sc-d5bb3e6a-11"})`
  ${y.w}
  color: ${aC};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    color: ${aC};
  }
`,aN=u.U.p.withConfig({displayName:"styles__Subcopy",componentId:"sc-d5bb3e6a-12"})`
  ${y.N}
  color: ${aI};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    color: ${aI};
  }
`,aU=(0,u.U)(f.f.div).withConfig({displayName:"styles__TrailingActionIconWrap",componentId:"sc-d5bb3e6a-13"})`
  display: flex;
  align-items: flex-start;
  align-self: stretch;
  padding: var(--spacing-8) 0;
  flex-shrink: 0;
`,aS=(0,u.U)(f.f.div).withConfig({displayName:"styles__TrailingTextWrap",componentId:"sc-d5bb3e6a-14"})`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin-right: calc(-1 * var(--spacing-16));
`,aM=u.U.button.withConfig({displayName:"styles__CloseButton",componentId:"sc-d5bb3e6a-15"})`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: ${({$color:e})=>ah(e)?"var(--text-primary)":"var(--text-inverse-primary)"};

  svg {
    fill: currentColor;
    stroke: currentColor;
    color: currentColor;
  }

  &:hover {
    opacity: var(--hover);
  }
  &:active {
    opacity: var(--active);
  }
  &:focus-visible {
    opacity: var(--focused);
    outline: var(--stroke-default) solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }
`,aE=[0,0,.2,1],aR=[.4,0,.2,1],az=.4/.9,aT={duration:.4,ease:[.4,0,1,1]},aL=(e,t,i,a)=>`inset(${e}% ${t}px ${e}% calc(${i}% - ${a}px) round 16px)`,aP=e=>({hidden:{opacity:0,clipPath:aL(25,e/4,100,.75*e)},visible:{opacity:1,clipPath:[aL(25,e/4,100,.75*e),aL(0,0,100,e),aL(0,0,0,0)],transition:{opacity:{duration:.4,ease:aE},clipPath:{duration:.9,times:[0,az,1],ease:[aE,aR]}}},exiting:{opacity:0,x:18,transition:aT}}),aB={duration:.9,times:[0,az,1],ease:["linear",aR]},aA=e=>{let t=`calc(100cqw - ${e-24}px)`;return{hidden:{scale:.5,x:t},visible:{scale:1,x:[t,t,"calc(0cqw - 0px)"],transition:{scale:{duration:.4,ease:aE},x:aB}}}},aF=(e,t)=>{let i=`calc(100cqw - ${e-24+t}px)`;return{hidden:{clipPath:`inset(0 0 0 ${i})`},visible:{clipPath:[`inset(0 0 0 ${i})`,`inset(0 0 0 ${i})`,`inset(0 0 0 calc(0cqw - ${t}px))`],transition:{clipPath:aB}}}},aY=aP(91),aq=aP(56),aD=aA(91),aH=aA(56),aW=aF(91,16),aO=aF(56,4),aV={hidden:{x:18,opacity:0},visible:{x:0,opacity:1,transition:{delay:.5,duration:.5,ease:aE}}},aG=({type:e="text",color:i="dark",message:a,headline:n,actionLabel:s,onAction:o,imageSrc:r,imageAlt:l,badge:c,title:p,subcopy:h,href:u,onLinkClick:f,onClose:g,showLeadingAsset:y=!0,animate:x=!1,className:v})=>{let b=(0,d.f)(),w="media"===e,j=x&&!b,_=j?{variants:w?aY:aq,initial:"hidden",animate:"visible",exit:"exiting"}:{},k=j?{variants:w?aD:aH}:{},C=j?{variants:w?aW:aO}:{},I=j?{variants:aV}:{};if(w){let e=(0,t.jsxs)(t.Fragment,{children:[y&&(0,t.jsx)(ab,{...k,children:(0,t.jsx)(ap.f,{aspectRatio:"1:1",src:r,alt:l??""})}),(0,t.jsxs)(aw,{role:"status","aria-live":"polite",...C,children:[c&&(0,t.jsx)(a_,{children:c}),(0,t.jsxs)(ak,{children:[p&&(0,t.jsx)(a$,{$color:i,children:p}),h&&(0,t.jsx)(aN,{$color:i,children:h})]})]})]});return(0,t.jsxs)(au,{$color:i,$media:!0,className:v,..._,children:[u?(0,t.jsxs)(aj,{href:u,target:"_blank",rel:"noopener noreferrer",onClick:f,children:[e,(0,t.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):e,g&&(0,t.jsx)(aU,{...I,children:(0,t.jsx)(aM,{type:"button",$color:i,"aria-label":"Dismiss",onClick:g,children:(0,t.jsx)(m.f,{name:"close",size:"sm"})})})]})}return(0,t.jsxs)(au,{$color:i,$media:!1,className:v,..._,children:[y&&(0,t.jsx)(af,{...k,children:(0,t.jsx)(ag,{$color:i,children:(0,t.jsx)(m.f,{name:"checkmark",size:"sm"})})}),(0,t.jsx)(ay,{...C,children:(0,t.jsxs)("div",{role:"status","aria-live":"polite",children:[n&&(0,t.jsx)(ax,{$color:i,children:n}),(0,t.jsx)(av,{$color:i,children:a})]})}),s&&o&&(0,t.jsx)(aS,{...I,children:(0,t.jsx)(ac.f,{light:"light"!==i&&"glass-light"!==i,size:"sm",type:"button",onClick:o,children:s})})]})},aQ=u.U.div.withConfig({displayName:"styles__Stack",componentId:"sc-ac1a4e5f-0"})`
  display: grid;

  > * {
    grid-area: 1 / 1;
  }
`,aX=u.U.div.withConfig({displayName:"styles__Reserved",componentId:"sc-ac1a4e5f-1"})`
  visibility: hidden;
`,aZ=()=>{},aJ=({trigger:e,delayMs:i,reserveSpace:a=!1,onClose:n,...o})=>{let r=an(e,i),[l,d]=(0,s.useState)(!1);return(0,t.jsxs)(aQ,{children:[a&&(0,t.jsx)(aX,{"aria-hidden":!0,children:(0,t.jsx)(aG,{...o,onClose:aZ})}),(0,t.jsx)(ad.f,{children:r&&!l&&(0,t.jsx)(aG,{...o,animate:!0,onClose:()=>{d(!0),n?.()}})})]})},aK=1,a0=1,a1=0,a2=e=>Math.min(Math.max(e,0),1),a5=(0,u.U)(f.f.div).withConfig({displayName:"styles__Track",componentId:"sc-d48df419-0"})`
  position: relative;
  min-height: ${({$viewports:e})=>100*e}vh;
`,a8=u.Q`
  main.site-content {
    overflow: clip;
  }
`,a4=(0,u.U)(f.f.div).withConfig({displayName:"styles__Stage",componentId:"sc-d48df419-1"})`
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;
  z-index: 0;
  overflow: hidden;
  background: inherit;
  /* Hidden rather than unmounted, so media stays buffered across the chapter. A hard
     cut, not a fade — a fade would show this and the neighbouring section at once. */
  opacity: ${({$active:e})=>+!!e};
  visibility: ${({$active:e})=>e?"visible":"hidden"};
  pointer-events: ${({$active:e})=>e?"auto":"none"};
`,a3=(0,u.U)(f.f.div).withConfig({displayName:"styles__Rail",componentId:"sc-d48df419-2"})`
  display: flex;
  width: 100%;
  height: 100%;
  will-change: transform;
`,a7=u.U.div.withConfig({displayName:"styles__Panel",componentId:"sc-d48df419-3"})`
  position: relative;
  flex: 0 0 100%;
  height: 100%;
`,a6=({panelCount:e,ready:i,viewportsPerPanel:a,approachViewports:n,endHoldViewports:o,endHoldProgress:l,railProgress:d,onStateChange:c,children:p,className:h})=>{let{trackRef:m,trackViewports:u,hasApproached:f,isPinned:g,isVisible:y,isAtEnd:x,x:v,trackHeight:b}=(({panelCount:e,ready:t=!0,viewportsPerPanel:i=aK,approachViewports:a=a0,endHoldViewports:n=a1,endHoldProgress:o,railProgress:l})=>{let d=(0,s.useRef)(null),c=eI(),{isPinned:p,isVisible:h,hasApproached:m}=i9(d,a),[u,f]=(0,s.useState)(!1),g=(0,r.f)(0),y=en`${g}%`,x=(0,r.f)(0),v=(0,s.useRef)(1/0),b=(0,s.useRef)(0),w=(0,s.useRef)(()=>{});return(0,s.useEffect)(()=>{let t=d.current;if(!t)return;let a=!0,s=()=>{let s=window.innerHeight,r=-t.getBoundingClientRect().top;a&&(a=!1,r>0&&(v.current=0));let d=Math.min(Math.max(r,0),v.current);b.current=d;let c=Number.isFinite(v.current)?d:Math.ceil(d/s)*s,p=(e-1)*i*s,h=s+p+n*s+c;h!==x.get()&&x.set(h);let m=p>0?a2((r-d)/p):0;if(g.set(-m*(e-1)*100),l?.set(m),f(m>=.98),o){let e=n*s;o.set(e>0?a2((r-d-p)/e):0)}};return w.current=s,s(),window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s,{passive:!0}),()=>{window.removeEventListener("scroll",s),window.removeEventListener("resize",s)}},[e,i,n,o,l,g,x]),(0,s.useEffect)(()=>{if(!t)return;let e=Number.isFinite(v.current)?Math.min(v.current,b.current):b.current;v.current=0,e>0&&c(window.scrollY-e),w.current()},[t,c]),{trackRef:d,trackViewports:1+(e-1)*i+n,hasApproached:m,isPinned:p,isVisible:h,isAtEnd:u,x:y,trackHeight:x}})({panelCount:e,ready:i,viewportsPerPanel:a,approachViewports:n,endHoldViewports:o,endHoldProgress:l,railProgress:d});return(0,s.useEffect)(()=>{c?.({hasApproached:f,isPinned:g,isVisible:y,isAtEnd:x})},[f,g,y,x,c]),(0,t.jsxs)(a5,{ref:m,$viewports:u,style:{height:b},className:h,children:[(0,t.jsx)(a8,{}),(0,t.jsx)(a4,{$active:y,"aria-hidden":!y,children:(0,t.jsx)(a3,{style:{x:v},children:p})})]})},a9="ch-01-acclimation",ne="Acclimation",nt="Like new shoes, your new routine may need a few days to settle in.",ni="Close-up of a woman holding two DS-01 capsules beside her face.",na=()=>(0,t.jsxs)(eD.n,{children:["DS-01",(0,t.jsx)(eD.A,{children:"®"})]}),nn=()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(na,{})," will help you feel less bothered by bloating",(0,t.jsx)(eD.A,{children:"**°"})]}),ns=()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(na,{})," gets to work immediately—increasing beneficial bacteria and delivering over 30,000 microbial genes your body can't get from foods, yogurts, or kombuchas.",(0,t.jsx)(eD.A,{children:"°†"})]});var no=e.i(763700);let nr=(e,t,i)=>{let a=(0,d.f)(),n=2081+-780*i,s=(0,no.f)(e,{stiffness:n,damping:2*Math.sqrt(n),restDelta:1e-4}),o=(0,es.f)([e,s],([e,i])=>(e-i)*t),r=en`${o}px`;return a?{}:{translate:r}};var nl=e.i(487167);let nd=5e3,nc=e=>{let t=e.length/6,i=t=>e[6*t],a=t=>e[6*t+1],n=t=>e[6*t+2],s=t=>e[6*t+3],o=t=>e[6*t+4],r=t=>e[6*t+5],l=["M",i(0),a(0)];for(let e=0;e<t;e+=1){let d=(e+1)%t;l.push("C",i(e)+o(e),a(e)+r(e),i(d)+n(d),a(d)+s(d),i(d),a(d))}return l.push("Z"),l.join(" ")},np=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-be402fdc-0"})`
  --expressive-type-ink: var(--fill-bright);
  display: block;
  width: 100%;
  aspect-ratio: ${({$ratio:e})=>e};
`,nh=u.U.svg.withConfig({displayName:"styles__Canvas",componentId:"sc-be402fdc-1"})`
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
`,nm=u.U.rect.withConfig({displayName:"styles__Ink",componentId:"sc-be402fdc-2"})`
  fill: var(--expressive-type-ink);
`,nu={"ch-01-acclimation":{ratio:6.1879,load:()=>e.A(936718)}};var nf=e.i(433820);let ng=u.U.div.withConfig({displayName:"styles__CenterLayer",componentId:"sc-5f20df34-0"})`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`,ny=(0,u.U)(f.f.div).withConfig({displayName:"styles__MorphBox",componentId:"sc-5f20df34-1"})`
  position: relative;
  overflow: hidden;
  will-change: width, height;
`,nx=u.U.div.withConfig({displayName:"styles__MediaFill",componentId:"sc-5f20df34-2"})`
  position: absolute;
  inset: 0;

  mux-player,
  mux-video {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
    --media-object-position: ${({$objectPosition:e})=>e??"center"};
    --media-background-color: transparent;
  }
`,nv=(0,u.U)(c.default).withConfig({displayName:"styles__StyledImage",componentId:"sc-5f20df34-3"})`
  object-fit: cover;
  object-position: ${({$objectPosition:e})=>e??"center"};
`,nb=s.useLayoutEffect,nw=({progress:e,play:i=!1,duration:a,ease:n,playbackId:o,src:l,alt:c,objectPosition:p,loop:h=!0,paused:m=!1,cardWidth:u,cardHeight:f,children:g,className:y})=>{let x,[v,b]=(0,s.useState)(!1);(0,s.useEffect)(()=>b(!1),[o]);let[w,j]=(0,s.useState)(null);nb(()=>{let e=()=>j({width:window.innerWidth,height:window.innerHeight});return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);let _=w?.width??0,k=w?.height??0,C={width:x=Math.min(.75*Math.min(.72*k,620),_-48),height:x/.75},{boxStyle:I}=(({progress:e,play:t=!1,duration:i=i8,ease:a=i3,viewportWidth:n,viewportHeight:o,cardWidth:l,cardHeight:c,cardRadius:p})=>{let h=(0,d.f)(),m=(0,r.f)("number"==typeof e?e:e?.get()??0),u=null!=e&&"number"!=typeof e?e:m;(0,s.useEffect)(()=>{"number"==typeof e&&m.set(e)},[e,m]),(0,s.useEffect)(()=>{if(null!=e)return;let n=(0,K.f)(m,+!!t,{duration:i,ease:a});return()=>n.stop()},[t,e,i,a,m]);let f=(0,es.f)(u,[0,1],[n,l]),g=(0,es.f)(u,[0,1],[o,c]),y=(0,es.f)(u,[0,1],[0,p]);return{boxStyle:h?{width:l,height:c,borderRadius:p}:{width:f,height:g,borderRadius:y}}})({progress:e,play:i,duration:a,ease:n,viewportWidth:_,viewportHeight:k,cardWidth:u??C.width,cardHeight:f??C.height,cardRadius:16});if(!w)return null;let $=null!=o||null!=l;return(0,t.jsx)(ng,{className:y,"aria-hidden":!$||void 0,children:(0,t.jsxs)(ny,{style:I,children:[null!=o?(0,t.jsx)(nx,{$objectPosition:p,children:(0,t.jsx)(i1.f,{playbackId:o,paused:m||v,muted:!0,loop:h,onEnded:()=>b(!0),playsInline:!0,style:{width:"100%",height:"100%"}})}):null!=l?(0,t.jsx)(nv,{src:l,alt:c??"",fill:!0,sizes:"100vw",priority:!0,$objectPosition:p}):(0,t.jsx)(nf.f,{}),g]})})},nj=(e,t,i=`${e}px`)=>{let a=(t-e)/1120*100;return`clamp(${i}, calc(${a}vw + ${e-a/100*1440}px), ${t}px)`},n_=(0,u.U)(f.f.div).withConfig({displayName:"styles__Card",componentId:"sc-bc4a7f12-0"})`
  position: relative;
  width: ${250}px;
  max-width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--fill-brand);

  mux-player,
  mux-video {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
    --media-background-color: transparent;
  }

  @media ${Y.o} {
    position: absolute;
    top: 50%;
    left: 50%;
    width: ${nj(420,766)};
    height: ${nj(560,1020)};
    max-width: none;
    aspect-ratio: auto;
    transform: translate(-50%, -50%);
    background: none;
    will-change: transform;
  }
`,nk=(0,u.U)(tX.U).withConfig({displayName:"styles__CardReveal",componentId:"sc-bc4a7f12-1"})`
  width: 100%;
  height: 100%;
`,nC=(0,u.U)(f.f.div).withConfig({displayName:"styles__CopyLockup",componentId:"sc-bc4a7f12-2"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-24);
  width: 100%;

  @media ${Y.o} {
    align-items: stretch;
    width: auto;
    will-change: transform, opacity;
  }
`,nI=u.U.div.withConfig({displayName:"styles__IconRow",componentId:"sc-bc4a7f12-3"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-16);
`,n$=u.U.p.withConfig({displayName:"styles__CopyText",componentId:"sc-bc4a7f12-4"})`
  ${y.l}
  margin: 0;
  text-align: center;
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.L}
    text-align: left;
  }
`,nN=(0,u.U)(eL).withConfig({displayName:"styles__BeatHeadline",componentId:"sc-bc4a7f12-5"})`
  ${y.S}
  width: 100%;
  text-align: center;
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    width: auto;
    text-align: left;
  }
`,nU=(0,u.U)(nN).withConfig({displayName:"styles__WorkingHeadline",componentId:"sc-bc4a7f12-6"})`
  ${y.q}

  @media ${Y.o} {
    ${y.S}
  }
`,nS=u.U.p.withConfig({displayName:"styles__WorkingSubcopy",componentId:"sc-bc4a7f12-7"})`
  ${y.l}
  margin: var(--spacing-16) 0 0;
  text-align: center;
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.a}
    text-align: left;
  }
`,nM=(0,u.U)(({name:e,label:i,play:a=!0,paused:n=!1,loop:o=!0,holdMs:r,...l})=>{let[c,p]=(0,s.useState)(null),h=(0,s.useRef)([]),m=`expressive-type-${(0,s.useId)().replace(/:/g,"")}`;(0,s.useEffect)(()=>{let t=!1;return nu[e].load().then(e=>{t||(h.current=[],p(e.default))}),()=>{t=!0}},[e]),(({data:e,paths:t,play:i,paused:a=!1,loop:n=!0,holdMs:o=nd})=>{let r=(0,d.f)(),l=(0,s.useRef)(0),c=(0,s.useRef)(null),p=(0,s.useMemo)(()=>e?.tracks.map(t=>((e,t)=>{let i=new Int16Array(t),a=-1,n=0;for(let s=0;s<t;s+=1){for(;n<e.length&&e[n]===s;)a=e[n+1],n+=2;i[s]=a}return i})(t.keys,e.frames))??null,[e]),h=(0,s.useMemo)(()=>e?.tracks.map(e=>Array(e.shapes.length))??null,[e]),m=(0,s.useCallback)(i=>{if(!e||!p||!h)return;let a=t.current;if(a){c.current??=new Int16Array(e.tracks.length).fill(-2);for(let t=0;t<e.tracks.length;t+=1){let n=p[t][i];if(n===c.current[t])continue;c.current[t]=n;let s=a[t];if(s){if(n<0){s.removeAttribute("d");continue}h[t][n]??=nc(e.tracks[t].shapes[n]),s.setAttribute("d",h[t][n])}}}},[h,e,t,p]);(0,s.useEffect)(()=>{e&&(c.current=null,l.current=0,m(r?e.frames-1:0))},[e,m,r]),function(e){let t=(0,s.useRef)(0),{isStatic:i}=(0,s.useContext)(nl.f);(0,s.useEffect)(()=>{if(i)return;let a=({timestamp:i,delta:a})=>{t.current||(t.current=i),e(i-t.current,a)};return ee.y.update(a,!0),()=>(0,ee.Y)(a)},[e])}((t,s)=>{if(!e||r||!i||a)return;let d=1e3/e.fps,c=e.frames*d+o;l.current+=s,n&&(l.current%=c),m(Math.min(e.frames-1,Math.floor(l.current/d)))})})({data:c,paths:h,play:a,paused:n,loop:o,holdMs:r});let[u,f,g,y]=c?.viewBox??[0,0,0,0];return(0,t.jsx)(np,{$ratio:nu[e].ratio,role:"img","aria-label":i,...l,children:c&&(0,t.jsxs)(nh,{viewBox:c.viewBox.join(" "),"aria-hidden":!0,children:[(0,t.jsx)("defs",{children:(0,t.jsx)("mask",{id:m,maskUnits:"userSpaceOnUse",x:u-8,y:f-8,width:g+16,height:y+16,children:c.tracks.map((e,i)=>(0,t.jsx)("path",{ref:e=>{h.current[i]=e},fill:"s"===e.mode?"#000":"#fff"},i))})}),(0,t.jsx)(nm,{x:u-8,y:f-8,width:g+16,height:y+16,mask:`url(#${m})`})]})})}).withConfig({displayName:"styles__Lettering",componentId:"sc-bc4a7f12-8"})`
  width: 100%;

  @media ${Y.o} {
    width: 558px;
  }
`,nE=u.U.div.withConfig({displayName:"styles__SnackbarSlot",componentId:"sc-bc4a7f12-9"})`
  display: flex;
  justify-content: center;
  width: calc(100% + var(--spacing-32) * 2);
  margin: -50px calc(var(--spacing-32) * -1) 0;

  @media ${Y.o} {
    display: block;
    position: absolute;
    right: var(--spacing-16);
    bottom: 92px;
    z-index: 2;
    width: 343px;
    margin: 0;
    pointer-events: auto;
  }
`,nR=(0,u.U)(a6).withConfig({displayName:"styles__RailSection",componentId:"sc-bc4a7f12-10"})`
  background: var(--fill-brand);
`,nz=(0,u.U)(f.f.div).withConfig({displayName:"styles__MediaFlow",componentId:"sc-bc4a7f12-11"})`
  position: absolute;
  inset: 0;
  z-index: 0;
  will-change: transform;
`,nT=(0,u.U)(nw).withConfig({displayName:"styles__MediaLayer",componentId:"sc-bc4a7f12-12"})`
  position: absolute;
  inset: 0;
  z-index: 0;

  /* The capsules sit at the left of the 16:9 frame, so a centre crop drops them
     as the box narrows to 3:4. Anchored left of centre the card lands on the
     framing the phone's portrait source gives. */
  img {
    object-position: 15% center;
  }
`,nL=u.U.div.withConfig({displayName:"styles__BlendGroup",componentId:"sc-bc4a7f12-13"})`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  mix-blend-mode: screen;
`,nP=u.U.div.withConfig({displayName:"styles__Copy",componentId:"sc-bc4a7f12-14"})`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
`,nB=u.U.div.withConfig({displayName:"styles__HeadlineStack",componentId:"sc-bc4a7f12-15"})`
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);

  // Figma's Big Desktop frame shifts the whole lettering column +259px,
  // keeping each row's own step (Word/WordIndentTwo/LetteringStep) intact.
  padding-left: ${nj(0,259)};
`,nA=(0,u.U)(f.f.div).withConfig({displayName:"styles__WordRow",componentId:"sc-bc4a7f12-16"})`
  width: 100%;
  will-change: transform;

  & + & {
    margin-top: 120px;
  }
`,nF=(0,u.U)(eL).withConfig({displayName:"styles__Word",componentId:"sc-bc4a7f12-17"})`
  ${y.S}
  padding-left: var(--spacing-80);
  color: var(--text-inverse-primary);
`,nY=(0,u.U)(nF).withConfig({displayName:"styles__WordIndentTwo",componentId:"sc-bc4a7f12-18"})`
  padding-left: 160px;
`,nq=u.U.div.withConfig({displayName:"styles__LetteringStep",componentId:"sc-bc4a7f12-19"})`
  padding-left: 240px;
`,nD=(0,u.U)(f.f.div).withConfig({displayName:"styles__Headline",componentId:"sc-bc4a7f12-20"})`
  position: absolute;
  // Matches HeadlineStack's Big Desktop shift — same column as the lettering.
  left: ${nj(80,339,"var(--spacing-80)")};
  top: 50%;
  width: ${350}px;
  transform: translateY(-50%);
  will-change: transform;
`,nH=u.U.div.withConfig({displayName:"styles__CopyRail",componentId:"sc-bc4a7f12-21"})`
  position: absolute;
  // Figma's Big Desktop frame widens this gutter from 80px to 327px.
  right: ${nj(80,327,"var(--spacing-80)")};
  top: 50%;
  width: ${250}px;
  transform: translateY(-50%);
`,nW=u.U.section.withConfig({displayName:"styles__FlowRoot",componentId:"sc-bc4a7f12-22"})`
  background: var(--fill-brand);
`,nO=u.U.div.withConfig({displayName:"styles__OpeningTrack",componentId:"sc-bc4a7f12-23"})`
  position: relative;
`,nV=(0,u.U)(f.f.div).withConfig({displayName:"styles__OpeningStage",componentId:"sc-bc4a7f12-24"})`
  position: relative;
  height: 100dvh;
  overflow: hidden;
  background: var(--fill-brand);
  pointer-events: none;
  will-change: transform;
`,nG=(0,u.U)(f.f.div).withConfig({displayName:"styles__PinSpacer",componentId:"sc-bc4a7f12-25"})`
  overflow-anchor: none;
`,nQ=(0,u.U)(nw).withConfig({displayName:"styles__OpeningMedia",componentId:"sc-bc4a7f12-26"})`
  position: absolute;
  inset: 0;
  z-index: 0;
`,nX=u.U.div.withConfig({displayName:"styles__OpeningWords",componentId:"sc-bc4a7f12-27"})`
  position: absolute;
  inset: 0;
  z-index: 1;
`,nZ=(0,u.U)(eL).withConfig({displayName:"styles__AllWord",componentId:"sc-bc4a7f12-28"})`
  ${y.T}
  position: absolute;
  bottom: calc(50% + ${166.5}px + var(--spacing-40));
  left: var(--spacing-40);
  color: var(--text-inverse-primary);
`,nJ=(0,u.U)(eL).withConfig({displayName:"styles__AboutWord",componentId:"sc-bc4a7f12-29"})`
  ${y.T}
  position: absolute;
  top: calc(50% - ${166.5}px + 142px);
  right: var(--spacing-32);
  color: var(--text-inverse-primary);
`,nK=(0,u.U)(f.f.div).withConfig({displayName:"styles__OpeningLetteringSlot",componentId:"sc-bc4a7f12-30"})`
  position: absolute;
  top: calc(50% + ${166.5}px + var(--spacing-40));
  left: var(--spacing-32);
  right: var(--spacing-32);
`,n0=u.U.div.withConfig({displayName:"styles__Flow",componentId:"sc-bc4a7f12-31"})`
  display: flex;
  flex-direction: column;
  gap: ${"120px"};
  padding: 0 var(--spacing-32) ${"92px"};
`,n1=u.m`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`,n2=u.U.div.withConfig({displayName:"styles__Beat",componentId:"sc-bc4a7f12-32"})`
  ${n1}
  gap: var(--spacing-40);
`,n5=(0,u.U)(tX.U).withConfig({displayName:"styles__Reveal",componentId:"sc-bc4a7f12-33"})`
  ${n1}
`,n8=[.5,1,.89,1],n4=({playbackId:e,from:i,style:a})=>{let{isPaused:n}=J(),{ref:s,inView:o}=(0,i0.E)({threshold:.1});return(0,t.jsx)(n_,{ref:s,style:a,children:e&&(0,t.jsx)(nk,{from:i,delayStep:1,children:(0,t.jsx)(i1.f,{playbackId:e,paused:n||!o,muted:!0,loop:!0,playsInline:!0})})})},n3=({icons:e,children:i,copyRef:a,style:n})=>(0,t.jsxs)(nC,{style:n,children:[(0,t.jsx)(nI,{children:e.map(e=>(0,t.jsx)(i2.f,{name:e,size:"md",color:"light"},e))}),(0,t.jsx)(n$,{ref:a,children:i})]}),n7=()=>(0,t.jsx)(nN,{level:"p",text:"In just\n① week..."}),n6=()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(nU,{level:"p",text:"How do you know if your probiotic is working?"}),(0,t.jsx)(nS,{children:"Not everything announces itself. Some work happens quietly—at the microbial level. While it may take time to notice these changes, it doesn't take time for them to start."})]}),n9=({trigger:e,delayMs:i,reserveSpace:a})=>{let n=al("learn_to_earn_ch1_s3");return(0,t.jsx)(nE,{children:(0,t.jsx)(aJ,{trigger:e,delayMs:i,reserveSpace:a,type:"media",color:"glass-dark",imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,c_fill,w_225,h_225/v1784608837/member-experience/chapter1/learn-earn.png",badge:"+5 PTS",title:"Learn + Earn",subcopy:"5 Signs That Your Probiotics Are Actually Working",href:"/cultured/signs-probiotics-are-working-guide/",onLinkClick:n})})},se="105%",st={hasApproached:!1,isPinned:!1,isVisible:!1,isAtEnd:!1},si=({bloatingPlaybackId:e,workingPlaybackId:i})=>{let a,n=(0,d.f)(),{isPaused:o}=J(),[{hasApproached:l,isPinned:c,isVisible:p,isAtEnd:h},m]=(0,s.useState)(st),u=eg(),{play:f,settled:g}=i7(c&&u,600,800),y=an(f,450),x=an(f,520),v=an(f,340),b=(()=>{let[e,t]=(0,s.useState)(i5);return(0,s.useEffect)(()=>{let e=()=>t(i5());return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]),e})(),{width:w,height:j}={width:420+346*(a=Math.min(Math.max((b-1440)/1120,0),1)),height:560+460*a},_=(0,r.f)(0),k=2*b,C=nr(_,k,1),I=nr(_,k,.55),$=nr(_,k,.2),N=nr(_,k,.7),U=nr(_,k,.58),S=nr(_,k,.46),M=(e,t)=>n?{duration:0}:{delay:e,duration:t,ease:n8};return(0,t.jsxs)(nR,{panelCount:3,ready:g,endHoldViewports:1,railProgress:_,onStateChange:m,children:[(0,t.jsxs)(a7,{children:[l&&(0,t.jsx)(nz,{style:C,children:(0,t.jsx)(nT,{play:f,duration:.8,src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1788552094/member-experience/chapter1/ch-01-acclimation-opening-desktop.jpg",alt:ni,cardWidth:w,cardHeight:j,objectPosition:"left center"})}),(0,t.jsxs)(nL,{children:[(0,t.jsxs)(nB,{children:[(0,t.jsx)(nA,{style:N,initial:{x:se},animate:{x:f?"0%":se},transition:M(.2,.42),children:(0,t.jsx)(nF,{level:"p",text:"All",play:y})}),(0,t.jsx)(nA,{style:U,initial:{x:se},animate:{x:f?"0%":se},transition:M(.27,.42),children:(0,t.jsx)(nY,{level:"p",text:"about",play:x})}),(0,t.jsx)(nA,{style:S,initial:{x:se},animate:{x:f?"0%":se},transition:M(.34,.42),children:(0,t.jsx)(nq,{children:(0,t.jsx)(nM,{name:a9,label:ne,play:v,paused:o})})})]}),(0,t.jsx)(nH,{children:(0,t.jsxs)(nC,{style:$,initial:{x:se,opacity:0},animate:{x:f?"0%":se,opacity:+!!f},transition:M(.31,.38),children:[(0,t.jsx)(nI,{children:(0,t.jsx)(i2.f,{name:"2-week-relief",size:"md",color:"light"})}),(0,t.jsx)(n$,{children:nt})]})})]})]}),(0,t.jsxs)(a7,{children:[l&&(0,t.jsx)(n4,{playbackId:e,from:"right",style:C}),(0,t.jsxs)(nP,{children:[(0,t.jsx)(nD,{style:I,children:(0,t.jsx)(tX.U,{from:"right",children:(0,t.jsx)(n7,{})})}),(0,t.jsx)(nH,{children:(0,t.jsx)(tX.U,{from:"right",delayStep:2,children:(0,t.jsx)(n3,{icons:["bloating","gas"],style:$,children:(0,t.jsx)(nn,{})})})})]})]}),(0,t.jsxs)(a7,{children:[l&&(0,t.jsx)(n4,{playbackId:i,from:"right",style:C}),(0,t.jsxs)(nP,{children:[(0,t.jsx)(nD,{style:I,children:(0,t.jsx)(tX.U,{from:"right",children:(0,t.jsx)(n6,{})})}),(0,t.jsx)(nH,{children:(0,t.jsx)(tX.U,{from:"right",delayStep:2,children:(0,t.jsx)(n3,{icons:["regularity-clock"],style:$,children:(0,t.jsx)(ns,{})})})})]}),(0,t.jsx)(n9,{trigger:p&&h,delayMs:600})]})]})},sa=({bloatingPlaybackId:e,workingPlaybackId:i})=>{let{isPaused:a}=J(),{trackRef:n,hasApproached:s,play:o,settled:r,morphDuration:l,hold:d,spacerHeight:c}=ai({holdMs:600,morphSeconds:.8}),{ref:p,inView:h}=(0,i0.E)({threshold:0}),{ref:m,inView:u}=(0,i0.E)({threshold:.1,triggerOnce:!0}),f=an(r,70);return(0,t.jsxs)(nW,{children:[(0,t.jsxs)(nO,{ref:n,children:[(0,t.jsx)(nV,{ref:p,style:{y:d},children:s&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(nQ,{play:o,duration:l,src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1788552100/member-experience/chapter1/ch-01-acclimation-opening-mobile.jpg",alt:ni,cardWidth:250,cardHeight:333,objectPosition:"left center"}),(0,t.jsxs)(nX,{children:[(0,t.jsx)(nZ,{level:"p",text:"All",play:r}),(0,t.jsx)(nJ,{level:"p",text:"about",play:f}),(0,t.jsx)(nK,{initial:{opacity:0},animate:{opacity:+!!r},transition:{duration:.6,ease:n8},children:(0,t.jsx)(nM,{name:a9,label:ne,play:r,paused:a||!h})})]})]})}),(0,t.jsx)(nG,{style:{height:c}})]}),(0,t.jsxs)(n0,{children:[(0,t.jsx)(n5,{children:(0,t.jsx)(n3,{icons:["2-week-relief"],children:nt})}),(0,t.jsxs)(n2,{children:[(0,t.jsx)(n5,{children:(0,t.jsx)(n7,{})}),(0,t.jsx)(n4,{playbackId:e,from:"below"}),(0,t.jsx)(n5,{delayStep:2,children:(0,t.jsx)(n3,{icons:["bloating","gas"],children:(0,t.jsx)(nn,{})})})]}),(0,t.jsxs)(n2,{children:[(0,t.jsx)(n5,{children:(0,t.jsx)(n6,{})}),(0,t.jsx)(n4,{playbackId:i,from:"below"}),(0,t.jsx)(n5,{delayStep:2,children:(0,t.jsx)(n3,{icons:["regularity-clock"],copyRef:m,children:(0,t.jsx)(ns,{})})})]}),(0,t.jsx)(n9,{trigger:u,reserveSpace:!0})]})]})},sn=e=>(0,q.f)(Y.j)?(0,t.jsx)(sa,{...e}):(0,t.jsx)(si,{...e}),ss=u.U.div.withConfig({displayName:"styles__MediaLayer",componentId:"sc-4b009140-0"})`
  position: fixed;
  inset: 0;
`,so=(0,u.U)(c.default).withConfig({displayName:"styles__BackgroundImage",componentId:"sc-4b009140-1"})`
  object-fit: cover;
`,sr=u.U.div.withConfig({displayName:"styles__Scrim",componentId:"sc-4b009140-2"})`
  position: fixed;
  inset: 0;
  pointer-events: none;
  background: var(--scrim-dark-20);
`,sl=(0,u.U)(f.f.div).withConfig({displayName:"styles__GlassOverlay",componentId:"sc-4b009140-3"})`
  position: fixed;
  inset: 0;
  pointer-events: none;
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${y.Y};
  -webkit-backdrop-filter: ${y.Y};
`,sd=u.U.div.withConfig({displayName:"styles__MediaBlurClip",componentId:"sc-4b009140-4"})`
  position: fixed;
  inset: 0;
  overflow: hidden;
`,sc=(0,u.U)(f.f.div).withConfig({displayName:"styles__MediaBlurLayer",componentId:"sc-4b009140-5"})`
  position: absolute;
  inset: 0;
`,sp=(0,u.U)(f.f.div).withConfig({displayName:"styles__TintOverlay",componentId:"sc-4b009140-6"})`
  position: fixed;
  inset: 0;
  pointer-events: none;
  background: var(--scrim-glass-dark-35);
`,sh=({playbackId:e,mobilePlaybackId:i,isMobile:a=!1,posterSrc:n,isBlurred:s=!1,isPaused:o=!1,blurMode:r="video"})=>{let l={duration:.8*!(0,d.f)(),ease:"easeInOut"},c=null!=e?(0,t.jsx)(iB,{playbackId:e,mobilePlaybackId:i,isMobile:a,paused:o||s,"aria-hidden":!0}):null!=n?(0,t.jsx)(ss,{"aria-hidden":!0,children:(0,t.jsx)(so,{src:n,alt:"",fill:!0})}):null;return"video"===r?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(sd,{"aria-hidden":!0,children:(0,t.jsx)(sc,{initial:!1,animate:{filter:s?y.Y:"blur(0px)",scale:s?1.2:1},transition:l,children:c})}),(0,t.jsx)(sr,{"aria-hidden":!0}),(0,t.jsx)(sp,{"aria-hidden":!0,initial:!1,animate:{opacity:+!!s},transition:l})]}):(0,t.jsxs)(t.Fragment,{children:[c,(0,t.jsx)(sr,{"aria-hidden":!0}),(0,t.jsx)(sl,{"aria-hidden":!0,initial:!1,animate:{opacity:+!!s},transition:l})]})},sm=u.Q`
  .site-content {
    overflow: visible;
  }
`,su=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-b255ead1-0"})`
  position: relative;
  width: 100%;
`,sf=u.U.div.withConfig({displayName:"styles__Backdrop",componentId:"sc-b255ead1-1"})`
  position: absolute;
  inset: 0;
`,sg=u.U.div.withConfig({displayName:"styles__BackdropPin",componentId:"sc-b255ead1-2"})`
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;

  /* MediaBackdrop's layers are viewport-fixed by default, for consumers that
     pin them elsewhere. Re-anchor them to this frame. '&&' doubles specificity
     so it beats their own single-class rules. */
  && > * {
    position: absolute;
    width: 100%;
    height: 100%;
  }
`,sy=(0,s.createContext)(null),sx=()=>(0,s.useContext)(sy),sv=({playbackId:e,mobilePlaybackId:i,isMobile:a=!1,posterSrc:n,isPaused:o,blurMode:r,children:l})=>{let[d,c]=(0,s.useState)(!1),p=(0,s.useMemo)(()=>({setBlurred:c}),[]);return(0,t.jsx)(sy.Provider,{value:p,children:(0,t.jsxs)(su,{children:[(0,t.jsx)(sm,{}),(0,t.jsx)(sf,{children:(0,t.jsx)(sg,{children:(0,t.jsx)(sh,{playbackId:e,mobilePlaybackId:i,isMobile:a,posterSrc:n,isBlurred:d,isPaused:o,blurMode:r})})}),l]})})},sb=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-eadd2c59-0"})`
  position: relative;
  width: 100%;
`,sw=u.U.div.withConfig({displayName:"styles__ScrollTrack",componentId:"sc-eadd2c59-1"})`
  position: relative;
  width: 100%;
`,sj=(0,u.U)(f.f.div).withConfig({displayName:"styles__Statements",componentId:"sc-eadd2c59-2"})`
  position: relative;
`,s_=u.U.section.withConfig({displayName:"styles__Section",componentId:"sc-eadd2c59-3"})`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  /* lvh avoids a resize-triggered layout thrash as Safari's toolbar toggles on scroll; vh is the fallback */
  min-height: 100vh;
  min-height: 100lvh;
`,sk=(0,u.U)(eL).withConfig({displayName:"styles__StatementCascade",componentId:"sc-eadd2c59-4"})`
  ${y.S}
  position: relative;
  z-index: 1;
  padding: 0 var(--spacing-32);
  color: var(--text-inverse-primary);
  text-align: center;

  /* sup/sub skip the reset so trial marks keep their smaller, raised size. */
  *:not(sup):not(sub) {
    font: inherit;
    color: inherit;
  }

  sup,
  sub {
    color: inherit;
  }

  sup {
    vertical-align: -0.25em;
  }

  b,
  strong {
    font-weight: 500;
  }

  br {
    display: none;
  }

  @media ${Y.o} {
    ${y.g}
    max-width: 806px;

    br {
      display: inline;
    }
  }
`,sC=u.U.div.withConfig({displayName:"styles__BlurTrigger",componentId:"sc-eadd2c59-5"})`
  width: 100%;
  height: 1px;
`;u.U.div.withConfig({displayName:"styles__NavSlot",componentId:"sc-eadd2c59-6"})`
  position: fixed;
  z-index: 2;
  left: var(--spacing-24);
  right: var(--spacing-24);
  bottom: var(--spacing-24);
`;let sI=({statements:e,isMobile:i=!1,...a})=>{let n=(0,d.f)(),{triggerRef:r,blurred:l}=(({isMobile:e=!1}={})=>{let t=(0,s.useRef)(null),i=(0,o.f)(t,{margin:e?"0px 0px -60% 0px":"0px 0px -90% 0px"}),[a,n]=(0,s.useState)(!1);return(0,s.useEffect)(()=>{let e=t.current,a=null!=e&&e.getBoundingClientRect().top<=0;n(i||a)},[i]),{triggerRef:t,blurred:a}})({isMobile:i}),c=sx(),p=eg();return(0,s.useEffect)(()=>{c?.setBlurred(l)},[l,c]),(0,t.jsx)(sb,{...a,children:(0,t.jsxs)(sw,{children:[(0,t.jsx)(sj,{initial:!1,animate:{opacity:+!l},transition:{duration:.8*!n,ease:"easeInOut"},children:e.map((e,i)=>(0,t.jsx)(s_,{children:(0,t.jsx)(sk,{level:"p",text:e,play:p})},i))}),(0,t.jsx)(sC,{ref:r,"aria-hidden":!0})]})})};var s$=e.i(215417),sN=e.i(245682),sU=e.i(667758),sS=e.i(365023);let sM=(0,u.U)(sS.U).withConfig({displayName:"styles__CardWrapper",componentId:"sc-699c185a-0"})`
  align-items: center;

  @media ${Y.t} {
    width: 560px;
    max-height: 630px;
  }
`,sE=(0,u.U)(sS.a).withConfig({displayName:"styles__BodySection",componentId:"sc-699c185a-1"})`
  gap: var(--spacing-8);
`,sR=u.U.div.withConfig({displayName:"styles__ProductLockup",componentId:"sc-699c185a-2"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--spacing-8);
  flex-shrink: 0;
  white-space: nowrap;
`,sz=u.U.span.withConfig({displayName:"styles__ProductName",componentId:"sc-699c185a-3"})`
  ${y.l}
  color: var(--text-primary);
  word-break: break-word;
  white-space: normal;

  @media ${Y.t} {
    ${y.v}
  }
`,sT=u.U.div.withConfig({displayName:"styles__ActionsRow",componentId:"sc-699c185a-4"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
  width: 100%;
  padding-top: var(--spacing-16);

  @media ${Y.t} {
    flex-direction: row;
    align-items: flex-end;
  }
`,sL=u.U.div.withConfig({displayName:"styles__PricingColumn",componentId:"sc-699c185a-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  flex: 1 0 0;
`,sP=u.U.div.withConfig({displayName:"styles__PriceRow",componentId:"sc-699c185a-6"})`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  gap: var(--spacing-8);
`,sB=u.U.span.withConfig({displayName:"styles__CurrentPrice",componentId:"sc-699c185a-7"})`
  ${y.L}
  color: var(--text-primary);
`,sA=u.U.span.withConfig({displayName:"styles__OriginalPrice",componentId:"sc-699c185a-8"})`
  ${y.l}
  color: var(--text-secondary);
  text-decoration: line-through;
`,sF=({image:e,imageAlt:i="",skuLabel:a,productName:n,children:s,badgeCallout:o,currentPrice:r,originalPrice:l,buttonLabel:d,buttonHref:c,onButtonClick:p,className:h})=>(0,t.jsxs)(sM,{className:h,children:[(0,t.jsx)(sS.G,{children:(0,t.jsx)(sS.V,{src:e,alt:i})}),(0,t.jsxs)(sE,{children:[(0,t.jsxs)(sR,{children:[(0,t.jsx)(sU.f,{size:{base:"xxs",tablet:"xs"},children:a}),(0,t.jsx)(sz,{children:n})]}),s&&(0,t.jsx)(sS.q,{children:s}),(0,t.jsxs)(sT,{children:[(0,t.jsxs)(sL,{children:[o&&l&&(0,t.jsx)(sN.f,{color:"guidance-primary",size:"sm",children:o}),(0,t.jsxs)(sP,{children:[(0,t.jsx)(sB,{children:r}),l&&(0,t.jsx)(sA,{children:l})]})]}),(d||c)&&(0,t.jsx)(tr.f,{size:"md",href:c,onClick:p,children:d??"Learn More"})]})]})]});var sY=e.i(952953),sq=e.i(859050);let sD=u.q`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,sH=u.U.section.withConfig({displayName:"styles__Wrapper",componentId:"sc-a1ae8048-0"})`
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: var(--spacing-16) 0;
  animation: ${sD} 1s ease-in;

  @media ${Y.o} {
    padding: 130px 0;
    height: 900px;
    align-content: center;
  }

  ${({$pinned:e})=>e&&u.m`
      height: 100%;
      padding: 0;

      @media ${Y.o} {
        height: 100%;
        padding: 0;
      }
    `}
`;u.U.img.withConfig({displayName:"styles__BackgroundImage",componentId:"sc-a1ae8048-1"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;let sW=u.U.div.withConfig({displayName:"styles__GlassOverlay",componentId:"sc-a1ae8048-2"})`
  position: absolute;
  inset: 0;
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${y.Y};
  -webkit-backdrop-filter: ${y.Y};
`,sO=(0,u.U)(f.f.div).withConfig({displayName:"styles__Track",componentId:"sc-a1ae8048-3"})`
  width: max-content;
  height: 100%;
`,sV=(0,u.U)(f.f.div).withConfig({displayName:"styles__CardRow",componentId:"sc-a1ae8048-4"})`
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--spacing-40);
  width: max-content;
  height: 100%;
  padding: 0 var(--spacing-80);
`,sG=u.U.div.withConfig({displayName:"styles__MobileStack",componentId:"sc-a1ae8048-5"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-24);
  padding: var(--spacing-24) var(--spacing-16);
`,sQ=(0,u.U)(tX.U).withConfig({displayName:"styles__MobileStackItem",componentId:"sc-a1ae8048-6"})`
  width: 100%;
`,sX=u.U.div.withConfig({displayName:"styles__ChildrenDiv",componentId:"sc-a1ae8048-7"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);

  svg {
    flex-shrink: 0;
  }

  @media ${Y.w} {
    flex-direction: row;
    gap: var(--spacing-24);
  }
`,sZ=u.U.div.withConfig({displayName:"styles__CardItem",componentId:"sc-a1ae8048-8"})`
  flex-shrink: 0;
  scroll-snap-align: start;
  width: 100%;
  border-radius: var(--radius-xl);
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: scale(1.04);
    box-shadow: rgba(0, 0, 0, 0.05) 0px 8px 16px;
  }

  @media ${Y.w} {
    width: unset;
  }

  ${({$landscape:e})=>e&&u.m`
      /* Polaroid's landscape height (630px) is fixed regardless of size; forced to match the 560px row here. */
      @media ${Y.o} {
        > * {
          height: 560px !important;
        }
      }

      ${sY.g} {
        gap: var(--spacing-8);
      }
    `}
`,sJ=u.U.div.withConfig({displayName:"styles__MoreLabel",componentId:"sc-a1ae8048-9"})`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 100%;
  padding: var(--spacing-16) 0;

  @media ${Y.w} {
    width: 13px;
    height: 166px;
  }
`,sK=u.U.span.withConfig({displayName:"styles__MoreLabelText",componentId:"sc-a1ae8048-10"})`
  ${y.t}
  flex-shrink: 0;
  color: var(--text-inverse-primary);
  text-transform: uppercase;
  white-space: nowrap;

  @media ${Y.w} {
    transform: rotate(90deg);
  }
`;u.U.div.withConfig({displayName:"styles__InnerCircleCardWrapper",componentId:"sc-a1ae8048-11"})`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  scroll-snap-align: start;
  gap: var(--spacing-24);
  width: 100%;
  min-height: 560px;
  padding: var(--spacing-8) var(--spacing-8) var(--spacing-24);
  background-color: var(--fill-tertiary);
  border-radius: var(--radius-xl);

  @media ${Y.t} {
    width: 326px;
  }

  @media ${Y.o} {
    width: 565px;
    height: 560px;
  }
`,u.U.div.withConfig({displayName:"styles__InnerCircleMedia",componentId:"sc-a1ae8048-12"})`
  position: relative;
  flex: 1 0 0;
  min-height: 309px;
  width: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
`,u.U.img.withConfig({displayName:"styles__InnerCircleImage",componentId:"sc-a1ae8048-13"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,u.U.div.withConfig({displayName:"styles__InnerCircleContent",componentId:"sc-a1ae8048-14"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  width: 100%;
  padding: 0 var(--spacing-16);
`,u.U.p.withConfig({displayName:"styles__InnerCircleHeading",componentId:"sc-a1ae8048-15"})`
  ${y.v}
  margin: 0;
  width: 100%;
  color: var(--text-primary);
`,u.U.div.withConfig({displayName:"styles__BulletRow",componentId:"sc-a1ae8048-16"})`
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-24);
  width: 100%;
`,u.U.div.withConfig({displayName:"styles__BulletItem",componentId:"sc-a1ae8048-17"})`
  display: flex;
  flex: 1 0 0;
  align-items: flex-start;
  gap: var(--spacing-16);
  min-width: 0;
`,u.U.p.withConfig({displayName:"styles__BulletLabel",componentId:"sc-a1ae8048-18"})`
  ${y.N}
  margin: 0;
  flex: 1 0 0;
  min-width: 0;
  color: var(--text-primary);
`;let s0=u.U.div.withConfig({displayName:"styles__CardBody",componentId:"sc-a1ae8048-19"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  width: 100%;
`,s1=u.U.p.withConfig({displayName:"styles__IntroCopy",componentId:"sc-a1ae8048-20"})`
  margin: 0;
  color: var(--text-primary);
`,s2=u.U.fieldset.withConfig({displayName:"styles__PlanOptions",componentId:"sc-a1ae8048-21"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  width: 100%;
  margin: 0;
  padding: 0;
  border: none;
`,s5=u.U.div.withConfig({displayName:"styles__PlanOption",componentId:"sc-a1ae8048-22"})`
  background-color: var(--fill-primary);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;

  &:hover {
    background-color: var(--fill-secondary);
    border-color: var(--outline-neutral);

    /* Doubled selector outweighs Radio's own :has(input:disabled):hover rule,
       which paints over this at higher specificity than a single class match. */
    ${sq.z}${sq.z} {
      background: var(--fill-secondary);
    }
  }

  label {
    cursor: pointer;
  }

  ${sq.e} {
    padding-bottom: 0;
  }

  ${sq.D} {
    color: var(--text-primary);
    ${y._}

    @media ${Y.t} {
      ${y.w}
    }
  }

  ${sq.k} {
    ${y.m}
    color: var(--text-primary);
    white-space: pre-line;

    &::before {
      content: '';
      display: block;
      width: 100%;
      height: 1px;
      /* Trims ~2.4px of line-height leading below the heading glyph so the visual gap is exactly 16px. */
      margin-top: calc(var(--spacing-16) - 2.4px);
      margin-bottom: var(--spacing-16);
      background-color: var(--fill-neutral-medium);
    }
  }

  ${({$selected:e})=>e&&u.m`
      border-color: var(--outline-neutral);
    `}
`,s8=u.U.div.withConfig({displayName:"styles__ReferralSlotContainer",componentId:"sc-a1ae8048-23"})`
  display: flex;
  flex-direction: column;
  width: 100%;
`,s4=u.U.div.withConfig({displayName:"styles__ReferralSlot",componentId:"sc-a1ae8048-24"})`
  display: flex;
  flex-direction: row;
  padding: var(--spacing-16) 0;
  width: 100%;
  justify-content: space-between;
  border-top: 1px solid var(--outline-neutral);
  border-bottom: 1px solid var(--outline-neutral);
  align-items: center;

  &:first-of-type {
    border-bottom: none;
  }

  @media ${Y.t} {
    padding: var(--spacing-16);
  }
`,s3=u.U.div.withConfig({displayName:"styles__ReferralSlotLeftSide",componentId:"sc-a1ae8048-25"})`
  display: flex;
  flex-direction: column;
`,s7=u.U.div.withConfig({displayName:"styles__HeadingText",componentId:"sc-a1ae8048-26"})`
  ${y.w}
  color: var(--text-primary);
`,s6=u.U.div.withConfig({displayName:"styles__PointsText",componentId:"sc-a1ae8048-27"})`
  ${y.N}
  color: var(--text-primary);
`,s9=u.U.div.withConfig({displayName:"styles__ReferralSlotRightSide",componentId:"sc-a1ae8048-28"})`
  ${y.m}
  color: var(--text-secondary);
  display: flex;
  flex-direction: row;
`;var oe=e.i(605981),ot=e.i(690622);let oi=[{code:ot.L,heading:"6-Month Plan",secondaryText:"15% off ($90 annual savings)\n180-day supply billed and shipped every 6 months"},{code:ot.K,heading:"3-Month Plan",secondaryText:"10% off ($60 annual savings)\n90-day supply billed and shipped every 3 months"}],oa=[{code:"2-people",heading:"Refer 2 People",pointsText:"1,000 points",moneyText:"$50 off"},{code:"5-people",heading:"Refer 5 People",pointsText:"2,500 points",moneyText:"$125 off"}],on={type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1787681865/member-experience/chapter1/sustainable-refill.jpg",imageAlt:"Earth seen from space",playbackId:"3dRMunTdMgnYGbpFbB0141WuQyi01JRPfmvVTEt5C9moM",title:"The sustainable way to save.",landscape:!0,children:(0,t.jsx)(()=>{let[e,i]=(0,s.useState)(oi[0].code),a=ar();return(0,t.jsxs)(s0,{children:[(0,t.jsx)(s1,{children:"Spend less and get 3 or 6-month refills delivered through our Sustainable Refill Program. That's fewer shipments to track and a much happier Earth."}),(0,t.jsxs)(s2,{children:[(0,t.jsx)("legend",{className:"screenreader-only",children:"Refill plan"}),oi.map(a=>(0,t.jsx)(s5,{$selected:e===a.code,onClick:()=>i(a.code),children:(0,t.jsx)(oe.f,{value:a.code,checked:e===a.code,onChange:()=>i(a.code),heading:a.heading,secondaryText:a.secondaryText})},a.code))]}),(0,t.jsx)(tr.f,{href:`/account/subscriptions/srp-enroll?plan=${e}`,newWindow:!0,size:{base:"sm",desktop:"md"},onClick:()=>a("Enroll Now",{product_sku:e}),children:"Enroll Now"})]})},{}),size:{base:"small",tablet:"medium",desktop:"large"}},os={type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1787681865/member-experience/chapter1/sustainable-refill.jpg",imageAlt:"InnerCircle",playbackId:"pdKaLiSutJI01I4ED5ACmvBNsaG025WN8AyvwQ01GgDJXM",title:"Give $25, get $25.",landscape:!0,children:(0,t.jsx)(()=>{let e=ar();return(0,t.jsxs)(s0,{children:[(0,t.jsx)(s1,{children:"Earn points towards discounts and rewards every time you refer friends and family to Seed."}),(0,t.jsxs)(s8,{children:[(0,t.jsx)("legend",{className:"screenreader-only",children:"Referral options"}),oa.map(e=>(0,t.jsxs)(s4,{children:[(0,t.jsxs)(s3,{children:[(0,t.jsx)(s7,{children:e.heading}),(0,t.jsx)(s6,{children:e.pointsText})]}),(0,t.jsx)(s9,{children:e.moneyText})]},e.code))]}),(0,t.jsx)(tr.f,{href:"/account/refer",newWindow:!0,size:{base:"sm",desktop:"md"},onClick:()=>e("Refer to Earn"),children:"Refer to Earn"})]})},{}),size:{base:"small",tablet:"medium",desktop:"large"}},oo=[{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,w_1200/v1784608842/member-experience/chapter1/whats-next-less-bloating.png",title:"Less bloating after meals",superscript:"°",brandIcon:"bloating",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,w_1200/v1784608838/member-experience/chapter1/whats-next-digestive-comfort.png",title:"Improved digestive comfort",superscript:"°",brandIcon:"digestive-health",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,w_1200/v1784608843/member-experience/chapter1/whats-next-more-poops.png",title:"More regular poops",superscript:"°",brandIcon:"regularity",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"text",title:"● There’s More to Seed"},on,{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,w_1200/v1784608840/member-experience/chapter1/whats-next-inner-circle.png",title:"It pays to be in the【InnerCircle】",children:[{text:"Points on every order and refill",icon:"purchase-refills"},{text:"Early access to new science and products",icon:"scicare"},{text:"Rewards designed for the long-term health",icon:"anniversary"}],buttonLabel:"Learn More",buttonHref:"/account/home",size:{base:"small",tablet:"medium",desktop:"large"}}],or=({child:e,index:i})=>(0,t.jsxs)("div",{style:{display:"flex",alignItems:"flex-start",gap:"var(--spacing-16)"},children:[e.icon&&(0,t.jsx)(i2.f,{name:e.icon,size:"sm"}),e.text]},i),ol=({card:e})=>{let i=ar();return"polaroid"===e.type?(0,t.jsx)(sZ,{$landscape:e.landscape,children:(0,t.jsx)(s$.f,{image:e.image,imageAlt:e.imageAlt??"",playbackId:e.playbackId,title:e.title,superscript:e.superscript,brandIcon:e.brandIcon,buttonLabel:e.buttonLabel,buttonHref:e.buttonHref,onButtonClick:()=>{i(e.buttonLabel??"Learn More"),e.onButtonClick?.()},landscape:e.landscape,size:e.size,children:e.children&&(Array.isArray(e.children)?(0,t.jsx)(sX,{children:e.children.map((e,i)=>(0,t.jsx)(or,{child:e,index:i},i))}):e.children)})}):"text"===e.type?(0,t.jsx)(sJ,{"aria-hidden":"true",children:(0,t.jsx)(sK,{children:(0,t.jsx)(h.f,{text:e.title})})}):"product"===e.type?(0,t.jsx)(sZ,{$landscape:!0,children:(0,t.jsx)(sF,{image:e.image,skuLabel:e.skuLabel,productName:e.title,badgeCallout:e.badgeCallout,currentPrice:e.currentPrice,originalPrice:e.originalPrice,buttonLabel:e.buttonLabel,onButtonClick:e.onButtonClick,children:e.productCopy})}):null},od=e=>(0,t.jsx)(ol,{card:e},e.title),oc=({cards:e=oo,...i})=>(0,t.jsx)(sH,{...i,children:(0,t.jsx)(sG,{children:e.map(e=>(0,t.jsx)(sQ,{children:od(e)},e.title))})}),op=({cards:e=oo,glass:i=!0,scrollProgress:a,pinned:n=!1,...s})=>{let o=(0,d.f)(),l=(0,q.f)(Y.v),c=(0,r.f)(0),p=a??c,h=(0,es.f)(()=>Math.min(1,p.get()/.4)),m=(0,es.f)(()=>Math.max(0,(p.get()-.4)/.6)),u=(0,r.f)(1),f=a?h:u,g=(0,es.f)(()=>(1-f.get())*(200*!o)),y=(0,es.f)(()=>-m.get()),x=en`translateX(calc(${y} * (100% - 100vw)))`;return l?(0,t.jsx)(oc,{cards:e}):(0,t.jsxs)(sH,{$pinned:n,...s,children:[i&&(0,t.jsx)(sW,{}),(0,t.jsx)(sO,{style:{transform:x},children:(0,t.jsx)(sV,{style:{opacity:f,x:g},children:e.map(od)})})]})},oh=(e=!0)=>{let t=(0,s.useRef)(null),{scrollYProgress:i}=(0,W.f)(e?{target:t,offset:["start start","end end"]}:void 0);return{regionRef:t,scrollProgress:i}},om=u.U.div.withConfig({displayName:"styles__CarouselPinRegion",componentId:"sc-8c9e2f2d-0"})`
  @media ${Y.w} {
    position: relative;
    height: ${({$slots:e})=>`calc(${e} * 100dvh)`};
  }
`,ou=u.U.div.withConfig({displayName:"styles__CarouselPin",componentId:"sc-8c9e2f2d-1"})`
  @media ${Y.w} {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100lvh;
    overflow: hidden;
  }
`,of=["You're not just taking\na probiotic.","You're cultivating\na microbiome.","With continued use many people start to notice..."],og=({playbackId:e,mobilePlaybackId:i})=>{let a=(0,q.f)(Y.v),{isPaused:n}=J(),{regionRef:s,scrollProgress:o}=oh(!a);return(0,t.jsxs)(sv,{playbackId:e,mobilePlaybackId:i,isMobile:a,isPaused:n,children:[(0,t.jsx)(sI,{statements:of,isMobile:a}),(0,t.jsx)(om,{ref:s,$slots:4,children:(0,t.jsx)(ou,{children:(0,t.jsx)(op,{glass:!1,pinned:!0,scrollProgress:o})})})]})},oy=u.m`
  display: flex;
  align-items: center;
  width: 100%;
  padding: var(--spacing-8);
  text-decoration: none;
  cursor: pointer;
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.2s ease-in-out;

  &:hover {
    background-color: var(--scrim-glass-dark-08);
  }

  &:active {
    opacity: var(--active);
  }

  &:focus-visible {
    opacity: var(--focused);
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }
`,ox=u.m`
  &:hover,
  &:focus-visible {
    border-radius: var(--radius-md);
  }
`,ov=u.m`
  flex-shrink: 0;
  width: 74px;
  height: 74px;

  img {
    display: block;
    width: 100%;
    height: 100%;
  }
`;(0,u.U)(g.default).withConfig({displayName:"styles__LinkContainer",componentId:"sc-be3355a0-0"})`
  ${oy}
  gap: var(--spacing-16);
  overflow: hidden;
  ${ox}
`,u.U.div.withConfig({displayName:"styles__ThumbnailContain",componentId:"sc-be3355a0-1"})`
  ${ov}
  img {
    object-fit: contain;
  }
`;let ob=u.U.div.withConfig({displayName:"styles__Content",componentId:"sc-be3355a0-2"})`
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-8);
`,ow=u.U.div.withConfig({displayName:"styles__ListContent",componentId:"sc-be3355a0-3"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-4);
  width: 100%;
`,oj=u.U.div.withConfig({displayName:"styles__Row",componentId:"sc-be3355a0-4"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  width: 100%;
`,o_=u.U.span.withConfig({displayName:"styles__Title",componentId:"sc-be3355a0-5"})`
  ${y.w}
  && {
    color: var(--text-inverse-primary);
  }
`,ok=u.U.span.withConfig({displayName:"styles__Subcopy",componentId:"sc-be3355a0-6"})`
  ${y.N}
  && {
    color: var(--text-inverse-secondary);
  }
`,oC=(0,u.U)(g.default).withConfig({displayName:"LinkListItem__NavLinkContainer",componentId:"sc-211fea6a-0"})`
  ${oy}
  overflow: hidden;
  ${ox}
  --focus-color: var(--text-inverse-primary);
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-drag: none;
  -webkit-user-select: none;
  user-select: none;

  ${({$glass:e})=>e&&u.m`
      background: var(--scrim-glass-dark-35);
      backdrop-filter: ${y.Y};
      -webkit-backdrop-filter: ${y.Y};
      border-radius: var(--radius-md);
      transition: box-shadow 0.2s ease-in-out;

      /* Opacity states would wash the glass out over video, so press shows a state layer instead. */
      &:hover,
      &:active,
      &:focus-visible {
        background: var(--scrim-glass-dark-35);
        opacity: 1;
      }

      &:active {
        box-shadow: inset 0 0 0 100vmax var(--state-layer-dark-pressed);
      }
    `}

  ${({$isPrimary:e})=>e&&u.m`
      gap: var(--spacing-16);
    `}
`,oI=u.U.div.withConfig({displayName:"LinkListItem__ThumbnailRounded",componentId:"sc-211fea6a-1"})`
  ${ov}
  img {
    object-fit: cover;
    border-radius: var(--radius-sm);
  }
`,o$=(0,s.forwardRef)(({href:e,type:i="primary",title:a,imageSrc:n,imageAlt:s="",subcopy:o,badgeText:r,glass:l=!1,...d},p)=>{let h="primary"===i;return(0,t.jsxs)(oC,{ref:p,href:e,$isPrimary:h,$glass:l,draggable:!1,...d,children:[h&&null!=n&&(0,t.jsx)(oI,{children:(0,t.jsx)(c.default,{src:n,alt:s,width:74,height:74})}),(0,t.jsx)(ob,{children:h?(0,t.jsxs)(ow,{children:[(0,t.jsxs)(oj,{children:[(0,t.jsx)(o_,{children:a}),null!=r&&(0,t.jsx)(sN.f,{size:"sm",children:r})]}),null!=o&&(0,t.jsx)(ok,{children:o})]}):(0,t.jsx)(o_,{children:a})})]})});o$.displayName="LinkListItem";let oN=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-d5251d8d-0"})`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  /* Fallback fill when media is missing (Figma's asparagus-green has no token). */
  background-color: var(--fill-brand);
`,oU=u.U.div.withConfig({displayName:"styles__BackgroundSlot",componentId:"sc-d5251d8d-1"})`
  position: absolute;
  inset: 0;
  z-index: 0;

  > img,
  > video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,oS=u.U.p.withConfig({displayName:"styles__Lockup",componentId:"sc-d5251d8d-2"})`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  margin: 0;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e}px;
  gap: ${60}px;
`,oM={start:u.m`
    justify-content: flex-start;
  `,"end-inset":u.m`
    justify-content: flex-end;
    padding-right: var(--spacing-32);
  `,"start-inset":u.m`
    justify-content: flex-start;
    padding-left: ${23}px;
  `,end:u.m`
    justify-content: flex-end;
  `},oE=(0,u.U)(f.f.span).withConfig({displayName:"styles__Row",componentId:"sc-d5251d8d-3"})`
  display: flex;
  ${({$align:e})=>oM[e]}
  ${y.v}
  color: var(--text-inverse-primary);
  white-space: nowrap;
`,oR=u.U.span.withConfig({displayName:"styles__CircleRow",componentId:"sc-d5251d8d-4"})`
  display: flex;
  justify-content: center;
`,oz=(0,u.U)(f.f.span).withConfig({displayName:"styles__Circle",componentId:"sc-d5251d8d-5"})`
  display: block;
  width: ${30}px;
  height: ${30}px;
  background-color: var(--fill-primary);
  border-radius: var(--radius-full);
`,oT=["start","end-inset","start-inset","end"],oL=({lines:e,background:i,showIcon:a=!0,lockupWidth:n=196,animate:o,textRowVariants:r,circleVariants:l,lineDelay:c,children:p,...h})=>{let m=(0,d.f)(),u=r&&l&&void 0!==o&&!m?o?"visible":"hidden":void 0,f=Math.floor(e.length/2),g=a?(0,t.jsx)(oR,{"aria-hidden":!0,children:(0,t.jsx)(oz,{variants:l,initial:!!u&&"hidden",animate:u})}):null;return(0,t.jsxs)(oN,{...h,children:[i&&(0,t.jsx)(oU,{children:i}),(0,t.jsxs)(oS,{$width:n,children:[0===e.length&&g,e.map((e,i)=>(0,t.jsxs)(s.Fragment,{children:[i===f&&g,(0,t.jsx)(oE,{$align:oT[i%oT.length],variants:r,custom:c?.(i),initial:!!u&&"hidden",animate:u,children:e})," "]},`row-${i}`))]}),p]})},oP=[0,0,0,1],oB=[.16,.27,.42,.54],oA=e=>e<oB.length?oB[e]:oB[oB.length-1]+(e-oB.length+1)*.12,oF={visible:e=>({opacity:1,y:0,transition:{opacity:{duration:0,delay:e},y:{duration:.5,delay:e,ease:oP}}}),hidden:{opacity:0,y:23.2,transition:{duration:0}}},oY={visible:{scale:1,transition:{duration:.5,ease:oP}},hidden:{scale:0,transition:{duration:0}}},oq=u.U.section.withConfig({displayName:"styles__EnderRoot",componentId:"sc-37ea30f-0"})`
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100lvh;
  background-color: var(--fill-brand);
`,oD=u.U.div.withConfig({displayName:"styles__ScrimOverlay",componentId:"sc-37ea30f-1"})`
  background-color: var(--scrim-dark-20);
  position: absolute;
  height: 100%;
  width: 100%;
`,oH=(0,u.U)(iB).withConfig({displayName:"styles__PinnedVideo",componentId:"sc-37ea30f-2"})`
  && {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
`,oW=u.U.div.withConfig({displayName:"styles__BottomSlot",componentId:"sc-37ea30f-3"})`
  position: absolute;
  inset: auto 0 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  padding-bottom: max(var(--spacing-16), env(safe-area-inset-bottom));

  @media ${Y.o} {
    padding: var(--spacing-16);
    padding-bottom: var(--spacing-16);
    gap: var(--spacing-16);
  }
`,oO=u.U.div.withConfig({displayName:"styles__TimelineNavWrapper",componentId:"sc-37ea30f-4"})`
  padding: var(--spacing-16) var(--spacing-16) 0;

  @media ${Y.o} {
    padding: 0;
  }
`,oV=u.U.div.withConfig({displayName:"styles__SnackRow",componentId:"sc-37ea30f-5"})`
  display: flex;
  flex-direction: row;
  gap: var(--spacing-16);
  padding: var(--spacing-16) var(--spacing-16) 0;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  & > * {
    flex-shrink: 0;
    width: 80%;
  }

  @media ${Y.o} {
    overflow-x: visible;
    padding: 0;

    & > * {
      flex: 1;
      width: auto;
    }
  }
`,oG=(0,u.U)(f.f.div).withConfig({displayName:"styles__SnackRowMotion",componentId:"sc-37ea30f-6"})`
  overflow: hidden;
  border-radius: var(--radius-md) var(--radius-md) 0 0;

  @media ${Y.o} {
    border-radius: 0;
  }
`,oQ=[0,0,0,1],oX=[{href:"/account/refer",imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784905075/Media_Container.png",title:"Refer",subcopy:"Give $25 and get $25 for every referral."},{href:"/account/subscriptions",imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784916130/member-experience/chapter1/seed_image.png",title:"Subscription",subcopy:"View and manage your Seed routine."},{href:"https://help.seed.com/en-US",imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1788557129/member-experience/ender_cards/ender-card-faqs.png",title:"Questions?",subcopy:"We’re here to help. View our FAQs."}],oZ=({lines:e,playbackId:i,onInView:a,cards:n=oX,lockupWidth:o})=>{let{isPaused:r,togglePause:l}=J(),c=ar(),p=(0,d.f)(),h=eg(),[m,u]=(0,s.useState)(!1);(0,s.useEffect)(()=>{h&&u(!0)},[h]);let{ref:f,inView:g,entry:y}=(0,i0.E)({threshold:0,rootMargin:"0px 0px 100px 0px"});(0,s.useEffect)(()=>{let e=(y?.boundingClientRect.top??1)<=0;a(g||e)},[y,g,a]);let x=eI();return(0,t.jsx)(oq,{children:(0,t.jsxs)(oL,{lines:e,lockupWidth:o,animate:m,textRowVariants:oF,circleVariants:oY,lineDelay:oA,background:(0,t.jsx)(oH,{playbackId:i,paused:r}),children:[(0,t.jsx)(oD,{}),(0,t.jsxs)(oW,{ref:f,children:[(0,t.jsx)(oO,{inert:!g||void 0,children:(0,t.jsx)(ty,{progress:100,videoPaused:r,onToggleVideo:l,onMenuClick:()=>x(0),menuAriaLabel:"Back to landing"})}),(0,t.jsx)(oG,{initial:{height:0,opacity:0},animate:m?{height:"auto",opacity:1}:{height:0,opacity:0},transition:p?{duration:0}:{height:{delay:1.34,duration:.5,ease:oQ},opacity:{delay:1.34+.1,duration:.3,ease:oQ}},children:(0,t.jsx)(oV,{children:n.map(e=>(0,t.jsx)(o$,{glass:!0,...e,onClick:()=>c(e.title)},e.href))})})]})]})})};var oJ=e.i(673335),oK=e.i(983177);let o0=["Do you","know","how special","you are?"];var o1=e.i(435187),o2=e.i(833021);let o5=[.85,1],o8=[{iconName:"gut-barrier",copy:(0,t.jsxs)(t.Fragment,{children:["Your body has an essential, built-in process called"," ",(0,t.jsx)("strong",{children:"gut motility"})," that keeps waste moving through."]})},{iconName:"regularity",copy:(0,t.jsxs)(t.Fragment,{children:["When your gut microbiome is missing key beneficial bacteria, like"," ",(0,t.jsx)("em",{children:"Lactobacillus"})," and ",(0,t.jsx)("em",{children:"Bifidobacterium"}),", you can suffer from constipation and irregular poops."]})},{iconName:"feeds-the-microbiome",mobileIconName:"regularity-clock",copy:(0,t.jsxs)(t.Fragment,{children:["Right now, DS-01® is delivering a 17x increase in beneficial"," ",(0,t.jsx)("em",{children:"Lactobacillus"})," bacteria—supporting microbial diversity in your gut and making bathroom trips feel more comfortable.°"]})}],o4="Exponentially more benefits",o3=u.m`
  mux-player,
  mux-video {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
    --media-background-color: transparent;
  }
`,o7=(0,u.U)(nw).withConfig({displayName:"styles__OpeningMedia",componentId:"sc-2a1e25dd-0"})`
  position: absolute;
  inset: 0;
  z-index: 0;
`,o6=(0,u.U)(eL).withConfig({displayName:"styles__StatValue",componentId:"sc-2a1e25dd-1"})`
  ${y.g}
  color: var(--text-primary);
  font-feature-settings:
    'ss03' 1,
    'ss04' 1,
    'ss05' 1,
    'ss06' 1;
`,o9=(0,u.U)(eL).withConfig({displayName:"styles__StatLine",componentId:"sc-2a1e25dd-2"})`
  ${y.T}
  color: var(--text-primary);
`,re=u.U.sup.withConfig({displayName:"styles__StatSuffix",componentId:"sc-2a1e25dd-3"})`
  ${y.w}
  position: relative;
  top: -1.4em;
  vertical-align: baseline;
  line-height: 0;
  color: var(--text-primary);
`,rt=(0,u.U)(eL).withConfig({displayName:"styles__ClosingStatement",componentId:"sc-2a1e25dd-4"})`
  ${y.T}
  color: var(--text-primary);
`,ri=(0,u.U)(tX.U).withConfig({displayName:"styles__MediaReveal",componentId:"sc-2a1e25dd-5"})`
  width: 100%;
  height: 100%;
`,ra=u.U.p.withConfig({displayName:"styles__StepCopy",componentId:"sc-2a1e25dd-6"})`
  ${y.l}
  margin: 0;
  color: var(--text-primary);

  em {
    font-style: normal;
  }

  /* Figma bolds inline terms at Seed Sans Medium (the BodyLgBold bundle),
     not the browser's 700. */
  strong {
    ${y.r}
  }
`,rn=(0,u.U)(a6).withConfig({displayName:"styles__Section",componentId:"sc-2a1e25dd-7"})`
  background: var(--fill-tertiary);
`,rs=u.U.div.withConfig({displayName:"styles__IntroContent",componentId:"sc-2a1e25dd-8"})`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
`,ro=u.U.div.withConfig({displayName:"styles__StatBlock",componentId:"sc-2a1e25dd-9"})`
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% - 221px);
  transform: translateY(-50%);
`,rr=u.U.div.withConfig({displayName:"styles__StatIndent",componentId:"sc-2a1e25dd-10"})`
  padding-left: var(--spacing-80);
`,rl=u.U.div.withConfig({displayName:"styles__ClosingBlock",componentId:"sc-2a1e25dd-11"})`
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% + 184px);
`,rd=u.U.div.withConfig({displayName:"styles__ClosingRow",componentId:"sc-2a1e25dd-12"})`
  display: flex;
  justify-content: flex-end;
  padding-right: var(--spacing-80);
`,rc=(0,u.U)(rt).withConfig({displayName:"styles__DesktopClosing",componentId:"sc-2a1e25dd-13"})`
  width: ${308}px;
`,rp=(0,u.U)(f.f.div).withConfig({displayName:"styles__SceneGroup",componentId:"sc-2a1e25dd-14"})`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-40);
  padding: 0 var(--spacing-80);
  will-change: transform;

  /* The design's 144px card-to-copy gap once the viewport affords it. */
  @media ${Y.P} {
    gap: calc(var(--spacing-80) + var(--spacing-64));
  }
`,rh=u.U.div.withConfig({displayName:"styles__StepCard",componentId:"sc-2a1e25dd-15"})`
  position: relative;
  flex: 0 1 ${840}px;
  min-width: 0;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border-radius: var(--radius-md);

  ${o3}
`,rm=u.U.div.withConfig({displayName:"styles__StepColumn",componentId:"sc-2a1e25dd-16"})`
  position: relative;
  flex: 0 0 ${250}px;
  align-self: stretch;
`,ru=(0,u.U)(tX.U).withConfig({displayName:"styles__StepLockup",componentId:"sc-2a1e25dd-17"})`
  position: absolute;
  left: 0;
  top: 50%;
  translate: 0 -50%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
  width: ${250}px;
  pointer-events: none;
`,rf=u.U.div.withConfig({displayName:"styles__DesktopSnackbarSlot",componentId:"sc-2a1e25dd-18"})`
  position: absolute;
  right: var(--spacing-16);
  bottom: 92px;
  z-index: 2;
  width: 343px;
`,rg=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-2a1e25dd-19"})`
  background: var(--fill-tertiary);
`,ry=u.U.div.withConfig({displayName:"styles__OpeningTrack",componentId:"sc-2a1e25dd-20"})`
  position: relative;
`,rx=(0,u.U)(f.f.div).withConfig({displayName:"styles__OpeningStage",componentId:"sc-2a1e25dd-21"})`
  position: relative;
  height: 100dvh;
  overflow: hidden;
  background: var(--fill-tertiary);
  pointer-events: none;
  will-change: transform;
`,rv=(0,u.U)(f.f.div).withConfig({displayName:"styles__PinSpacer",componentId:"sc-2a1e25dd-22"})`
  overflow-anchor: none;
`,rb=u.U.div.withConfig({displayName:"styles__OpeningWords",componentId:"sc-2a1e25dd-23"})`
  position: absolute;
  inset: 0;
  z-index: 1;
`,rw=u.U.div.withConfig({displayName:"styles__StatHeadline",componentId:"sc-2a1e25dd-24"})`
  position: absolute;
  bottom: calc(50% + ${166.5}px + var(--spacing-40));
  left: var(--spacing-32);
`,rj=(0,u.U)(rt).withConfig({displayName:"styles__MobileClosing",componentId:"sc-2a1e25dd-25"})`
  position: absolute;
  top: calc(50% + ${166.5}px + var(--spacing-40));
  left: var(--spacing-32);
  right: var(--spacing-32);
`,r_=u.U.div.withConfig({displayName:"styles__Flow",componentId:"sc-2a1e25dd-26"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-40);
  padding: var(--spacing-40) var(--spacing-32) ${"92px"};
`,rk=u.U.div.withConfig({displayName:"styles__CopyBlock",componentId:"sc-2a1e25dd-27"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
`,rC=u.U.div.withConfig({displayName:"styles__MediaCard",componentId:"sc-2a1e25dd-28"})`
  position: relative;
  align-self: center;
  width: ${250}px;
  max-width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: var(--radius-md);

  ${o3}
`,rI=u.U.div.withConfig({displayName:"styles__MobileSnackbarSlot",componentId:"sc-2a1e25dd-29"})`
  display: flex;
  justify-content: center;
  width: calc(100% + var(--spacing-32) * 2);
  margin: 0 calc(var(--spacing-32) * -1);
`,r$=["the",{key:"bacteria",node:(0,t.jsxs)(t.Fragment,{children:["bacteria",(0,t.jsx)(re,{children:"Δ°"})]})}],rN=({play:e})=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o6,{level:"p",text:"↑17x",play:e}),(0,t.jsx)(o9,{level:"p",text:r$,play:e})]}),rU=({trigger:e,reserveSpace:i})=>{let a=al("learn_to_earn_ch2_s1");return(0,t.jsx)(aJ,{trigger:e,delayMs:0,reserveSpace:i,type:"media",color:"glass-dark",imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1787666347/chp-2-notif.png",badge:"+5 PTS",title:"Learn + Earn",subcopy:"What is a Microbiome?",href:"/cultured/microbiome-101/",onLinkClick:a})},rS=({playbackId:e,imageSrc:i,paused:a,variant:n})=>{let{ref:s,inView:o}=(0,i0.E)({threshold:.1});return(0,t.jsx)("mobile"===n?rC:rh,{ref:s,children:(0,t.jsx)(ri,{from:"mobile"===n?"below":"right",children:e?(0,t.jsx)(i1.f,{playbackId:e,paused:a||!o,muted:!0,loop:!0,playsInline:!0}):(0,t.jsx)(ap.f,{aspectRatio:"mobile"===n?"3:4":"3:2",src:i,alt:"Member resting in grass, illustrating the gut microbiome"})})})},rM=o8.length+1,rE={hasApproached:!1,isPinned:!1,isVisible:!1,isAtEnd:!1},rR=[.3,.7],rz=({playbackId:e,mediaPlaybackId:i,mediaImageSrc:a,paused:n,onFullBleedChange:o})=>{var c;let p,h,m,u=(0,d.f)(),[{hasApproached:f,isVisible:g,isPinned:y,isAtEnd:x},v]=(0,s.useState)(rE),b=ef(),w=eg(),[j,_]=(0,s.useState)(!1);(0,s.useEffect)(()=>{let e=()=>{window.scrollY<=window.innerHeight/2||(_(!0),window.removeEventListener("scroll",e))};return e(),window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)},[]);let{play:k,settled:C}=i7(y&&w&&j,600,800);(0,s.useEffect)(()=>{o?.(!k)},[o,k]);let I=(0,r.f)(0),[$,N]=(0,s.useState)(0),[U,S]=(0,s.useState)(!1);(0,l.f)(I,"change",e=>{let t=rR.filter(t=>e>=t).length;N(t),t>=1&&S(!0)});let{x:M,opacity:E}=(c=b?.outgoingProgress??null,p=(0,d.f)(),h=c??I,m=c?[0,100]:o5,{x:(0,es.f)(h,m,p?["0vw","0vw"]:["0vw","-110vw"]),opacity:(0,es.f)(h,m,p?[1,0]:[1,1])});return(0,t.jsxs)(rn,{panelCount:2,ready:C,endHoldViewports:rM,endHoldProgress:I,onStateChange:v,children:[(0,t.jsxs)(a7,{children:[f&&(0,t.jsx)(o7,{play:k,duration:.8,playbackId:e,paused:n,cardWidth:420,cardHeight:560,loop:!1}),(0,t.jsxs)(rs,{children:[(0,t.jsx)(ro,{children:(0,t.jsx)(rr,{children:(0,t.jsx)(rN,{play:C})})}),(0,t.jsx)(rl,{children:(0,t.jsx)(rd,{children:(0,t.jsx)(rc,{level:"p",text:o4,play:C})})})]})]}),(0,t.jsx)(a7,{children:(0,t.jsxs)(rp,{style:{x:M,opacity:E},children:[f&&(0,t.jsx)(rS,{variant:"desktop",playbackId:i,imageSrc:a,paused:n}),(0,t.jsx)(rm,{children:o8.map((e,i)=>{let a=$===i;return u&&!a?null:(0,t.jsxs)(ru,{from:"right",revealed:x&&a,children:[(0,t.jsx)(i2.f,{name:e.iconName,color:"dark"}),(0,t.jsx)(ra,{children:e.copy})]},e.iconName)})}),(0,t.jsx)(rf,{children:(0,t.jsx)(rU,{trigger:g&&U})})]})})]})},rT=({playbackId:e,mobilePlaybackId:i,mediaPlaybackId:a,mobileMediaPlaybackId:n,mediaImageSrc:o,paused:r,onFullBleedChange:l})=>{let{trackRef:d,hasApproached:c,hasArrived:p,play:h,settled:m,morphDuration:u,hold:f,spacerHeight:g}=ai({holdMs:600,morphSeconds:.8});(0,s.useEffect)(()=>{l?.(!h)},[l,h]);let{ref:y,inView:x}=(0,i0.E)({threshold:0}),{ref:v,inView:b}=(0,i0.E)({threshold:.5,triggerOnce:!0});return(0,t.jsxs)(rg,{children:[(0,t.jsxs)(ry,{ref:d,children:[(0,t.jsx)(rx,{ref:y,style:{y:f},children:c&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o7,{play:h,duration:u,playbackId:i??e,paused:r||!p||!x,cardWidth:250,cardHeight:333,loop:!1}),(0,t.jsxs)(rb,{children:[(0,t.jsx)(rw,{children:(0,t.jsx)(rN,{play:m})}),(0,t.jsx)(rj,{level:"p",text:o4,play:m})]})]})}),(0,t.jsx)(rv,{style:{height:g}})]}),(0,t.jsxs)(r_,{children:[o8.map((e,i)=>(0,t.jsx)(tX.U,{children:(0,t.jsxs)(rk,{ref:1===i?v:void 0,children:[(0,t.jsx)(i2.f,{name:e.mobileIconName??e.iconName,color:"dark",size:"sm"}),(0,t.jsx)(ra,{children:e.copy})]})},e.iconName)),(0,t.jsx)(rS,{variant:"mobile",playbackId:n??a,imageSrc:o,paused:r}),(0,t.jsx)(rI,{children:(0,t.jsx)(rU,{trigger:b,reserveSpace:!0})})]})]})},rL=({playbackId:e,mobilePlaybackId:i,mediaPlaybackId:a,mobileMediaPlaybackId:n,mediaImageSrc:o,onScrollProgress:l,paused:d})=>{let c=(0,q.f)(Y.j),p=(0,s.useRef)(null),{scrollYProgress:h}=(0,W.f)({target:p,offset:["start start","end end"]}),m=(0,r.f)(1),u=(0,es.f)([h,m],([e,t])=>t?1:e),f=(0,s.useCallback)(e=>m.set(+!!e),[m]);return(0,s.useEffect)(()=>{l?.(u)},[l,u]),(0,t.jsx)("div",{ref:p,children:c?(0,t.jsx)(rT,{playbackId:e,mobilePlaybackId:i,mediaPlaybackId:a,mobileMediaPlaybackId:n,mediaImageSrc:o,paused:d,onFullBleedChange:f}):(0,t.jsx)(rz,{playbackId:e,mediaPlaybackId:a,mediaImageSrc:o,paused:d,onFullBleedChange:f})})},rP=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-463e6b6d-0"})`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100lvh;
`,rB=u.U.div.withConfig({displayName:"styles__FixedBackdrop",componentId:"sc-463e6b6d-1"})`
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
`,rA=(0,u.U)(f.f.div).withConfig({displayName:"styles__WordsLayer",componentId:"sc-463e6b6d-2"})`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100vh;
  height: 100lvh;
  z-index: 1;
`,rF=u.U.div.withConfig({displayName:"styles__GradientOverlay",componentId:"sc-463e6b6d-3"})`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.3) 0%,
    rgba(0, 0, 0, 0.3) 37.322%,
    rgba(0, 0, 0, 0) 71.464%,
    rgba(0, 0, 0, 0.3) 83.96%,
    rgba(0, 0, 0, 0.3) 100%
  );
`,rY=(0,u.U)(eL).withConfig({displayName:"styles__WordBase",componentId:"sc-463e6b6d-4"})`
  ${y.T}
  position: absolute;
  z-index: 1;
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.g}
  }
`,rq=(0,u.U)(rY).withConfig({displayName:"styles__YoureWord",componentId:"sc-463e6b6d-5"})`
  top: 50%;
  left: 24px;
  transform: translateY(calc(-50% - 280px));

  @media ${Y.o} {
    left: 120px;
    transform: translateY(calc(-50% - 243px));
  }
`,rD=(0,u.U)(rY).withConfig({displayName:"styles__NotWord",componentId:"sc-463e6b6d-6"})`
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`,rH=(0,u.U)(rY).withConfig({displayName:"styles__AloneWord",componentId:"sc-463e6b6d-7"})`
  top: 50%;
  right: 24px;
  transform: translateY(calc(-50% + 280px));

  @media ${Y.o} {
    right: 120px;
    transform: translateY(calc(-50% + 243px));
  }
`,rW=({playerRef:e,paused:t=!1,delayMs:i=800,activateOn:a})=>{let n=(0,s.useRef)(null),[o,r]=(0,s.useState)(!1),[l,d]=(0,s.useState)(!1),[c,p]=(0,s.useState)(!0),h=(0,s.useRef)(!1);(0,s.useEffect)(()=>{if(o)return;let e=()=>{n.current&&n.current.getBoundingClientRect().top<=1&&r(!0)};return window.addEventListener("scroll",e,{passive:!0}),e(),()=>window.removeEventListener("scroll",e)},[o]),(0,s.useEffect)(()=>{let e=n.current;if(!e)return;let t=new IntersectionObserver(([e])=>p(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]);let m=o&&(a??!0);return(0,s.useEffect)(()=>{let a=e.current;if(a&&m){if(t||!c)return void a.pause();if(!h.current){let e=setTimeout(()=>{h.current=!0,d(!0),a.play()?.catch(()=>{})},i);return()=>clearTimeout(e)}a.play()?.catch(()=>{})}},[m,t,c,e,i]),{rootRef:n,videoPlaying:l}},rO=eS(3),rV=e=>{let t=an(e,rO),i=an(e,2*rO);return[e,e&&t,e&&i]},rG=()=>{var e;let i,a,n,s=ef(),o=(e=s?.outgoingProgress??null,i=(0,d.f)(),a=(0,r.f)(0),n=(0,es.f)(e??a,[0,100],["0%","-100%"]),i?{}:{y:n}),[l,p,h]=rV(eg());return(0,t.jsxs)(rP,{"aria-label":"You're not alone",children:[(0,t.jsxs)(rB,{"aria-hidden":!0,children:[(0,t.jsx)(c.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1786384474/member-experience/chapter2/chapter-2-youre-not-alone.png",alt:"",fill:!0,style:{objectFit:"cover"}}),(0,t.jsx)(rF,{"aria-hidden":!0})]}),(0,t.jsxs)(rA,{"aria-hidden":!0,style:o,children:[(0,t.jsx)(rq,{level:"p",text:"You’re",play:l}),(0,t.jsx)(rD,{level:"p",text:"not",play:p}),(0,t.jsx)(rH,{level:"p",text:"alone",play:h})]})]})},rQ=u.m`
  opacity: ${({$visible:e})=>+!!e};

  @media (prefers-reduced-motion: no-preference) {
    transition: opacity 0.3s ease;
  }
`,rX=u.U.img.withConfig({displayName:"styles__VideoThumbnail",componentId:"sc-5bbe5a75-0"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  z-index: 1;
  ${rQ}
`,rZ=u.m`
  font-size: clamp(16px, calc(13.029px + 0.762vw), 24px);
`,rJ=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-eee81c75-0"})`
  position: relative;
  background-color: var(--fill-brand);
  /* Full viewport at every breakpoint — on desktop the grid track height
     otherwise follows ContentPanel's text, which shrinks on wide viewports
     as lines get longer, letting a single scroll skip the whole section. */
  min-height: 100vh;
  min-height: 100dvh;
  z-index: 1;
`,rK=u.U.div.withConfig({displayName:"styles__Inner",componentId:"sc-eee81c75-1"})`
  position: relative;
  /* padding instead of margin on the child to avoid margin collapse */
  padding: 133px 0 80px;

  @media ${Y.o} {
    position: static;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
`,r0=u.U.div.withConfig({displayName:"styles__MobileEyebrowSlot",componentId:"sc-eee81c75-2"})`
  position: absolute;
  top: 80px;
  left: 32px;

  @media ${Y.o} {
    display: none;
  }
`,r1=u.U.div.withConfig({displayName:"styles__MediaPanel",componentId:"sc-eee81c75-3"})`
  position: relative;
  /* Mobile: inset card with rounded corners — margin not top-margin to avoid collapse */
  margin: 0 32px;
  height: 619px;
  overflow: hidden;
  border-radius: var(--radius-md);

  @media ${Y.o} {
    margin: 0;
    height: auto;
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100dvh;
  }
`,r2=(0,u.U)(tX.U).withConfig({displayName:"styles__MediaReveal",componentId:"sc-eee81c75-4"})`
  position: absolute;
  inset: 0;
`,r5=u.U.div.withConfig({displayName:"styles__MediaFill",componentId:"sc-eee81c75-5"})`
  position: absolute;
  inset: 0;
  background-color: ${({$placeholder:e})=>e?"var(--fill-neutral-dark)":"transparent"};

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
  }
`,r8=u.U.div.withConfig({displayName:"styles__AuthorCredit",componentId:"sc-eee81c75-6"})`
  position: absolute;
  top: 50%;
  left: 24px;
  right: 24px;
  transform: translateY(-50%);
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
  ${rQ}

  @media ${Y.o} {
    display: none;
  }
`,r4=u.U.p.withConfig({displayName:"styles__AuthorName",componentId:"sc-eee81c75-7"})`
  ${y.a}
  ${rZ}
  color: var(--text-inverse-primary);
  margin: 0;
  white-space: nowrap;

  @media ${Y.o} {
    ${y.v}
    ${rZ}
  }
`,r3=u.U.p.withConfig({displayName:"styles__AuthorMeta",componentId:"sc-eee81c75-8"})`
  ${y.a}
  ${rZ}
  color: var(--text-inverse-primary);
  margin: 0;
  text-align: right;
  white-space: nowrap;

  @media ${Y.o} {
    ${y.v}
    ${rZ}
  }
`,r7=u.U.div.withConfig({displayName:"styles__MediaGradient",componentId:"sc-eee81c75-9"})`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 60%,
    rgba(0, 0, 0, 0.5) 100%
  );
  pointer-events: none;
`,r6=u.U.div.withConfig({displayName:"styles__MobileVolumeSlot",componentId:"sc-eee81c75-10"})`
  position: absolute;
  top: 16px;
  right: 16px;

  @media ${Y.o} {
    display: none;
  }
`,r9=(0,u.U)(tX.U).withConfig({displayName:"styles__ContentPanel",componentId:"sc-eee81c75-11"})`
  display: none;

  @media ${Y.o} {
    display: flex;
    flex-direction: column;
    gap: 44px;
    padding: 120px 88px 200px 48px;
  }
`,le=u.U.div.withConfig({displayName:"styles__TopMeta",componentId:"sc-eee81c75-12"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-48);

  @media ${Y.o} {
    gap: 120px;
  }
`,lt=u.U.div.withConfig({displayName:"styles__AudioRow",componentId:"sc-eee81c75-13"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-16);
`,li=u.U.div.withConfig({displayName:"styles__SpeakerInfo",componentId:"sc-eee81c75-14"})`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,la=u.U.p.withConfig({displayName:"styles__SpeakerName",componentId:"sc-eee81c75-15"})`
  ${y.a}
  color: var(--text-inverse-primary);
  margin: 0;
  letter-spacing: -0.16px;
`,ln=u.U.p.withConfig({displayName:"styles__SpeakerMeta",componentId:"sc-eee81c75-16"})`
  ${y.t}
  color: var(--text-inverse-secondary);
  text-transform: uppercase;
  margin: 0;
`,ls=u.U.div.withConfig({displayName:"styles__QuoteBlock",componentId:"sc-eee81c75-17"})`
  display: none;

  @media ${Y.o} {
    display: flex;
    align-items: flex-start;
  }
`,lo=u.U.span.withConfig({displayName:"styles__OpenQuote",componentId:"sc-eee81c75-18"})`
  ${y.T}
  color: var(--text-inverse-primary);
  line-height: 1;
  flex-shrink: 0;

  @media ${Y.o} {
    ${y.g}
  }
`,lr=u.U.div.withConfig({displayName:"styles__QuoteParagraphs",componentId:"sc-eee81c75-19"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-40);
`,ll=(0,u.U)(f.f.p).withConfig({displayName:"styles__QuoteParagraph",componentId:"sc-eee81c75-20"})`
  ${y.T}
  color: var(--text-inverse-primary);
  margin: 0;
`,ld=u.U.span.withConfig({displayName:"styles__CaptionBlock",componentId:"sc-eee81c75-21"})`
  ${eD.M}
`,lc=(0,u.U)(f.f.span).withConfig({displayName:"styles__CharSpan",componentId:"sc-eee81c75-22"})`
  ${eD.M}
`,lp=u.U.div.withConfig({displayName:"styles__MobileCaptionSlot",componentId:"sc-eee81c75-23"})`
  position: absolute;
  bottom: 24px;
  left: 24px;
  right: 24px;
  z-index: 1;

  @media ${Y.o} {
    display: none;
  }
`,lh=(0,u.U)(f.f.p).withConfig({displayName:"styles__MobileCaption",componentId:"sc-eee81c75-24"})`
  color: var(--text-inverse-primary, #fcfcf7);
  text-align: center;
  font-family: var(--font-family-brand, 'Seed Sans');
  font-size: var(--font-size-400, 16px);
  font-style: normal;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.16px;
  margin: 0;

  /* Global span reset strips color — force inheritance */
  span {
    color: inherit;
    font: inherit;
  }
`,lm=new Set(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "]),lu="bxX2ApGkh9Fu9etDnwfsmOn4kKNtYKH8V6N7u1I02Afg",lf=(0,t.jsxs)(eD.n,{children:["DS-01",(0,t.jsx)(eD.A,{children:"®"})]}),lg=[{blocks:[{startTime:0,endTime:6,segments:[lf," makes me feel vibrant, alive, a breath of fresh air."]}]},{blocks:[{startTime:7,endTime:16,segments:["Sometimes I used to struggle with stomach tightening, where you just kind of like feel like a balloon and you're about to pop. Whenever you have that feeling, that's like all you can focus on."]}]},{blocks:[{startTime:16,endTime:20,segments:["Someone's talking to you and you're like, “Something ain't right in there.”"]}]},{blocks:[{startTime:20,endTime:22,segments:["But whenever I take ",lf,","]},{startTime:24,endTime:25,segments:[" we good."]}]},{blocks:[{startTime:26,endTime:33,segments:['Do this one thing every day. The more consistent you are, you will feel amazing and your gut will thank you for it."']}]},{blocks:[{startTime:33,endTime:35,segments:["•"]}]}],ly=lg.flatMap(e=>e.blocks),lx=ly.map(e=>e.startTime),lv=({entry:e,videoTime:i})=>{let a=(0,es.f)(i,[e.charTime,e.charTime+.15],[.3,1],{clamp:!0});return(0,t.jsx)(lc,{style:{opacity:a},children:e.node})},lb=({para:e,videoTime:i,blockRefs:a})=>(0,t.jsx)(ll,{children:e.blocks.map(e=>(0,t.jsx)(ld,{ref:t=>{a.current[ly.indexOf(e)]=t},children:(e=>{let t=e.segments.reduce((e,t)=>e+("string"==typeof t?Array.from(t).length:1),0),i=t>1?(e.endTime-e.startTime)/t:0,a=[],n=0;for(let[t,s]of e.segments.entries()){if("string"!=typeof s){a.push({key:`${t}`,charTime:e.startTime+n*i,node:s}),n++;continue}for(let[o,r]of Array.from(s).entries())a.push({key:`${t}-${o}`,charTime:e.startTime+n*i,node:r}),n++}return a})(e).map(e=>(0,t.jsx)(lv,{entry:e,videoTime:i},e.key))},e.startTime))}),lw=[{startTime:0,endTime:6,segments:[lf," makes me feel vibrant, alive, a breath of fresh air."]},{startTime:7,endTime:13.25,segments:["Sometimes I used to struggle with stomach tightening, where you just kind of like feel like a balloon and you're about to pop."]},{startTime:13.25,endTime:16,segments:["Whenever you have that feeling, that's like all you can focus on."]},{startTime:16,endTime:20,segments:["Someone's talking to you and you're like, \"Something ain't right in there.\""]},{startTime:20,endTime:25,segments:["But whenever I take ",lf,", we good."]},{startTime:26.15,endTime:28.75,segments:["Do this one thing every day."]},{startTime:27.25,endTime:33,segments:['The more consistent you are, you will feel amazing and your gut will thank you for it."']}],lj=({playbackId:e=lu,mobilePlaybackId:i,isMobile:a=!1,paused:n=!1,playerRef:o})=>{let c,h=ef(),u=h?.isVisible,f=a&&i?i:e,[g,y]=(0,s.useState)(!0),x=ar(),v=()=>{x(g?"Unmute Audio":"Mute Audio"),y(e=>!e)},b=(0,s.useRef)(null),w=o??b,j=(c=(0,r.f)(0),(0,s.useEffect)(()=>{let e,t=()=>{w.current&&c.set(w.current.currentTime),e=requestAnimationFrame(t)};return e=requestAnimationFrame(t),()=>cancelAnimationFrame(e)},[w,c]),c),{rootRef:_,videoPlaying:k}=rW({playerRef:w,paused:n,activateOn:h?.isVisible}),C=(0,s.useRef)([]);(({videoTime:e,sectionRef:t,blockRefs:i,blockStartTimes:a,enabled:n})=>{let o=(0,d.f)()??!1,r=(0,s.useRef)(-1/0),c=(0,s.useRef)(!1),p=(0,s.useRef)(null);(0,s.useEffect)(()=>{let e=()=>{r.current=performance.now(),c.current=!1},t=t=>{lm.has(t.key)&&e()};return window.addEventListener("wheel",e,{passive:!0}),window.addEventListener("touchmove",e,{passive:!0}),window.addEventListener("keydown",t),()=>{window.removeEventListener("wheel",e),window.removeEventListener("touchmove",e),window.removeEventListener("keydown",t)}},[]),(0,l.f)(e,"change",e=>{let s=performance.now(),l=null===p.current?1/60:Math.min((s-p.current)/1e3,.05);p.current=s;let d=a.filter(t=>t<=e).length-1,h=i.current?.[Math.max(0,d)],m=t.current,u=s-r.current<3e3;if(!n||u||!h||!m){c.current=!1;return}let f=window.innerHeight,{top:g,bottom:y}=h.getBoundingClientRect(),{top:x,bottom:v}=m.getBoundingClientRect(),b=.3*f;if(!(y>g&&x<=1&&v>=f-1)||!c.current&&!(g<.15*f||y>.85*f&&g>b)){c.current=!1;return}let w=g-b;if(!o){w*=1-Math.exp(-(5*l));let e=1500*l;w=Math.max(-e,Math.min(e,w))}if(.5>Math.abs(w=Math.max(Math.min(0,x),Math.min(Math.max(0,v-f),w)))){c.current=!1;return}c.current=!0,window.scrollBy({top:w,behavior:"instant"})})})({videoTime:j,sectionRef:_,blockRefs:C,blockStartTimes:lx,enabled:k});let[I,$]=(0,s.useState)(-1);return(0,l.f)(j,"change",e=>{$(lw.findIndex(t=>e>=t.startTime&&e<=t.endTime))}),(0,t.jsx)(rJ,{ref:_,"aria-label":"Community testimonial",children:(0,t.jsxs)(rK,{children:[(0,t.jsx)(r0,{children:(0,t.jsx)(iT.f,{text:"Community",play:u,light:!0})}),(0,t.jsxs)(r1,{children:[(0,t.jsx)(r2,{revealed:!a||u,children:(0,t.jsxs)(r5,{$placeholder:!f,children:[f&&(0,t.jsx)(p.U,{ref:w,playbackId:f,muted:g,loop:!0},f),(0,t.jsx)(rX,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1786980172/image_7203769.png",alt:"",$visible:!k}),(0,t.jsxs)(r8,{$visible:!k,children:[(0,t.jsx)(r4,{children:"Zam T."}),(0,t.jsxs)(r3,{children:[lf," Member for 5 Years"]})]})]})}),(0,t.jsx)(r7,{"aria-hidden":!0}),(0,t.jsx)(r6,{children:(0,t.jsx)(tr.f,{glass:!0,size:"sm","aria-label":g?"Unmute audio":"Mute audio","aria-pressed":!g,onClick:v,children:(0,t.jsx)(m.f,{name:g?"volume-off":"volume-on",size:"sm"})})}),a&&(0,t.jsx)(lp,{children:(0,t.jsx)(ad.f,{mode:"wait",children:I>=0&&(0,t.jsx)(lh,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.15},children:lw[I].segments.map((e,i)=>(0,t.jsx)("span",{children:e},i))},I)})})]}),(0,t.jsxs)(r9,{revealed:u,children:[(0,t.jsxs)(le,{children:[(0,t.jsx)(iT.f,{text:"Community",play:u,light:!0}),(0,t.jsxs)(lt,{children:[(0,t.jsxs)(tr.f,{outline:!0,light:!0,"aria-label":g?"Unmute audio":"Mute audio",onClick:v,children:[(0,t.jsx)(m.f,{name:g?"volume-off":"volume-on"}),g?"Play Audio":"Mute Audio"]}),(0,t.jsxs)(li,{children:[(0,t.jsx)(la,{children:"Zam T."}),(0,t.jsxs)(ln,{children:[lf," Member for 5 Years"]})]})]})]}),(0,t.jsxs)(ls,{children:[(0,t.jsx)(lo,{"aria-hidden":!0,children:"“"}),(0,t.jsx)(lr,{children:lg.map((e,i)=>(0,t.jsx)(lb,{para:e,videoTime:j,blockRefs:C},i))})]})]})]})})};var l_=e.i(779986);let lk=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-bad5fb73-0"})`
  background-color: var(--fill-brand);

  /* Mobile: stacked flex column */
  display: flex;
  flex-direction: column;
  gap: var(--spacing-40);
  padding: 48px 24px 80px;

  @media ${Y.o} {
    position: relative;
    display: block;
    min-height: 100vh;
    min-height: 100dvh;
    padding: 0 0 80px;
    /* Own stacking context: the cards paint at z-index auto and parallax upward
       into space neighbouring sections occupy, so their order has to stay local
       to this section. */
    z-index: 3;
    isolation: isolate;
  }
`,lC=(0,u.U)(tX.U).withConfig({displayName:"styles__CardReveal",componentId:"sc-bad5fb73-1"})`
  position: relative;
  width: 100%;
  height: 100%;
`,lI=(0,u.U)(f.f.div).withConfig({displayName:"styles__CardBase",componentId:"sc-bad5fb73-2"})`
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-md);
`,l$=u.U.div.withConfig({displayName:"styles__MobileCards",componentId:"sc-bad5fb73-3"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-40);
  /* DOM keeps the desktop paint order; on mobile the card stack sits after the
     headline and badge (order 1 and 2). Inert on desktop (Root is display:block
     there, so order is ignored). */
  order: 3;

  @media ${Y.o} {
    display: contents;
  }
`,lN=u.U.div.withConfig({displayName:"styles__MobileBottomRow",componentId:"sc-bad5fb73-4"})`
  display: flex;
  gap: var(--spacing-16);
  align-items: stretch;

  @media ${Y.o} {
    display: contents;
  }
`,lU=(0,u.U)(lI).withConfig({displayName:"styles__CardLeft",componentId:"sc-bad5fb73-5"})`
  /* mobile: bottom row, left (narrow) — 1 of the 1:2 ratio */
  flex: 1;

  @media ${Y.o} {
    position: absolute;
    top: 9.04%;
    left: 10.82%;
    width: 13.32%;
    height: 34.19%;
  }
`,lS=(0,u.U)(lI).withConfig({displayName:"styles__CardCenter",componentId:"sc-bad5fb73-6"})`
  /* mobile: full content width, 326:434 aspect ratio */
  aspect-ratio: 326 / 434;

  @media ${Y.o} {
    position: absolute;
    top: 50%;
    left: 50%;
    /* \`translate\`, not \`transform\`: motion writes the parallax to transform. */
    translate: -50% -50%;
    width: 17.75%;
    height: 60.84%;
  }

  mux-player {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    --media-object-fit: cover;
    --controls: none;
    pointer-events: none;
  }
`,lM=u.U.div.withConfig({displayName:"styles__MuteButtonSlot",componentId:"sc-bad5fb73-7"})`
  position: absolute;
  top: var(--spacing-8);
  right: var(--spacing-8);
  z-index: 2;
`,lE=(0,u.U)(lI).withConfig({displayName:"styles__CardBottomRight",componentId:"sc-bad5fb73-8"})`
  /* mobile: bottom row, right (wide) — 2 of the 1:2 ratio; 206:137 sets the
     row height and CardLeft stretches to match (Figma: 206x137). */
  flex: 2;
  aspect-ratio: 206 / 137;

  @media ${Y.o} {
    position: absolute;
    top: 61.52%;
    left: 71.41%;
    width: 17.77%;
    height: 22.82%;
  }
`,lR=(0,u.U)(f.f.div).withConfig({displayName:"styles__CardJar",componentId:"sc-bad5fb73-9"})`
  /* Mobile: centered square below CardCenter; desktop overrides all of this. */
  position: relative;
  /* Auto margins, not align-self:center — the latter plus aspect-ratio and a
     percentage width mis-computes the flex item's height. Inert on desktop. */
  width: 87.12%;
  margin-inline: auto;
  aspect-ratio: 1;

  /* Pin the rendered <video> (or fallback <img>) so the jar's height comes
     from CardJar's own sizing, not either element's intrinsic dimensions. */
  video,
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
  }

  @media ${Y.o} {
    display: block;
    position: absolute;
    top: 1.77%;
    left: 66.8%;
    width: 16.8%;
    height: 32.39%;
    /* transparent video on dark bg — no background or radius needed */
  }
`,lz=u.U.div.withConfig({displayName:"styles__HeadlineRow",componentId:"sc-bad5fb73-10"})`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  /* Mobile: first in the stack (see MobileCards order note). */
  order: 1;

  @media ${Y.o} {
    position: absolute;
    top: 47.36%;
    left: 0;
    right: 0;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    padding: 0 15.8%;
    z-index: 1;
  }
`,lT=(0,u.U)(eL).withConfig({displayName:"styles__WordBase",componentId:"sc-bad5fb73-11"})`
  /* Mobile headline uses the 24px title token (Figma: "title sm reg", Seed Sans
     24/1.2/-1.5) so all three words fit on one line with space-between. */
  ${y.v}
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.g}
  }
`,lL=(0,u.U)(lT).withConfig({displayName:"styles__WordLeft",componentId:"sc-bad5fb73-12"})``,lP=(0,u.U)(lT).withConfig({displayName:"styles__WordCenter",componentId:"sc-bad5fb73-13"})`
  text-align: center;
`,lB=(0,u.U)(lT).withConfig({displayName:"styles__WordRight",componentId:"sc-bad5fb73-14"})`
  text-align: right;
`,lA=(0,u.U)(tX.U).withConfig({displayName:"styles__BadgeReveal",componentId:"sc-bad5fb73-15"})`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`,lF=(0,u.U)(f.f.div).withConfig({displayName:"styles__BadgeGroup",componentId:"sc-bad5fb73-16"})`
  /* Mobile mirrors desktop: the pill is centered ON the capsule (Figma centers
     the 138x55 pill on the 253x253 capsule render). The capsule is absolutely
     centered behind the pill-sized box, so this stays a compact centered badge.
     Second in the mobile stack (see MobileCards order note). */
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  order: 2;

  /* Mobile only: reserve the full 253x253 capsule box in layout so the
     surrounding 40px flex gaps measure from the visible capsule (not the
     smaller pill), matching Figma's 40px headline→badge→video rhythm. */
  @media ${Y.j} {
    width: 253px;
    height: 253px;
  }

  @media ${Y.o} {
    position: absolute;
    top: 66.87%;
    left: 21.05%;
  }
`,lY=u.U.div.withConfig({displayName:"styles__Capsule3D",componentId:"sc-bad5fb73-17"})`
  /* Mobile: 253x253 capsule render, absolutely centered behind the pill. */
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 253px;
  height: 253px;
  z-index: 0;

  @media ${Y.o} {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 282px;
    height: 282px;
    z-index: 0;
  }
`,lq=u.U.div.withConfig({displayName:"styles__PillContainer",componentId:"sc-bad5fb73-18"})`
  position: relative;
  z-index: 1;

  @media ${Y.o} {
    position: relative;
    z-index: 1;

    /* Figma specs 10px/16px padding; scoped locally to avoid changing
       Pill's shared xl size that other consumers rely on. */
    > span {
      padding: 10px 16px;
      line-height: normal;
    }
  }
`,lD=(e,t)=>{let i=(0,d.f)(),a=(0,q.f)(Y.j),{scrollYProgress:n}=(0,W.f)({target:e,offset:["start end","end start"]}),s=-(600*(t-1)),o=(0,es.f)(n,[0,1],[-s,s]);return i||a?{}:{y:o}},lH=()=>{let{isPaused:e}=J(),i=ef(),a=(0,s.useRef)(null),{rootRef:n,videoPlaying:o}=rW({playerRef:a,paused:e,activateOn:i?.isVisible}),[r,l]=(0,s.useState)(!0),d=ar(),h=lD(n,1.8),u=lD(n,1),f=lD(n,1.45),g=lD(n,2),y=lD(n,.75),{ref:x,isInView:v}=(0,eU.f)(),[b,w,j]=rV(v);return(0,t.jsxs)(lk,{ref:n,"aria-label":"Everything is connected",children:[(0,t.jsxs)(l$,{children:[(0,t.jsxs)(lS,{style:u,children:[(0,t.jsxs)(lC,{children:[(0,t.jsx)(p.U,{ref:a,playbackId:"aCsWHtvXddsYj6NBwzNEBGCBFKbWT4Q700kdlDKkMLKg",muted:r,loop:!0}),(0,t.jsx)(rX,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1787149912/member-experience/chapter2/ch-02-ugc-testimonial-thumbnail.png",alt:"",$visible:!o})]}),(0,t.jsx)(lM,{children:(0,t.jsx)(tr.f,{glass:!0,size:"sm",onClick:()=>{d(r?"Unmute Video":"Mute Video"),l(e=>!e)},"aria-label":r?"Unmute video":"Mute video","aria-pressed":r,children:(0,t.jsx)(m.f,{name:r?"volume-off":"volume-on"})})})]}),(0,t.jsx)(lR,{"aria-hidden":!0,style:f,children:(0,t.jsx)(lC,{children:(0,t.jsx)(l_.f,{ref:null,src:"https://res.cloudinary.com/dljz0lko8/video/upload/v1781802902/Seed_DS01_Jar_1080-web_hd_720p.mov",fallbackSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1786384474/member-experience/chapter2/chapter-2-ds01-jar.png",alt:"",width:400,height:400,muted:!0,autoPlay:!0,loop:!0,playsInline:!0})})}),(0,t.jsxs)(lN,{children:[(0,t.jsx)(lU,{style:h,children:(0,t.jsx)(lC,{children:(0,t.jsx)(c.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1786384474/member-experience/chapter2/chapter-2-travel-car.jpg",alt:"",fill:!0,style:{objectFit:"cover"}})})}),(0,t.jsx)(lE,{style:g,children:(0,t.jsx)(lC,{children:(0,t.jsx)(c.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1786384474/member-experience/chapter2/chapter-2-capsule-closeup.jpg",alt:"",fill:!0,style:{objectFit:"cover"}})})})]})]}),(0,t.jsxs)(lz,{ref:x,children:[(0,t.jsx)(lL,{level:"p",text:"Everything",play:b}),(0,t.jsx)(lP,{level:"p",text:"is",play:w}),(0,t.jsx)(lB,{level:"p",text:"connected",play:j})]}),(0,t.jsx)(lF,{style:y,children:(0,t.jsxs)(lA,{children:[(0,t.jsx)(lY,{children:(0,t.jsx)(c.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1786384474/member-experience/chapter2/chapter-2-ds01-capsule-3d.png",alt:"",fill:!0,style:{objectFit:"contain"}})}),(0,t.jsx)(lq,{children:(0,t.jsx)(sU.f,{light:!0,registered:!0,size:{base:"lg",desktop:"xl"},children:"DS–01"})})]})})]})},lW=u.U.div.withConfig({displayName:"styles__CarouselPinRegion",componentId:"sc-c798e9b0-0"})`
  @media ${Y.w} {
    position: relative;
    height: ${({$slots:e})=>`calc(${e} * 100dvh)`};
  }
`,lO=u.U.div.withConfig({displayName:"styles__CarouselPin",componentId:"sc-c798e9b0-1"})`
  @media ${Y.w} {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100lvh;
    overflow: hidden;
  }
`;var lV=e.i(95976);let lG=["Over the next\nfew weeks,","your microbiome is becoming more balanced.","Many people notice..."],lQ=({playbackId:e,mobilePlaybackId:i,subscription:a})=>{let n=(0,q.f)(Y.v),{isPaused:s}=J(),{regionRef:o,scrollProgress:r}=oh(!n),l=a?.currentPeriodEndsAt?(0,lV.I)(a.currentPeriodEndsAt):void 0,d=[{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608733/member-experience/chapter2/whats-next-lighter.png",title:"Feeling lighter more often",superscript:"°",brandIcon:"bloating",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608731/member-experience/chapter2/whats-next-less-gas.png",title:"Less gas",superscript:"°",brandIcon:"gas",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608728/member-experience/chapter2/whats-next-healthier-immune.png",title:"Healthier immune system response",superscript:"°††",brandIcon:"gut-immune-health",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"text",title:"● There’s More to Seed"},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608735/member-experience/chapter2/whats-next-refill.png",title:"DS-01® Daily Synbiotic Refill",children:[{text:`Your next order will be shipped on ${l?.toLocaleDateString("default",{month:"long",day:"numeric",year:"numeric"})}`}],buttonLabel:"Manage your Subscription",buttonHref:"/account/subscriptions",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608730/member-experience/chapter2/whats-next-jar-forever.png",title:"Your jar, forever.",children:[{text:"Don’t forget to keep your original jar. Future refills arrive in sustainable packaging designed to eliminate waste, without compromising quality."}],size:{base:"small",tablet:"medium",desktop:"large"}},on];return(0,t.jsxs)(sv,{playbackId:e,mobilePlaybackId:i,isMobile:n,isPaused:s,children:[(0,t.jsx)(sI,{statements:lG,isMobile:n}),(0,t.jsx)(lW,{ref:o,$slots:4,children:(0,t.jsx)(lO,{children:(0,t.jsx)(op,{glass:!1,cards:d,pinned:!0,scrollProgress:r})})})]})},lX=["You","are","more than","human"],lZ=()=>{let{isPaused:e}=J(),i=(0,q.f)(Y.j),a=to(),{data:n}=(0,o1.X)(),{productCode:s,footerDisclaimerConfig:o}=(0,H.w)(),r=(0,o2.n)(n,s);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(eC,{onRevealMotionValues:a.publishReveal,children:[(0,t.jsx)(e7,{chapterId:2,headline:"Your gut is finding its rhythm",subcopy:"Two weeks in and your microbiome is actively adapting, with live strains improving bowel movement consistency.°",backgroundPlaybackId:"PE02blQgdMZYfxsgRvmV8hAfpDx6F2kkDMY02gtop997A",backgroundMobilePlaybackId:"niacjU2GTCSnrZ02T7VqGaD6aq3dGy1XcSlUHi3502RNI"}),(0,t.jsx)(tn,{section:1,children:(0,t.jsx)(rL,{playbackId:"SpE401cJS1XWaQA9H3kDA3hRPN3602PPQqpfuBJjaDsqw",mediaImageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1787072058/cf963a23b1b452260bb0b4f96380f79c3be4507f.png",mediaPlaybackId:"svXaj16zhlAfdAXFCtaBwK8oQpzz701L4htprx5OP63M",mobileMediaPlaybackId:"2KPa9402zSf01romA01GKYMs8qwKNyCxg29eqvjK8Vk1Rg",onScrollProgress:a.publishLightSection,paused:e})}),(0,t.jsx)(tn,{section:2,children:(0,t.jsx)(rG,{})}),(0,t.jsx)(lj,{isMobile:i,paused:e})]}),(0,t.jsxs)(eC,{children:[(0,t.jsx)(lH,{}),(0,t.jsx)(tn,{section:3,children:(0,t.jsx)(lQ,{playbackId:"mnNVxFAohvzwNoMSNH02fDTz600o3hriX8xM0040064qvt00",mobilePlaybackId:"JxKcvblvwfpEXunLOUzOSlrt01Ga00kdu60137eaFAI9Ls",subscription:r})}),(0,t.jsx)(ta,{children:(0,t.jsx)(oZ,{lines:lX,lockupWidth:170,playbackId:"Wk8CwqN00cEMRXNleHBI01MIWym00021p021dqew5WYRitvU",onInView:a.publishEnderNav})})]}),(0,t.jsx)(tN,{signals:a.signals}),(0,t.jsx)(oJ.f,{children:(0,t.jsx)(oK.f,{backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752265586/library/footer/footer-fpo.jpg",footerDisclaimerConfig:o})})]})},lJ=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-714faeff-0"})`
  ${eD.M}
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.25em;
`,lK=u.U.div.withConfig({displayName:"styles__Mask",componentId:"sc-714faeff-1"})`
  ${eD.M}
  overflow: ${({$open:e})=>e?"visible":"hidden"};
  margin-bottom: -0.2em;
`,l0=(0,u.U)(f.f.div).withConfig({displayName:"styles__Inner",componentId:"sc-714faeff-2"})`
  ${eD.M}
  padding-bottom: 0.2em;
  will-change: transform;
`,l1=.09,l2=s.useLayoutEffect,l5=({items:e,by:i="item",play:a,staggerSeconds:n=l1,className:o})=>{let r="string"==typeof e?e.split(/\s+/):e,l=(0,d.f)()||!0,{ref:c,inView:p}=(0,i0.E)({triggerOnce:!0,threshold:.4}),h=!0,m=(0,s.useRef)(null),u=(0,s.useCallback)(e=>{m.current=e,void 0===a&&c(e)},[a,c]),[f,g]=(0,s.useState)(!1);(0,s.useEffect)(()=>{h?l&&g(!0):g(!1)},[h,l]);let y=(0,s.useRef)([]),[x,v]=(0,s.useState)([]),b="line"===i&&!l;l2(()=>{let e=m.current;if(!b||!e)return;let t=()=>{let e=-1,t=-1/0,i=y.current.slice(0,r.length).map(i=>{let a=i?.offsetTop??t;return a>t&&(e+=1,t=a),e});v(e=>e.join()===i.join()?e:i)};t();let i=new ResizeObserver(t);i.observe(e);let a=!1;return document.fonts.ready.then(()=>{a||t()}),()=>{a=!0,i.disconnect()}},[b,r.length]);let w=r.length-1;return(0,t.jsx)(lJ,{ref:u,className:o,children:r.map((e,a)=>(0,t.jsx)(lK,{ref:e=>{y.current[a]=e},$open:f,children:(0,t.jsx)(l0,{initial:!l&&{y:"110%"},animate:h?{y:"0%"}:{y:"110%"},onAnimationComplete:a===w&&h?()=>g(!0):void 0,transition:l?{duration:0}:{duration:.7,ease:el.u,delay:("line"===i?x[a]??0:a)*n},children:e})},a))})},l8=e.i(541192).default,l4=l8.frames/l8.fps*1e3,l3=(0,et.f)(l8.easing[0],l8.easing[1],l8.easing[2],l8.easing[3]),l7=(e,t,i)=>{let{width:a,height:n}=l8.pill,s=a/2,o=i-n/2+s,r=i+n/2-s;e.beginPath(),e.arc(t,o,s,Math.PI,0),e.lineTo(t+s,r),e.arc(t,r,s,0,Math.PI),e.closePath()},l6=(e,t,i)=>{let a=l8.lattice.cell;e.beginPath(),e.moveTo(t+a[0][0],i+a[0][1]),a.forEach((n,s)=>{let o=a[(s+1)%a.length];e.bezierCurveTo(t+n[0]+n[4],i+n[1]+n[5],t+o[0]+o[2],i+o[1]+o[3],t+o[0],i+o[1])}),e.closePath()},l9=(e,t)=>e[1]+(e[2]-e[1])*l3(t),de=(e,t,i,a,n,s)=>{t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,l8.width,l8.height),t.strokeStyle=e.strokeStyle,t.fillStyle=e.fillStyle,a(t),t.globalCompositeOperation="destination-out",n.forEach(e=>{l7(t,e[0],l9(e,s)),t.fill()}),t.globalCompositeOperation="source-over",e.setTransform(1,0,0,1,0,0),e.drawImage(t.canvas,0,0),e.setTransform(i,0,0,i,0,0)},dt="var(--spacing-32)",di="calc(var(--spacing-80) + var(--spacing-40))",da="calc(var(--spacing-80) + var(--spacing-40))",dn=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-2a9bca55-0"})`
  background: var(--fill-brand);
  color: var(--text-inverse-primary);
`,ds=u.U.div.withConfig({displayName:"styles__Screen",componentId:"sc-2a9bca55-1"})`
  position: relative;
  height: 100vh;
  height: 100lvh;
`,dr=(0,u.U)(eL).withConfig({displayName:"styles__Headline",componentId:"sc-2a9bca55-2"})`
  ${y.o}
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: ${da};
  padding: 0 ${dt};
  text-align: center;
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.g}
    top: 50%;
    bottom: auto;
    flex-direction: row;
    justify-content: space-between;
    align-items: normal;
    row-gap: 0;
    padding: 0 ${di};
    transform: translateY(-50%);
    text-align: left;
  }
`,dl=u.U.div.withConfig({displayName:"styles__StatScreen",componentId:"sc-2a9bca55-3"})`
  position: relative;
  padding-top: ${da};

  @media ${Y.o} {
    height: 100vh;
    height: 100lvh;
    padding-top: 0;
  }
`,dd=u.U.div.withConfig({displayName:"styles__StatSlot",componentId:"sc-2a9bca55-4"})`
  padding: 0 ${dt};

  @media ${Y.o} {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 ${di};

    > * {
      width: ${584}px;
      max-width: 100%;
    }
  }
`,dc=(0,u.U)(eL).withConfig({displayName:"styles__StatLead",componentId:"sc-2a9bca55-5"})`
  ${y.q}
  color: var(--text-inverse-primary);

  > :last-child {
    display: block;
    margin-top: var(--spacing-16);
  }

  @media ${Y.o} {
    ${y.T}
  }
`,dp=u.U.span.withConfig({displayName:"styles__StatValue",componentId:"sc-2a9bca55-6"})`
  ${y.g}
  display: block;
  color: var(--text-inverse-primary);
`,dh=u.U.span.withConfig({displayName:"styles__StatArrow",componentId:"sc-2a9bca55-7"})`
  ${eD.M}
  font-feature-settings:
    'ss03' 1,
    'ss04' 1,
    'ss05' 1,
    'ss06' 1;
`,dm=u.U.sup.withConfig({displayName:"styles__StatSuffix",componentId:"sc-2a9bca55-8"})`
  ${y.w}
  position: relative;
  top: -2.4em;
  vertical-align: baseline;
  line-height: 0;
  color: var(--text-inverse-primary);
`,du=u.U.div.withConfig({displayName:"styles__StageRegion",componentId:"sc-2a9bca55-9"})`
  position: relative;

  @media ${Y.o} {
    height: ${({$viewports:e})=>`calc(${e} * 100lvh)`};
  }
`,df=u.U.div.withConfig({displayName:"styles__StagePin",componentId:"sc-2a9bca55-10"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-80);
  padding: var(--spacing-80) ${dt} ${"92px"};

  @media ${Y.o} {
    position: sticky;
    top: 0;
    display: block;
    height: 100vh;
    height: 100lvh;
    padding: 0;
    overflow: hidden;
  }
`,dg=u.U.div.withConfig({displayName:"styles__IllustrationSlot",componentId:"sc-2a9bca55-11"})`
  position: relative;
  aspect-ratio: ${2280/2212};

  @media ${Y.o} {
    position: absolute;
    top: 50%;
    left: 49%;
    right: 11.4%;
    transform: translateY(-50%);
  }
`,dy=u.U.div.withConfig({displayName:"styles__CopyColumn",componentId:"sc-2a9bca55-12"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-80);
  margin-bottom: var(--spacing-80);

  @media ${Y.o} {
    position: absolute;
    top: 0;
    bottom: 0;
    left: ${di};
    display: grid;
    align-content: center;
    max-width: ${400}px;
  }
`,dx=(0,u.U)(f.f.div).withConfig({displayName:"styles__BeatLayer",componentId:"sc-2a9bca55-13"})`
  @media ${Y.o} {
    align-self: center;
    grid-area: 1 / 1;
    will-change: transform;
  }
`,dv=(0,u.U)(tX.U).withConfig({displayName:"styles__Beat",componentId:"sc-2a9bca55-14"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
  pointer-events: none;
`,db=u.U.div.withConfig({displayName:"styles__Copy",componentId:"sc-2a9bca55-15"})`
  ${y.l}
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.L}
  }
`,dw=(0,u.U)(tX.U).withConfig({displayName:"styles__LatticeReveal",componentId:"sc-2a9bca55-16"})`
  position: absolute;
  inset: 0;
`,dj=u.U.div.withConfig({displayName:"styles__Illustration",componentId:"sc-2a9bca55-17"})`
  position: absolute;
  inset: 0;
`,d_=u.U.canvas.withConfig({displayName:"styles__LatticeCanvas",componentId:"sc-2a9bca55-18"})`
  display: block;
  width: 100%;
  height: 100%;
  color: var(--text-inverse-primary);
`,dk=u.U.div.withConfig({displayName:"styles__Legend",componentId:"sc-2a9bca55-19"})`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  justify-content: center;
  gap: var(--spacing-24);
  color: var(--text-inverse-primary);
`,dC=u.U.span.withConfig({displayName:"styles__LegendItem",componentId:"sc-2a9bca55-20"})`
  ${y.t}
  color: inherit;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  text-transform: uppercase;
`,dI="calc(var(--spacing-8) + var(--spacing-4))",d$=u.U.span.withConfig({displayName:"styles__LegendDot",componentId:"sc-2a9bca55-21"})`
  width: ${dI};
  height: ${dI};
  color: inherit;
  border: 1px solid currentcolor;
  border-radius: 50%;
  background: ${({$filled:e})=>e?"currentcolor":"transparent"};
`,dN=["At month one,",{key:"ds-01",node:(0,t.jsxs)(eD.n,{children:["DS-01",(0,t.jsx)(eD.A,{children:"®"})]})},"increases your gut barrier function by",{key:"value",node:(0,t.jsxs)(dp,{children:[(0,t.jsx)(dh,{children:"↑"}),"22%",(0,t.jsx)(dm,{children:"†°"})]})}],dU=()=>(0,t.jsx)(dc,{level:"p",text:dN}),dS=[{label:"Beneficial",filled:!0},{label:"Harmful",filled:!1}],dM=({paused:e=!1})=>{let i=(0,d.f)(),a=(0,s.useRef)(null),{ref:n,inView:o}=(0,i0.E)({threshold:.1});return(({canvasRef:e,run:t,restAt:i=0})=>{let a=(0,s.useRef)(i);(0,s.useEffect)(()=>{let i=e.current;if(!i)return;let n=document.createElement("canvas"),s=()=>((e,t,i)=>{let a=e.getContext("2d"),n=t.getContext("2d");if(!a||!n)return;let s=e.width/l8.width,o=getComputedStyle(e).color;a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,l8.width,l8.height),a.strokeStyle=o,a.fillStyle=o,a.lineCap="round",a.lineJoin="round";let{lattice:r}=l8;a.lineWidth=r.stroke,a.setLineDash([r.dash,r.dash]),r.back.forEach(([e,t])=>{l6(a,e,t),a.stroke()}),a.setLineDash([]),de(a,n,s,e=>{e.lineWidth=r.stroke,r.front.forEach(([t,i])=>{l6(e,t,i),e.globalAlpha=r.frontFill,e.fill(),e.globalAlpha=1,e.stroke()})},l8.latticeMask,i),a.lineWidth=l8.pill.stroke,l8.pills.forEach((e,t)=>{let o=t=>{t.lineWidth=l8.pill.stroke,l7(t,e[0],l9(e,i)),e[3]&&t.fill(),t.stroke()};l8.pillMask&&t===l8.pillMask.index?de(a,n,s,o,[l8.pillMask.path],i):o(a)})})(i,n,a.current),o=()=>{let e=Math.min(window.devicePixelRatio||1,2),t=Math.round(i.clientWidth*e),a=Math.round(t*l8.height/l8.width);i.width=t,i.height=a,n.width=t,n.height=a,s()},r=new ResizeObserver(o);if(r.observe(i),o(),!t||a.current>=1)return()=>r.disconnect();let l=0,d=performance.now(),c=e=>{a.current=Math.min(a.current+(e-d)/l4,1),d=e,s(),a.current<1&&(l=requestAnimationFrame(c))};return l=requestAnimationFrame(c),()=>{cancelAnimationFrame(l),r.disconnect()}},[e,t])})({canvasRef:a,run:o&&!e&&!i,restAt:+!!i}),(0,t.jsxs)(dj,{ref:n,children:[(0,t.jsx)(d_,{ref:a,role:"img","aria-label":"A lattice of gut barrier cells filtering beneficial bacteria in and harmful bacteria out"}),(0,t.jsx)(dk,{children:dS.map(({label:e,filled:i})=>(0,t.jsxs)(dC,{children:[(0,t.jsx)(d$,{$filled:i}),e]},e))})]})},dE=[{iconName:"gut-barrier",copy:"Think of this critical protective layer that lines your intestines as a filter. It decides what goes in (think nutrients) and what stays out (think bad microbes)."},{iconName:"bloating",copy:"As your gut barrier gets stronger, the less sensitivity you’ll feel from bloating."}],dR=1+dE.length,dz=()=>{let e=(0,s.useRef)(null),i=sx(),{scrollYProgress:a}=(0,W.f)({target:e,offset:["start end","start start"]});return(0,l.f)(a,"change",e=>{i?.setBlurred(e>=.5)}),(0,t.jsx)(dl,{ref:e,children:(0,t.jsx)(dd,{children:(0,t.jsx)(dU,{})})})},dT=({iconName:e,copy:i,progress:a,approach:n,travel:s,isMobile:o})=>{let{opacity:r,y:l}=tU(a,{...s,throughViewport:!0}),{ref:d,revealed:c}=tS(n,!o);return(0,t.jsx)(dx,{ref:d,style:o?void 0:{opacity:r,y:l},children:(0,t.jsxs)(dv,{revealed:o?void 0:c,duration:o?void 0:.55,children:[(0,t.jsx)(i2.f,{name:e,color:"light",size:{base:"sm",desktop:"md"}}),(0,t.jsx)(db,{children:o?i:(0,t.jsx)(l5,{items:i,by:"line",play:c})})]})})},dL=({stillSrc:e})=>{let{isPaused:i}=J(),a=(0,q.f)(Y.j),n=(0,d.f)(),o=eg(),r=(0,s.useRef)(null),{scrollYProgress:c}=(0,W.f)({target:r,offset:["start start","end end"]}),{scrollYProgress:p}=(0,W.f)({target:r,offset:["start end","end end"]}),[h,m]=(0,s.useState)(0);(0,l.f)(c,"change",e=>{m(+(e>=.5))}),(0,s.useEffect)(()=>{m(+(c.get()>=.5))},[c]);let[u,f]=(0,s.useState)(!1);(0,l.f)(c,"change",e=>{e>0&&f(!0)});let{ref:g,inView:y}=(0,i0.E)({rootMargin:"0px 0px -50% 0px",triggerOnce:!0}),x=a?y:u;return(0,t.jsx)(dn,{children:(0,t.jsxs)(sv,{posterSrc:e,isPaused:i,children:[(0,t.jsx)(ds,{children:(0,t.jsx)(dr,{level:"h2",text:"A fortified gut barrier",play:o})}),(0,t.jsx)(dz,{}),(0,t.jsx)(du,{ref:r,$viewports:dR,children:(0,t.jsxs)(df,{children:[(0,t.jsx)(dg,{ref:g,children:(0,t.jsx)(dw,{children:(0,t.jsx)(dM,{paused:i||!o||!x})})}),(0,t.jsx)(dy,{children:dE.map((e,i)=>!a&&n&&h!==i?null:(0,t.jsx)(dT,{...e,progress:c,approach:p,travel:0===i?{enter:0,exit:.5}:{enter:.5,exit:1},isMobile:a},e.iconName))})]})})]})})},dP=(e,t)=>{let[i,a]=(0,s.useState)(e);return(0,s.useEffect)(()=>{if(e)return void a(!0);let i=setTimeout(()=>a(!1),t);return()=>clearTimeout(i)},[e,t]),i},dB="var(--spacing-32)",dA="120px",dF=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-9c7674c-0"})`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100lvh;
  overflow: hidden;
  background: ${"#0e0e0e"};
`,dY=u.U.img.withConfig({displayName:"styles__PosterImage",componentId:"sc-9c7674c-1"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,dq=u.U.div.withConfig({displayName:"styles__Content",componentId:"sc-9c7674c-2"})`
  position: relative;
  z-index: 1;
  min-height: 100vh;
  min-height: 100lvh;
`,dD=(0,u.U)(eL).withConfig({displayName:"styles__Headline",componentId:"sc-9c7674c-3"})`
  ${y.T}
  position: absolute;
  left: ${dB};
  right: ${dB};
  top: var(--spacing-80);
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    left: ${dA};
    right: auto;
  }
`,dH="350px",dW=(0,u.U)(dY).withConfig({displayName:"styles__ResultsPoster",componentId:"sc-7086c442-0"})`
  @media ${Y.o} {
    object-position: 0% 50%;
  }
`,dO=(0,u.U)(dD).withConfig({displayName:"styles__Header",componentId:"sc-7086c442-1"})`
  @media ${Y.o} {
    top: max(calc(50% - 278px), 19.1%);
    width: ${dH};
  }
`,dV=(0,u.U)(tX.U).withConfig({displayName:"styles__BodyGroup",componentId:"sc-7086c442-2"})`
  position: absolute;
  left: ${dB};
  right: ${dB};
  bottom: 91px;

  @media ${Y.o} {
    left: ${dA};
    right: auto;
    bottom: auto;
    top: calc(50% + 143px);
    translate: 0 -50%;
    width: ${dH};
  }
`,dG=u.U.div.withConfig({displayName:"styles__BodyCopy",componentId:"sc-7086c442-3"})`
  ${y.L}
  color: var(--text-inverse-primary);
  --footnote-mark-top: 0.2em;

  p,
  strong {
    ${eD.M}
  }

  strong {
    ${y.p}
  }

  p {
    margin: 0;
  }

  p + p {
    margin-top: 1.4em;
  }
`,dQ=u.U.div.withConfig({displayName:"styles__CtaAlign",componentId:"sc-7086c442-4"})`
  margin-top: var(--spacing-24);
  margin-left: calc(-1 * var(--spacing-16));

  a:hover,
  a:focus,
  a *:hover,
  a *:focus {
    color: var(--actions-inverse);
  }
`,dX=(0,t.jsx)("strong",{children:"Spoiler alert:"}),dZ=(0,t.jsxs)(eD.n,{children:["DS-01",(0,t.jsx)(eD.A,{children:"®"})]}),dJ=(0,t.jsxs)(t.Fragment,{children:["women",(0,t.jsx)(eD.A,{children:"µ"}),"."]}),dK=(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("p",{children:["We conducted the largest randomized, placebo-controlled study on a probiotic for bloating + gas in healthy men and ",dJ]}),(0,t.jsxs)("p",{children:[dX," ",dZ," is the #1 digestive health probiotic for a reason."]})]}),d0=({posterSrc:e,mobilePosterSrc:i,studyHref:a})=>{let n=ef(),s=dP(n?.isVisible??!0,1e3*tX.I);return(0,t.jsxs)(dF,{children:[(0,t.jsxs)("picture",{children:[(0,t.jsx)("source",{media:Y.o,srcSet:e}),(0,t.jsx)(dW,{src:i,alt:"","aria-hidden":!0})]}),(0,t.jsxs)(dq,{children:[(0,t.jsx)(dO,{level:"h2",text:"The\nresults\nare in",play:s}),(0,t.jsxs)(dV,{revealed:n?.isVisible,children:[(0,t.jsx)(dG,{children:dK}),(0,t.jsx)(dQ,{children:(0,t.jsx)(ac.f,{href:a,newWindow:!0,light:!0,size:"md",trailingIcon:(0,t.jsx)(m.f,{name:"arrow-right"}),children:"See the Study"})})]})]})]})},d1=(0,u.U)(dD).withConfig({displayName:"styles__StatementLead",componentId:"sc-7137b2d3-0"})`
  @media ${Y.o} {
    top: 172px;
    white-space: nowrap;
  }
`,d2=(0,u.U)(eL).withConfig({displayName:"styles__StatementResolve",componentId:"sc-7137b2d3-1"})`
  ${y.T}
  position: absolute;
  left: ${dB};
  right: ${dB};
  bottom: 134px;
  color: var(--text-inverse-primary);
  max-width: 326px;

  @media ${Y.o} {
    left: calc(100% - 484px);
    right: auto;
    bottom: 173px;
    max-width: 400px;
  }
`,d5=["It’s about building a foundation",{key:"that-lasts",node:(0,t.jsxs)(eD.n,{children:["that lasts",(0,t.jsx)(eD.R,{"aria-hidden":!0})]})}],d8=({posterSrc:e,mobilePosterSrc:i})=>{let a=eg();return(0,t.jsxs)(dF,{children:[(0,t.jsxs)("picture",{children:[(0,t.jsx)("source",{media:Y.o,srcSet:e}),(0,t.jsx)(dY,{src:i,alt:"","aria-hidden":!0})]}),(0,t.jsxs)(dq,{children:[(0,t.jsx)(d1,{level:"h2",text:"This isn’t about\nfeeling better\nfor a week.",play:a}),(0,t.jsx)(d2,{level:"p",text:d5,play:a})]})]})},d4=u.U.div.withConfig({displayName:"styles__CarouselPinRegion",componentId:"sc-5598e88-0"})`
  @media ${Y.w} {
    position: relative;
    height: ${({$slots:e})=>`calc(${e} * 100dvh)`};
  }
`,d3=u.U.div.withConfig({displayName:"styles__CarouselPin",componentId:"sc-5598e88-1"})`
  @media ${Y.w} {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100lvh;
    overflow: hidden;
  }
`,d7=[["With continued\n",{key:"ds-01",node:(0,t.jsxs)(t.Fragment,{children:["DS-01",(0,t.jsx)("sup",{children:"®"})]})},"use,"],"many people\nstart to notice..."],d6=[{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608733/member-experience/chapter3/whats-next-regularity.png",title:"Improved regularity and bowel movements",superscript:"°",brandIcon:"regularity-clock",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608731/member-experience/chapter3/whats-next-constipation.png",title:"Reduced discomfort from occasional constipation",superscript:"°",brandIcon:"sustained-relief",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608728/member-experience/chapter3/whats-next-food.png",title:"Less food avoidance",superscript:"°",brandIcon:"feeds-the-microbiome",size:{base:"small",tablet:"medium",desktop:"large"}},{type:"text",title:"● There’s More to Seed"},on,{type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/polaroid-inner-circle.jpg",imageAlt:"InnerCircle",title:"Benefits that go beyond your gut.",children:[{text:"Your Seed membership is your home base for whole-body health. Earn 1 point for every dollar spent and unlock access to exclusive products, collaborations, experiences, and rewards."}],buttonLabel:"Learn More",buttonHref:"/account/home",size:{base:"small",tablet:"medium",desktop:"large"}},os],d9={type:"polaroid",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1784608735/member-experience/chapter3/whats-next-refill.png",title:"DS-01® Daily Synbiotic Refill",buttonLabel:"Manage your Subscription",buttonHref:"/account/subscriptions",size:{base:"small",tablet:"medium",desktop:"large"}},ce=({playbackId:e,mobilePlaybackId:i,subscription:a})=>{let n=(0,q.f)(Y.v),{isPaused:s}=J(),{regionRef:o,scrollProgress:r}=oh(!n),l=a?.currentPeriodEndsAt?(0,lV.I)(a.currentPeriodEndsAt):void 0,d=[...d6,{...d9,children:[{text:`Your next order will be shipped on ${l?.toLocaleDateString("default",{month:"long",day:"numeric",year:"numeric"})}`}]}];return(0,t.jsxs)(sv,{playbackId:e,mobilePlaybackId:i,isMobile:n,isPaused:s,children:[(0,t.jsx)(sI,{statements:d7,isMobile:n}),(0,t.jsx)(d4,{ref:o,$slots:4,children:(0,t.jsx)(d3,{children:(0,t.jsx)(op,{glass:!1,cards:d,pinned:!0,scrollProgress:r})})})]})},ct="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1789143819",ci={posterSrc:`${ct}/ch-03-results-desktop.jpg`,mobilePosterSrc:`${ct}/ch-03-results-mobile.jpg`},ca={posterSrc:`${ct}/ch-03-foundation-desktop.jpg`,mobilePosterSrc:`${ct}/ch-03-foundation-mobile.jpg`},cn=["You","are","a","superorganism"],cs="var(--spacing-32)",co="min(326px, calc(100vw - 2 * var(--spacing-32)))",cr="8.333%",cl="56.458%",cd="min(480px, calc(43.542vw - var(--spacing-32)))",cc="calc(var(--spacing-80) + var(--spacing-40))",cp=`${(100-87.556).toFixed(3)}%`,ch=u.m`
  mux-player,
  mux-video {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
    --media-object-position: 47% center;
    --media-background-color: transparent;
  }
`,cm=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-9a27ff28-0"})`
  background: var(--fill-brand);
  color: var(--text-inverse-primary);
`,cu=u.U.div.withConfig({displayName:"styles__Vignette",componentId:"sc-9a27ff28-1"})`
  display: none;

  @media ${Y.o} {
    display: block;
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100lvh;
    margin-bottom: -100vh;
    margin-bottom: -100lvh;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      var(--scrim-dark-50) 6.4%,
      transparent 49.8%,
      var(--scrim-dark-50) 87.6%
    );
  }
`,cf=u.U.div.withConfig({displayName:"styles__IntroScreen",componentId:"sc-9a27ff28-2"})`
  position: relative;
  height: 100vh;
  height: 100lvh;
`,cg=(0,u.U)(eL).withConfig({displayName:"styles__Headline",componentId:"sc-9a27ff28-3"})`
  ${y.T}
  position: absolute;
  top: ${cc};
  left: ${cs};
  width: ${co};
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    top: 19.111%;
    left: ${cr};
    width: auto;
    white-space: nowrap;
  }
`,cy=(0,u.U)(eL).withConfig({displayName:"styles__Powers",componentId:"sc-9a27ff28-4"})`
  ${y.T}
  position: absolute;
  bottom: 173px;
  left: ${cs};
  width: ${co};
  color: var(--text-inverse-primary);

  @media ${Y.o} {
    ${y.o}
    top: 64.778%;
    bottom: auto;
    left: 66.25%;
    width: auto;
    white-space: nowrap;
  }
`,cx=u.U.div.withConfig({displayName:"styles__StageRegion",componentId:"sc-9a27ff28-5"})`
  position: relative;

  @media ${Y.o} {
    height: calc(${3} * 100vh);
    height: calc(${3} * 100lvh);
  }
`,cv=u.U.div.withConfig({displayName:"styles__CardPin",componentId:"sc-9a27ff28-6"})`
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;
`,cb=(0,u.U)(tX.U).withConfig({displayName:"styles__Card",componentId:"sc-9a27ff28-7"})`
  position: absolute;
  top: ${6.667}%;
  left: ${cr};
  width: ${"37.917%"};
  height: ${80.889}%;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--fill-brand);

  ${ch}
`,cw=u.U.div.withConfig({displayName:"styles__ClipFill",componentId:"sc-9a27ff28-8"})`
  position: absolute;
  inset: 0;
`,cj=(0,u.U)(f.f.div).withConfig({displayName:"styles__Curtain",componentId:"sc-9a27ff28-9"})`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: var(--fill-neutral-dark);
  will-change: clip-path;
`,c_=u.U.img.withConfig({displayName:"styles__CardImage",componentId:"sc-9a27ff28-10"})`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
`,ck=u.U.div.withConfig({displayName:"styles__Beats",componentId:"sc-9a27ff28-11"})`
  display: flex;
  flex-direction: column;
  padding-bottom: ${cc};

  @media ${Y.o} {
    position: absolute;
    inset: 0;
    display: block;
    padding-bottom: 0;
  }
`,cC=u.U.div.withConfig({displayName:"styles__ArrivalHold",componentId:"sc-9a27ff28-12"})`
  display: contents;

  @media ${Y.o} {
    display: block;
    height: ${150}vh;
    height: ${150}lvh;
  }
`,cI=u.U.div.withConfig({displayName:"styles__Beat",componentId:"sc-9a27ff28-13"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-80);
  padding-top: var(--spacing-80);

  @media ${Y.o} {
    position: sticky;
    top: 0;
    display: block;
    height: 100vh;
    height: 100lvh;
    padding: 0;
  }
`,c$=(0,u.U)(tX.U).withConfig({displayName:"styles__BeatMedia",componentId:"sc-9a27ff28-14"})`
  position: relative;
  width: ${co};
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--fill-brand);

  ${ch}
`,cN=u.U.div.withConfig({displayName:"styles__BeatCopy",componentId:"sc-9a27ff28-15"})`
  width: ${co};

  @media ${Y.o} {
    position: absolute;
    top: ${"22.222%"};
    left: ${cl};
    width: ${cd};
  }
`,cU=(0,u.U)(tX.U).withConfig({displayName:"styles__CopyBlock",componentId:"sc-9a27ff28-16"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
`,cS=(0,u.U)(eL).withConfig({displayName:"styles__BeatHeadline",componentId:"sc-9a27ff28-17"})`
  ${y.q}
  color: var(--text-inverse-primary);

  strong {
    ${eD.M}
    font-weight: 500;
  }

  @media ${Y.o} {
    ${y.T}
  }
`,cM=(0,u.U)(l5).withConfig({displayName:"styles__BeatBody",componentId:"sc-9a27ff28-18"})`
  ${y.l}
  color: var(--text-inverse-primary);

  sup {
    top: 0.3em;
  }

  @media ${Y.o} {
    ${y.L}
  }
`,cE=u.U.div.withConfig({displayName:"styles__SnackbarSlot",componentId:"sc-9a27ff28-19"})`
  width: calc(100% - 2 * var(--spacing-16));

  ${aQ} {
    grid-template-columns: minmax(0, 1fr);
  }

  ${au} {
    width: 100%;
    min-width: 0;
  }

  @media ${Y.o} {
    position: absolute;
    bottom: ${cp};
    left: ${cl};
    z-index: 2;
    width: ${cd};
  }
`,cR=["It powers your\nwhole",{key:"body",node:(0,t.jsxs)(t.Fragment,{children:["body",(0,t.jsx)(eD.R,{"aria-hidden":!0})]})}],cz="https://res.cloudinary.com/dljz0lko8/image/upload",cT={stillSrc:`${cz}/v1788882999/ch-04-impact-intro-desktop.jpg`,mobileStillSrc:`${cz}/v1788882999/ch-04-impact-intro-mobile.jpg`,immuneStillSrc:`${cz}/v1789076173/ch-04-impact-immune.jpg`,skinPosterSrc:`${cz}/v1788882998/ch-04-impact-reflection-thumbnail.png`},cL="18tjdpmn4ms1f5iXID6jY1mSfO3qc5ZNhLlMo2lAseE",cP=[{id:"immune",headline:["70% of your",{key:"immune",node:(0,t.jsx)("strong",{children:"immune"})},{key:"system",node:(0,t.jsx)("strong",{children:"system"})},"lives in the gut."],body:"By nurturing your gut microbiome, you're supporting your body's defense mechanisms—helping your body respond, not overreact.",snackbar:{imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1788882998/learn-earn-thumbnail.png",imageAlt:"A hand resting gently on another person’s hand",subcopy:"Discover the role of the gut microbiome in your immunity.",href:"/cultured/the-gut-immune-connection/",campaign:"learn_to_earn_ch4_s1"}},{id:"skin",headline:"Your skin is a reflection of what’s happening inside.",body:"The pomegranate prebiotic is clinically shown to reduce fine lines and wrinkles and reduce the appearance of visible skin aging.",snackbar:{imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1788882998/learn-earn-skin-thumbnail.png",imageAlt:"A face with white skincare cream applied across the cheek",subcopy:"The Gut-Skin Axis: What Your Digestion Has to Do with Your Complexion",href:"/cultured/gut-skin-axis-science-guide/",campaign:"learn_to_earn_ch4_s2"}}],cB={stiffness:220,damping:30,restDelta:5e-4},cA=(.5+.80889)/2,cF=`0px 0px -${100-87.556}% 0px`,cY=({beat:e,media:i,approach:a,isMobile:n})=>{let{ref:s,revealed:o}=tS(a,!n),{ref:r,inView:l}=(0,i0.E)({threshold:.5,triggerOnce:!0}),d=n?l:o,{ref:c,inView:p}=(0,i0.E)({rootMargin:cF,triggerOnce:!0}),h=al(e.snackbar.campaign);return(0,t.jsxs)(cI,{ref:s,children:[i&&(0,t.jsx)(c$,{"aria-hidden":!0,children:i}),(0,t.jsx)(cN,{ref:r,children:(0,t.jsxs)(cU,{revealed:n?void 0:o,duration:n?void 0:.55,children:[(0,t.jsx)(cS,{level:"h3",text:e.headline,play:d}),(0,t.jsx)(cM,{items:[(0,t.jsxs)(t.Fragment,{children:[e.body,(0,t.jsx)(eD.A,{children:"°"})]})],play:d})]})}),(0,t.jsx)(cE,{ref:c,children:(0,t.jsx)(aJ,{trigger:p,delayMs:0,reserveSpace:!0,type:"media",color:"glass-dark",imageSrc:e.snackbar.imageSrc,imageAlt:e.snackbar.imageAlt,badge:"+5 PTS",title:"Learn + Earn",subcopy:e.snackbar.subcopy,href:e.snackbar.href,onLinkClick:h})})]})},cq=({})=>{let{stillSrc:e,mobileStillSrc:i,immuneStillSrc:a,skinPosterSrc:n}=cT,{isPaused:o}=J(),r=(0,q.f)(Y.j),d=ef(),c=eg(),p=d?.isRevealed??!1,{ref:h,inView:m}=(0,i0.E)({threshold:.4,triggerOnce:!0}),u=c&&m,f=(0,s.useRef)(null),{clipPath:g,isLifting:y}=(e=>{let{scrollYProgress:t}=(0,W.f)({target:e,offset:["start start","end end"]}),i=(0,no.f)(t,cB),a=(0,es.f)(i,[.25,cA],[0,1]),n=(0,es.f)(a,e=>100*e),o=en`inset(0 0 ${n}% 0)`,[r,d]=(0,s.useState)(!1);return(0,l.f)(a,"change",e=>{d(e>.015)}),{clipPath:o,isLifting:r}})(f),{scrollYProgress:x}=(0,W.f)({target:f,offset:["start end","end end"]}),{ref:v,inView:b}=(0,i0.E)({threshold:.1}),[w,j]=cP,_=(0,t.jsx)(c_,{src:a,alt:""});return(0,t.jsx)(cm,{children:(0,t.jsxs)(sv,{posterSrc:r?i:e,isPaused:o,children:[(0,t.jsx)(cu,{"aria-hidden":!0}),(0,t.jsxs)(cf,{ref:h,children:[(0,t.jsx)(cg,{level:"h2",text:r?"Your microbiome doesn't work in isolation.":"Your microbiome\ndoesn't work\nin isolation",play:u}),(0,t.jsx)(cy,{level:"p",text:cR,play:u})]}),(0,t.jsxs)(cx,{ref:f,children:[!r&&(0,t.jsx)(cv,{"aria-hidden":!0,children:(0,t.jsxs)(cb,{children:[(0,t.jsx)(cw,{children:(0,t.jsx)(i1.f,{playbackId:cL,placeholder:n,poster:n,paused:o||!c||p||!y,muted:!0,loop:!0,playsInline:!0})}),(0,t.jsx)(cj,{style:{clipPath:g},children:_})]})}),(0,t.jsxs)(ck,{children:[(0,t.jsx)(cC,{children:(0,t.jsx)(cY,{beat:w,media:r&&_,approach:x,isMobile:r})}),(0,t.jsx)(cY,{beat:j,approach:x,isMobile:r,media:r&&(0,t.jsx)(cw,{ref:v,children:(0,t.jsx)(i1.f,{playbackId:cL,placeholder:n,poster:n,paused:o||!b,muted:!0,loop:!0,playsInline:!0})})})]})]})]})})},cD=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-3b0d3dc4-0"})`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100lvh;
  overflow: hidden;
  background: var(--fill-brand);
`,cH=(0,u.U)(iB).withConfig({displayName:"styles__Clip",componentId:"sc-3b0d3dc4-1"})`
  && {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: transparent;
  }

  mux-player {
    --media-background-color: transparent;
  }
`,cW=u.U.div.withConfig({displayName:"styles__Copy",componentId:"sc-3b0d3dc4-2"})`
  position: absolute;
  inset: 0;
  z-index: 1;
`,cO=(0,u.U)(eL).withConfig({displayName:"styles__Phrase",componentId:"sc-3b0d3dc4-3"})`
  ${y.T}
  position: absolute;
  top: 50%;
  left: 50%;
  width: 326px;
  text-align: center;
  color: var(--text-inverse-primary);
  transform: ${({$half:e})=>"first"===e?"translate(-50%, calc(-50% - 128px))":"translate(-50%, calc(-50% + 128px))"};

  @media ${Y.o} {
    ${y.g}
    left: ${({$half:e})=>"first"===e?"25%":"75%"};
    width: 340px;
    transform: translate(-50%, -50%);
  }
`,cV="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/member-experience/chapter4",cG={...{playbackId:"02Lxger5Tme00ZqFMtayEEeZAtcEKh6MqX0000YN7J7bLng",mobilePlaybackId:"EpBF02zfmM2M87bgQZJoZ01XEhWY16z4dDmCG02YItVYxY"},posterSrc:`${cV}/ch-04-change-interstitial-desktop.jpg`,mobilePosterSrc:`${cV}/ch-04-change-interstitial-mobile.jpg`},cQ=["Change\nyour gut.","Change\nyour life."],cX=["Change\nyour gut,","change\nyour life."],cZ=3*eS(3),cJ=()=>{let{playbackId:e,mobilePlaybackId:i,posterSrc:a,mobilePosterSrc:n}=cG,s=(0,q.f)(Y.j),{isPaused:o}=J(),r=eg(),l=an(r,cZ),[d,c]=s?cX:cQ;return(0,t.jsxs)(cD,{children:[(0,t.jsx)(cH,{playbackId:e,mobilePlaybackId:i,isMobile:s,paused:o,playerProps:{poster:s?n:a},"aria-hidden":!0}),(0,t.jsxs)(cW,{children:[(0,t.jsx)(cO,{$half:"first",level:"p",text:d,play:r}),(0,t.jsx)(cO,{$half:"second",level:"p",text:c,play:r&&l})]})]})},cK=(e,t)=>{let i=ef(),a=(0,r.f)(100),n=(0,r.f)(0),o=i?.incomingProgress??a,l=i?.outgoingProgress??n,{scrollYProgress:d}=(0,W.f)({target:e,offset:["start end","end end"]}),c=(0,r.f)(.5),p=i?c:d,h=(0,es.f)([o,l,p],([e,t,i])=>e>=2&&t<2&&i>0&&i<1?0:1);(0,s.useEffect)(()=>{if(t)return t.set(h.get()),h.on("change",e=>t.set(e))},[h,t])},c0=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-27f4b7dc-0"})`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  min-height: 100vh;
  min-height: 100lvh;
  padding: 0 var(--spacing-32) 108px;
  overflow: hidden;
  background: ${"#f2f3e7"};

  @media ${Y.o} {
    display: block;
    height: 100vh;
    height: 100lvh;
    padding: 0;
  }
`,c1=u.U.div.withConfig({displayName:"styles__MediaFrame",componentId:"sc-27f4b7dc-1"})`
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  margin: 0 calc(-1 * var(--spacing-32));

  @media ${Y.o} {
    position: absolute;
    top: 50%;
    left: -12.2%;
    width: 88.5%;
    aspect-ratio: 16 / 9;
    margin: 0;
    transform: translateY(-50%);
  }
`,c2=u.U.div.withConfig({displayName:"styles__Clip",componentId:"sc-27f4b7dc-2"})`
  position: absolute;
  inset: auto 0 calc(var(--spacing-40) - 76.44vw);
  height: calc(100vw * 16 / 9);
  overflow: hidden;

  mux-player {
    display: block;
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
    /* The player paints black behind the video; at fractional edges it peeks
       through as a hairline against the panel's fill. */
    --media-background-color: transparent;
  }

  @media ${Y.o} {
    inset: 0;
    height: auto;
  }
`,c5=u.U.div.withConfig({displayName:"styles__CopyAnchor",componentId:"sc-27f4b7dc-3"})`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 326px;
  margin: 0 auto;

  @media ${Y.o} {
    position: absolute;
    top: 50%;
    left: 65.3%;
    max-width: 420px;
    margin: 0;
    transform: translateY(-50%);
  }
`,c8=(0,u.U)(tX.U).withConfig({displayName:"styles__Copy",componentId:"sc-27f4b7dc-4"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);

  @media ${Y.o} {
    gap: var(--spacing-32);
  }
`,c4=u.U.div.withConfig({displayName:"styles__Heading",componentId:"sc-27f4b7dc-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
`,c3=(0,u.U)(eL).withConfig({displayName:"styles__Kicker",componentId:"sc-27f4b7dc-6"})`
  ${y.v}
  color: var(--text-primary);

  @media ${Y.o} {
    ${y.q}
  }
`,c7=(0,u.U)(eL).withConfig({displayName:"styles__Title",componentId:"sc-27f4b7dc-7"})`
  ${y.T}
  color: var(--text-primary);
  font-feature-settings: 'ss06' 1;

  @media ${Y.o} {
    ${y.g}
  }
`,c6=u.U.p.withConfig({displayName:"styles__Body",componentId:"sc-27f4b7dc-8"})`
  ${y.a}
  margin: 0;
  color: var(--text-primary);

  @media ${Y.o} {
    ${y.L}
  }
`,c9=u.U.p.withConfig({displayName:"styles__Cue",componentId:"sc-27f4b7dc-9"})`
  ${y.t}
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  margin: 0;
  color: var(--text-primary);
  text-transform: uppercase;
`,pe=u.U.span.withConfig({displayName:"styles__ArrowWindow",componentId:"sc-27f4b7dc-10"})`
  position: relative;
  display: inline-flex;
  overflow: hidden;
`,pt=(0,u.U)(f.f.span).withConfig({displayName:"styles__ArrowCopy",componentId:"sc-27f4b7dc-11"})`
  display: inline-flex;

  ${({$overlay:e})=>e&&u.m`
      position: absolute;
      inset: 0;
    `}
`,pi={playbackId:"yDMBUEH02yv6ke4hqYz02Q7yFMYlHdjKkiLLRzG5C26TU",mobilePlaybackId:"ETcVPTjlp58U90087DaXNQhhZ1scefmjUDt2Nvjd0002z4"},pa=3*eS(3),pn={duration:1.49,times:[0,.537,1],ease:[[.65,0,.35,1],"linear"],repeat:1/0},ps={y:["0%","125%","125%"],transition:pn},po={y:["-125%","0%","0%"],transition:pn},pr=({lightSectionProgress:e})=>{let{playbackId:i,mobilePlaybackId:a}=pi,n=(0,q.f)(Y.j),{isPaused:c}=J(),u=ef(),f=(0,r.f)(100),g=u?.incomingProgress??f,[y,x]=(0,s.useState)(()=>g.get()>=1);(0,l.f)(g,"change",e=>{x(e>=1)});let v=eg(),b=dP(v,1e3*tX.I),w=an(v,pa),j=(0,d.f)(),_=b&&!j,k=(0,s.useRef)(null);cK(k,e);let C=(0,s.useRef)(null),I=(0,o.f)(C,{amount:.1}),$=n?a:i;return(0,t.jsxs)(c0,{ref:k,children:[(0,t.jsx)(c1,{children:(0,t.jsx)(c2,{ref:C,"aria-hidden":!0,children:(0,t.jsx)(p.U,{playbackId:$,muted:!0,paused:c||!y||!I},$)})}),(0,t.jsx)(c5,{children:(0,t.jsxs)(c8,{revealed:u?.isVisible,children:[(0,t.jsxs)(c4,{children:[(0,t.jsx)(c3,{level:"p",text:"From Probiotics to",play:b}),(0,t.jsx)(c7,{level:"h2",text:"(Co) Biotics",play:b&&w})]}),(0,t.jsx)(c6,{children:"Your microbiome powers every aspect of your health. Our Co-biotic supplements support sleep, energy, and nutrition by targeting both body and gut."}),(0,t.jsxs)(c9,{children:[(0,t.jsx)(h.f,{text:"Find the right co-biotic for you",play:b&&w}),(0,t.jsxs)(pe,{"aria-hidden":"true",children:[(0,t.jsx)(pt,{animate:_?ps:void 0,children:(0,t.jsx)(m.f,{name:"arrow-down",size:"sm"})}),(0,t.jsx)(pt,{$overlay:!0,initial:{y:"-125%"},animate:_?po:void 0,children:(0,t.jsx)(m.f,{name:"arrow-down",size:"sm"})})]})]})]})})]})};var pl=s.useLayoutEffect,pd=e.i(748515),pd=pd,pc=e.i(514821);e.i(191604);var pp=e.i(890979);let ph=(e,t)=>{t(e);let i=e.getSnapshot().children;i&&Object.values(i).forEach(e=>{ph(e,t)})};var pm=e.i(717020);let pu=u.m`
  background-color: transparent;
  border-color: var(--outline-neutral);

  @media (hover: hover) {
    &:hover {
      background-color: var(--state-layer-dark-hovered);
    }
  }
  &:active {
    background-color: var(--state-layer-dark-pressed);
  }
  &:focus-visible {
    background-color: var(--state-layer-dark-focused);
  }
`,pf=u.m`
  background-color: var(--color-primary-seed-green-10);
  border-color: transparent;
`,pg=u.U.button.withConfig({displayName:"styles__ChipButton",componentId:"sc-b3ea1086-0"})`
  ${y.w}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--spacing-48);
  padding: var(--spacing-16) var(--spacing-24);
  width: fit-content;
  border: var(--stroke-default) solid;
  border-radius: var(--radius-full);
  color: var(--actions-primary);
  white-space: nowrap;
  cursor: pointer;
  transition:
    opacity 0.2s ease-in-out,
    background-color 0.28s ${el.g},
    border-color 0.28s ${el.g};

  svg {
    flex-shrink: 0;
    fill: currentColor;
    stroke: currentColor;
    color: currentColor;
  }

  ${({$selected:e})=>e?pf:pu}

  /* Touch browsers hold :hover on the last tapped chip, so a chip unselected by
     tap would keep looking pressed until the next tap elsewhere. */
  @media (hover: hover) {
    &:hover {
      opacity: var(--hover);
    }
  }
  &:active {
    opacity: var(--active);
  }
  &:focus-visible {
    opacity: var(--focused);
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }
  &:disabled {
    opacity: var(--disabled);
    cursor: not-allowed;
    pointer-events: none;
  }
`,py=(0,u.U)(f.f.span).withConfig({displayName:"styles__CheckSlot",componentId:"sc-b3ea1086-1"})`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  overflow: hidden;
  color: inherit;
`,px=(0,u.U)(f.f.span).withConfig({displayName:"styles__CheckIcon",componentId:"sc-b3ea1086-2"})`
  display: inline-flex;
  padding-right: var(--spacing-8);
  color: inherit;
`,pv={duration:.32,ease:el.J},pb={duration:0},pw={x:pv,opacity:{duration:.18,delay:.05}},pj={selected:e=>({width:"auto",transition:e?pb:pv}),unselected:e=>({width:0,transition:e?pb:pv})},p_={selected:e=>({x:0,opacity:1,transition:e?pb:pw}),unselected:e=>({x:-24,opacity:0,transition:e?pb:pw})},pk=({selected:e,showIcon:i=!0,label:a,...n})=>{let s=(0,d.f)()??!1;return(0,t.jsxs)(pg,{...n,type:"button","aria-pressed":e,$selected:e,children:[i&&(0,t.jsx)(py,{"aria-hidden":"true",initial:!1,animate:e?"selected":"unselected",variants:pj,custom:s,children:(0,t.jsx)(px,{variants:p_,custom:s,children:(0,t.jsx)(m.f,{name:"checkmark",size:"md"})})}),a]})},pC=u.U.div.withConfig({displayName:"styles__SplitWrapper",componentId:"sc-b84b7ffc-0"})`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  @media ${Y.o} {
    flex-direction: row;
  }
`,pI=u.U.div.withConfig({displayName:"styles__SplitPanel",componentId:"sc-b84b7ffc-1"})`
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;

  @media ${Y.o} {
    ${({$basis:e})=>e&&`flex: 0 0 ${e};`}
  }
`,p$=({left:e,right:i,...a})=>(0,t.jsxs)(pC,{...a,children:[(0,t.jsx)(pI,{$basis:"50%",children:e}),(0,t.jsx)(pI,{$basis:"50%",children:i})]});var pN=e.i(116895),pU=e.i(897289),pS=e.i(312895);let pM={hidden:{opacity:0,y:24},visible:{opacity:1,y:0,transition:{duration:.8,ease:eA}}},pE={enter:e=>({opacity:0,x:80*e}),center:{opacity:1,x:0,transition:{duration:.72,ease:eq}},exit:e=>({opacity:0,x:-(80*e),transition:{duration:.72,ease:eq}})},pR={shown:{clipPath:"inset(0% 0% 0% 0%)",zIndex:0},exit:e=>({clipPath:1===e?"inset(0% 100% 0% 0%)":"inset(0% 0% 0% 100%)",zIndex:1,transition:{clipPath:{duration:.9,ease:eq},zIndex:{duration:0}}})};var pz=pd,pT=e.i(567451),pL=e.i(158950);let pP=e=>e.pages.filter(e=>e.is_active).sort((e,t)=>e.sort_order-t.sort_order),pB=(e,t)=>e.pages.find(e=>e.id===t),pA=(e,t)=>e?.questions?.flatMap(e=>e.options).filter(e=>t.includes(e.id))??[];function pF(e,t,i,a){let n=pP(e),s=n.findIndex(e=>e.id===i);if(-1===s)return null;let o=n[s],r=n.slice(s+1);if(null!=o.track){let e=r.find(e=>e.track===o.track);if(e)return e.id}else if(r[0]&&null==r[0].track)return r[0].id;for(let s of((e,t,i)=>{let a=e.tracks??[];if(0===a.length)return[];let n=t.map(t=>pB(e,t)).filter(e=>void 0!==e),s=new Set(n.map(e=>e.track)),o=new Set(n.flatMap(e=>pA(e,(e.questions??[]).flatMap(e=>i[e.id]??[]))).map(e=>e.track));return a.filter(e=>o.has(e.id)&&!s.has(e.id)).sort((e,t)=>e.ranked_weight-t.ranked_weight||e.name.localeCompare(t.name))})(e,[...t,i],a)){let e=n.find(e=>e.track===s.id);if(e)return e.id}return r.find(e=>null==e.track)?.id??null}let pY=(e,t,i)=>t.flatMap(t=>{let a=pB(e,t),n=a?.questions?.[0];return n?pA(a,i[n.id]??[]).map(t=>({survey_id:e.id,question_id:n.id,question:n.question,option_id:t.id,option_text:t.option,answer_text:t.option})):[]}),pq=e=>pF(e.survey,e.history,e.pageId,e.answers),pD=(0,pT.g)({types:{context:{},events:{},input:{}},actors:{submitAnswers:(0,pm.H)(async()=>{throw Error("submitAnswers actor was not provided")})},guards:{hasSelection:({context:e})=>{let t;return!(t=pB(e.survey,e.pageId)?.questions?.[0])||(e.answers[t.id]?.length??0)>0},isLastPage:({context:e})=>null===pq(e),hasHistory:({context:e})=>e.history.length>0},actions:{select:(0,pL.f)(({context:e,event:t})=>((0,pT.d)(t,"SELECT"),{answers:{...e.answers,[t.questionId]:t.optionIds}})),advance:(0,pL.f)(({context:e})=>({pageId:pq(e)??e.pageId,history:[...e.history,e.pageId],submitError:null})),goBack:(0,pL.f)(({context:e})=>{let t=[...e.history];return{pageId:t.pop()??e.pageId,history:t,submitError:null}})}}).createMachine({id:"memberQuiz",context:({input:e})=>({survey:e.survey,pageId:pP(e.survey)[0].id,answers:{},history:[],submitError:null,qualifiedTracks:[]}),initial:"question",states:{question:{on:{SELECT:{actions:"select"},CONTINUE:[{guard:(0,pz.k)(["hasSelection","isLastPage"]),actions:"advance",target:"submitting"},{guard:"hasSelection",actions:"advance",target:"question",reenter:!0}],BACK:{guard:"hasHistory",actions:"goBack"}}},submitting:{invoke:{src:"submitAnswers",input:({context:e})=>({surveyId:e.survey.id,surveyResponses:pY(e.survey,e.history,e.answers)}),onDone:{target:"submitted",actions:(0,pL.f)({qualifiedTracks:({event:e})=>e.output.qualified_tracks??[]})},onError:{target:"question",actions:["goBack",(0,pL.f)({submitError:({event:e})=>{var t;let i;return t=e.error,401===(i=t?.httpStatusCode)||403===i?"Sign in to submit your answers.":"Something went wrong while saving. Please try again."}})]}}},submitted:{}}}),pH=e=>{let t=e.closest("[data-reveal-panel]")?.querySelector(":scope > [data-reveal-runway]"),i=t?t.getBoundingClientRect().top:e.getBoundingClientRect().bottom;return window.scrollY+i-window.innerHeight},pW=({className:e})=>(0,t.jsxs)("svg",{className:e,width:"24",height:"24",viewBox:"0 0 24 24",fill:"none","aria-hidden":!0,xmlns:"http://www.w3.org/2000/svg",children:[(0,t.jsx)("path",{d:"M11.9985 2.00037C14.5748 2.00037 16.9229 2.97538 18.6958 4.57556L17.9878 5.28357C16.3967 3.86386 14.2987 3.00037 11.9985 3.00037C7.02797 3.00037 2.99854 7.0298 2.99854 12.0004C2.99854 16.9709 7.02797 21.0004 11.9985 21.0004C16.9691 21.0004 20.9985 16.9709 20.9985 12.0004C20.9985 11.1085 20.8671 10.2474 20.6255 9.43396L21.4185 8.64099C21.793 9.6911 21.9985 10.8216 21.9985 12.0004C21.9985 17.5232 17.5214 22.0004 11.9985 22.0004C6.47569 22.0004 1.99854 17.5232 1.99854 12.0004C1.99854 6.47752 6.47569 2.00037 11.9985 2.00037Z",fill:"currentColor"}),(0,t.jsx)("path",{d:"M7.33374 9.99955L12.0004 14.6662L23.3337 3.33289",stroke:"currentColor"})]}),pO=u.U.section.withConfig({displayName:"styles__Root",componentId:"sc-7cb954e-0"})`
  position: relative;
  min-height: 100vh;
  min-height: 100lvh;
  background: var(--fill-primary);

  @media ${Y.o} {
    height: 100vh;
    height: 100lvh;
  }
`,pV=u.U.div.withConfig({displayName:"styles__Media",componentId:"sc-7cb954e-1"})`
  position: relative;
  height: 100%;
  overflow: hidden;
  background: var(--fill-tertiary);
`,pG=(0,u.U)(f.f.div).withConfig({displayName:"styles__MediaImage",componentId:"sc-7cb954e-2"})`
  position: absolute;
  inset: 0;

  img {
    object-fit: cover;
  }
`,pQ=u.U.div.withConfig({displayName:"styles__MediaFade",componentId:"sc-7cb954e-3"})`
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    transparent 70%,
    color-mix(in srgb, var(--fill-tertiary) 40%, transparent) 94%
  );
`,pX=(0,u.U)(f.f.div).withConfig({displayName:"styles__Content",componentId:"sc-7cb954e-4"})`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 390px;
  min-height: 100vh;
  min-height: 100lvh;
  margin: 0 auto;
  padding-bottom: 92px;
  color: var(--text-primary);

  @media ${Y.o} {
    max-width: none;
    min-height: 0;
    height: 100%;
    margin: 0;
    padding-bottom: min(132px, 14.7vh);
  }
`,pZ=(0,u.U)(f.f.div).withConfig({displayName:"styles__Nav",componentId:"sc-7cb954e-5"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);

  @media ${Y.o} {
    padding: 0 var(--spacing-24);
  }
`,pJ=u.U.div.withConfig({displayName:"styles__NavRow",componentId:"sc-7cb954e-6"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-16);
  padding: var(--spacing-16);

  @media ${Y.o} {
    padding: var(--spacing-16) 0;
  }
`,pK=u.U.div.withConfig({displayName:"styles__BackSlot",componentId:"sc-7cb954e-7"})`
  flex-shrink: 0;
  width: 48px;
  visibility: ${({$hidden:e})=>e?"hidden":"visible"};
`,p0=u.U.div.withConfig({displayName:"styles__ProgressSlot",componentId:"sc-7cb954e-8"})`
  padding: 0 var(--spacing-24);

  @media ${Y.o} {
    padding: 0;
  }
`,p1=u.U.p.withConfig({displayName:"styles__NavTitle",componentId:"sc-7cb954e-9"})`
  ${y.r}
  flex: 1;
  min-width: 0;
  margin: 0;
  color: var(--text-primary);
  text-align: center;
  font-feature-settings: 'ss06' 1;
`,p2=u.U.span.withConfig({displayName:"styles__StepCounter",componentId:"sc-7cb954e-10"})`
  ${y.t}
  flex-shrink: 0;
  width: 52px;
  color: var(--text-primary);
  text-transform: uppercase;
  text-align: right;
  visibility: ${({$hidden:e})=>e?"hidden":"visible"};
`,p5=u.U.span.withConfig({displayName:"styles__StepCounterDigits",componentId:"sc-7cb954e-11"})`
  ${eD.M}
`,p8=u.U.span.withConfig({displayName:"styles__VisuallyHidden",componentId:"sc-7cb954e-12"})`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,p4=u.U.div.withConfig({displayName:"styles__Body",componentId:"sc-7cb954e-13"})`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 0 var(--spacing-24);

  @media ${Y.o} {
    width: 100%;
    padding: 0 14.4%;
  }
`,p3=(0,u.U)(tX.U).withConfig({displayName:"styles__StepArea",componentId:"sc-7cb954e-14"})`
  position: relative;
  flex: 1;
  margin-top: var(--spacing-32);

  @media ${Y.o} {
    margin-top: var(--spacing-64);
  }
`,p7=(0,u.U)(f.f.div).withConfig({displayName:"styles__Step",componentId:"sc-7cb954e-15"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);
`,p6=u.U.div.withConfig({displayName:"styles__Header",componentId:"sc-7cb954e-16"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`,p9=u.U.p.withConfig({displayName:"styles__Kicker",componentId:"sc-7cb954e-17"})`
  ${y.O}
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  margin: 0 0 var(--spacing-16);
  color: var(--text-primary);
  text-transform: uppercase;

  @media ${Y.o} {
    margin-bottom: var(--spacing-24);
  }
`,he=(0,u.U)(eL).withConfig({displayName:"styles__Title",componentId:"sc-7cb954e-18"})`
  ${y.q}
  color: var(--text-primary);
`,ht=u.U.p.withConfig({displayName:"styles__Subtitle",componentId:"sc-7cb954e-19"})`
  ${y.l}
  margin: 0;
  color: var(--text-primary);
`,hi=u.U.p.withConfig({displayName:"styles__ListTitle",componentId:"sc-7cb954e-20"})`
  ${y.v}
  margin: 0 0 var(--spacing-8);
  color: var(--text-primary);
`,ha=u.U.ul.withConfig({displayName:"styles__List",componentId:"sc-7cb954e-21"})`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
`,hn=u.U.li.withConfig({displayName:"styles__ListItem",componentId:"sc-7cb954e-22"})`
  ${y.l}
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-16);
  padding: var(--spacing-8) 0;
  color: var(--text-primary);

  svg {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    margin-top: 2px;
  }
`,hs=u.U.div.withConfig({displayName:"styles__OptionList",componentId:"sc-7cb954e-23"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-16);
`,ho=u.U.p.withConfig({displayName:"styles__Status",componentId:"sc-7cb954e-24"})`
  ${y.a}
  margin: 0;
  color: var(--text-secondary);
`,hr=(0,u.U)(ho).withConfig({displayName:"styles__ErrorStatus",componentId:"sc-7cb954e-25"})`
  margin-top: var(--spacing-24);
  color: var(--text-error);
`,hl=(0,u.U)(tX.U).withConfig({displayName:"styles__Actions",componentId:"sc-7cb954e-26"})`
  display: flex;
  gap: var(--spacing-16);
  margin-top: var(--spacing-40);

  > * {
    flex: 1;
  }

  @media (hover: none) {
    > button:hover:not(:disabled) {
      opacity: 1;
    }
    > button:active:not(:disabled) {
      opacity: var(--active);
    }
  }

  @media ${Y.o} {
    > * {
      flex: none;
    }
  }
`,hd=u.U.span.withConfig({displayName:"styles__ContinueContent",componentId:"sc-7cb954e-27"})`
  ${eD.M}
  display: grid;
  place-items: center;

  > * {
    grid-area: 1 / 1;
  }
`,hc=u.U.span.withConfig({displayName:"styles__ContinueLabel",componentId:"sc-7cb954e-28"})`
  ${eD.M}
  visibility: ${({$hidden:e})=>e?"hidden":"visible"};
`,hp=({steps:e,progress:i=0,canGoBack:a=!1,backDisabled:n=!1,onBack:s})=>{let o=!!e;return(0,t.jsxs)(pZ,{variants:pM,children:[(0,t.jsxs)(pJ,{children:[(0,t.jsx)(pK,{$hidden:!a,children:(0,t.jsx)(tr.f,{glass:!0,light:!0,size:"sm","aria-label":"Previous question",disabled:!a||n,onClick:s,children:(0,t.jsx)(m.f,{name:"arrow-left",size:"sm"})})}),(0,t.jsx)(p1,{children:"(Co)Biotics"}),(0,t.jsx)(p2,{$hidden:!o,children:e&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(p8,{children:["Step ",e.current," of ",e.total]}),(0,t.jsxs)(p5,{"aria-hidden":!0,children:[e.current," / ",e.total]})]})})]}),(0,t.jsx)(p0,{children:(0,t.jsx)(tl.f,{variety:"bar",light:!0,fluid:!0,progress:i,"aria-label":"Quiz progress"})})]})},hh={dm:pS.g.DAILY_MULTIVITAMIN,pm:pS.g.SLEEP_RESTORE,am:pS.g.ENERGY_FOCUS},hm=e=>({quizName:e.name.split("_").join(" "),quizId:e.name,location:window.location.pathname}),hu=pD.provide({actors:{submitAnswers:(0,pm.H)(({input:e})=>(0,pU.G)(e.surveyId,{survey_responses:e.surveyResponses,create_new_user_survey:!0}))}}),hf=({question:e,selectedOptionIds:i,onChange:a,play:n})=>{let s=e.is_multiple_choice,o=`question-${e.id}`;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(p6,{children:[(0,t.jsx)(he,{id:o,level:"h2",text:e.question,play:n}),s&&(0,t.jsx)(ht,{children:"Select all that apply."})]}),(0,t.jsx)(hs,{role:"group","aria-labelledby":o,children:e.options.map(e=>{let n=i.includes(e.id);return(0,t.jsx)(pk,{label:e.option,selected:n,onClick:()=>{let t;return a(s?(t=e.id,i.includes(t)?i.filter(e=>e!==t):[...i,t]):[e.id])}},e.id)})})]})},hg=({page:e,play:i})=>{let a=e.static_contents??[],n=a.length>0;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(p6,{children:[n&&(0,t.jsxs)(p9,{children:[(0,t.jsx)(i2.f,{name:"feeds-the-microbiome",size:"sm"}),"Did you know?"]}),(0,t.jsx)(he,{level:"h2",text:e.title??e.page_name,play:i}),!n&&e.subtitle&&(0,t.jsx)(ht,{children:e.subtitle})]}),n&&(0,t.jsxs)("div",{children:[e.subtitle&&(0,t.jsx)(hi,{children:e.subtitle}),(0,t.jsx)(ha,{children:a.map(e=>(0,t.jsxs)(hn,{children:[(0,t.jsx)(pW,{}),String(e)]},String(e)))})]})]})},hy=({image:e,direction:i=1,children:a})=>{let n=(0,q.f)(Y.j),s={custom:i,variants:pR,initial:"shown",animate:"shown",exit:(0,d.f)()?void 0:"exit"};return n?(0,t.jsx)(t.Fragment,{children:a}):(0,t.jsx)(p$,{left:(0,t.jsxs)(pV,{"aria-hidden":!0,children:[(0,t.jsx)(ad.f,{initial:!1,custom:i,children:e&&(0,t.jsx)(pG,{...s,children:(0,t.jsx)(c.default,{src:e,alt:"",fill:!0,sizes:"50vw"})},e)}),(0,t.jsx)(pQ,{})]}),right:a})},hx=({survey:e,onQuizCompleted:i,hasRevealedNextSection:a,onContinueAfterSubmit:n})=>{let o,[r,l,c]=function(e,...[t]){return function(e,...[t]){let i=function(e,...[t]){let[[i,a],n]=(0,s.useState)(()=>{let i=(0,pc.f)(e,t);return[e.config,i]});if(e.config!==i){let i=(0,pc.f)(e,{...t,snapshot:a.getPersistedSnapshot({__unsafeAllowInlineActors:!0})});n([e.config,i]),a=i}return pl(()=>{a.logic.implementations=e.implementations}),a}(e,t),a=(0,s.useCallback)(()=>i.getSnapshot(),[i]),n=(0,s.useCallback)(e=>{let{unsubscribe:t}=i.subscribe({next:e,error:e});return t},[i]),o=(0,pp.useSyncExternalStore)(n,a,a),r="status"in o?o:void 0;if(r?.status==="error")throw r.error;return(0,s.useEffect)(()=>(i.start(),()=>{let e,t;e=[],ph(i,t=>{e.push([t,t.getSnapshot()]),t.observers=new Set}),t=i.system.getSnapshot?.(),i.stop(),i.system._snapshot=t,e.forEach(([e,t])=>{e._processingStatus=0,e._snapshot=t})}),[i]),[o,i.send,i]}(e,t)}(hu,{input:{survey:e}}),{pageId:p,answers:h,history:m,submitError:u,qualifiedTracks:f}=r.context,g=(0,s.useRef)(i);g.current=i;let y=pB(e,p),x=y?.questions?.[0],v=((e=0)=>{let t=(0,d.f)(),i=eg();return{variants:(0,s.useMemo)(()=>({hidden:{},visible:{transition:{staggerChildren:.14,delayChildren:e}}}),[e]),initial:!t&&"hidden",animate:t||i?"visible":"hidden"}})(),[b,w]=(0,s.useState)(1),[j,_]=(0,s.useState)(!1),k={custom:b,variants:pE,initial:!(o=(0,d.f)())&&"enter",animate:"center",exit:o?void 0:"exit"},C=eg(),I=ef(),$=(0,q.f)(Y.j),N=y?`page-${y.id}`:"missing",U=!!x&&!x.is_multiple_choice,S=r.matches("question"),M=r.matches("submitting"),E=r.matches("submitted"),R=r.can({type:"CONTINUE"}),z=M||E&&!a,T=E&&a;(0,s.useEffect)(()=>{E&&((0,ao.z)("Quiz Completed",{...hm(e),results:pY(e,m,h),qualifiedTracks:f.map(e=>e.name.toUpperCase())}),g.current(Array.from(new Set(f.flatMap(e=>{let t=hh[e.name.toLowerCase()];return t?[t]:[]})))))},[E,f,e,m,h]);let L=S?m.length:m.length-1,P=L+1,B=()=>{if(T)return void n();let t=c.getSnapshot();if(t.can({type:"CONTINUE"})){if(y&&x&&!u){let i,a=t.context.answers[x.id]??[];(0,ao.z)("Quiz Question Answered",{...hm(e),question:x.question,response:pA(y,a).map(e=>e.option),screenName:y.page_name||null,sectionName:(i=y.track,e.tracks?.find(e=>e.id===i)?.name.toUpperCase()??null)})}w(1),_(!!u),l({type:"CONTINUE"})}},A=P+((e,t,i,a)=>{let n=t,s=i,o=0;for(;o<e.pages.length;){let t=pF(e,n,s,a);if(null===t)break;n=[...n,s],s=t,o+=1}return o})(e,m,p,h),F=L>0?{current:P,total:A}:void 0,D=E?100:F?P/A*100:7,H=null;return y&&x?H=(0,t.jsx)(hf,{question:x,selectedOptionIds:h[x.id]??[],onChange:e=>{c.getSnapshot().context.pageId===y.id&&(l({type:"SELECT",questionId:x.id,optionIds:e}),U&&B())},play:C}):y&&(H=(0,t.jsx)(hg,{page:y,play:C})),(0,t.jsx)(hy,{image:y?.desktop_background_image,direction:b,children:(0,t.jsxs)(pX,{...v,children:[(0,t.jsx)(hp,{steps:F,progress:D,canGoBack:L>0,backDisabled:!S,onBack:()=>{w(-1),l({type:"BACK"})}}),(0,t.jsxs)(p4,{children:[(0,t.jsx)(p3,{revealed:I?.isVisible,from:$?"right":"below",children:(0,t.jsx)(ad.f,{mode:"popLayout",initial:!1,custom:b,children:(0,t.jsx)(p7,{...k,children:H},N)})}),u&&(0,t.jsx)(hr,{role:"alert",children:u}),(0,t.jsx)(hl,{revealed:I?.isVisible,delayStep:1,children:!z&&(!U||u)&&(0,t.jsx)(tr.f,{size:"md",disabled:!R&&!T&&!z,onClick:B,"aria-busy":z,"aria-label":z?"Saving your answers":void 0,children:(0,t.jsxs)(hd,{children:[(0,t.jsx)(hc,{$hidden:z,children:u||z&&j?"Try again":"Continue"}),z&&(0,t.jsx)(pN.f,{size:.5})]})})})]})]})})},hv=({lightSectionProgress:e,onQuizCompleted:i})=>{let a,n=(0,s.useRef)(null);cK(n,e);let o=ef(),r=o?.gateOutgoing,l=o?.revealNext,d=(0,s.useCallback)(()=>{if(l)return void l();let e=n.current;e&&window.scrollBy({top:e.getBoundingClientRect().bottom})},[l]),[c,p]=(0,s.useState)(!1),h=(0,s.useCallback)(e=>{i?.(e),p(!0)},[i]),[m,u]=(0,s.useState)({status:"loading"}),f=!c&&"error"!==m.status;a=eI(),(0,s.useEffect)(()=>{let e=n.current;if(!f||!e)return;let t=window.scrollY<=pH(e)+1,i=()=>{let i=pH(e),n=window.scrollY>i+1;if(!t){t=!n;return}n&&(a(i),window.scrollY>i+1&&window.scrollTo({top:i,behavior:"instant"}))};return window.addEventListener("scroll",i,{passive:!0}),()=>window.removeEventListener("scroll",i)},[f,n,a]),(0,s.useEffect)(()=>(r?.(f),()=>r?.(!1)),[r,f]),(0,s.useEffect)(()=>{c&&d()},[c,d]);let g=!o||o.isRevealed,[y,x]=(0,s.useState)(!1);(0,s.useEffect)(()=>{c&&g&&x(!0)},[c,g]);let[v,b]=(0,s.useState)(0),w=(0,s.useCallback)(()=>{u({status:"loading"}),b(e=>e+1)},[]);return(0,s.useEffect)(()=>{let e=!1,t=0,i=i=>{e||(e=!0,window.clearTimeout(t),u(i))};return t=window.setTimeout(()=>i({status:"error"}),1e4),(0,pU.B)("biotics_ch4_oct2026_v1").then(e=>i({status:"ready",survey:e})).catch(()=>i({status:"error"})),()=>{e=!0,window.clearTimeout(t)}},[v]),(0,t.jsx)(pO,{ref:n,"data-dd-action-name":"Quiz click",children:"ready"===m.status?(0,t.jsx)(hx,{survey:m.survey,onQuizCompleted:h,hasRevealedNextSection:y,onContinueAfterSubmit:d}):(0,t.jsx)(hy,{children:(0,t.jsxs)(pX,{children:[(0,t.jsx)(hp,{}),(0,t.jsxs)(p4,{children:[(0,t.jsx)(p3,{children:"loading"===m.status?(0,t.jsx)(ho,{children:"Loading quiz…"}):(0,t.jsx)(p7,{children:(0,t.jsxs)(p6,{children:[(0,t.jsx)(he,{level:"h2",text:"We couldn’t load your quiz."}),(0,t.jsx)(ht,{children:"Check your connection and try again."})]})})}),"error"===m.status&&(0,t.jsx)(hl,{children:(0,t.jsx)(tr.f,{size:"md",onClick:w,children:"Try again"})})]})]})})})};var hb=e.i(855938),hw=e.i(833874),hj=e.i(115669),h_=e.i(820874),hk=e.i(546868),hC=e.i(963738),hI=e.i(68939),h$=e.i(207203),hN=e.i(285003);let hU=u.U.div.withConfig({displayName:"styles__CarouselPinRegion",componentId:"sc-6b7d42d2-0"})`
  @media ${Y.w} {
    position: relative;
    height: ${({$slots:e})=>`calc(${e} * 100dvh)`};
  }
`,hS=u.U.div.withConfig({displayName:"styles__CarouselPin",componentId:"sc-6b7d42d2-1"})`
  @media ${Y.w} {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100lvh;
    overflow: hidden;
  }
`,hM=(0,u.U)(hN.f).withConfig({displayName:"styles__CartButtonSlot",componentId:"sc-6b7d42d2-2"})`
  position: fixed;
  top: var(--spacing-16);
  right: var(--spacing-16);
  z-index: 10;
`,hE=u.U.sup.withConfig({displayName:"styles__CartCount",componentId:"sc-6b7d42d2-3"})`
  color: inherit;
`,hR=e=>{let t=e.closest("[data-reveal-panel] > *"),i=t?.previousElementSibling;return t&&i?Math.max(0,i.getBoundingClientRect().bottom-t.getBoundingClientRect().top):0},hz=e=>window.scrollY+e.getBoundingClientRect().bottom+hR(e),hT=u.U.div.withConfig({displayName:"styles__Root",componentId:"sc-48783b8e-0"})`
  position: relative;
  width: 100%;
`,hL=(0,u.U)(f.f.div).withConfig({displayName:"styles__Statements",componentId:"sc-48783b8e-1"})`
  position: relative;
`,hP=u.U.section.withConfig({displayName:"styles__Section",componentId:"sc-48783b8e-2"})`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-40);
  width: 100%;
  /* lvh avoids a resize-triggered layout thrash as Safari's toolbar toggles on scroll; vh is the fallback */
  min-height: 100vh;
  min-height: 100lvh;
  color: var(--text-inverse-primary);
`,hB=u.U.div.withConfig({displayName:"styles__StatementSection",componentId:"sc-48783b8e-3"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  height: 352px;
  width: 100%;
  padding: 0 var(--spacing-32);

  @media ${Y.o} {
    height: 350px;
    padding: unset;
    /* justify-content: space-between; */
  }
`,hA=u.U.div.withConfig({displayName:"styles__Statement",componentId:"sc-48783b8e-4"})`
  ${y.S}
  position: relative;
  z-index: 1;
  max-width: 326px;
  /* padding: 0 var(--spacing-32); */
  color: var(--text-inverse-primary);
  text-align: center;

  /* sup and sub sit out the reset so trial marks keep the browser's smaller,
     raised treatment instead of inheriting full display size. */
  *:not(sup):not(sub) {
    font: inherit;
    color: inherit;
  }

  sup,
  sub {
    color: inherit;
  }

  sup {
    vertical-align: -0.25em;
  }

  b,
  strong {
    font-weight: 500;
  }

  @media ${Y.o} {
    ${y.g}
    max-width: 806px;
  }
`,hF=(0,u.U)(pN.f).withConfig({displayName:"styles__Loader",componentId:"sc-48783b8e-5"})`
  &,
  & * {
    color: inherit;
  }
`,hY=({carouselRegionRef:e,...i})=>{let a=(0,d.f)(),{sectionRef:n,faded:r}=(e=>{let t=(0,s.useRef)(null),i=ef(),a=(0,o.f)(t,{amount:.9}),n=i?i.isVisible:a,r=(0,d.f)(),l=(0,eo.x)(),c=(0,s.useRef)({lenis:l,shouldReduceMotion:r,carouselRegionRef:e});(0,s.useEffect)(()=>{c.current={lenis:l,shouldReduceMotion:r,carouselRegionRef:e}},[l,r,e]);let p=(0,s.useRef)(!1),[h,m]=(0,s.useState)(!1);return(0,s.useEffect)(()=>{let e=t.current;if(!n||p.current||!e)return;if(p.current=!0,hz(e)<=window.scrollY)return void m(!0);let{lenis:i,shouldReduceMotion:a,carouselRegionRef:s}=c.current,o=window.scrollY,r=!1,l=0;i?.stop();let d=(0,er.d)(),h=()=>{let e=Math.abs(window.scrollY-o);e>=ec()/2?(o=window.scrollY,i?.stop()):e>2&&window.scrollTo({top:o,behavior:"instant"})};window.addEventListener("scroll",h,{passive:!0});let u=()=>{r=!0,d()},f=()=>{window.removeEventListener("scroll",h);let t=s?.current,n=t?window.scrollY+t.getBoundingClientRect().top+hR(t)+.4*Math.max(0,t.offsetHeight-window.innerHeight):hz(e);i?(i.start(),i.scrollTo(n,{immediate:!!a,force:!0,lock:!0,onComplete:u})):(window.scrollTo({top:n,behavior:a?"instant":"smooth"}),u())},g=window.setTimeout(()=>{m(!0),l=window.setTimeout(f,800*!a)},4e3);return()=>{window.clearTimeout(g),window.clearTimeout(l),window.removeEventListener("scroll",h),r||(d(),i?.start(),p.current=!1,m(!1))}},[n]),{sectionRef:t,faded:h}})(e),l=sx();return(0,s.useEffect)(()=>{l?.setBlurred(r)},[r,l]),(0,t.jsx)(hT,{...i,children:(0,t.jsx)(hL,{initial:!1,animate:{opacity:+!r},transition:{duration:.8*!a,ease:"easeInOut"},children:(0,t.jsxs)(hP,{ref:n,children:[(0,t.jsxs)(hB,{children:[(0,t.jsx)(hA,{children:"Thanks for letting us get to know you."}),(0,t.jsx)(hA,{children:"Based on your answers, here's what we recommend."})]}),(0,t.jsx)(hF,{})]})})})},hq=[{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1789665858/member-experience/chapter4/whats-next-dm.png",sku:pS.g.DAILY_MULTIVITAMIN,skuLabel:"DM-02™",title:"Daily Multivitamin",badgeCallout:"Save 25%",productCopy:"DM-02® is microbiome-formulated to help fill daily nutrient gaps, promoting healthy aging with 100% Daily Value of 20 essential vitamins and minerals.°"},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1789665858/member-experience/chapter4/whats-next-am.png",sku:pS.g.ENERGY_FOCUS,skuLabel:"AM-02™",title:"Focus + Energy",badgeCallout:"Save 25%",productCopy:"AM-02® is microbiome-formulated to deliver caffeine-free energy that sharpens attention and fights mental fatigue with ginseng root and B vitamins.°"},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1789665858/member-experience/chapter4/whats-next-pm.png",sku:pS.g.SLEEP_RESTORE,skuLabel:"PM-02™",title:"Sleep + Restore",badgeCallout:"Save 25%",productCopy:"PM-02® is microbiome-formulated to improve sleep quality and balance natural sleep cycles with low-dose melatonin and ashwagandha.°"}],hD=({playbackId:e,mobilePlaybackId:i,recommendedSkus:a=[]})=>{let n=(0,q.f)(Y.v),{isPaused:o}=J(),{regionRef:r,scrollProgress:l}=oh(!n),{openCart:d,userCart:c}=(0,s.useContext)(hb.$),{getProduct:p,currencyCode:h}=(0,s.useContext)(hw.R),m=ar(),u=[{type:"text",title:"● RECOMMENDED FOR YOU"},...(a.length?a.flatMap(e=>hq.find(t=>t.sku===e)??[]):hq).map(e=>{let t=p(e.sku),i=h$.U[e.sku],a=(0,h_.f)(t)??"",n=i?.upsell?.accountDiscountAmt??0,s=(0,hk.f)(n,h)??0,o=s>0?(Number(a)-s).toFixed(2):n>0?(0,hC.M)(a,hI.O):null,r=s>0?t.price:a;return{type:"product",...e,currentPrice:(0,hj.i)(o??a,h),originalPrice:o?(0,hj.i)(r,h):void 0,buttonLabel:"Add to Cart",onButtonClick:()=>{var t;m("Add to Cart",{product_sku:t=e.sku}),d({skus:[t],promoCode:"MEMBER25"})}}}),{type:"text",title:"● There’s More to Seed"},on,os];return(0,t.jsxs)(sv,{playbackId:e,mobilePlaybackId:i,isMobile:n,isPaused:o,children:[(0,t.jsx)(hY,{carouselRegionRef:n?void 0:r}),c.isEmpty()?null:(0,t.jsxs)(hM,{color:"snowwhite",size:"medium",onClick:()=>{m("Cart"),d()},children:["Cart",(0,t.jsxs)(hE,{"aria-label":`${c.count()} items in cart`,children:[" ",c.count()]})]}),(0,t.jsx)(hU,{ref:r,$slots:4,children:(0,t.jsx)(hS,{children:(0,t.jsx)(op,{glass:!1,cards:u,pinned:!0,scrollProgress:l})})})]})},hH=["We","got","your","bac•"];var hW=e.i(295378);let hO=u.Q`
  main {
    ${eD.Q}
    background-color: var(--fill-primary);
  }

  // The chapter entrance drops the site nav in from above, so keep it hidden
  // while the member resolves — it then appears exactly once, with the
  // choreography, instead of flashing here and vanishing the moment the
  // entrance timeline builds. Reduced motion skips the entrance, so the nav
  // stays put there.
  @media (prefers-reduced-motion: no-preference) {
    header[role='banner'] {
      opacity: 0;
      visibility: hidden;
    }
  }
`,hV=u.U.div.withConfig({displayName:"styles__Wrapper",componentId:"sc-47e208f2-0"})`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  height: 100lvh;
  width: 100%;
  background-color: var(--fill-primary);
`,hG={[n.r]:{ch1:{Component:()=>{let e=to(),{footerDisclaimerConfig:i}=(0,H.w)(),{publishLightSection:a,publishMediaFreeSection:n}=e,o=(0,s.useCallback)(e=>{a(e),n(e)},[a,n]);return(0,t.jsx)(Q,{chapterId:1,children:(0,t.jsxs)(Z,{children:[(0,t.jsxs)(eC,{onRevealMotionValues:e.publishReveal,children:[(0,t.jsx)(e7,{chapterId:1,headline:"Your journey starts now",subcopy:"You've taken the first step toward nurturing your body's most vital system—the microbiome.",backgroundPlaybackId:"5CpM8wtWdIG2WPDx00k00Jt01vOKpLzIK9x01Ty16bAus02Y",backgroundMobilePlaybackId:"u00s23vGJHfM01vEAjc00QQUJI00OEkuOqtp00qU4pOPdnPw",backgroundPosterSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1786384357/member-experience/chapter1/chapter-1-hero-poster.jpg"}),(0,t.jsx)(tn,{section:1,children:(0,t.jsx)(iM,{onScrollProgress:o})}),(0,t.jsx)(tn,{section:2,children:(0,t.jsx)(iK,{playbackId:"G5zLPU67dLJ6q008901cRviWwY01cE8NMR5g9OCHszoiSA"})}),(0,t.jsx)(tn,{section:3,children:(0,t.jsx)(sn,{bloatingPlaybackId:"902HImQMLmythn02jvExSVrsfb8H02k831S7dXeDTTH5rE",workingPlaybackId:"maBKB02xQZh3LVjSPG27bEYbGNI8Z1A022NMxyNoCjHdQ"})}),(0,t.jsx)(tn,{section:4,children:(0,t.jsx)(og,{playbackId:"srFdtTD9wrpfnu1OfBlMoFH02Zl76yDYFUqKtNOdUS74",mobilePlaybackId:"Ovy8o1ITWZFa3gBioJHDzHYLl5MxczFr3g5pkGBtUBY"})}),(0,t.jsx)(ta,{children:(0,t.jsx)(oZ,{lines:o0,playbackId:"XRoTG32UTX8qSuhHINOwNhFnVNCYuH01aXnJ7Q5T9i5s",onInView:e.publishEnderNav})})]}),(0,t.jsx)(tN,{signals:e.signals}),(0,t.jsx)(oJ.f,{children:(0,t.jsx)(oK.f,{backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752265586/library/footer/footer-fpo.jpg",footerDisclaimerConfig:i})})]})})},label:"One",chapterNumber:1},ch2:{Component:()=>(0,t.jsx)(Q,{chapterId:2,children:(0,t.jsx)(Z,{children:(0,t.jsx)(lZ,{})})}),label:"Two",chapterNumber:2},ch3:{Component:()=>{let e=to(),{data:i}=(0,o1.X)(),{productCode:a,footerDisclaimerConfig:n}=(0,H.w)(),s=(0,o2.n)(i,a);return(0,t.jsx)(Q,{chapterId:3,children:(0,t.jsxs)(Z,{children:[(0,t.jsxs)(eC,{onRevealMotionValues:e.publishReveal,children:[(0,t.jsx)(e7,{chapterId:3,headline:"Your consistency is showing",subcopy:(0,t.jsxs)(t.Fragment,{children:["After one month of DS-01",(0,t.jsx)("sup",{children:"®"})," use, your gut microbiome is strengthening and laying the foundation for long-term digestive health.",(0,t.jsx)("sup",{children:"°"})]}),backgroundPlaybackId:"X2V400HzZzqDUdu382ZCjUrhHezZIqocOdURXG3C97H4",backgroundMobilePlaybackId:"1qNknvgwJiqDuUthu5013xwzX702RK78IIYyCA7Dc00nak"}),(0,t.jsx)(tt,{section:1,children:(0,t.jsx)(dL,{stillSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1789422326/member-experience/chapter3/gut-barrier-helix.jpg"})}),(0,t.jsx)(d0,{...ci,studyHref:"https://pubmed.ncbi.nlm.nih.gov/41599868/"}),(0,t.jsx)(ti,{section:1,children:(0,t.jsx)(d8,{...ca})}),(0,t.jsx)(tn,{section:2,children:(0,t.jsx)(ce,{playbackId:"jtvZzX7ilsqGrTe6xnLOLEZCYGJM5NMxMuGYZUPSoOg",mobilePlaybackId:"nu1UoLcwJXaEQi7oR1gvEIZygb01awOzSMIPQcgypdus",subscription:s})}),(0,t.jsx)(ta,{children:(0,t.jsx)(oZ,{lines:cn,playbackId:"zE85nAznJAoAyWH3JnnfbEHhqHWazsW6rSVnEixizt4",onInView:e.publishEnderNav})})]}),(0,t.jsx)(tN,{signals:e.signals}),(0,t.jsx)(oJ.f,{children:(0,t.jsx)(oK.f,{backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752265586/library/footer/footer-fpo.jpg",footerDisclaimerConfig:n})})]})})},label:"Three",chapterNumber:3},ch4:{Component:()=>{let e=to(),{footerDisclaimerConfig:i}=(0,H.w)(),a=(0,r.f)(1),n=(0,r.f)(1),o=(0,es.f)([a,n],([e,t])=>Math.min(e,t)),{publishLightSection:l,publishMediaFreeSection:d,publishHiddenSection:c}=e;(0,s.useEffect)(()=>{l(o)},[o,l]),(0,s.useEffect)(()=>{d(n)},[n,d]),(0,s.useEffect)(()=>{c(n)},[n,c]);let[p,h]=(0,s.useState)([]);return(0,t.jsx)(Q,{chapterId:4,children:(0,t.jsxs)(Z,{children:[(0,t.jsxs)(eC,{onRevealMotionValues:e.publishReveal,children:[(0,t.jsx)(e7,{chapterId:4,headline:"Your microbiome is thriving",subcopy:"The foundation of your digestive system is more supported than ever. And now, your whole body will feel the difference.",backgroundPlaybackId:"NjpAxIZmZnZ4ZNIUpaBUV00J012QeWs8XpqYWmuopEn02U",backgroundMobilePlaybackId:"f9QBPp1Lr8UguDx2RoGKdNHb4ayv1QKnrbI00j5x01dvs"}),(0,t.jsx)(tn,{section:1,children:(0,t.jsx)(cq,{})}),(0,t.jsx)(tt,{section:2,children:(0,t.jsx)(cJ,{})}),(0,t.jsx)(pr,{lightSectionProgress:a}),(0,t.jsx)(ti,{section:2,children:(0,t.jsx)(hv,{lightSectionProgress:n,onQuizCompleted:h})}),(0,t.jsx)(tn,{section:3,children:(0,t.jsx)(hD,{playbackId:"ZYFHzJUWkDlAyTTZvTLd9g1dZNQ8iAKo101sh3ncOXQc",mobilePlaybackId:"iYi02BKiIxwnRMMV0097leE84GyVXzDokZiAQR3glGcBs",recommendedSkus:p})}),(0,t.jsx)(ta,{children:(0,t.jsx)(oZ,{lines:hH,playbackId:"01Lzbp8QNdtJT9OV8nhSm01x8294ItWTMNhFmLUQwRIfs",onInView:e.publishEnderNav})})]}),(0,t.jsx)(tN,{signals:e.signals}),(0,t.jsx)(oJ.f,{children:(0,t.jsx)(oK.f,{backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752265586/library/footer/footer-fpo.jpg",footerDisclaimerConfig:i})})]})})},label:"Four",chapterNumber:4}}},hQ=Object.assign((0,i.f)(({product:e,chapter:i})=>{let{Component:a}=hG[e][i];return(0,t.jsx)(a,{})},{loading:(0,t.jsx)(()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(hO,{}),(0,t.jsx)(hV,{children:(0,t.jsx)(hW.f,{})})]}),{})}),{getLayout:a.t});e.s(["__N_SSG",0,!0,"default",0,hQ],386060)}],518647,(e,t,i)=>{let a="/account/journey/[product]/[chapter]";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(386060)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},541192,(e,t,i)=>{t.exports={name:"ch-03-gut-barrier",fps:30,frames:60,width:2280,height:2212,easing:[.5,0,.5,1],pill:{width:60,height:176,stroke:8},pills:[[786.3,456.9,649.1,0],[986.3,577.5,1627.8,1],[1186.3,692.8,884.9,0],[1386.3,800.5,1850.8,1],[1586.3,917.1,1113.7,0],[1786.3,1031.1,1925.4,1],[986.3,277.5,764,0],[1186.3,392.8,1752.7,1],[1386.3,500.5,997.2,0],[1586.3,617.1,1767.4,1],[1186.3,92.8,884.9,0],[1386.3,200.5,1607.7,1]],pillMask:{index:2,path:[1186.3,92.8,884.9]},latticeMask:[[1186.3,92.8,884.9],[1386.3,500.5,997.2],[986.3,277.5,764],[1586.3,917.1,1113.7],[1186.3,692.8,884.9],[786.3,456.9,649.1]],lattice:{cell:[[-68.9,118.4,18.2,10.5,0,0],[-205.2,39.8,0,0,-18.2,-10.5],[-205.2,1.8,-18.2,10.5,0,0],[3,-118.4,0,0,18.2,-10.5],[68.9,-118.4,-18.2,-10.5,0,0],[205.2,-39.8,0,0,18.2,10.5],[205.2,-1.8,18.2,-10.5,0,0],[-3,118.4,0,0,-18.2,10.5]],stroke:4,dash:6.3,frontFill:.1,back:[[2016.8,1620.4],[1794.4,1492],[1572.2,1363.6],[1349.8,1235.3],[1127.4,1106.9],[905.1,978.6],[682.7,850.2],[460.5,721.8],[238.1,593.5]],front:[[2040.8,1477.4],[1818.4,1349],[1596.2,1220.6],[1373.8,1092.3],[1151.4,963.9],[929.1,835.6],[706.7,707.2],[484.5,578.8],[262.1,450.5]]}}}]);

//# debugId=f6694cdc-b4fb-5dc7-f811-4af663bff03a
//# sourceMappingURL=2t7n7cfbp90xg.js.map