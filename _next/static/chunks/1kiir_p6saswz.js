;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="efe27f96-ebcf-9a1f-387e-dba5cbfeb3e6")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[215417,365023,952953,e=>{var t=e.i(391398),i=e.i(191788),s=e.i(245682),r=e.i(417532),n=e.i(478767),o=e.i(4912),a=e.i(760814),l=e.i(401856),c=e.i(341949);let d=a.U.div.withConfig({displayName:"styles__BaseCardWrapper",componentId:"sc-abda14e1-0"})`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  width: 100%;
  padding: var(--spacing-8) var(--spacing-8) var(--spacing-24);
  background-color: var(--fill-tertiary);
  border-radius: var(--radius-xl);
`,h=a.U.div.withConfig({displayName:"styles__MediaWrapper",componentId:"sc-abda14e1-1"})`
  position: relative;
  aspect-ratio: 4 / 3;
  width: 100%;
  min-width: ${({$row:e})=>e?"unset":"320px"};
  border-radius: var(--radius-lg);
  overflow: hidden;

  @media ${c.t} {
    aspect-ratio: ${({$sizeBase:e,$sizeTablet:t})=>(t??e)==="large"?1:"auto"};
    flex: 1 0 0;
    min-height: 309px;
  }

  ${({$sizeDesktop:e})=>e&&a.m`
      @media ${c.o} {
        aspect-ratio: ${"large"===e?1:"auto"};
      }
    `}

  ${({$landscape:e})=>e&&a.m`
      @media ${c.o} {
        width: 50%;
        max-height: 614px;
        aspect-ratio: 1 / 1;
        flex: unset;
      }
    `}

  ${({$row:e})=>e&&a.m`
      @media ${c.t} {
        width: 210px;
        height: 210px;
        min-width: 210px;
        min-height: 210px;
        flex: unset;
        aspect-ratio: 1 / 1;
        align-self: stretch;
      }
    `}
`,p=a.U.img.withConfig({displayName:"styles__CardImage",componentId:"sc-abda14e1-2"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,u=a.U.div.withConfig({displayName:"styles__CardVideoFill",componentId:"sc-abda14e1-3"})`
  position: absolute;
  inset: 0;

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
  }
`,m=a.U.div.withConfig({displayName:"styles__ContentSection",componentId:"sc-abda14e1-4"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  padding: 0 var(--spacing-16);
  width: 100%;
  ${({$landscape:e})=>e&&a.m`
      @media ${c.o} {
        width: 50%;
        justify-content: center;
        padding: 0 var(--spacing-24);
      }
    `}

  ${({$row:e})=>e&&a.m`
      @media ${c.t} {
        padding: unset;
        justify-content: center;
      }
    `}
`,g=a.U.div.withConfig({displayName:"styles__BodyCopy",componentId:"sc-abda14e1-5"})`
  ${l.N}
  margin: 0;
  color: var(--text-primary);

  * {
    font: inherit;
  }
`;e.s(["U",0,d,"q",0,g,"V",0,p,"Z",0,u,"a",0,m,"G",0,h],365023);let f={small:a.m`
    width: 100%;
  `,medium:a.m`
    width: 100%;
  `,large:a.m`
    width: 100%;
  `},v={small:a.m`
    width: 326px;
  `,medium:a.m`
    width: 100%;
    height: auto;
    min-height: 560px;
  `,large:a.m`
    width: 565px;
    height: 560px;
  `},w=(0,a.U)(d).withConfig({displayName:"styles__CardWrapper",componentId:"sc-6d2f3a69-0"})`
  flex-direction: column;

  ${({$sizeBase:e})=>f[e]}

  ${({$sizeBase:e,$sizeTablet:t})=>a.m`
    @media ${c.t} {
      ${v[t??e]}
    }
  `}

  ${({$sizeDesktop:e})=>e&&a.m`
      @media ${c.w} {
        ${v[e]}
      }
    `}

  ${({$landscape:e})=>e&&a.m`
      @media ${c.o} {
        width: 920px;
        height: 630px;
        flex-direction: row;
        padding: var(--spacing-8);
        gap: var(--spacing-16);
      }
    `}

  ${({$row:e})=>e&&a.m`
      @media ${c.t} {
        width: 100%;
        height: 226px;
        flex-direction: row;
        padding: var(--spacing-8) var(--spacing-24) var(--spacing-8)
          var(--spacing-8);
      }
    `}
`,y=a.U.div.withConfig({displayName:"styles__TitleGroup",componentId:"sc-6d2f3a69-1"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);

  @media ${c.t} {
    gap: var(--spacing-16);
  }

  ${({$row:e})=>e&&a.m`
      @media ${c.t} {
        height: auto;
      }
      @media ${c.w} {
        gap: var(--spacing-8);
      }
    `}
`,x=a.U.div.withConfig({displayName:"styles__TitleRow",componentId:"sc-6d2f3a69-2"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--spacing-8);
`,b=a.U.span.withConfig({displayName:"styles__Title",componentId:"sc-6d2f3a69-3"})`
  ${l.l}
  flex: 1 0 0;
  color: var(--text-primary);
  word-break: break-word;

  sup {
    vertical-align: -0.1em;
  }

  @media ${c.o} {
    ${l.v}
  }
`,_=a.U.div.withConfig({displayName:"styles__CopyGroup",componentId:"sc-6d2f3a69-4"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`,S=a.U.p.withConfig({displayName:"styles__Eyebrow",componentId:"sc-6d2f3a69-5"})`
  ${l._}
  margin: 0;
  color: var(--text-primary);
`,C=a.U.div.withConfig({displayName:"styles__BadgeAnchor",componentId:"sc-6d2f3a69-6"})`
  position: absolute;
  top: var(--spacing-16);
  left: var(--spacing-16);
`;e.s(["R",0,C,"E",0,w,"N",0,_,"S",0,S,"Z",0,b,"g",0,y,"f",0,x],952953),e.s(["f",0,({image:e,fallbackImage:a,imageAlt:l="",playbackId:c,title:d,superscript:f,eyebrow:v,children:$,badgeLabel:j,buttonLabel:N,buttonHref:k,onButtonClick:I,brandIcon:E,className:z,landscape:U=!1,size:T={base:"small",tablet:"large",desktop:"large"},row:R=!1})=>{let M=T.base,L=T.tablet,W=T.desktop,[O,D]=(0,i.useState)(!1);return(0,t.jsxs)(w,{className:z,$landscape:U,$sizeBase:M,$sizeTablet:L,$sizeDesktop:W,$row:R,children:[(0,t.jsx)(h,{$sizeBase:M,$sizeTablet:L,$sizeDesktop:W,$landscape:U,$row:R,children:c?(0,t.jsx)(u,{children:(0,t.jsx)(o.default,{playbackId:c,height:"100%",width:"100%",muted:!0,autoPlay:!0,loop:!0})}):(0,t.jsx)(p,{src:e&&!O?e:a,alt:l,onError:()=>a&&D(!0)})}),(0,t.jsxs)(m,{$landscape:U,$row:R,children:[(0,t.jsxs)(y,{$row:R,children:[(0,t.jsxs)(x,{children:[E&&(0,t.jsx)(n.f,{name:E,size:"sm",color:"dark"}),(0,t.jsxs)(b,{children:[d,f&&(0,t.jsx)("sup",{children:f})]})]}),(v||$)&&(0,t.jsxs)(_,{children:[v&&(0,t.jsx)(S,{children:v}),$&&(0,t.jsx)(g,{children:$})]})]}),(N||k)&&(0,t.jsx)(r.f,{href:k,size:"md",onClick:I,children:N??"Learn More"})]}),j&&(0,t.jsx)(C,{children:(0,t.jsx)(s.f,{color:"guidance-primary",size:"lg",children:j})})]})}],215417)},491671,573425,929946,410414,e=>{var t=e.i(391398),i="1.3.26";function s(e,t,i){return Math.max(e,Math.min(t,i))}var r=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let i=s(0,this.currentTime/this.duration,1),r=(t=i>=1)?1:this.easing(i);this.value=this.from+(this.to-this.from)*r}else if(this.lerp){var i,r,n,o;this.value=(i=this.value,r=this.to,n=60*this.lerp,(1-(o=1-Math.exp(-n*e)))*i+o*r),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,t=!0)}else this.value=this.to,t=!0;t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:i,duration:s,easing:r,onStart:n,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=i,this.duration=s,this.easing=r,this.currentTime=0,this.isRunning=!0,n?.(),this.onUpdate=o}},n=class{width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:i=!0,debounce:s=250}={}){if(this.wrapper=e,this.content=t,i){var r;let e;this.debouncedResize=(r=this.resize,function(...t){clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(this,t)},s)}),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)}this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},o=class{events={};emit(e,...t){let i=this.events[e]||[];for(let e=0,s=i.length;e<s;e++)i[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}};let a=100/6,l={passive:!1};function c(e,t){return 1===e?a:2===e?t:1}var d=class{touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new o;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,l),this.element.addEventListener("touchstart",this.onTouchStart,l),this.element.addEventListener("touchmove",this.onTouchMove,l),this.element.addEventListener("touchend",this.onTouchEnd,l)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,l),this.element.removeEventListener("touchstart",this.onTouchStart,l),this.element.removeEventListener("touchmove",this.onTouchMove,l),this.element.removeEventListener("touchend",this.onTouchEnd,l)}onTouchStart=e=>{let{clientX:t,clientY:i}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:i}=e.targetTouches?e.targetTouches[0]:e,s=-(t-this.touchStart.x)*this.options.touchMultiplier,r=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:s,y:r},this.emitter.emit("scroll",{deltaX:s,deltaY:r,event:e})};onTouchEnd=e=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:i,deltaMode:s}=e,r=c(s,this.window.width),n=c(s,this.window.height);t*=r,i*=n,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};let h=e=>Math.min(1,1.001-2**(-10*e));var p=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new r;emitter=new o;dimensions;virtualScroll;constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:s=e,smoothWheel:r=!0,syncTouch:o=!1,syncTouchLerp:a=.075,touchInertiaExponent:l=1.7,duration:c,easing:p,lerp:u=.1,infinite:m=!1,orientation:g="vertical",gestureOrientation:f="horizontal"===g?"both":"vertical",touchMultiplier:v=1,wheelMultiplier:w=1,autoResize:y=!0,prevent:x,virtualScroll:b,overscroll:_=!0,autoRaf:S=!1,anchors:C=!1,autoToggle:$=!1,allowNestedScroll:j=!1,__experimental__naiveDimensions:N=!1,naiveDimensions:k=N,stopInertiaOnNavigate:I=!1,respectReducedMotion:E=!0}={}){window.lenisVersion=i,window.lenis||(window.lenis={}),window.lenis.version=i,"horizontal"===g&&(window.lenis.horizontal=!0),!0===o&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),"number"==typeof c&&"function"!=typeof p?p=h:"function"==typeof p&&"number"!=typeof c&&(c=1),this.options={wrapper:e,content:t,eventsTarget:s,smoothWheel:r,syncTouch:o,syncTouchLerp:a,touchInertiaExponent:l,duration:c,easing:p,lerp:u,infinite:m,gestureOrientation:f,orientation:g,touchMultiplier:v,wheelMultiplier:w,autoResize:y,prevent:x,virtualScroll:b,overscroll:_,autoRaf:S,anchors:C,autoToggle:$,allowNestedScroll:j,naiveDimensions:k,stopInertiaOnNavigate:I,respectReducedMotion:E},this.dimensions=new n(e,t,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new d(s,{touchMultiplier:v,wheelMultiplier:w}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||"smooth"!==this.isScrolling&&!1!==this.isScrolling||e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),i=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>i.host===e.host&&i.pathname===e.pathname&&e.hash);if(e){let t="object"==typeof this.options.anchors&&this.options.anchors?this.options.anchors:void 0,i=decodeURIComponent(e.hash);this.scrollTo(i,t);return}}if(this.options.stopInertiaOnNavigate&&t.some(e=>i.host===e.host&&i.pathname!==e.pathname))return void this.reset()};onPointerDown=e=>{1===e.button&&this.reset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||0===t.rangeCount)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let s=t.getRangeAt(0).getClientRects();if(0===s.length)return!1;let r=s[0],n=s[s.length-1],o=40>=Math.hypot(i.clientX-r.left,i.clientY-r.top),a=40>=Math.hypot(i.clientX-n.right,i.clientY-n.bottom);return o||a}onVirtualScroll=e=>{if("function"==typeof this.options.virtualScroll&&!1===this.options.virtualScroll(e))return;let{deltaX:t,deltaY:i,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),n=s.type.includes("wheel");if(r&&this.isIos&&("touchstart"===s.type&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){"touchend"===s.type&&(this._isDraggingSelection=!1);return}this.isTouching="touchstart"===s.type||"touchmove"===s.type;let o=0===t&&0===i;if(this.options.syncTouch&&r&&"touchstart"===s.type&&o&&!this.isStopped&&!this.isLocked)return void this.reset();let a="vertical"===this.options.gestureOrientation&&0===i||"horizontal"===this.options.gestureOrientation&&0===t;if(o||a)return;let l=s.composedPath();l=l.slice(0,l.indexOf(this.rootElement));let c=this.options.prevent,d=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical";if(l.find(e=>e instanceof HTMLElement&&("function"==typeof c&&c?.(e)||e.hasAttribute?.("data-lenis-prevent")||"vertical"===d&&e.hasAttribute?.("data-lenis-prevent-vertical")||"horizontal"===d&&e.hasAttribute?.("data-lenis-prevent-horizontal")||r&&e.hasAttribute?.("data-lenis-prevent-touch")||n&&e.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:i}))))return;if(this.isStopped||this.isLocked){s.cancelable&&s.preventDefault();return}if(!(this.options.syncTouch&&r||this.options.smoothWheel&&n)){this.isScrolling="native",this.animate.stop(),s.lenisStopPropagation=!0;return}let h=i;"both"===this.options.gestureOrientation?h=Math.abs(i)>Math.abs(t)?i:t:"horizontal"===this.options.gestureOrientation&&(h=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||0===this.animatedScroll&&i>0||this.animatedScroll===this.limit&&i<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let p=r&&this.options.syncTouch,u=r&&"touchend"===s.type;u&&(h=Math.sign(h)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+h,{programmatic:!1,...p?{lerp:u?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(null!==this._resetVelocityTimeout&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(!1===this.isScrolling||"native"===this.isScrolling){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),0!==this.velocity&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle)return void this.rootElement.style.removeProperty("overflow");this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle)return void this.rootElement.style.setProperty("overflow","clip");this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);this.time=e,this.animate.advance(.001*t),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:t=0,immediate:i=!1,lock:r=!1,programmatic:n=!0,lerp:o=n?this.options.lerp:void 0,duration:a=n?this.options.duration:void 0,easing:l=n?this.options.easing:void 0,onStart:c,onComplete:d,force:p=!1,userData:u}={}){if(this.prefersReducedMotion&&(n?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this.isLocked)&&!p)return;let m=e,g=t;if("string"==typeof m&&["top","left","start","#"].includes(m))m=0;else if("string"==typeof m&&["bottom","right","end"].includes(m))m=this.limit;else{let e=null;if("string"==typeof m?(e=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m))||("#top"===m?m=0:console.warn("Lenis: Target not found",m)):m instanceof HTMLElement&&m?.nodeType&&(e=m),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),i=getComputedStyle(e),s=this.isHorizontal?Number.parseFloat(i.scrollMarginLeft):Number.parseFloat(i.scrollMarginTop),r=getComputedStyle(this.rootElement),n=this.isHorizontal?Number.parseFloat(r.scrollPaddingLeft):Number.parseFloat(r.scrollPaddingTop);m=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(s)?0:s)-(Number.isNaN(n)?0:n)}}if("number"==typeof m){if(m+=g,this.options.infinite){if(n){this.targetScroll=this.animatedScroll=this.scroll;let e=m-this.animatedScroll;e>this.limit/2?m-=this.limit:e<-this.limit/2&&(m+=this.limit)}}else m=s(0,m,this.limit);if(m===this.targetScroll){c?.(this),d?.(this);return}if(this.userData=u??{},i){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),d?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}n||(this.targetScroll=m),"number"==typeof a&&"function"!=typeof l?l=h:"function"==typeof l&&"number"!=typeof a&&(a=1),this.animate.fromTo(this.animatedScroll,m,{duration:a,easing:l,lerp:o,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(e,t)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),n&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),d?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(e,{deltaX:t,deltaY:i}){let s,r,n,o,a,l,c,d,h,p,u,m,g,f,v,w,y=Date.now();e._lenis||(e._lenis={});let x=e._lenis;if(y-(x.time??0)>2e3){x.time=Date.now();let t=window.getComputedStyle(e);if(x.computedStyle=t,s=["auto","overlay","scroll"].includes(t.overflowX),r=["auto","overlay","scroll"].includes(t.overflowY),a=["auto"].includes(t.overscrollBehaviorX),l=["auto"].includes(t.overscrollBehaviorY),x.hasOverflowX=s,x.hasOverflowY=r,!(s||r))return!1;c=e.scrollWidth,d=e.scrollHeight,h=e.clientWidth,p=e.clientHeight,n=c>h,o=d>p,x.isScrollableX=n,x.isScrollableY=o,x.scrollWidth=c,x.scrollHeight=d,x.clientWidth=h,x.clientHeight=p,x.hasOverscrollBehaviorX=a,x.hasOverscrollBehaviorY=l}else n=x.isScrollableX,o=x.isScrollableY,s=x.hasOverflowX,r=x.hasOverflowY,c=x.scrollWidth,d=x.scrollHeight,h=x.clientWidth,p=x.clientHeight,a=x.hasOverscrollBehaviorX,l=x.hasOverscrollBehaviorY;if(!(s&&n||r&&o))return!1;let b=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical";if("horizontal"===b)u=Math.round(e.scrollLeft),m=c-h,g=t,f=s,v=n,w=a;else{if("vertical"!==b)return!1;u=Math.round(e.scrollTop),m=d-p,g=i,f=r,v=o,w=l}return!w&&(u>=m||u<=0)||(g>0?u<m:u>0)&&f&&v}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return"horizontal"===this.options.orientation}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){var e;return this.options.infinite?(this.animatedScroll%(e=this.limit)+e)%e:this.animatedScroll}get progress(){return 0===this.limit?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return"smooth"===this.isScrolling}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),"smooth"===this.isScrolling&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))("lenis"===e||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}},u=e.i(191788);let m=(0,u.createContext)(null),g=new class{listeners=[];constructor(e){this.state=e}set(e){for(let t of(this.state=e,this.listeners))t(this.state)}subscribe(e){return this.listeners=[...this.listeners,e],()=>{this.listeners=this.listeners.filter(t=>t!==e)}}get(){return this.state}}(null),f=(0,u.forwardRef)(({children:e,root:i=!1,options:s={},autoRaf:r=!0,className:n="",...o},a)=>{let l=(0,u.useRef)(null),c=(0,u.useRef)(null),[d,h]=(0,u.useState)(void 0);(0,u.useImperativeHandle)(a,()=>({wrapper:l.current,content:c.current,lenis:d}),[d]),(0,u.useEffect)(()=>{let e=new p({...s,...l.current&&c.current&&{wrapper:l.current,content:c.current},autoRaf:s?.autoRaf??r});return h(e),()=>{e.destroy(),h(void 0)}},[r,JSON.stringify({...s,wrapper:null,content:null})]);let f=(0,u.useRef)([]),v=(0,u.useCallback)((e,t)=>{f.current.push({callback:e,priority:t}),f.current.sort((e,t)=>e.priority-t.priority)},[]),w=(0,u.useCallback)(e=>{f.current=f.current.filter(t=>t.callback!==e)},[]);return((0,u.useEffect)(()=>{if(i&&d)return g.set({lenis:d,addCallback:v,removeCallback:w}),()=>g.set(null)},[i,d,v,w]),(0,u.useEffect)(()=>{if(!d)return;let e=e=>{for(let{callback:t}of f.current)t(e)};return d.on("scroll",e),()=>{d.off("scroll",e)}},[d]),e)?(0,t.jsx)(m.Provider,{value:{lenis:d,addCallback:v,removeCallback:w},children:i&&"asChild"!==i?e:(0,t.jsx)("div",{ref:l,className:`${n} ${d?.className??""}`.trim(),...o,children:(0,t.jsx)("div",{ref:c,children:e})})}):null}),v={};e.s(["u",0,f,"x",0,function(e,t=[],i=0){let s=(0,u.useContext)(m),r=function(e){let[t,i]=(0,u.useState)(e.get());return(0,u.useEffect)(()=>e.subscribe(e=>i(e)),[e]),t}(g),{lenis:n,addCallback:o,removeCallback:a}=s??r??v;return(0,u.useEffect)(()=>{if(e&&o&&a&&n)return o(e,i),e(n),()=>{a(e)}},[n,o,a,i,...t,e]),n}],573425);var w=e.i(760814),y=e.i(816179),x=e.i(935703),b=e.i(119844),_=e.i(16196),S=e.i(730943),C=e.i(813108),$=e.i(849850),j=e.i(852345),N=e.i(964717),k=e.i(417532),I=e.i(487478),E=e.i(341949),z=e.i(401856);let U=(0,w.U)(I.f.div).withConfig({displayName:"styles__Overlay",componentId:"sc-54a5a3c0-0"})`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--scrim-dark-20);
  backdrop-filter: ${z.Y};
  -webkit-backdrop-filter: ${z.Y};
  transform: translateZ(0);
  will-change: transform;
`,T=w.U.div.withConfig({displayName:"styles__ScrollArea",componentId:"sc-54a5a3c0-1"})`
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  padding-top: var(--spacing-24);
`,R=(0,w.U)(I.f.div).withConfig({displayName:"styles__Sheet",componentId:"sc-54a5a3c0-2"})`
  margin-top: auto;
  display: flex;
  flex-direction: column;
  background: var(--fill-secondary);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  outline: none;
`,M=w.U.div.withConfig({displayName:"styles__CloseButtonWrapper",componentId:"sc-54a5a3c0-3"})`
  align-self: flex-end;
  flex-shrink: 0;
  margin: var(--spacing-16) var(--spacing-16) 0 0;
  z-index: 1;
`,L=w.U.div.withConfig({displayName:"styles__Content",componentId:"sc-54a5a3c0-4"})`
  flex: 1;
  padding: 20px var(--spacing-16) var(--spacing-16);
`,W=w.U.div.withConfig({displayName:"styles__CarouselViewport",componentId:"sc-54a5a3c0-5"})`
  overflow: hidden;
  margin: 0 calc(var(--spacing-16) * -1);
`,O=(0,w.U)(I.f.div).withConfig({displayName:"styles__CarouselDragContainer",componentId:"sc-54a5a3c0-6"})`
  width: max-content;
  min-width: 100%;
  padding: 0 var(--spacing-16);

  ${({$draggable:e})=>e&&w.m`
      cursor: grab;

      &:active {
        cursor: grabbing;
      }
    `}

  /* Item media is decorative while dragging — without this the browser's
     native image drag hijacks the pointer and the grab gesture never starts. */
  img,
  video {
    pointer-events: none;
  }
`,D=w.U.div.withConfig({displayName:"styles__CarouselHeader",componentId:"sc-54a5a3c0-7"})`
  margin-bottom: var(--spacing-24);

  @media ${E.o} {
    margin-bottom: var(--spacing-40);
  }
`,H=w.U.ol.withConfig({displayName:"styles__CarouselTrack",componentId:"sc-54a5a3c0-8"})`
  display: flex;
  gap: var(--spacing-16);
  width: max-content;
  min-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
`,P=j.J,B=({isOpen:e,onClose:i,children:s,"aria-label":r="Bottom sheet",carousel:n=!1,carouselHeader:o})=>{let a=(0,u.useRef)(null),l=(0,u.useRef)(null),c=(0,u.useRef)(null),d=(0,u.useRef)(null),[h,p]=(0,u.useState)(!0),[m,g]=(0,u.useState)(!1),f=(0,$.f)();(0,u.useEffect)(()=>g(!0),[]),(0,u.useEffect)(()=>{if(!n||!e)return;let t=c.current,i=d.current;if(!t||!i)return;let s=new ResizeObserver(()=>{p(i.offsetWidth>t.clientWidth)});return s.observe(t),s.observe(i),()=>s.disconnect()},[n,e]),(0,u.useEffect)(()=>{if(!e)return;let t=document.activeElement;return document.body.style.overflow="hidden",a.current?.focus({preventScroll:!0}),()=>{document.body.style.overflow="",t?.focus()}},[e]),(0,u.useEffect)(()=>{if(!e)return;let t=l.current;if(!t)return;let i=e=>e.stopPropagation();return t.addEventListener("wheel",i),t.addEventListener("touchmove",i),()=>{t.removeEventListener("wheel",i),t.removeEventListener("touchmove",i)}},[e]);let v=f?{duration:0}:{duration:2*j.m,ease:P};return m?(0,S.createPortal)((0,t.jsx)(C.f,{children:e&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(U,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:v}),(0,t.jsx)(T,{ref:l,onClick:e=>{e.target===e.currentTarget&&i()},onKeyDown:e=>{if("Escape"===e.key){e.stopPropagation(),i();return}if("Tab"!==e.key||!a.current)return;let t=a.current.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])');if(0===t.length)return;let s=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===s?(e.preventDefault(),r.focus()):e.shiftKey||document.activeElement!==r||(e.preventDefault(),s.focus())},children:(0,t.jsxs)(R,{ref:a,role:"dialog","aria-modal":!0,"aria-label":r,tabIndex:-1,initial:{y:"100%"},animate:{y:0},exit:{y:"100%"},transition:v,children:[(0,t.jsx)(M,{children:(0,t.jsx)(k.f,{light:!0,glass:!0,"aria-label":"Close",onClick:i,size:"sm",children:(0,t.jsx)(N.f,{name:"close",size:"sm"})})}),(0,t.jsx)(L,{children:n?(0,t.jsx)(W,{ref:c,children:(0,t.jsxs)(O,{ref:d,drag:!!h&&"x",dragConstraints:c,dragElastic:.1,animate:h?void 0:{x:0},$draggable:h,children:[o&&(0,t.jsx)(D,{children:o}),(0,t.jsx)(H,{"aria-label":r,children:s})]})}):s})]})})]})}),document.body):null};var A=e.i(435187),F=e.i(795650),Y=e.i(833021),V=e.i(82858),X=e.i(478767),G=e.i(555789);let q=({status:e,chapterLabel:i,href:s,onClick:r})=>"completed"===e?(0,t.jsxs)(k.f,{disabled:!0,children:[(0,t.jsx)(N.f,{name:"checkmark"}),"Completed"]}):"upcoming"===e?(0,t.jsx)(k.f,{outline:!0,disabled:!0,children:"Coming Soon"}):(0,t.jsxs)(k.f,{href:s,onClick:r,children:["Explore ",i]}),K=w.m`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,J=w.m`
  sup {
    font-size: 64.5%;
    line-height: 0;
    vertical-align: baseline;
    color: inherit;
  }
`,Q=w.U.li.withConfig({displayName:"styles__Card",componentId:"sc-4b37e4ef-0"})`
  ${K}
  gap: var(--spacing-24);
  width: 250px;
  flex: 1 0 auto;
  min-width: 0;
  list-style: none;

  @media ${E.o} {
    gap: var(--spacing-40);
    width: 340px;
  }
`,Z=w.U.div.withConfig({displayName:"styles__Body",componentId:"sc-4b37e4ef-1"})`
  ${K}
  flex: 1;
  gap: var(--spacing-16);
  width: 100%;

  @media ${E.o} {
    gap: var(--spacing-24);
  }
`,ee=w.U.p.withConfig({displayName:"styles__Headline",componentId:"sc-4b37e4ef-2"})`
  ${z.l}
  color: var(--text-primary);

  @media ${E.o} {
    ${z.L}
  }
`,et=w.U.ul.withConfig({displayName:"styles__BenefitList",componentId:"sc-4b37e4ef-3"})`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: var(--spacing-16);
  margin: 0;
  padding: 0;
  list-style: none;
`,ei=w.U.li.withConfig({displayName:"styles__BenefitItem",componentId:"sc-4b37e4ef-4"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-16);
`,es=w.U.span.withConfig({displayName:"styles__BenefitText",componentId:"sc-4b37e4ef-5"})`
  ${z.m}
  ${J}
  color: var(--text-primary);

  @media ${E.o} {
    ${z.N}
    white-space: nowrap;
  }
`,er=w.U.div.withConfig({displayName:"styles__ValueDriver",componentId:"sc-4b37e4ef-6"})`
  ${K}
  position: relative;
  justify-content: flex-end;
  aspect-ratio: 1;
  width: 100%;
  padding: var(--spacing-16);
`,en=w.U.div.withConfig({displayName:"styles__ValueMedia",componentId:"sc-4b37e4ef-7"})`
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: var(--radius-xl);
`,eo=w.U.div.withConfig({displayName:"styles__ValueCopy",componentId:"sc-4b37e4ef-8"})`
  ${K}
  position: relative;
  gap: var(--spacing-4);
  width: 100%;
  padding: var(--spacing-16);
  border-radius: var(--radius-md);
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${z.Y};
  color: var(--text-inverse-primary);
`,ea=w.U.p.withConfig({displayName:"styles__ValueTitle",componentId:"sc-4b37e4ef-9"})`
  ${z.w}
  color: var(--text-inverse-primary);

  @media ${E.o} {
    ${z.r}
  }
`,el=w.U.p.withConfig({displayName:"styles__ValueDescription",componentId:"sc-4b37e4ef-10"})`
  ${z.N}
  ${J}
  color: var(--text-inverse-primary);

  @media ${E.o} {
    ${z.a}
  }
`,ec=({status:e,chapterLabel:i,headline:s,benefits:r,valueDriver:n,href:o,onClick:a,...l})=>(0,t.jsxs)(Q,{"aria-current":"active"===e?"step":void 0,...l,children:[(0,t.jsxs)(Z,{children:[(0,t.jsx)(ee,{children:s}),(0,t.jsx)(et,{children:r.map(({icon:e,text:i},s)=>(0,t.jsxs)(ei,{children:[(0,t.jsx)(X.f,{name:e,size:"sm"}),(0,t.jsx)(es,{children:i})]},s))}),(0,t.jsx)(q,{status:e,chapterLabel:i,href:o,onClick:a})]}),(0,t.jsxs)(er,{children:[(0,t.jsx)(en,{children:(0,t.jsx)(G.f,{aspectRatio:"1:1",playbackId:n.playbackId,src:n.imageSrc,alt:n.imageAlt})}),(0,t.jsxs)(eo,{children:[(0,t.jsx)(ea,{children:n.title}),(0,t.jsx)(el,{children:n.description})]})]})]});var ed=e.i(245682);let eh=w.U.div.withConfig({displayName:"styles__StepperWrapper",componentId:"sc-84d5634d-0"})`
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  flex-shrink: 0;
  overflow: hidden;
  width: ${({$fluid:e})=>e?"100%":"400px"};
  border-radius: var(--radius-full);
  backdrop-filter: ${z.W};
  background: ${({$light:e,$variety:t})=>e&&"bar"===t?"var(--scrim-glass-dark-35)":e?"var(--scrim-glass-dark-08)":"var(--scrim-glass-light-10)"};

  /* Smooths the background color flip when a chapter nav changes theme mid-scene. */
  @media (prefers-reduced-motion: no-preference) {
    transition: background 0.6s ease;
  }

  ${({$variety:e})=>"pill"===e?`
          height: 36px;
          padding: var(--spacing-8) var(--spacing-16);
        `:`
          height: 2px;
        `}
`,ep=w.U.div.attrs(({$progress:e})=>({style:{width:`${e}%`}})).withConfig({displayName:"styles__StepperFill",componentId:"sc-84d5634d-1"})`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  border-radius: var(--radius-full) 0 0 var(--radius-full);
  background: ${({$light:e,$variety:t})=>e&&"bar"===t?"var(--fill-brand)":e||"bar"===t?"var(--fill-primary)":"var(--scrim-glass-light-20)"};

  @media (prefers-reduced-motion: no-preference) {
    transition: background 0.6s ease;
  }
`,eu=w.U.span.withConfig({displayName:"styles__StepperContent",componentId:"sc-84d5634d-2"})`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
`,em=w.U.span.withConfig({displayName:"styles__StepperTextItem",componentId:"sc-84d5634d-3"})`
  ${z.u}
  color: ${({$light:e})=>e?"var(--text-primary)":"var(--text-inverse-primary)"};

  @media (prefers-reduced-motion: no-preference) {
    transition: color 0.6s ease;
  }
`,eg=({variety:e,progress:i,label:s,light:r=!1,fluid:n=!1,...o})=>{let a=Math.min(100,Math.max(0,i)),l=String(Math.round(a)).padStart(2,"0");return(0,t.jsxs)(eh,{$variety:e,$light:r,$fluid:n,role:"progressbar","aria-valuenow":a,"aria-valuemin":0,"aria-valuemax":100,...o,children:[a>0&&(0,t.jsx)(ep,{$progress:a,$light:r,$variety:e}),"pill"===e&&(0,t.jsxs)(eu,{children:[(0,t.jsx)(em,{$light:r,children:l}),s&&(0,t.jsx)(em,{$light:r,children:s})]})]})};e.s(["f",0,eg],929946);let ef=w.U.div.withConfig({displayName:"styles__Root",componentId:"sc-4cbf3d0-0"})`
  position: relative;
  width: 100%;
`,ev=w.U.div.withConfig({displayName:"styles__TrackSlot",componentId:"sc-4cbf3d0-1"})`
  position: absolute;
  right: 0;
  bottom: 1px;
  left: 0;
`,ew=w.U.ol.withConfig({displayName:"styles__Chapters",componentId:"sc-4cbf3d0-2"})`
  position: relative;
  display: flex;
  gap: var(--spacing-16);
  margin: 0;
  padding: 0;
  list-style: none;
`,ey=w.U.li.withConfig({displayName:"styles__Chapter",componentId:"sc-4cbf3d0-3"})`
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  gap: var(--spacing-16);
  min-width: 0;
`,ex=w.U.p.withConfig({displayName:"styles__ChapterName",componentId:"sc-4cbf3d0-4"})`
  ${z.v}
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  color: var(--text-primary);
  white-space: nowrap;
`,eb=w.U.div.withConfig({displayName:"styles__DotRow",componentId:"sc-4cbf3d0-5"})`
  display: flex;
  align-items: center;
  height: 4px;
`,e_=w.U.span.withConfig({displayName:"styles__Dot",componentId:"sc-4cbf3d0-6"})`
  display: block;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);

  ${({$filled:e})=>e?w.m`
          background: var(--fill-brand);
        `:w.m`
          background: var(--fill-primary);
          border: 1px solid var(--outline-primary);
          backdrop-filter: ${z.Y};
        `}
`,eS=({chapters:e,progress:i})=>(0,t.jsxs)(ef,{children:[(0,t.jsx)(ev,{children:(0,t.jsx)(eg,{variety:"bar",progress:i,light:!0,fluid:!0,"aria-label":"Journey progress"})}),(0,t.jsx)(ew,{children:e.map(({chapterId:e,chapterLabel:i,status:s})=>(0,t.jsxs)(ey,{"aria-current":"active"===s?"step":void 0,children:[(0,t.jsxs)(ex,{children:[i,"active"===s&&(0,t.jsx)(ed.f,{size:"sm",children:"You Are Here"})]}),(0,t.jsx)(eb,{children:(0,t.jsx)(e_,{$filled:"upcoming"!==s})})]},e))})]}),eC=({"aria-label":e="Table of contents"})=>{let{currentChapter:i,productCode:s,isBottomsheetOpen:r,setIsBottomsheetOpen:n}=(0,_.w)(),{data:o}=(0,A.X)(),a=(0,F.s)((0,Y.K)(o,s)),l=V.p.map(e=>({...e,status:(0,F.v)(Number(e.chapterId),i),onClick:()=>n(!1)})),c=(0,F.p)(a,i),d=(Math.min(i,F.l)-1+c/100)/F.l*100;return(0,t.jsx)(B,{isOpen:r,onClose:()=>n(!1),"aria-label":e,carousel:!0,carouselHeader:(0,t.jsx)(eS,{chapters:l.map(({chapterId:e,chapterLabel:t,status:i})=>({chapterId:e,chapterLabel:t,status:i})),progress:d}),children:l.map(({chapterId:e,...i})=>(0,t.jsx)(ec,{...i},e))})};var e$=e.i(958678),ej=e.i(733491),eN=e.i(168489);let ek=w.U.div.withConfig({displayName:"styles__Frame",componentId:"sc-f2dc9658-0"})`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`,eI=(0,w.U)(I.f.div).withConfig({displayName:"styles__LogoWrapper",componentId:"sc-f2dc9658-1"})`
  width: clamp(12rem, 40vw, 24rem);
  aspect-ratio: 800 / 240;
  mix-blend-mode: screen;
`,eE=(0,eN.default)(()=>e.A(651459),{loadableGenerated:{modules:[600740]},ssr:!1}),ez="/lottie/brand-entrance-4s.json",eU=({onFinished:e,animate:i})=>{let s=(0,$.f)(),[r,n]=(0,u.useState)(null);return((0,u.useEffect)(()=>{if(s)return void e?.();let t=!1;return fetch(ez).then(e=>{if(!e.ok)throw Error(`${ez} ${e.status}`);return e.json()}).then(e=>{t||n(e)}).catch(()=>{t||e?.()}),()=>{t=!0}},[s,e]),s)?null:(0,t.jsx)(ek,{children:(0,t.jsx)(eI,{animate:i,initial:{opacity:1,scale:1},children:r&&(0,t.jsx)(eE,{animationData:r,loop:!1,autoplay:!0,onComplete:e})})})},eT={opacity:0,scale:.5,transition:{duration:.3,ease:"easeInOut"}},eR=w.Q`
  main {
    z-index: auto;
  }

  html {
    background: var(--fill-brand);
  }
`,eM=(0,w.U)(I.f.div).withConfig({displayName:"styles__Curtain",componentId:"sc-a77d68fe-0"})`
  position: absolute;
  inset: 0;
  background: var(--fill-brand);
  z-index: 9997;
`,eL=(0,w.U)(I.f.div).withConfig({displayName:"styles__GlassBackground",componentId:"sc-a77d68fe-1"})`
  position: fixed;
  inset: 0;
  background: var(--scrim-glass-dark-08);
  backdrop-filter: ${z.W};
  -webkit-backdrop-filter: ${z.W};
  z-index: 9998;
`,eW=(0,w.U)(I.f.div).withConfig({displayName:"styles__Stage",componentId:"sc-a77d68fe-2"})`
  position: fixed;
  inset: 0;
  background: var(--fill-brand);
  overflow: hidden;
  isolation: isolate;
  z-index: 9999;
`,eO="easeInOut",eD={opacity:0,transition:{duration:.5,ease:eO}},eH={opacity:0,transition:{duration:.3,ease:eO}},eP=()=>{let{finishEntrance:e}=(0,_.w)(),i=(0,ej.f)(),s=(0,u.useCallback)(()=>e(()=>i.start(eT)),[e,i]);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e$.default,{children:(0,t.jsx)("link",{rel:"preload",href:ez,as:"fetch",type:"application/json"})}),(0,t.jsx)(eU,{animate:i,onFinished:s})]})},eB=({children:e})=>{let{isAllowed:i,entranceFinish:s,completeEntrance:r}=(0,_.w)(),n=(0,$.f)(),[o,a]=(0,u.useState)(!1),l=(0,u.useRef)(!1),c=(0,ej.f)(),d=(0,ej.f)();return((0,b.J)(!o),(0,u.useEffect)(()=>{if(!s||!i||l.current)return;l.current=!0;let e=()=>{a(!0),r()};n?e():Promise.resolve(s.exit?.()).then(()=>c.start(eD)).then(()=>d.start(eH)).then(e)},[s,i,n,c,d,r]),o)?null:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(eR,{}),(0,t.jsx)(eM,{animate:c,initial:{opacity:1}}),(0,t.jsx)(eL,{animate:d,initial:{opacity:1}}),(0,t.jsx)(eW,{animate:c,initial:{opacity:1},children:e})]})};var eA=e.i(572699),eF=e.i(550534);let eY={dot:54,width:106,height:48,gap:24},eV={dot:40,width:80,height:40,gap:8},eX=w.m`
  ${z.T}
  color: var(--text-inverse-primary);

  @media ${E.w} {
    ${z.g}
  }
`,eG=w.U.h2.withConfig({displayName:"styles__SrOnlyTitle",componentId:"sc-ae37206e-0"})`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`,eq=w.m`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,eK=w.U.div.withConfig({displayName:"styles__Media",componentId:"sc-ae37206e-1"})`
  ${eq}
  overflow: hidden;
`,eJ=(0,w.U)(I.f.div).withConfig({displayName:"styles__BackgroundScale",componentId:"sc-ae37206e-2"})`
  position: absolute;
  inset: 0;
  transform-origin: center;
`,eQ=w.U.img.withConfig({displayName:"styles__BackgroundImage",componentId:"sc-ae37206e-3"})`
  ${eq}
  width: 100%;
  height: 100%;
  object-fit: cover;
`,eZ=w.U.div.withConfig({displayName:"styles__ImageGradient",componentId:"sc-ae37206e-4"})`
  ${eq}
  background: linear-gradient(
    180deg,
    var(--color-dark-opacity-30) 26.578%,
    var(--color-dark-opacity-00) 49.014%
  );
`,e1=w.U.div.withConfig({displayName:"styles__FinalScrim",componentId:"sc-ae37206e-5"})`
  ${eq}
  background: var(--color-dark-opacity-20);
  opacity: 0;
`,e0=w.U.div.withConfig({displayName:"styles__OpeningGlass",componentId:"sc-ae37206e-6"})`
  ${eq}
  z-index: 1;
  background: var(--scrim-glass-dark-08);
  backdrop-filter: ${z.Y};
  -webkit-backdrop-filter: ${z.Y};
`,e2=w.U.div.withConfig({displayName:"styles__GreetingMask",componentId:"sc-ae37206e-7"})`
  ${eX}
  --greeting-height: 1em;
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% - var(--greeting-height) / 2);
  height: calc(var(--greeting-height) + 0.16em);
  overflow: hidden;
  pointer-events: none;
  z-index: 2;

  @media ${E.w} {
    --greeting-height: 1.1em;
  }
`,e3=w.U.div.withConfig({displayName:"styles__GreetingMotion",componentId:"sc-ae37206e-8"})`
  font: inherit;
  position: relative;
  height: var(--greeting-height);
  will-change: transform;
`,e4=w.U.div.withConfig({displayName:"styles__DotAnchor",componentId:"sc-ae37206e-9"})`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
`,e5=w.U.div.withConfig({displayName:"styles__Pill",componentId:"sc-ae37206e-10"})`
  position: absolute;
  width: ${eV.dot}px;
  height: ${eV.dot}px;
  translate: -50% -50%;
  border-radius: var(--radius-full);
  background-color: var(--fill-primary);
  opacity: 0;
  will-change: width, height, transform;

  @media ${E.w} {
    width: ${eY.dot}px;
    height: ${eY.dot}px;
  }
`,e6=w.U.div.withConfig({displayName:"styles__Congrats",componentId:"sc-ae37206e-11"})`
  ${eX}
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  gap: ${eV.gap}px;
  white-space: nowrap;
  z-index: 2;

  @media ${E.w} {
    gap: ${eY.gap}px;
  }
`,e7=w.U.span.withConfig({displayName:"styles__PillSpace",componentId:"sc-ae37206e-12"})`
  flex: none;
  width: ${eV.width}px;

  @media ${E.w} {
    width: ${eY.width}px;
  }
`,e8=w.m`
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
`,e9=w.U.span.withConfig({displayName:"styles__WordMask",componentId:"sc-ae37206e-13"})`
  ${e8}
  display: inline-block;
  overflow: hidden;
  padding-bottom: 0.16em;
  margin-bottom: -0.16em;
  vertical-align: bottom;
`,te=w.U.span.withConfig({displayName:"styles__Word",componentId:"sc-ae37206e-14"})`
  ${e8}
  display: inline-block;
  will-change: transform;
  transform: ${({$static:e})=>e?"none":"translateY(130%)"};
`,tt=w.U.div.withConfig({displayName:"styles__Fireworks",componentId:"sc-ae37206e-15"})`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(326px, calc(100vw - var(--spacing-32) * 2));
  aspect-ratio: 1;
  z-index: 2;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: 0;

  @media ${E.w} {
    width: min(470px, 80vw, 70svh);
  }
`,ti=w.U.canvas.withConfig({displayName:"styles__FireworksCanvasSurface",componentId:"sc-ae37206e-16"})`
  display: block;
  width: 100%;
  height: 100%;
  color: var(--fill-primary);
`,ts=w.U.div.withConfig({displayName:"styles__Message",componentId:"sc-ae37206e-17"})`
  ${eq}
  z-index: 3;
`,tr=[w.m`
    left: 8.205128%;
    top: 17.298578%;

    @media ${E.w} {
      left: 14.409722%;
      top: 20.666667%;
    }
  `,w.m`
    left: 27.692308%;
    top: 28.672986%;

    @media ${E.w} {
      left: 30.520833%;
      top: 40.111111%;
    }
  `,w.m`
    left: 44.102564%;
    top: 73.459716%;

    @media ${E.w} {
      left: 68.055556%;
      top: 59.555556%;
    }
  `,w.m`
    right: 8.205128%;
    top: 84.834123%;

    @media ${E.w} {
      right: auto;
      left: 89.930556%;
      top: 79%;
    }
  `],tn=w.U.p.withConfig({displayName:"styles__Line",componentId:"sc-ae37206e-18"})`
  ${eX}
  position: absolute;
  margin: 0;
  white-space: nowrap;
  ${({$slot:e})=>tr[e]}

  @media ${E.w} {
    transform: translateX(-50%);
  }
`,to=[2.8,2.95,3.105,3.255],ta=to.map(e=>6-(to[to.length-1]-e)),tl=j.u,tc=[.76,0,.24,1],td=[.7,0,.84,0];var th=e.i(195358);function tp(e,t,i){(0,u.useInsertionEffect)(()=>e.on(t,i),[e,t,i])}e.s(["f",0,tp],410414);let tu=e.i(876031).default,tm=tu.frames,tg=({frame:e})=>{let i=(0,u.useRef)(null);return(({canvasRef:e,frame:t})=>{let i=(0,u.useMemo)(()=>{let[e,t,i,s]=tu.easing;return(0,th.f)(e,t,i,s)},[]),s=(0,u.useCallback)(t=>{let s=e.current,r=s?.getContext("2d");if(!s||!r)return;let n=s.width/tu.size;r.setTransform(n,0,0,n,0,0),r.clearRect(0,0,tu.size,tu.size),r.fillStyle=getComputedStyle(s).color,r.beginPath();let o=tu.size/2;for(let[e,s,n,a,l,c]of tu.dots){if(t<e||t>=s)continue;let d=a+(l-a)*i(Math.min(1,(t-e)/(n-e))),h=c*Math.PI/180,p=o+Math.cos(h)*d,u=o+Math.sin(h)*d;r.moveTo(p+tu.radius,u),r.arc(p,u,tu.radius,0,2*Math.PI)}r.fill()},[e,i]);(0,u.useEffect)(()=>{let i=e.current;if(!i)return;let r=()=>{let e=Math.min(window.devicePixelRatio||1,2),r=Math.round(i.getBoundingClientRect().width*e);0!==r&&(i.width=r,i.height=r,s(t.get()))};return r(),window.addEventListener("resize",r),()=>window.removeEventListener("resize",r)},[e,s,t]),tp(t,"change",e=>s(Math.floor(e)))})({canvasRef:i,frame:e}),(0,t.jsx)(ti,{ref:i,"aria-hidden":!0})},tf=({refs:e,fireworksFrame:i,congrats:s})=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e0,{ref:e.glass}),(0,t.jsx)(e2,{"aria-hidden":!0,children:(0,t.jsxs)(e3,{ref:e.greetingMotion,children:[(0,t.jsx)(e4,{children:(0,t.jsx)(e5,{ref:e.pill})}),(0,t.jsxs)(e6,{children:[(0,t.jsx)(e7,{}),(0,t.jsx)(e9,{children:(0,t.jsx)(te,{ref:e.congratsWord,children:s})})]})]})}),(0,t.jsx)(tt,{ref:e.fireworks,"aria-hidden":!0,children:(0,t.jsx)(tg,{frame:i})})]}),tv="https://res.cloudinary.com/dljz0lko8/image/upload",tw=`${tv}/f_auto,q_auto,w_1920/v1788977559/ch-04-celebratory-desktop.jpg`,ty=`${tv}/f_auto,q_auto,w_900/v1788977555/ch-04-celebratory-mobile.jpg`,tx=["You’re","one","month","in"],tb=()=>{let{finishEntrance:e}=(0,_.w)(),i=(0,$.f)(),s=(0,x.f)(E.v),r=(0,u.useRef)(null),n=(0,u.useRef)(null),o=(0,u.useRef)(null),a=(0,u.useRef)(null),l=(0,u.useRef)(null),c=(0,u.useRef)(null),d=(0,u.useRef)(null),h=(0,u.useRef)(null),p=(0,u.useRef)([]),m=(0,u.useMemo)(()=>({background:r,glass:n,pill:o,congratsWord:a,greetingMotion:l,fireworks:c,gradient:d,scrim:h,words:p}),[]),{start:g,fireworksFrame:f}=(({refs:e,isMobile:t,onFinished:i})=>{let s=(0,eF.f)(0),r=(0,u.useRef)(null),n=(0,u.useRef)(!1),o=(0,u.useRef)(i);o.current=i;let a=(0,u.useCallback)(i=>{if(n.current)return;n.current=!0;let a=e.background.current,l=e.glass.current,c=e.pill.current,d=e.congratsWord.current,h=e.greetingMotion.current,p=e.fireworks.current,u=e.gradient.current,m=e.scrim.current,g=(e.words.current??[]).filter(e=>null!==e),f=t?eV:eY,v=d?-((d.getBoundingClientRect().width+f.gap)/2):0,w=[];if(l&&w.push([l,{opacity:[1,0]},{at:0,duration:1.1,ease:tc}]),a&&w.push([a,{scale:[1.2,1]},{at:0,duration:1.1,ease:tc}]),c&&w.push([c,{opacity:1,scale:[0,1],width:f.dot,height:f.dot,x:0},{at:1.1,duration:.36,ease:tl}],[c,{width:f.width,height:f.height,x:v},{at:1.46,duration:.65,ease:tc}]),d&&w.push([d,{y:["130%","0%"]},{at:1.1+.523,duration:.6,ease:tl}]),h&&w.push([h,{y:["0%","-130%"]},{at:3.1,duration:.5,ease:td}]),p&&i>0&&(w.push([p,{opacity:1},{at:3.68,duration:.05}],[s,[0,i],{at:3.68,duration:6.4-2.58,ease:"linear"}],[p,{opacity:0},{at:7.5,duration:.05}]),t&&w.push([p,{top:["50%","53.91%"]},{at:3.9,duration:.6,ease:tl}])),g.forEach((e,t)=>{w.push([e,{y:["130%","0%"]},{at:1.1+to[t],duration:.6,ease:tl}],[e,{y:"-130%"},{at:1.1+ta[t],duration:.4,ease:td}])}),!t&&u&&m){let e={at:3.68,duration:3.4-2.58,ease:"easeInOut"};w.push([u,{opacity:[1,0]},e],[m,{opacity:[0,1]},e])}if(0===w.length)return void o.current();let y=(0,eA.f)(w);r.current=y,document.hidden&&y.pause(),y.then(()=>{r.current===y&&(r.current=null,o.current())})},[e,t,s]);return(0,u.useEffect)(()=>{let e=()=>{let e=r.current;e&&(document.hidden?e.pause():e.play())};return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e);let t=r.current;r.current=null,t?.stop()}},[]),{start:a,fireworksFrame:s}})({refs:m,isMobile:s,onFinished:e}),v=(0,u.useRef)(null),[w,y]=(0,u.useState)(!1),[b,S]=(0,u.useState)(!1),[C,j]=(0,u.useState)(!1);(0,u.useEffect)(()=>{v.current?.complete&&y(!0),document.fonts?document.fonts.ready.then(()=>S(!0)):S(!0);let e=window.setTimeout(()=>j(!0),4e3);return()=>window.clearTimeout(e)},[]);let N=C||w&&b;(0,u.useEffect)(()=>{if(!i||!N)return;let t=window.setTimeout(e,2500);return()=>window.clearTimeout(t)},[i,N,e]),(0,u.useEffect)(()=>{!i&&N&&g(tm)},[i,N,g]);let k=!!i;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e$.default,{children:[(0,t.jsx)("link",{rel:"preload",as:"image",href:tw,media:E.w},"celebration-desktop"),(0,t.jsx)("link",{rel:"preload",as:"image",href:ty,media:E.v},"celebration-mobile")]}),(0,t.jsx)(eG,{children:"Congrats. You’re one month in."}),(0,t.jsxs)(eK,{"aria-hidden":!0,children:[(0,t.jsx)(eJ,{ref:r,initial:{scale:k?1:1.2},children:(0,t.jsxs)("picture",{children:[(0,t.jsx)("source",{media:E.w,srcSet:tw}),(0,t.jsx)(eQ,{ref:v,src:ty,alt:"",fetchPriority:"high",onLoad:()=>y(!0),onError:()=>y(!0)})]})}),(0,t.jsx)(eZ,{ref:d}),(0,t.jsx)(e1,{ref:h})]}),!k&&(0,t.jsx)(tf,{refs:m,fireworksFrame:f,congrats:"Congrats"}),(0,t.jsx)(ts,{"aria-hidden":!0,children:tx.map((e,i)=>(0,t.jsx)(tn,{$slot:i,children:(0,t.jsx)(e9,{children:(0,t.jsx)(te,{ref:e=>{p.current[i]=e},$static:k,children:e})})},e))})]})},t_={lines:["†Placeholder disclaimer for the journey hub."]},tS={lines:["*based on a study in SHIME®","**for individuals with mild to moderately bothersome bloating","†Data derived from a model simulating the GI tract with human stool samples. Results may vary.","°These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease."],renderLinesAsPrimary:!0},tC={1:tS,2:tS,3:tS,4:tS},t$=({children:e})=>{let{isGateOpen:i}=(0,_.w)();return i?(0,t.jsx)(t.Fragment,{children:e}):null},tj=w.Q`
  #site-header-nav {
    max-width: unset;
  }
`,tN=w.Q`
  #footer-fixed-bg {
    z-index: auto;
  }

  .srp-promo-banner {
    z-index: 1;
  }
`,tk=w.Q`
  #dg-chat {
    display: none;
  }
`,tI={allowNestedScroll:!0,stopInertiaOnNavigate:!0,virtualScroll:()=>!(0,b.L)()},tE=()=>(0,x.f)("(hover: hover) and (pointer: fine)")?(0,t.jsx)(f,{root:!0,options:tI}):null;e.s(["t",0,(e,i)=>(0,y.f)((0,t.jsxs)(_.E,{chapterNumber:i.chapterNumber,productCode:i.productCode,footerDisclaimerConfig:tC[i.chapterNumber],children:[(0,t.jsx)(tE,{}),(0,t.jsx)(tj,{}),(0,t.jsx)(tN,{}),(0,t.jsx)(tk,{}),(0,t.jsx)(eB,{children:3===i.chapterNumber?(0,t.jsx)(tb,{}):(0,t.jsx)(eP,{})},i.chapterNumber),(0,t.jsx)(t$,{children:e}),(0,t.jsx)(eC,{})]}),{...i,footerDisclaimerConfig:tC[i.chapterNumber]}),"u",0,(e,i)=>(0,y.f)((0,t.jsxs)(_.E,{productCode:F.W[F.r],children:[(0,t.jsx)(tN,{}),(0,t.jsx)(t$,{children:e}),(0,t.jsx)(eC,{})]}),{...i,footerDisclaimerConfig:t_})],491671)},855368,e=>{var t=e.i(760814),i=e.i(341949);let s=t.m`
  margin-top: -48px;

  @media ${i.o} {
    margin-top: -56px;
  }
`,r=t.U.div.withConfig({displayName:"styles__BackgroundColorWrapper",componentId:"sc-c50c4080-0"})`
  background-color: var(--fill-brand);
`,n=t.U.div.withConfig({displayName:"styles__BorderRadiusWrapper",componentId:"sc-c50c4080-1"})`
  background-color: var(--fill-primary);
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
`,o=t.U.div.withConfig({displayName:"styles__JourneyContainer",componentId:"sc-c50c4080-2"})`
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
  display: block;
  padding-top: 104px;
  padding-left: var(--spacing-16);
  padding-right: var(--spacing-16);

  @media ${i.o} {
    padding-top: 104px;
    padding-left: var(--spacing-48);
    padding-right: var(--spacing-48);
  }
`,a=t.U.div.withConfig({displayName:"styles__JourneyWrapper",componentId:"sc-c50c4080-3"})`
  margin-top: -104px;
  width: calc(100% + var(--spacing-16) * 2);
  margin-left: calc(-1 * var(--spacing-16));
  margin-right: calc(-1 * var(--spacing-16));

  @media ${i.o} {
    width: calc(100% + var(--spacing-48) * 2);
    margin-left: calc(-1 * var(--spacing-48));
    margin-right: calc(-1 * var(--spacing-48));
  }
`,l=t.m`
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
`,c=t.U.sup.withConfig({displayName:"styles__FootnoteMark",componentId:"sc-c50c4080-4"})`
  ${l}
  font-size: 0.645em;
  vertical-align: top;
  line-height: 1;
  position: relative;
  top: var(--footnote-mark-top, 0);
`,d=t.U.span.withConfig({displayName:"styles__KeepTogether",componentId:"sc-c50c4080-5"})`
  ${l}
  white-space: nowrap;
`,h=t.U.span.withConfig({displayName:"styles__Dot",componentId:"sc-c50c4080-6"})`
  ${l}
  display: inline-block;
  width: 38px;
  height: 38px;
  margin-left: 14px;
  vertical-align: -2px;
  border-radius: var(--radius-full);
  background: var(--text-inverse-primary);
`;e.s(["t",0,r,"N",0,n,"R",0,h,"A",0,c,"r",0,o,"G",0,a,"n",0,d,"Q",0,s,"M",0,l])}],876031,(e,t,i)=>{t.exports=JSON.parse('{"name":"ch-03-fireworks","fps":30,"frames":123,"size":470,"radius":3.5,"easing":[0.33,0,0.01,1],"dots":[[82,123,128,2.3,144.1,129.9],[82,122,127,2.5,90.6,218.5],[82,121,126,3.2,64,54.5],[82,120,125,0.3,132.9,187.5],[82,119,124,2,81.1,178.3],[82,118,123,1,71.1,21.9],[82,117,122,1.6,150.9,214.4],[82,116,121,1.4,197.1,285.3],[82,116,121,2,137.6,251.1],[81,115,120,0.5,129.1,143.4],[81,115,120,4.3,103.7,74.8],[81,115,120,2.3,87.2,103.4],[81,115,120,3.2,199.3,90.6],[81,115,120,3.7,171,244],[81,115,120,1.1,129.6,333.8],[81,115,120,3.9,98.3,309.8],[81,115,120,4.4,134.9,23.2],[81,115,120,4.5,126.8,153],[80,114,119,0.9,147.3,301.6],[80,114,119,1.1,146.8,68.4],[80,114,119,3.3,113,116],[80,114,119,0.9,118,14.5],[80,114,119,4.6,96.2,253.2],[80,114,119,3.3,152.7,185.6],[80,114,119,0.9,64,66.8],[80,114,119,0.7,106.7,29.1],[80,114,119,3.7,88.2,129],[79,113,118,1.1,80.4,88],[79,113,118,4,58.2,74.2],[79,113,118,3.4,150,173.3],[79,113,118,1.2,133.8,57.8],[79,113,118,4,118.6,167],[79,113,118,3.9,94,315.3],[79,113,118,1.4,116.6,261.9],[79,113,118,0.2,75.2,234],[79,113,118,0.2,190.7,226.5],[78,112,117,1.6,72.1,250.3],[78,112,117,1.4,169.9,250.2],[78,112,117,4.6,69.2,130.5],[78,112,117,1.7,94.1,125],[78,112,117,3.2,64.4,355.5],[78,112,117,2.8,173.8,198.1],[78,112,117,1.4,188.6,263.9],[78,112,117,2.6,89.7,167.7],[78,112,117,1.2,135.4,191.3],[77,111,116,1.5,119.1,36.7],[77,111,116,3,172.5,46.2],[77,111,116,1.6,140.6,146.9],[77,111,116,2.8,175.1,260.5],[77,111,116,3.4,196.1,183.8],[77,111,116,3.9,93,314.6],[77,111,116,3.2,203.4,195.9],[77,111,116,2.6,133.6,240.7],[77,111,116,2.1,77.3,175.6],[76,110,115,0.6,86,81],[76,110,115,4.6,143.7,10.8],[76,110,115,3.5,195.9,356.7],[76,110,115,3.3,200,326.9],[76,110,115,0.7,58.6,353.1],[76,110,115,1.8,87.8,58.5],[76,110,115,0.8,69.2,43.3],[76,110,115,4.7,70.8,354.8],[76,110,115,1.1,160.9,191.3],[75,109,114,2.5,130.3,332.8],[75,109,114,0.1,204.8,313.1],[75,109,114,2.5,188.5,22.8],[75,109,114,1.3,120.1,306.5],[75,109,114,0.3,56.2,282.7],[75,109,114,1.1,131.6,253.8],[75,109,114,2.2,57.9,260.8],[75,109,114,0,144.4,331.6],[75,109,114,4.1,95.9,247.3],[74,108,113,0.7,65.7,312.3],[74,108,113,3.8,159.2,232.9],[74,108,113,2.2,192.9,318.2],[74,108,113,1.6,148.9,124.7],[74,108,113,0.9,52.6,359.7],[74,108,113,3.6,89.5,123.3],[74,108,113,2.2,147.3,230.8],[74,108,113,2.5,110.7,189.7],[74,108,113,4.5,95.7,207.9],[73,107,112,0,137.9,154.4],[73,107,112,0.1,201,28.1],[73,107,112,1,197.7,261.8],[73,107,112,1.5,122.1,183.4],[73,107,112,0.2,116.4,105.5],[73,107,112,0.2,98.4,312],[73,107,112,3.7,120,43.5],[73,107,112,4.7,120.4,352.1],[73,107,112,4.1,136.5,194.7],[72,106,111,0.3,204.8,115.5],[72,106,111,0.4,129.9,345.7],[72,106,111,3.4,71.4,358.8],[72,106,111,4.5,120.2,80.3],[72,106,111,3.4,165.3,298.4],[72,106,111,3.3,171.9,359.5],[72,106,111,2.9,202.9,188.2],[72,106,111,0.4,160.4,151],[72,106,111,2.4,115.9,128],[71,105,110,4.1,167,239.9],[71,105,110,4.1,172.9,138.9],[71,105,110,4.8,177.8,195.6],[71,105,110,4.2,134.9,320.3],[71,105,110,2.6,179.1,294.3],[71,105,110,0.3,132.3,347.9],[71,105,110,3.6,205.5,161.7],[71,105,110,3.7,86.8,176.6],[71,105,110,1.5,147.9,166.6],[70,104,109,0.8,90.5,264.3],[70,104,109,2.2,155,357.2],[70,104,109,2,92.9,67.6],[70,104,109,1.8,121,98.3],[70,104,109,1.6,140.2,89.3],[70,104,109,2.8,92.1,229],[70,104,109,2.4,115.8,308],[70,104,109,0.3,134.1,253.4],[70,104,109,1.4,81.9,269.1],[69,103,108,3.1,180.5,1.8],[69,103,108,4.3,106.8,147.9],[69,103,108,0.4,69.2,7],[69,103,108,0.2,119.6,229.5],[69,103,108,0.7,145.6,172],[69,103,108,0.6,205.6,196.7],[69,103,108,2.2,61.7,261.1],[69,103,108,1.2,192.2,108.3],[69,103,108,1.2,108.8,322.2],[68,102,107,0.4,118.5,118.5],[68,102,107,0.9,103.1,63.7],[68,102,107,0.6,130.1,49.9],[68,102,107,2.2,156.6,88.9],[68,102,107,2.1,177.9,340.4],[68,102,107,0.2,194.5,17.4],[68,102,107,2.9,105,170.6],[68,102,107,4.5,80.5,173.3],[68,102,107,2.9,120.2,203.8],[67,101,106,0.7,185.8,101],[67,101,106,1.1,102.9,113.4],[67,101,106,3.3,200.6,109.3],[67,101,106,4.2,152.8,169.8],[67,101,106,3.2,60.3,312.2],[67,101,106,1.2,87.3,236.7],[67,101,106,2.4,77.5,226],[67,101,106,0.3,170.1,156.7],[67,101,106,1.8,191,111.7],[66,100,105,2.9,165.9,15.7],[66,100,105,0.5,86.6,78.7],[66,100,105,2.7,199.3,154.3],[66,100,105,4.8,92.1,204.4],[66,100,105,2.5,66.3,33.3],[66,100,105,2.1,114.2,101.5],[66,100,105,0.7,201,41.9],[66,100,105,3.6,85.2,164.4],[66,100,105,1.2,143.6,62.1],[65,99,104,2.2,96.5,97],[65,99,104,4.1,52,106.7],[65,99,104,4.5,105.5,288.3],[65,99,104,1.6,98.1,293.3],[65,99,104,0.4,55.6,53.8],[65,99,104,0.7,162.7,346.2],[65,99,104,2.3,205.3,61.8],[65,99,104,2.1,192.1,247.5],[65,99,104,0.4,143.8,248.8],[64,98,103,1.7,132,337.1],[64,98,103,2.1,201.1,227.4],[64,98,103,2.9,189.7,322.7],[64,98,103,3.9,168.6,135.3],[64,98,103,2.3,195.7,326.5],[64,98,103,3,102.5,69.9],[64,98,103,4.1,129.3,281.8],[64,98,103,3.3,186.3,143.8],[64,98,103,2.8,175.5,339.8],[63,97,102,4,54.2,41.6],[63,97,102,1.7,54,254.7],[63,97,102,3.8,126.2,76.8],[63,97,102,5,61,103.7],[63,97,102,2.7,150,71.5],[63,97,102,4.8,182.3,326.8],[63,97,102,1.2,49.7,75.1],[63,97,102,1,86.6,301.6],[63,97,102,1.8,163.1,150.8],[62,96,101,1.9,57.9,297.1],[62,96,101,2.8,94.5,130.2],[62,96,101,0.5,51.2,112.1],[62,96,101,2.5,110.1,12.5],[62,96,101,4.4,198.9,240.8],[62,96,101,1.4,167,177.8],[62,96,101,2.7,138.9,263.7],[62,96,101,2.9,136.4,39.4],[62,96,101,4,178.4,325.4],[61,95,100,3.4,96.9,233.9],[61,95,100,2.8,75.9,139.9],[61,95,100,2.9,113.1,256.8],[61,95,100,1.9,118.5,300.6],[61,95,100,3.3,80.8,274.3],[61,95,100,0.6,111.8,338.4],[61,95,100,0.9,156.3,19.9],[61,95,100,2.6,121.2,56.2],[61,95,100,2,127.6,231.1],[60,94,99,1,177,347.7],[60,94,99,2,51.3,139.8],[60,94,99,1.7,134.9,251.4],[60,94,99,2.6,75,27.6],[60,94,99,0.9,100.7,79],[60,94,99,1.1,135.9,142.6],[60,94,99,4.4,120.5,79.4],[60,94,99,1.2,193.7,53.8],[60,94,99,2.9,125.3,249.5],[59,93,98,0.8,89.6,264.3],[59,93,98,0.1,98.4,252.7],[59,93,98,0,89.7,119.2],[59,93,98,3.5,88.3,132.9],[59,93,98,2.6,80.7,224.7],[59,93,98,3.4,53.7,241],[59,93,98,0.4,170.9,42.1],[59,93,98,2.6,147.5,146],[59,93,98,1.4,184.7,72.9],[58,92,97,0.9,75.1,21],[58,92,97,3.8,130.5,107.1],[58,92,97,1.4,99.2,92.9],[58,92,97,2,153.1,289],[58,92,97,4.6,167.6,292.7],[58,92,97,2.3,181.3,313.8],[58,92,97,1.9,76.1,21.7],[58,92,97,1.3,96.6,6.1],[58,92,97,0.1,138.3,345.8],[57,91,96,4.3,115.6,252.1],[57,91,96,2,82.2,181.1],[57,91,96,3.1,61.4,273.3],[57,91,96,1.9,154.1,265.6],[57,91,96,0,175.3,205.5],[57,91,96,1.6,120.6,218.5],[57,91,96,2.8,53.9,232.3],[57,91,96,4.1,51.4,99.1],[57,91,96,1.6,175.2,58.4],[56,90,95,0.9,152.4,193.8],[56,90,95,4.7,102.7,94.6],[56,90,95,0.9,116.9,191.1],[56,90,95,4,188.5,154.8],[56,90,95,4.2,169.6,132.8],[56,90,95,4.8,133,244],[56,90,95,3.4,108.6,98.5],[56,90,95,4.8,79.9,316.8],[56,90,95,1.4,124.7,11.8],[55,89,94,0.2,121.5,123.4],[55,89,94,1.8,79.6,40.5],[55,89,94,1,148.5,8],[55,89,94,3.9,200,210.6],[55,89,94,3.3,144.7,188.9],[55,89,94,4.2,98.9,142.6],[55,89,94,1.4,200.5,259],[55,89,94,3.9,88.7,343.1],[55,89,94,4.7,53.2,28.2],[54,88,93,4.3,79.9,75.6],[54,88,93,3.5,196.5,251.1],[54,88,93,3.4,158,7.3],[54,88,93,3.1,78,325.2],[54,88,93,0.6,55.8,57],[54,88,93,4.8,189.4,49.6],[54,88,93,4.4,185,54.2],[54,88,93,3.4,118.5,6.5],[54,88,93,3.6,192,172.5],[53,87,92,0,192.8,283.8],[53,87,92,3.3,89.6,5.9],[53,87,92,2.6,180.7,39.5],[53,87,92,1.8,57.1,35.4],[53,87,92,2.8,130.2,27.3],[53,87,92,1.7,197.7,140.7],[53,87,92,3.3,149.8,85.7],[53,87,92,5,76.2,309.1],[53,87,92,1.3,92,35.4],[52,86,91,2,200,210.9],[52,86,91,5,185.9,59.4],[52,86,91,3.1,61.3,221.6],[52,86,91,3.4,61.5,150],[52,86,91,0.8,58.9,308.4],[52,86,91,3.1,162.9,311.6],[52,86,91,1.4,93.6,63.9],[52,86,91,1.5,91.4,79],[52,86,91,4.4,67.5,330.6],[51,85,90,1.1,62.9,19],[51,85,90,2.7,99.4,217.7],[51,85,90,0.8,111,131.8],[51,85,90,4.9,112.9,330.7],[51,85,90,1.2,124.8,109],[51,85,90,0.9,63.8,53],[51,85,90,4.1,150,51.3],[51,85,90,3.5,147.8,180.3],[51,85,90,4.1,165,321.5],[50,84,89,4.1,195.7,200.2],[50,84,89,2.2,196.1,245.8],[50,84,89,1.1,171.3,27.1],[50,84,89,1.6,100.6,134.4],[50,84,89,3.9,197.8,207.4],[50,84,89,0.5,104.9,74.7],[50,84,89,3.3,124.7,337.3],[50,84,89,4.5,55.7,247.3],[50,84,89,1.2,95,122.9],[49,83,88,3.1,123.8,236.5],[49,83,88,3.7,57,36.7],[49,83,88,2.2,188,142.1],[49,83,88,3.8,115.6,13.6],[49,83,88,4.9,82,88.8],[49,83,88,2.5,113.4,200.1],[49,83,88,1.3,118.7,320.1],[49,83,88,4.4,205.6,161.4],[49,83,88,1.4,71.2,43.7],[48,82,87,2.3,138.9,131.1],[48,82,87,2,90.6,160.8],[48,82,87,4.9,159.9,271.9],[48,82,87,1.5,146.2,297.7],[48,82,87,1.6,71.7,350.6],[48,82,87,0.6,84.5,70.4],[48,82,87,2.9,151.6,175.1],[48,82,87,3.3,59.6,336.7],[48,82,87,2,176.3,59.4],[47,81,86,3.8,51.2,164.3],[47,81,86,3.6,201.8,255.8],[47,81,86,2,191.8,80.1],[47,81,86,2.2,99.9,298.2],[47,81,86,4.7,65,67.6],[47,81,86,4.1,109,246.3],[47,81,86,0.5,179.9,294],[47,81,86,1.9,119,108.6],[47,81,86,2.6,54.3,62.5],[46,80,85,2.9,71.7,246.9],[46,80,85,1.5,122.5,256],[46,80,85,2.2,57.7,46.5],[46,80,85,4.5,121.5,94.2],[46,80,85,0.2,106.3,131.9],[46,80,85,3.7,120.9,101.3],[46,80,85,1.4,96.2,24.4],[46,80,85,4.9,170.9,355],[46,80,85,0.6,85.8,39.4],[45,79,84,4.6,127,199.8],[45,79,84,3.2,63.5,338.1],[45,79,84,2.2,147.3,221.3],[45,79,84,2.8,113.1,192.5],[45,79,84,0.3,72.1,28.8],[45,79,84,2.4,197,0.6],[45,79,84,4.3,182.9,146.9],[45,79,84,2.7,156.8,151.2],[45,79,84,4.8,62,17.2],[44,78,83,1.1,61.3,242.7],[44,78,83,2,76.7,81.2],[44,78,83,2.3,125.5,0.3],[44,78,83,3.7,170.2,271.7],[44,78,83,3.8,92.9,340],[44,78,83,1.7,99.2,26.3],[44,78,83,4.5,151,191.5],[44,78,83,4.7,176,88.4],[44,78,83,2.2,83.8,182.6],[43,77,82,1,84.6,320.3],[43,77,82,0.9,136.3,124.1],[43,77,82,0.6,53,319.2],[43,77,82,1.5,109.6,327.7],[43,77,82,0.3,126.7,194.7],[43,77,82,1.4,180.3,137.5],[43,77,82,0.7,92.8,256.8],[43,77,82,2.8,82.5,253.4],[43,77,82,4.1,138.4,293.7],[42,76,81,2.6,52.1,98.1],[42,76,81,1.1,70.3,142.4],[42,76,81,3.5,101.5,76.7],[42,76,81,3.5,202.6,189.8],[42,76,81,4.2,59.1,267.6],[42,76,81,0.5,127.5,176.7],[42,76,81,4.7,144.8,183.1],[42,76,81,3,93.1,332.5],[42,76,81,1,203.7,327.7],[41,75,80,2.3,118.8,176.2],[41,75,80,1.3,80.8,24.7],[41,75,80,2.2,131.5,103.8],[41,75,80,1.1,163.1,338.7],[41,75,80,2.8,197,304.5],[41,75,80,1.2,64.6,262.6],[41,75,80,2.7,139.9,271.7],[41,75,80,4.1,78.3,195.8],[41,75,80,4,152.4,316.3],[40,74,79,4.9,63.1,78.3],[40,74,79,1.5,76.3,346.6],[40,74,79,0.9,106.2,148.2],[40,74,79,3.5,175.3,302],[40,74,79,2.4,112.9,333.2],[40,74,79,0,84.2,188.5],[40,74,79,2.8,191.8,338.2],[40,74,79,3.2,131.7,214.7],[40,74,79,0.6,143.7,54.2],[39,73,78,3.4,126.7,117.5],[39,73,78,4.4,153.8,150.5],[39,73,78,2.3,167.5,206.2],[39,73,78,4.5,79.4,253.8],[39,73,78,2.4,189.4,74.1],[39,73,78,4.1,160.2,347.7],[39,73,78,0.5,140.5,109.7],[39,73,78,2.8,139.2,313.5],[39,73,78,3.2,147.6,9.5],[38,72,77,2.9,135.4,118.9],[38,72,77,4.3,182.7,14],[38,72,77,1,164.5,0.5],[38,72,77,2.3,194.6,104.3],[38,72,77,0.4,155.3,175.3],[38,72,77,1,177.3,211.7],[38,72,77,2.6,72.6,284.9],[38,72,77,4.4,72,137.4],[38,72,77,3.3,177.9,77],[37,71,76,2.8,99,172.2],[37,71,76,2.2,88,145.6],[37,71,76,4.6,155,123.1],[37,71,76,1.1,70.6,208.9],[37,71,76,1.3,117.8,56.8],[37,71,76,2.4,148.3,97.6],[37,71,76,2.3,152.6,28.4],[37,71,76,0.3,81.7,196.1],[37,71,76,1.8,181.9,10.7],[36,70,75,3.6,114.9,33.8],[36,70,75,4.8,126.1,219.4],[36,70,75,1.4,156.1,307.7],[36,70,75,1.3,109.2,250.6],[36,70,75,1,168,250.7],[36,70,75,4.6,60,317.8],[36,70,75,1.9,80.8,134.5],[36,70,75,3.1,63.8,49],[36,70,75,2.4,111.2,60.1],[35,69,74,2.2,112.7,301.5],[35,69,74,0.1,194.7,184.6],[35,69,74,2.6,168.8,48],[35,69,74,2,52.5,109],[35,69,74,4.3,189.8,185.5],[35,69,74,0.8,176.1,159.6],[35,69,74,1,178.2,135.1],[35,69,74,4.1,131,88.4],[35,69,74,0.8,148.8,16],[34,68,73,1.8,120,167.2],[34,68,73,3.3,164.7,184.4],[34,68,73,4.1,179.2,301.7],[34,68,73,2.6,81,287.9],[34,68,73,4.4,202.5,205],[34,68,73,1.5,67.6,99.6],[34,68,73,0.8,115.4,108.1],[34,68,73,2.5,115.2,255.5],[34,68,73,1,94.4,312.7],[33,67,72,3.4,171.8,108.3],[33,67,72,3,104.5,132.2],[33,67,72,1.9,112.8,153.4],[33,67,72,4.8,70.4,291.2],[33,67,72,0.9,53.7,109.4],[33,67,72,3.6,69.5,56.8],[33,67,72,4.2,113.8,299.6],[33,67,72,3.2,156.4,308.6],[33,67,72,1.7,49.2,23.6],[32,66,71,1.9,117.8,322.8],[32,66,71,3.8,189.1,210.2],[32,66,71,3.4,175.9,152.3],[32,66,71,1.3,162.1,226.7],[32,66,71,3.6,205.4,321.6],[32,66,71,4.5,183.2,104.9],[32,66,71,0.8,152.5,352.6],[32,66,71,3.7,204.7,319.8],[32,66,71,3.8,70.6,20.3],[31,65,70,4.6,109.4,242.6],[31,65,70,1.8,106.9,43.8],[31,65,70,4.3,62.2,24.7],[31,65,70,1.3,178.9,13.5],[31,65,70,0.2,62.3,290.7],[31,65,70,1.6,119.6,161.3],[31,65,70,3.6,98.6,139.4],[31,65,70,2.1,137.3,43.9],[31,65,70,3.8,96.9,81],[30,64,69,2.7,175.1,187.1],[30,64,69,3.5,132.5,205.9],[30,64,69,0.1,158.8,139.9],[30,64,69,4.8,108.1,59],[30,64,69,4.7,98,336.6],[30,64,69,1,165.6,89.9],[30,64,69,4.7,205,113.3],[30,64,69,0.4,139.5,357.9],[30,64,69,2.8,152.3,330.6],[29,63,68,1.6,105.5,163.1],[29,63,68,4.7,195.1,94.2],[29,63,68,3.2,150.2,142.8],[29,63,68,0.2,130.1,29.6],[29,63,68,1.7,77.9,347.7],[29,63,68,4.4,62.5,118.4],[29,63,68,0.1,92.8,214],[29,63,68,3,155.9,83.3],[29,63,68,1.7,175.6,17.6],[28,62,67,4.8,111.9,302.6],[28,62,67,2,182.5,89.4],[28,62,67,4.8,108.1,352],[28,62,67,3.2,103.2,53.6],[28,62,67,2.4,57.5,160.9],[28,62,67,1.5,108.1,196.5],[28,62,67,1.6,100.1,147.8],[28,62,67,1.9,159,87.9],[28,62,67,4.3,125.4,129.6],[27,61,66,1.2,99.5,122.2],[27,61,66,4.7,151.6,199.7],[27,61,66,2.1,62.5,225],[27,61,66,0.4,172.4,57.1],[27,61,66,1.7,63.5,170.6],[27,61,66,2.7,135.4,5],[27,61,66,0.3,198.9,169],[27,61,66,4.2,199.2,26],[27,61,66,1.8,159.1,141.7],[26,60,65,0.6,177.3,54.8],[26,60,65,4.2,202.2,218.3],[26,60,65,0.6,170.3,218.9],[26,60,65,3.3,69.4,311.8],[26,60,65,4.9,143.1,120.4],[26,60,65,3.3,136.6,332.5],[26,60,65,4.7,111.3,190.7],[26,60,65,3.6,203.9,209.8],[26,60,65,2.5,79.7,150.9],[25,59,64,3.9,181.3,31.6],[25,59,64,3.8,110,37.3],[25,59,64,4,148.8,257.5],[25,59,64,1.4,180.8,298.4],[25,59,64,3.1,63.5,17.2],[25,59,64,2.6,100.3,1],[25,59,64,4.5,190.5,334.2],[25,59,64,2.4,186.9,153.5],[25,59,64,3.7,73.1,104.5],[24,58,63,2.8,67.3,97.9],[24,58,63,0.5,78.8,179],[24,58,63,0.6,119.2,127.1],[24,58,63,0.3,69,35.8],[24,58,63,3.6,93.6,109.1],[24,58,63,1.3,53.7,273],[24,58,63,0.4,77.8,33.5],[24,58,63,0.4,149.1,169.7],[24,58,63,2.1,69,85.3],[23,57,62,4.7,113.4,192.5],[23,57,62,3.2,156.9,328.6],[23,57,62,3.6,122,219.7],[23,57,62,1.2,113.5,299.8],[23,57,62,3.5,147.8,358.8],[23,57,62,4.5,110.1,79.4],[23,57,62,4.9,158.4,7.7],[23,57,62,4.9,85.3,341.5],[23,57,62,2.8,61.9,286.1],[22,56,61,2.2,160.2,55.9],[22,56,61,0.9,61,227.6],[22,56,61,4.6,152,228.6],[22,56,61,1.8,114,14],[22,56,61,4.8,126.6,114.5],[22,56,61,3.9,164.8,229.9],[22,56,61,1.2,173.9,278.2],[22,56,61,0.3,160.1,77.4],[22,56,61,1.2,195,154.2],[21,55,60,5,92.8,116.3],[21,55,60,2.1,59.2,356.9],[21,55,60,3.2,104.7,119],[21,55,60,0.6,168,203.3],[21,55,60,5,171,211],[21,55,60,4,97.2,146.5],[21,55,60,0.4,111.1,253.2],[21,55,60,4,186.5,196.1],[21,55,60,1.4,124.1,277.4],[20,54,59,1.4,132.7,170.8],[20,54,59,3.8,85.6,272.5],[20,54,59,4.6,59.4,107.5],[20,54,59,0.9,157.4,102],[20,54,59,3.6,82.5,211.6],[20,54,59,0.8,83.1,326.4],[20,54,59,3.5,67.3,340.3],[20,54,59,3.2,181.6,258.1],[20,54,59,1.5,142.4,169.2],[19,53,58,3.8,72.5,356.9],[19,53,58,3.4,173.3,15.3],[19,53,58,2.2,111.3,318.8],[19,53,58,1.4,124.2,344.1],[19,53,58,4.8,155.2,255.5],[19,53,58,0.9,105.2,34.2],[19,53,58,1.1,138.1,40.3],[19,53,58,3.1,199.6,314.2],[19,53,58,1.6,128.9,323.1],[18,52,57,2.3,80.9,155.6],[18,52,57,0.8,68.6,138.8],[18,52,57,0.7,154.3,168.3],[18,52,57,4.4,197,148.9],[18,52,57,1.7,149.1,303.4],[18,52,57,3.5,105.7,275.6],[18,52,57,1.7,185.7,40.8],[18,52,57,1,185.8,127.7],[18,52,57,2.2,127.2,231.9],[17,51,56,2.9,101,295.9],[17,51,56,3.4,185.9,200.6],[17,51,56,1.5,168.7,229.5],[17,51,56,1.9,118.9,335.8],[17,51,56,0.2,74.6,0.5],[17,51,56,2.3,59.2,305.1],[17,51,56,0.4,137.9,253.7],[17,51,56,1.5,149,49.1],[17,51,56,1,62.4,263.4],[16,50,55,1.7,97.9,306.8],[16,50,55,2.4,126.5,55.7],[16,50,55,4,141.1,173.4],[16,50,55,2.4,130.8,153.7],[16,50,55,0.9,78.9,209.9],[16,50,55,2.1,100.5,270],[16,50,55,3.4,185.9,22.8],[16,50,55,2.7,54.7,198.2],[16,50,55,1,68.7,133.7],[15,49,54,0.7,51.8,161.9],[15,49,54,4.1,156.9,127.5],[15,49,54,2.5,124.6,251.5],[15,49,54,2.8,91.6,190.9],[15,49,54,4.8,107.1,123.4],[15,49,54,1,120.8,11.4],[15,49,54,3.1,131.2,273],[15,49,54,1.5,73.7,165.2],[15,49,54,3.6,139.8,357.7],[14,48,53,1.3,160.6,189.9],[14,48,53,0.5,197,145],[14,48,53,4.2,123,325.6],[14,48,53,0.5,97.2,69.1],[14,48,53,1.1,117.4,147],[14,48,53,0.6,112.7,100.7],[14,48,53,4.7,84,83.8],[14,48,53,3.3,167.2,123],[14,48,53,3.8,110.4,9.5],[13,47,52,4.6,161.5,316.3],[13,47,52,4.2,157.3,288],[13,47,52,3.8,96.2,352.5],[13,47,52,1.9,202.6,268.7],[13,47,52,2.7,179.1,95.5],[13,47,52,2.1,203.7,169.8],[13,47,52,4.9,106.9,144.7],[13,47,52,0.3,50.6,63.4],[13,47,52,2.1,120.4,14.8],[12,46,51,0.2,150.3,90.2],[12,46,51,2.5,183.9,113],[12,46,51,2.4,115.6,81.5],[12,46,51,1.6,95.9,264.1],[12,46,51,4.2,126.7,347.3],[12,46,51,1,106.4,233.7],[12,46,51,4.9,118.5,99.8],[12,46,51,4.3,83.3,103.8],[12,46,51,0.4,183.6,126.3],[11,45,50,1.8,193.8,27.1],[11,45,50,2,119.2,303],[11,45,50,4.5,87.5,51.6],[11,45,50,4.1,193.7,4.8],[11,45,50,2.1,138.9,338.1],[11,45,50,4.5,69.5,238.5],[11,45,50,4.7,52.7,135.9],[11,45,50,4.2,196.4,68.4],[11,45,50,0.8,168.5,16.3],[10,44,49,2.7,158,71.2],[10,44,49,1.1,195.8,336.1],[10,44,49,4.4,167.6,213.4],[10,44,49,0.2,124.2,226.5],[10,44,49,0.7,98.6,193.1],[10,44,49,4.6,130.4,147.9],[10,44,49,4.1,93.2,339.6],[10,44,49,0.9,88.6,185.4],[10,44,49,1.6,144.7,58.4],[9,43,48,3.8,108.3,60.5],[9,43,48,5,173.6,238.3],[9,43,48,4.7,109.3,165.3],[9,43,48,0.9,91.8,195.5],[9,43,48,3.9,156,195.5],[9,43,48,1.7,145.9,112.2],[9,43,48,1.3,52.7,296.5],[9,43,48,1.4,169.2,184.2],[9,43,48,2.4,141.6,290.9],[8,42,47,1.8,127.4,322.3],[8,42,47,3.6,138,56.7],[8,42,47,0.9,177.7,144.8],[8,42,47,3,63.5,246.7],[8,42,47,0.7,153.8,320.9],[8,42,47,3.3,124.8,299],[8,42,47,3.4,86.6,158.7],[8,42,47,4.3,142.8,38.4],[8,42,47,2.3,134.8,37.2],[7,41,46,2.1,157.1,330.2],[7,41,46,1.9,165.7,294.2],[7,41,46,4.3,189.8,347.9],[7,41,46,3.1,149.8,264.3],[7,41,46,1.1,95.9,196.1],[7,41,46,3,128.5,206.7],[7,41,46,1.3,76.4,348.7],[7,41,46,1.1,59.7,325.1],[7,41,46,3.3,168.5,250.1],[6,40,45,0.6,187.8,86.9],[6,40,45,4.9,84.2,22],[6,40,45,1.3,101.3,168.8],[6,40,45,1.3,179.3,331.8],[6,40,45,1.1,98.8,168.4],[6,40,45,5,71.7,339.2],[6,40,45,4.6,195.7,252.9],[6,40,45,1.3,171.6,282.8],[6,40,45,3.7,194.1,126.6],[5,39,44,2.7,184.7,138.2],[5,39,44,2.2,78.2,313.9],[5,39,44,3,53.2,216.6],[5,39,44,1.3,84.4,32.3],[5,39,44,2.8,184.9,4],[5,39,44,2,159.1,294.3],[5,39,44,4.9,70,48.4],[5,39,44,1.3,109.8,32.5],[5,39,44,2.1,84.8,8.5],[4,38,43,2,77.6,273.9],[4,38,43,1,133.1,43.9],[4,38,43,3,107.8,75.2],[4,38,43,0.5,67.9,228.7],[4,38,43,2.2,71.1,44],[4,38,43,4.5,78.9,115.4],[4,38,43,2.9,68.1,203.3],[4,38,43,0,69.9,95.2],[4,38,43,2.1,165.9,288.6],[3,37,42,1.6,124.6,304.2],[3,37,42,1.3,90.6,222.3],[3,37,42,2.8,73.5,4.4],[3,37,42,4.5,157.6,287.4],[3,37,42,0.7,54,10.3],[3,37,42,2.7,114,157.9],[3,37,42,1.2,129.9,173],[3,37,42,4,172.3,60.4],[3,37,42,0.5,178.2,154.5],[2,36,41,1.3,69.3,272],[2,36,41,4.6,203.2,313.2],[2,36,41,4.3,119.5,297.5],[2,36,41,4.8,99.7,28.5],[2,36,41,3.2,136.1,14.2],[2,36,41,2,198.6,26.9],[2,36,41,2.6,189.1,257.9],[2,36,41,4.9,128,44.6],[2,36,41,3.5,86.1,3.3],[1,35,40,1.3,193.2,204.7],[1,35,40,4.5,201.3,264.4],[1,35,40,2.6,199,286.7],[1,35,40,4.9,158.9,235.4],[1,35,40,0.7,182.6,204.9],[1,35,40,3.8,112.4,212.2],[1,35,40,3.4,193.3,84.7],[1,35,40,3.6,151.1,213.3],[1,35,40,3.4,105.6,60.5]]}')}]);

//# debugId=efe27f96-ebcf-9a1f-387e-dba5cbfeb3e6
//# sourceMappingURL=394tn_f4sgh-c.js.map