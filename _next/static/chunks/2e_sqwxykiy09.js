;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="fd1e2d31-3c56-66fa-5277-da1ed2a23388")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[715182,948123,292905,119844,e=>{var t=e.i(191788),i=e.i(465235),r=e.i(271585),n=e.i(451415),o=class extends r.f{#e;#t;#i;#r;constructor(e){super(),this.#e=e.client,this.mutationId=e.mutationId,this.#i=e.mutationCache,this.#t=[],this.state=e.state||a(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){this.#t.includes(e)||(this.#t.push(e),this.clearGcTimeout(),this.#i.notify({type:"observerAdded",mutation:this,observer:e}))}removeObserver(e){this.#t=this.#t.filter(t=>t!==e),this.scheduleGc(),this.#i.notify({type:"observerRemoved",mutation:this,observer:e})}optionalRemove(){this.#t.length||("pending"===this.state.status?this.scheduleGc():this.#i.remove(this))}continue(){return this.#r?.continue()??this.execute(this.state.variables)}async execute(e){let t=()=>{this.#n({type:"continue"})},i={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#r=(0,n.v)({fn:()=>this.options.mutationFn?this.options.mutationFn(e,i):Promise.reject(Error("No mutationFn found")),onFail:(e,t)=>{this.#n({type:"failed",failureCount:e,error:t})},onPause:()=>{this.#n({type:"pause"})},onContinue:t,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#i.canRun(this)});let r="pending"===this.state.status,o=!this.#r.canStart();try{if(r)t();else{this.#n({type:"pending",variables:e,isPaused:o}),this.#i.config.onMutate&&await this.#i.config.onMutate(e,this,i);let t=await this.options.onMutate?.(e,i);t!==this.state.context&&this.#n({type:"pending",context:t,variables:e,isPaused:o})}let n=await this.#r.start();return await this.#i.config.onSuccess?.(n,e,this.state.context,this,i),await this.options.onSuccess?.(n,e,this.state.context,i),await this.#i.config.onSettled?.(n,null,this.state.variables,this.state.context,this,i),await this.options.onSettled?.(n,null,e,this.state.context,i),this.#n({type:"success",data:n}),n}catch(t){try{await this.#i.config.onError?.(t,e,this.state.context,this,i)}catch(e){Promise.reject(e)}try{await this.options.onError?.(t,e,this.state.context,i)}catch(e){Promise.reject(e)}try{await this.#i.config.onSettled?.(void 0,t,this.state.variables,this.state.context,this,i)}catch(e){Promise.reject(e)}try{await this.options.onSettled?.(void 0,t,e,this.state.context,i)}catch(e){Promise.reject(e)}throw this.#n({type:"error",error:t}),t}finally{this.#i.runNext(this)}}#n(e){this.state=(t=>{switch(e.type){case"failed":return{...t,failureCount:e.failureCount,failureReason:e.error};case"pause":return{...t,isPaused:!0};case"continue":return{...t,isPaused:!1};case"pending":return{...t,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:"pending",variables:e.variables,submittedAt:Date.now()};case"success":return{...t,data:e.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...t,data:void 0,error:e.error,failureCount:t.failureCount+1,failureReason:e.error,isPaused:!1,status:"error"}}})(this.state),i.f.batch(()=>{this.#t.forEach(t=>{t.onMutationUpdate(e)}),this.#i.notify({mutation:this,type:"updated",action:e})})}};function a(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}e.s(["I",0,o,"r",0,a],948123);var s=e.i(895564),l=e.i(456298),c=class extends s.f{#e;#o=void 0;#a;#s;constructor(e,t){super(),this.#e=e,this.setOptions(t),this.bindMethods(),this.#l()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){let t=this.options;this.options=this.#e.defaultMutationOptions(e),(0,l.U)(this.options,t)||this.#e.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#a,observer:this}),t?.mutationKey&&this.options.mutationKey&&(0,l.q)(t.mutationKey)!==(0,l.q)(this.options.mutationKey)?this.reset():this.#a?.state.status==="pending"&&this.#a.setOptions(this.options)}onUnsubscribe(){this.hasListeners()||this.#a?.removeObserver(this)}onMutationUpdate(e){this.#l(),this.#c(e)}getCurrentResult(){return this.#o}reset(){this.#a?.removeObserver(this),this.#a=void 0,this.#l(),this.#c()}mutate(e,t){return this.#s=t,this.#a?.removeObserver(this),this.#a=this.#e.getMutationCache().build(this.#e,this.options),this.#a.addObserver(this),this.#a.execute(e)}#l(){let e=this.#a?.state??a();this.#o={...e,isPending:"pending"===e.status,isSuccess:"success"===e.status,isError:"error"===e.status,isIdle:"idle"===e.status,mutate:this.mutate,reset:this.reset}}#c(e){i.f.batch(()=>{if(this.#s&&this.hasListeners()){let t=this.#o.variables,i=this.#o.context,r={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};if(e?.type==="success"){try{this.#s.onSuccess?.(e.data,t,i,r)}catch(e){Promise.reject(e)}try{this.#s.onSettled?.(e.data,null,t,i,r)}catch(e){Promise.reject(e)}}else if(e?.type==="error"){try{this.#s.onError?.(e.error,t,i,r)}catch(e){Promise.reject(e)}try{this.#s.onSettled?.(void 0,e.error,t,i,r)}catch(e){Promise.reject(e)}}}this.listeners.forEach(e=>{e(this.#o)})})}},u=e.i(285700);function d(e,r){let n=(0,u.d)(r),[o]=t.useState(()=>new c(n,e));t.useEffect(()=>{o.setOptions(e)},[o,e]);let a=t.useSyncExternalStore(t.useCallback(e=>o.subscribe(i.f.batchCalls(e)),[o]),()=>o.getCurrentResult(),()=>o.getCurrentResult()),s=t.useCallback((e,t)=>{o.mutate(e,t).catch(l.z)},[o]);if(a.error&&(0,l.Z)(o.options.throwOnError,[a.error]))throw a.error;return{...a,mutate:s,mutateAsync:a.mutate}}e.s(["f",0,d],292905);var p=e.i(893930),h=e.i(596639),f=e.i(501257),m=e.i(326829);let g=e=>`/experience/bookmark/${e}/`;async function y(e){try{return await (await (0,f.j)(g(e))).json()}catch(e){if(e instanceof m.N&&"NOT_FOUND"===e.errorCode)return null;throw e}}async function v(e,t){return(await (0,f.Y)(g(e),{lastVisited:t})).json()}let b=e=>["bookmark",e];e.s(["T",0,(e,i=!0)=>{let{userState:r}=(0,t.useContext)(h.q),n=!!r?.email;return(0,p.f)({queryKey:b(e),queryFn:()=>y(e),initialData:void 0,refetchOnWindowFocus:!1,refetchOnMount:!1,refetchOnReconnect:!1,enabled:n&&i})},"g",0,e=>{let t=(0,u.d)();return d({mutationFn:t=>v(e,t),onSuccess:i=>{t.setQueryData(b(e),i)}})}],715182);let w=e=>{switch(e.key){case"ArrowDown":case"PageDown":case"End":return 1;case"ArrowUp":case"PageUp":case"Home":return -1;case" ":return e.shiftKey?-1:1;default:return 0}},x=e=>e instanceof HTMLElement&&(e.isContentEditable||"INPUT"===e.tagName||"TEXTAREA"===e.tagName||"SELECT"===e.tagName),C=0,$="",S=["hidden","clip"],_=e=>S.includes(getComputedStyle(e).overflowY),T=()=>{let e=e=>{e.cancelable&&e.preventDefault()},t=e=>{!w(e)||x(e.target)||e.preventDefault()};return window.addEventListener("wheel",e,{passive:!1}),window.addEventListener("touchmove",e,{passive:!1}),window.addEventListener("keydown",t),()=>{window.removeEventListener("wheel",e),window.removeEventListener("touchmove",e),window.removeEventListener("keydown",t)}};e.s(["d",0,T,"Z",0,x,"L",0,()=>_(document.documentElement)||_(document.body),"n",0,w,"J",0,e=>{(0,t.useEffect)(()=>{let t,i;return e?(t=document.documentElement,0===C&&($=t.style.overflow,t.style.overflow="hidden"),C+=1,i=T(),()=>{0==(C-=1)&&(document.documentElement.style.overflow=$),i()}):void 0},[e])}],119844)},498776,e=>{var t=e.i(391398),i=e.i(41158),r=e.i(760814);let n=e=>e?"var(--fill-bright)":"var(--fill-brand)",o=e=>r.m`
  font-family: 'Seed Sans';
  font-weight: 300;
  line-height: 1;
  color: ${n(e)};
`,a=(0,r.U)(i.default).withConfig({displayName:"styles__StyledLink",componentId:"sc-7a7b1605-0"})`
  && {
    letter-spacing: normal !important;
  }

  ${({$light:e})=>o(e)};
  text-decoration: none;
  align-content: center;
  font-size: ${({$fontSize:e})=>e||"22.76px"};
  z-index: 2;
  &:hover,
  &:focus {
    ${({$light:e})=>o(e)};
  }

  ${({$expanded:e,$light:t})=>!e&&r.m`
  font-size: 0;
  line-height: 0;
  width: 13px;
  height: 13px;
  background-color: ${n(t)};
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
  text-indent: -9999px;
`};
  ${({$variant:e})=>"practitioners"===e&&"cursor: unset;"}

  ${({$size:e})=>"fixed"===e&&`
      height: 80px;
  `}
`;e.s(["f",0,({$variant:e="default",light:i,dark:r,expanded:n=!0,size:o="fixed",fontSize:s,onClick:l})=>(0,t.jsxs)(a,{href:"/",className:"seed-logo",onClick:e=>{e.currentTarget.blur(),"function"==typeof l&&l()},$variant:e,$light:void 0!==i?i:!r,$expanded:n,$size:o,$fontSize:s,children:["[logo]","practitioners"===e?"for Practitioners":null,(0,t.jsx)("span",{className:"screenreader-only",children:"Home"})]})],498776)},285003,672191,e=>{var t=e.i(391398),i=e.i(760814),r=e.i(401856),n=e.i(487478);let o=({color:e="#1C3A13",style:i,height:r,width:n,viewBox:o})=>(0,t.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:n??"11",height:r??"11",fill:"none",viewBox:o??"0 0 11 11",style:i,children:(0,t.jsx)("path",{fill:"currentColor"===e?"currentColor":e,fillRule:"evenodd",d:"M5.5 0 11 5.5 5.5 11 4.406 9.906l3.631-3.632H0V4.726h8.037L4.406 1.094 5.5 0Z",clipRule:"evenodd"})});e.s(["f",0,o],672191);var a=e.i(852345),s=e.i(41158);let l=(0,i.U)(n.f.span).withConfig({displayName:"Button__IconWrapper",componentId:"sc-4eee48fe-0"})`
  display: flex;
  align-items: center;
`,c=i.m`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border-radius: var(--radius-full);
  border: none;
  cursor: pointer;
  text-align: center;
  font-family: var(--ff, 'Seed Sans');
  font-style: normal;
  font-weight: 350;
  line-height: normal;
  letter-spacing: -0.0025em;
  text-decoration: none;
`,u=e=>{switch(e){case"seedgreen":return{background:"var(--fill-brand)",textColor:"var(--fill-primary)",focusColor:"var(--fill-brand)",activeBackground:"#142f0c",focusBorderColor:"var(--fill-primary)",focusBoxShadowColor:"var(--fill-brand)",arrowColor:"var(--fill-primary)"};case"snowwhite":return{background:"var(--fill-primary)",textColor:"var(--fill-brand)",focusColor:"var(--fill-primary)",activeBackground:"var(--fill-tertiary)",focusBorderColor:"var(--fill-brand)",focusBoxShadowColor:"#fcfcf780",arrowColor:"var(--fill-brand)"};case"frostedglass":return{background:"var(--color-neutral-frosted-glass-t35)",textColor:"var(--fill-primary)",focusColor:"var(--fill-brand)",activeBackground:"var(--scrim-glass-dark-35)",focusBorderColor:"var(--fill-primary)",focusBoxShadowColor:"var(--fill-brand)",arrowColor:"var(--fill-primary)"};default:throw Error(`Unsupported Button color: ${e}`)}},d=i.m`
  ${c}
  ${({color:e,hoverColor:t})=>{let{background:i,textColor:r,focusColor:n}=u(e),{activeBackground:o,background:a,textColor:s,focusColor:c,focusBorderColor:d,focusBoxShadowColor:p}=u(t||e);return`
      --focus-color: ${n};
      background: ${i};
      color: ${r};

      &:focus,
      &:focus-visible {
        border: 3px solid ${d};
        box-shadow: 0 0 0 0.5px ${p};
      }

      &:focus-visible {
        outline: none;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }

      &:hover,
      &:focus,
      &:active {
        color: ${s};
        background: ${a};
        --focus-color: ${c};
      }

      &:active {
        background: ${o};
      }

      &:hover ${l},
      &:focus ${l},
      &:active ${l} {
        margin-left: 8px;
      }
    `}}
  ${({size:e})=>{let{padding:t,fontSize:i,aspectRatio:n}=(e=>{switch(e){case"large":return{padding:"var(--spacing--x2, 16px) var(--spacing--x3, 24px)",fontSize:r.w.fontSize};case"medium":return{padding:"10px 16px",fontSize:r._.fontSize};case"small":return{fontSize:r._.fontSize,padding:"10px",aspectRatio:"1/1"};default:throw Error(`Unsupported Button size: ${e}`)}})(e);return`
      padding: ${t};
      --fz: ${i};
      font-size: var(--fz);
      // ${n?`aspect-ratio: ${n};`:""}
    `}}
`,p=(0,i.U)(n.f.button).withConfig({displayName:"Button__ButtonWrapper",componentId:"sc-4eee48fe-1"})`
  ${d}
  gap: ${({animated:e})=>e?"0":"8px"};
`,h=(0,i.U)((0,n.f)(s.default)).withConfig({displayName:"Button__LinkWrapper",componentId:"sc-4eee48fe-2"})`
  ${d}
`,f={start:{opacity:0,x:"-8px",width:"0px",marginLeft:"0px",transition:{ease:a.J,duration:a.m}},hover:{opacity:1,x:"4px",width:"12px",marginLeft:"8px",transition:{ease:a.J,duration:a.m}},focus:{opacity:1,x:"4px",width:"12px",marginLeft:"8px",transition:{ease:a.J,duration:a.m}},active:{opacity:1,x:"4px",width:"12px",marginLeft:"8px",transition:{ease:a.J,duration:a.m}}};e.s(["f",0,({id:e,label:i,children:r,url:a,newWindow:s=!1,color:c="seedgreen",size:d="large",type:m="button",onClick:g,className:y,disabled:v,animated:b,showArrow:w,hoverColor:x,as:C,testid:$,"aria-label":S})=>{let _={color:c,size:d,onClick:g,className:y,animated:b,as:C,initial:b?"start":void 0,whileHover:b?"hover":void 0,hoverColor:x};if(a)return(0,t.jsxs)(h,{id:e,..._,href:a,target:s?"_blank":void 0,"data-testid":$,"aria-label":S,whileFocus:b?"focus":void 0,whileTap:b?"active":void 0,children:[r,i,b&&(0,t.jsx)(l,{variants:f,animate:w?"hover":void 0,children:(0,t.jsx)(o,{color:u(_.hoverColor||_.color).arrowColor,style:{width:"12px",height:"12px"}})})]});let T="div"===C;return(0,t.jsxs)(p,{..._,as:T?n.f.div:C,type:T?void 0:m,disabled:T?void 0:v,id:e,"data-testid":$,"aria-label":S,whileFocus:b&&!T?"focus":void 0,whileTap:b&&!T?"active":void 0,children:[r,i,b&&(0,t.jsx)(l,{variants:f,animate:w?"hover":void 0,children:(0,t.jsx)(o,{color:u(_.hoverColor||_.color).arrowColor,style:{width:"12px",height:"12px"}})})]})}],285003)},114307,e=>{var t=e.i(760814);let i=t.m`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border-radius: var(--radius-full);
  padding: 0.5em 0.667em;
  font-family: var(--ff, 'Seed Sans');
  font-size: var(--fz);
  font-style: normal;
  font-weight: 500;
  line-height: 100%; // This is 140% in the figma, but then it doesn't look like the figma. Strange
`,r=t.U.span.withConfig({displayName:"Label",componentId:"sc-de1a9cbc-0"})`
  ${i}
  ${({size:e,color:i="seedgreen",padding:r})=>{let{fontSize:n}=(e=>{switch(e){case"large":return{fontSize:"var(--font-size-350)"};case"small":return{fontSize:"var(--font-size-300)"};default:throw Error(`Unsupported Label size: ${e}`)}})(e),{textColor:o,background:a}=(e=>{switch(e){case"seedgreen":return{textColor:"var(--fill-brand)",background:"var(--guidance-primary)"};case"snowwhite":return{textColor:"var(--fill-primary)",background:"var(--guidance-primary)"};case"amprimary":return{textColor:"var(--fill-primary)",background:"var(--products-am-02-dark)"};case"pmprimary":return{textColor:"var(--fill-primary)",background:"var(--products-pm-02-dark)"};case"dmprimary":return{textColor:"var(--fill-primary)",background:"var(--products-dm-02-dark)"};case"none":return{textColor:"var(--fill-brand)",background:"transparent"};default:throw Error(`Unsupported Label color: ${e}`)}})(i);return t.m`
      --fz: ${n};
      color: ${o};
      background: ${a};
      ${r&&`padding: ${r};`}
    `}}
`;e.s(["f",0,r])},630051,e=>{var t=e.i(391398),i=e.i(760814),r=e.i(672191),n=e.i(41158);let o=i.m`
  align-items: center;
  display: inline-flex;
  justify-content: ${({align:e})=>"left"===e?"flex-start":"right"===e?"flex-end":e};
  gap: 8px;
  border-radius: var(--radius-full);
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--ff, 'Seed Sans');
  font-size: ${({underline:e,small:t})=>e?t?"var(--font-size-350)":"var(--font-size-400)":"var(--font-size-300)"};
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.04px;
  text-transform: ${({transform:e})=>"upper"===e?"uppercase":"capitalize"};
  text-decoration: none;
  position: relative;

  ${({underline:e,small:t})=>e&&`
    font-weight: 500;

    &:after {
      content: '';
      background-color: currentColor;
      position: absolute;
      bottom: -0.3em;
      left: 0;
      height: 1px;
      width: calc(100% - ${t?"16px":"20px"});
    }
  `}
`,a=e=>{switch(e){case"seedgreen":return{textColor:"var(--fill-brand)",arrowColor:"var(--fill-brand)"};case"snowwhite":return{textColor:"var(--fill-primary)",arrowColor:"var(--fill-primary)"};default:throw Error(`Unsupported TextButton color: ${e}`)}},s=i.U.button.withConfig({displayName:"TextButton__StyledButton",componentId:"sc-d0fdda2d-0"})`
  ${o}
  ${({color:e})=>{let{textColor:t}=a(e);return`
      color: ${t};

      &:hover {
        color: ${t};
      }
    `}}
  ${({hideArrow:e,underline:t,small:i})=>e&&`
      height: 48px;
      align-items: center;
      ${t&&`
        &:after {
          bottom: calc(50% - 0.5em - 0.3em);
          left: 50%;
          transform: translateX(-50%);
          width: ${i?"95%":"100%"};
        }
      `}
    `}
`;e.s(["f",0,({id:e,color:i="seedgreen",align:o="center",label:l,url:c,newWindow:u,type:d="button",transform:p="upper",underline:h=!1,onClick:f,hideArrow:m,small:g=!1,children:y})=>{let v=c?{as:n.default,href:c,target:u?"_blank":void 0,rel:u?"noopener noreferrer":void 0}:{type:d},b=g?"8px":"12px";return(0,t.jsxs)(s,{id:e,color:i,align:o,transform:p,underline:h,hideArrow:m,small:g,...v,onClick:f,children:[y??l,!m&&(0,t.jsx)(r.f,{color:a(i).arrowColor,style:{width:b,height:b}})]})}])},97984,366998,e=>{var t=e.i(760814),i=e.i(341949);let r={sans:'"Seed Sans", system-ui, "Helvetic Neue", "Helvetica", Arial, sans-serif',sansMedium:'"Seed Sans", system-ui, "Helvetic Neue", "Helvetica", Arial, sans-serif',mono:'"Seed Sans Mono", monospace'};e.s(["f",0,r],366998);let n=t.U.p.withConfig({displayName:"Typography__TypographyBase",componentId:"sc-6c831aba-0"})`
  ${({color:e="primary"})=>`color: var(--text-${e});`}
`;n.defaultProps={color:"primary"};let o=t.m`
  font-family: var(--ff, ${r.sans});
  font-size: var(--fz, 1rem);
  font-weight: var(--fw, inherit);
  letter-spacing: var(--lts, normal);
  line-height: var(--lh, inherit);
  text-transform: var(--tt, none);
`,a=(0,t.U)(n).withConfig({displayName:"Typography__TypeHeadingPrimary",componentId:"sc-6c831aba-1"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-1000);
  --lh: 1.1;
  --lts: -0.025em;

  @media ${i.t} {
    --fz: var(--font-size-1200);
  }
`,s=(0,t.U)(n).withConfig({displayName:"Typography__TypeHeadingSecondary",componentId:"sc-6c831aba-2"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-800);
  --lh: 1.1;
  --lts: -0.015em;

  @media ${i.t} {
    --fz: var(--font-size-1200);
  }
`,l=(0,t.U)(n).withConfig({displayName:"Typography__TypeHeadingTertiary",componentId:"sc-6c831aba-3"})`
  ${o}
  --fw: 350;
  --fz: 28px;
  --lh: 1.1;
  --lts: -0.01em;

  @media ${i.t} {
    --fz: var(--font-size-1000);
  }
`,c=(0,t.U)(n).withConfig({displayName:"Typography__TypeHeadingQuarternary",componentId:"sc-6c831aba-4"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-600);
  --lh: 1.2;
  --lts: -0.01em;

  @media ${i.t} {
    --fz: var(--font-size-800);
    --lh: 1.1;
  }
`,u=(0,t.U)(n).withConfig({displayName:"Typography__TypeSubhead",componentId:"sc-6c831aba-5"})`
  ${o}
  --fw: 400;
  --fz: 28px;
  --lh: 1.1;
  --lts: -0.01em;
  @media ${i.t} {
    --fz: var(--font-size-800);
  }
`,d=(0,t.U)(n).withConfig({displayName:"Typography__TypePageSubhead",componentId:"sc-6c831aba-6"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-600);
  --lh: 1.2;
  --lts: -0.02em;
`,p=(0,t.U)(n).withConfig({displayName:"Typography__TypeBodyLarge",componentId:"sc-6c831aba-7"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-500);
  --lh: 1.3;
  --lts: -0.01em;
`,h=(0,t.U)(n).withConfig({displayName:"Typography__TypeBodyLargeStrong",componentId:"sc-6c831aba-8"})`
  ${o}
  --fw: 500;
  --fz: var(--font-size-400);
  --lh: 1.3;
  --lts: -0.01em;

  @media ${i.t} {
    --fz: var(--font-size-500);
  }
`,f=(0,t.U)(n).withConfig({displayName:"Typography__TypeBody",componentId:"sc-6c831aba-9"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-400);
  --lh: 1.3;
  --lts: -0.01em;
`,m=t.U.p.withConfig({displayName:"Typography__TypeEyebrow",componentId:"sc-6c831aba-10"})`
  ${o}
  --fw: 500;
  --fz: var(--font-size-300);
  --tt: uppercase;

  font-family: var(--ff-sans-medium, ${r.sansMedium});
`,g=(0,t.U)(n).withConfig({displayName:"Typography__TypeLabel",componentId:"sc-6c831aba-11"})`
  ${o}
  --fw: 300;
  --fz: var(--font-size-300);
  --tt: uppercase;

  font-family: var(--ff-sans-mono, ${r.mono});
`,y=(0,t.U)(n).withConfig({displayName:"Typography__TypeCaption",componentId:"sc-6c831aba-12"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-300);

  @media ${i.t} {
    --fz: var(--font-size-400);
  }
  --lh: 1.4;
`,v=(0,t.U)(n).withConfig({displayName:"Typography__TypeDisclaimer",componentId:"sc-6c831aba-13"})`
  ${o}
  --fw: 350;
  --fz: var(--font-size-300);
  --lh: 1.4;
  --lts: -0.003em;
`;e.s(["Z",0,f,"K",0,p,"P",0,h,"R",0,y,"Q",0,v,"U",0,m,"r",0,a,"_",0,c,"H",0,s,"V",0,l,"L",0,g,"t",0,d,"S",0,u],97984)},902037,813878,545838,188777,e=>{var t=e.i(760814),i=e.i(148225),r=e.i(341949);let n=t.m`
  * {
    ${i.dN}
    font-size: 16px;
    font-weight: 400;
    letter-spacing: normal;
    line-height: 1.5;
  }

  h1 {
    font-size: 50px;
  }

  h2 {
    font-size: 40px;
  }

  h3 {
    font-size: 30px;
  }

  h4 {
    font-size: 26px;
  }

  h6 {
    font-size: 14px;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    ${i.xT}
  }

  h1,
  h2 {
    letter-spacing: var(--flag-letter-spacing-1);
    @media ${r.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }
  }

  small {
    font-size: 13px;
  }

  b,
  strong {
    font-weight: 500;
  }

  i {
    font-style: italic;
  }

  .underline {
    text-decoration: underline;
  }
`;e.s(["f",0,n],902037);let o=t.m`
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    ${i.xT}
    color: #000;
    padding: 0;
    margin: 0;
  }

  h1,
  h2 {
    letter-spacing: var(--flag-letter-spacing-1);
    @media ${r.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }
  }

  p,
  span,
  label,
  small {
    ${i.fA}
    color: #000;
  }

  p {
    display: block;
  }

  p:empty {
    display: none;
  }

  a,
  a * {
    color: var(--text-primary);

    &:focus,
    &:hover {
      color: var(--text-primary);
    }
  }

  ul,
  ol {
    list-style: none;
    list-style-position: inside;
    padding: 0;
  }

  th,
  strong {
    font-weight: 500;
  }

  th,
  td {
    white-space: normal;
  }

  * {
    box-sizing: border-box;
    color: var(--text-primary);
    padding: 0;
    margin: 0;
  }

  html {
    background: var(--fill-brand);
  }

  body {
    transition: opacity 0.25s ease;
    transition-delay: 0.25s;
    opacity: 0;
    &.ready {
      opacity: 1 !important;
    }
  }

  /* White background here, not body, so footer artwork (z-index -1) shows through. */
  #__next {
    background: var(--fill-bright);
  }
`;e.s(["f",0,o],813878);let a=t.m`
  html[page-type='auth'] {
    .site-content {
      min-height: calc(100vh - 150px);
    }
  }

  html,
  body {
    display: block;
    width: 100%;
    font-family: var(--flag-font-family);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button,
  input,
  optgroup,
  select,
  textarea {
    font-family: var(--flag-font-family);
  }

  .site-content {
    overflow: hidden;
    display: block;
    width: 100%;
    padding-top: var(--flag-site-content-padding-top);
  }

  .page-how-vs01-works {
    scroll-behavior: smooth;
    .site-content {
      overflow: visible;
    }
  }

  .site-content > .container {
    ${i.hT}
    ${i.iq}
  padding-top: 100px;
    margin: 0 auto;
    display: block;
  }

  .site-content > .container > .title {
    ${i.Th}
  }

  .site-content > .container > .content {
    padding-bottom: var(--spacing-48);

    > .content-wrapper {
      @media ${r.o} {
        display: flex;
        justify-content: space-between;
      }
    }
  }

  .page-404 {
    .site-content {
      padding-top: 0;
    }
  }

  .with-scrolled .nav-sticky {
    transform: translateY(0);
    z-index: 13;
  }
`;e.s(["f",0,a],545838);let s="35px",l=t.m`
  a,
  button,
  select,
  textarea,
  input[type='text'],
  input[type='password'],
  input[type='datetime'],
  input[type='datetime-local'],
  input[type='date'],
  input[type='month'],
  input[type='time'],
  input[type='week'],
  input[type='number'],
  input[type='email'],
  input[type='url'],
  input[type='search'],
  input[type='tel'],
  input[type='color'] {
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    box-shadow: none;
    line-height: 1;
  }

  select,
  input[type='text'],
  input[type='password'],
  input[type='datetime'],
  input[type='datetime-local'],
  input[type='date'],
  input[type='month'],
  input[type='time'],
  input[type='week'],
  input[type='number'],
  input[type='email'],
  input[type='url'],
  input[type='search'],
  input[type='tel'],
  input[type='color'] {
    ${i.fA}
    @media ${r.g} {
      font-size: 16px !important;
    }
    background: var(--fill-bright);
    line-height: ${s};
    height: ${s};
    border-radius: 0;
    color: var(--text-primary);
  }

  textarea,
  input[type='text'],
  input[type='password'],
  input[type='datetime'],
  input[type='datetime-local'],
  input[type='date'],
  input[type='month'],
  input[type='time'],
  input[type='week'],
  input[type='number'],
  input[type='email'],
  input[type='url'],
  input[type='search'],
  input[type='tel'],
  input[type='color'] {
    border: 1px solid var(--outline-neutral);
    padding-left: 10px;
    padding-right: 10px;
    width: 100%;
    &::placeholder {
      text-transform: capitalize;
    }
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input::-webkit-calendar-picker-indicator {
    -webkit-appearance: none;
  }

  /* SELECT */
  .select-wrap {
    position: relative;
    display: block;
    width: 100%;
  }
  .select {
    position: relative;
    width: 100%;
    &:before {
      transform: translateY(-50%);
      position: absolute;
      top: 50%;
      right: 10px;
    }
    select {
      @media ${r.g} {
        font-size: 16px !important;
      }
      font-size: 14px;
      position: relative;
      cursor: pointer;
      width: 100%;
      background: transparent;
      text-indent: 0;
      padding: 0 20px 0 10px;
      border: 1px solid var(--outline-neutral);
      line-height: 1;
    }
  }

  /* COUNTER */
  .counter {
    position: relative;
    max-width: 120px;
    .field {
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      line-height: 2rem;
      height: 2rem;

      /* Chrome, Safari, Edge, Opera */
      &::-webkit-outer-spin-button,
      &::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }

      &:focus-visible {
        outline: rgb(28, 58, 19) solid 1px;
      }

      /* Firefox */
      &[type='number'] {
        -moz-appearance: textfield;
      }
    }
    .more,
    .less {
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: transparent;
      font-size: 12px;
      position: absolute;
      cursor: pointer;
      height: 2rem;
      width: 2rem;
      top: 0;
      * {
        fill: var(--fill-brand);
      }
    }
    .more {
      right: 0;
    }
    .less {
      left: 0;
    }
  }

  .singleLimitSubheader {
    display: flex;
    justify-content: center;
    font-size: 12px;
    padding-top: 10px;
    font-weight: 400;
    line-height: 1.5;
  }

  /* BUTTON */
  .button {
    ${i.Jr}

    &:focus:not(.loading):not(.disabled) {
      color: var(--fill-bright);
      background-color: #162e0f;
      border-color: var(--fill-bright);
      outline: solid 2px var(--fill-bright);
      outline-offset: 5px;
    }

    &.disabled {
      cursor: default;
      opacity: 0.5;
    }

    &.loading {
      cursor: default;
      opacity: 0.5;
    }

    &-tertiary {
      transition: all 0.25s ease;
      * {
        transition: all 0.25s ease;
        font-size: 12px;
        font-weight: 500;
      }
      span {
        line-height: 12px;
      }
      circle {
        fill: var(--fill-bright);
      }
      &:hover {
        circle {
          fill: var(--fill-brand) !important;
        }
        path,
        line {
          stroke: var(--fill-bright) !important;
        }
      }
    }

    &-outline-accent {
      color: var(--text-primary);
      background-color: transparent;
      &:focus:not(.loading):not(.disabled),
      &:hover:not(.loading):not(.disabled) {
        color: var(--fill-bright);
        background-color: var(--fill-brand);
        * {
          color: var(--fill-bright) !important;
        }
      }
      * {
        color: var(--text-primary);
      }
    }

    * {
      transition: all 0.25s ease;
      line-height: 1;
    }

    span {
      font-weight: 500;
    }
  }

  .modal-button {
    border: 0;
    margin-top: 30px;
    background: none;

    i {
      margin-right: 10px;
    }

    i:nth-child(1) {
      display: inline-block;
    }

    i:nth-child(2) {
      display: none;
    }

    * {
      vertical-align: middle;
    }
  }

  html.with-popup .modal-button {
    i:nth-child(1) {
      display: none;
    }

    i:nth-child(2) {
      display: inline-block;
    }
  }
`;e.s(["f",0,l],188777)},16196,e=>{var t=e.i(391398),i=e.i(191788),r=e.i(203828),n=e.i(833021),o=e.i(795650),a=e.i(435187),s=e.i(715182),l=e.i(596639),c=e.i(869436),u=e.i(781936),d=e.i(119844),p=e.i(509278);let h={1:{moduleTitle:"Chapter 1",sections:{1:{sectionKey:"welcome-kit",sectionTitle:"Welcome Kit"},2:{sectionKey:"gut-science",sectionTitle:"Gut Science"},3:{sectionKey:"acclimation",sectionTitle:"Acclimation"},4:{sectionKey:"whats-next",sectionTitle:"What's Next"},5:{sectionKey:"ender",sectionTitle:"Ender"}},enderSection:5},2:{moduleTitle:"Chapter 2",sections:{1:{sectionKey:"the-science",sectionTitle:"The Science"},2:{sectionKey:"community",sectionTitle:"Community"},3:{sectionKey:"whats-next",sectionTitle:"What's Next"},4:{sectionKey:"ender",sectionTitle:"Ender"}},enderSection:4},3:{moduleTitle:"Chapter 3",sections:{1:{sectionKey:"the-science",sectionTitle:"The Science"},2:{sectionKey:"whats-next",sectionTitle:"What's Next"},3:{sectionKey:"ender",sectionTitle:"Ender"}},enderSection:3},4:{moduleTitle:"Chapter 4",sections:{1:{sectionKey:"impact-education",sectionTitle:"Impact & Education"},2:{sectionKey:"co-biotics",sectionTitle:"Co-Biotics"},3:{sectionKey:"our-recommendation",sectionTitle:"Our Recommendation"},4:{sectionKey:"ender",sectionTitle:"Ender"}},enderSection:4}},f="section",m=new Set,g=(e,t,i)=>{let r=h[e],n=r?.sections[t];if(!r||!n)return;let a=`${e}:${t}`;m.has(a)||(m.add(a),(0,c.z)("Module Viewed",{module_key:"MRD",module_title:r.moduleTitle,module_index:e,section_key:n.sectionKey,section_title:n.sectionTitle,section_index:t,product:[o.r],chapter_completed:i,reduced_motion:window.matchMedia("(prefers-reduced-motion: reduce)").matches}))},y={activeChapterId:null,currentChapter:n.R,productCode:o.W[o.r],isBottomsheetOpen:!1,activeScrollMotionValue:null,setActiveChapterId:()=>{},reportSectionReached:()=>{},reportChapterCompleted:()=>{},setIsBottomsheetOpen:()=>{},setActiveScrollMotionValue:()=>{},footerDisclaimerConfig:void 0,markLandingSettled:()=>{},markScrollCuePlaced:()=>{},isScrollCuePlaced:!0,isAllowed:!0,isEntranceComplete:!0,finishEntrance:()=>{},entranceFinish:null,completeEntrance:()=>{},isGateOpen:!0,resolveDeepLink:()=>{},registerSectionAnchor:()=>{},getSectionAnchor:()=>null},v=(0,i.createContext)(y),b=o.W[o.r],w="/account/home",x=()=>{let{checkUserExperiment:e}=(0,i.useContext)(l.q);return e("member_redesign_july2026","test")},C=e=>{let{data:t,isLoading:i}=(0,a.X)(),{data:r,isLoading:l}=(0,s.T)(b,e),c=(0,n.b)(t,b);return{destination:(0,o.A)(c,(0,o.t)(r)),hasSubscription:(0,n.x)(t,b),isLoading:i||l}};e.s(["E",0,({children:e,chapterNumber:c,productCode:p,footerDisclaimerConfig:m})=>{let y=(0,r.useRouter)(),{userState:b,isLoadingUser:C}=(0,i.useContext)(l.q),$=x(),S=y.asPath.split(/[?#]/)[0],{data:_,isLoading:T}=(0,a.X)(),k=(0,n.b)(_,p),z=c?(0,o.v)(c,k):void 0,{data:E,isLoading:R}=(0,s.T)(p),{mutate:N}=(0,s.g)(p);(0,i.useEffect)(()=>{$&&(0,u.p)()},[$,S]),(0,i.useEffect)(()=>{if(!c)return;let e=window.history.scrollRestoration;return window.history.scrollRestoration="manual",()=>{window.history.scrollRestoration=e}},[c]);let[P,U]=(0,i.useState)(null),I=P===S,A=(0,i.useRef)(null),M=(0,i.useRef)(!1),L=(0,i.useCallback)(e=>{if(!c||!I)return;g(c,e,!1);let t={chapter:c,section:e,chapterCompleted:!1};(0,o.q)(A.current,t)&&(A.current=t,N({module:1,...t}))},[c,I,N]),j=(0,i.useCallback)(()=>{if(!c||!I)return;let e=A.current,t=Math.max(e?.chapter===c?e.section:0,1),i=h[c]?.enderSection;i&&g(c,i,!0);let r={chapter:c,section:t,chapterCompleted:!0};(0,o.q)(e,r)&&(A.current=r,N({module:1,...r}))},[c,I,N]),[O,D]=(0,i.useState)(!1),B=(0,i.useCallback)(()=>D(!0),[]),[K,F]=(0,i.useState)(!1),H=(0,i.useCallback)(()=>F(!0),[]),[q,V]=(0,i.useState)(!0),W=(0,i.useCallback)(()=>V(!0),[]);(0,i.useEffect)(()=>{null==c||V(!new URLSearchParams(window.location.search).has(f))},[c]);let G=I&&q,[Y,X]=(0,i.useState)(null),[J,Q]=(0,i.useState)(null),Z=(0,i.useCallback)(e=>{c&&X({chapter:c,exit:e})},[c]),ee=(0,i.useCallback)(()=>Q(c??null),[c]),et=Y?.chapter===c?Y:null,ei=!c||J===c,er=(0,i.useRef)(new Map),en=(0,i.useCallback)((e,t)=>{t?er.current.set(e,t):er.current.delete(e)},[]),eo=(0,i.useCallback)(e=>er.current.get(e)??null,[]),[ea,es]=(0,i.useState)(null),el=(0,i.useRef)(null);(0,i.useEffect)(()=>{D(!1),F(!1),es(null),el.current=null},[c]),(0,i.useEffect)(()=>{if(y.isReady&&!C&&b?.email){if(!$)return void y.replace(w);if(!c)return void U(S);if(!T&&!R){if(M.current||(M.current=!0,A.current=(0,o.t)(E)),el.current!==c){el.current=c;let e=A.current;es(null===e||e.chapter<c)}if("upcoming"===z)return void y.replace("/account/journey");if("active"===z){let e={chapter:c,section:1,chapterCompleted:!1};(0,o.q)(A.current,e)&&(A.current=e,N({module:1,...e}))}U(S)}}},[y.isReady,S,c,$,C,b,z,T,R,E,!1]);let[ec,eu]=(0,i.useState)(null),[ed,ep]=(0,i.useState)(!1);(0,i.useEffect)(()=>{O&&ea&&c&&!T&&c===k&&(ep(!0),es(!1))},[O,ea,c,k,T]);let[eh,ef]=(0,i.useState)(null),em=!1!==ea&&!(ea&&!T&&c!==k);(0,d.J)(void 0!==c&&(!O||em));let eg=C||!b?.email||I,ey=(0,i.useMemo)(()=>({activeChapterId:ec,currentChapter:k,productCode:p,isBottomsheetOpen:ed,activeScrollMotionValue:eh,setActiveChapterId:eu,reportSectionReached:L,reportChapterCompleted:j,setIsBottomsheetOpen:ep,setActiveScrollMotionValue:ef,footerDisclaimerConfig:m,markLandingSettled:B,markScrollCuePlaced:H,isScrollCuePlaced:K,isAllowed:G,isEntranceComplete:ei,finishEntrance:Z,entranceFinish:et,completeEntrance:ee,isGateOpen:eg,resolveDeepLink:W,registerSectionAnchor:en,getSectionAnchor:eo}),[ec,k,p,ed,eh,L,j,m,B,H,K,G,ei,Z,et,ee,eg,W,en,eo]);return(0,t.jsx)(v.Provider,{value:ey,children:e})},"Y",0,f,"T",0,(e,t)=>{let i=h[e]?.sections;if(!i)return null;let r=Number(t);if(Number.isInteger(r)&&i[r])return r;let n=Object.entries(i).find(([,e])=>e.sectionKey===t);return n?Number(n[0]):null},"Z",0,x,"w",0,()=>(0,i.useContext)(v),"F",0,e=>C(e).destination,"B",0,()=>{let e=(0,r.useRouter)(),t=x(),n=e.isReady&&e.query[o.N]===o.n,{isOneTimePurchaser:a,isResolving:s}=(0,p.f)(),{destination:l,hasSubscription:c,isLoading:u}=C(n&&t),d=s||t&&u,h=!d&&!a&&(!t||!c);return(0,i.useEffect)(()=>{if(n&&!d){if(a)return void e.replace(o.$);if(h)return void e.replace(w,void 0,{shallow:!0});e.replace(l)}},[e,n,d,a,h,l]),n&&!h}])},290801,e=>{var t=e.i(191788),i=e.i(855938),r=e.i(782050);e.s(["f",0,()=>{let[e,n]=(0,t.useState)(null),{promoCode:o}=(0,t.useContext)(i.$);return(0,t.useEffect)(()=>{n((0,r.$)(o||void 0))},[o]),e}])},444762,e=>{var t=e.i(191788),i=e.i(908178),r=e.i(74706);let n=new Set(["CA","GB","AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE"]);e.s(["f",0,()=>{let{featureFlags:e}=(0,r.X)(),{effectiveCountryCode:o}=(0,t.useContext)(i.U);return!!e.freeShippingDutiesPromo&&n.has(o)}])},839956,e=>{var t=e.i(191788),i=e.i(596639),r=e.i(68468);let n={hashedFirstName:"",hashedLastName:"",hashedEmail:"",hashedPhone:"",hashedZipCode:"",hashedCity:"",hashedState:""};e.s(["f",0,()=>{let{userState:e}=(0,t.useContext)(i.q),[o,a]=(0,t.useState)(n),[s,l]=(0,t.useState)(!0);return(0,t.useEffect)(()=>{(async()=>{if(e){let t={firstName:e.firstName,lastName:e.lastName,email:e.email,phone:e.phone,account:{details:{shipping_addresses:e.account?.details?.shipping_addresses||[]}}};l(!1),a(await (0,r.f)(t))}else l(!0)})()},[e]),{hashedAccountInfo:o,isAccountInfoEmpty:s}}])},509278,e=>{var t=e.i(191788),i=e.i(435187),r=e.i(596639),n=e.i(795650);e.s(["f",0,()=>{let{userState:e,isLoadingUser:o}=(0,t.useContext)(r.q),{data:a,isLoading:s}=(0,i.X)(),l=!!e?.email,c=o||!l||s,u=Array.isArray(a)&&0===a.length;return{isOneTimePurchaser:!c&&u&&!(0,n.Q)(e),isResolving:c}}])},795650,e=>{let t="entry",i="login",r=`/account/home?${t}=${i}`,n="/subscription-benefits",o=e=>!!e?.fraudulentStatus?.toLowerCase().includes("fraud"),a="ds-01",s=[0,14,30,60];e.s(["U",0,s,"r",0,a,"l",0,4,"N",0,t,"n",0,i,"V",0,r,"W",0,{[a]:"syn"},"$",0,n,"v",0,(e,t)=>e<t?"completed":e===t?"active":"upcoming","a",0,(e,t=new Date)=>{if(!e)return 1;let i=new Date(e);return Number.isNaN(i.getTime())?1:Math.max(Math.floor((t.getTime()-i.getTime())/864e5),0)+1},"s",0,(e,t=new Date)=>{if(!e)return 0;let i=new Date(e);return Number.isNaN(i.getTime())?0:Math.max(Math.floor((t.getTime()-i.getTime())/864e5),0)},"A",0,(e,t)=>null!==t&&(t.chapter>e||t.chapter===e&&t.chapterCompleted)?"/account/journey":`/account/journey/${a}/ch${e}`,"X",0,(e,t)=>o(e)?"/account/subscriptions":Array.isArray(t)&&0===t.length?n:r,"p",0,(e,t)=>{let i,r,n=s[t-1];return void 0===n?0:Math.min(Math.max(Math.round((e-n+1)/(i=s[t-1],(void 0!==(r=s[t])?r-i:i-s[t-2])*.75)*100),0),100)},"Q",0,o,"q",0,(e,t)=>null===e||(t.chapter!==e.chapter?t.chapter>e.chapter:!e.chapterCompleted&&(!!t.chapterCompleted||t.section>e.section)),"t",0,e=>{let t,i,r=!Number.isInteger(t=Number(e?.lastVisited?.chapter))||t<1||t>4?null:t;return null===r?null:{chapter:r,section:(!Number.isInteger(i=Number(e?.lastVisited?.section))||i<1?null:i)??0,chapterCompleted:!!e?.lastVisited?.chapterCompleted}}])},833021,e=>{var t=e.i(795650);let i=["active","future","paused"],r=["canceled","expired"],n=e=>e.productSku?.split("-")[0]?.toLowerCase(),o=(e,t)=>(e??[]).filter(e=>n(e)===t).sort((e,t)=>new Date(e.activatedAt).getTime()-new Date(t.activatedAt).getTime())[0],a=(e,t)=>{let i=o(e,t);if(!i)return;if(i.initialDeliveredAt)return i.initialDeliveredAt;let r=new Date(i.activatedAt).getTime()+864e6;if(!(!Number.isFinite(r)||r>Date.now()))return new Date(r).toISOString()},s=e=>i.indexOf(e.state)>=0;e.s(["R",0,1,"Q",0,e=>r.indexOf(e.state)>=0,"n",0,o,"K",0,a,"b",0,(e,i)=>{let r=(0,t.s)(a(e,i));return Math.max(t.U.filter(e=>r>=e).length,1)},"r",0,(e,t)=>o(e,t)?.activatedAt,"x",0,(e,t)=>(e??[]).some(e=>n(e)===t&&s(e)),"l",0,s])},440884,e=>{var t=e.i(391398),i=e.i(760814);let r=i.U.sup.withConfig({displayName:"SuperScriptText__StyledSuperScript",componentId:"sc-321ac7a1-0"})`
  color: ${e=>e.color?`var(--color--${e.color})`:"currentColor"};
  ${e=>void 0!==e.top&&`top: ${e.top};`}
  ${e=>void 0!==e.fontSize&&`font-size: ${e.fontSize};`}
  ${e=>void 0!==e.lineHeight&&`line-height: ${e.lineHeight};`}
  ${e=>void 0!==e.position&&`position: ${e.position};`}
  ${e=>void 0!==e.verticalAlign&&`vertical-align: ${e.verticalAlign};`}
  ${e=>void 0!==e.paddingRight&&`padding-right: ${e.paddingRight};`}
`,n=({text:e,color:i,top:n,fontSize:o,lineHeight:a,position:s,verticalAlign:l,paddingRight:c})=>(0,t.jsx)(r,{color:i,top:n,fontSize:o,lineHeight:a,position:s,verticalAlign:l,paddingRight:c,children:e}),o=i.U.span.withConfig({displayName:"format-trademarks__TrademarkText",componentId:"sc-8f4e6ee3-0"})`
  && {
    font: inherit;
    color: inherit;
  }

  && sup {
    color: inherit;
  }
`;e.s(["I",0,o,"D",0,(e,i,r)=>e.split(/([™®])/g).map((e,o)=>"™"===e||"®"===e?i?(0,t.jsx)(n,{text:e,fontSize:"75%",top:"-0.25em",lineHeight:"0",verticalAlign:"baseline",position:"relative"},o):(0,t.jsx)(n,{text:e,paddingRight:r},o):e)],440884)},813108,e=>{var t=e.i(391398),i=e.i(191788),r=e.i(339030),n=e.i(965151),o=e.i(125014),a=e.i(137682),s=e.i(109153),l=i,c=e.i(487167);function u(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}class d extends l.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if((0,s.f)(t)&&e.isPresent&&!this.props.isPresent&&!1!==this.props.pop){let e=t.offsetParent,i=(0,s.f)(e)&&e.offsetWidth||0,r=(0,s.f)(e)&&e.offsetHeight||0,n=getComputedStyle(t),o=this.props.sizeRef.current;o.height=parseFloat(n.height),o.width=parseFloat(n.width),o.top=t.offsetTop,o.left=t.offsetLeft,o.right=i-o.width-o.left,o.bottom=r-o.height-o.top}return null}componentDidUpdate(){}render(){return this.props.children}}function p({children:e,isPresent:r,anchorX:n,anchorY:o,root:a,pop:s}){let h=(0,l.useId)(),f=(0,l.useRef)(null),m=(0,l.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:g}=(0,l.useContext)(c.f),y=function(...e){return i.useCallback(function(...e){return t=>{let i=!1,r=e.map(e=>{let r=u(e,t);return i||"function"!=typeof r||(i=!0),r});if(i)return()=>{for(let t=0;t<r.length;t++){let i=r[t];"function"==typeof i?i():u(e[t],null)}}}}(...e),e)}(f,e.props?.ref??e?.ref);return(0,l.useInsertionEffect)(()=>{let{width:e,height:t,top:i,left:l,right:c,bottom:u}=m.current;if(r||!1===s||!f.current||!e||!t)return;let d="left"===n?`left: ${l}`:`right: ${c}`,p="bottom"===o?`bottom: ${u}`:`top: ${i}`;f.current.dataset.motionPopId=h;let y=document.createElement("style");g&&(y.nonce=g);let v=a??document.head;return v.appendChild(y),y.sheet&&y.sheet.insertRule(`
          [data-motion-pop-id="${h}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${d}px !important;
            ${p}px !important;
          }
        `),()=>{f.current?.removeAttribute("data-motion-pop-id"),v.contains(y)&&v.removeChild(y)}},[r]),(0,t.jsx)(d,{isPresent:r,childRef:f,sizeRef:m,pop:s,children:!1===s?e:l.cloneElement(e,{ref:y})})}let h=({children:e,initial:r,isPresent:o,onExitComplete:s,custom:l,presenceAffectsLayout:c,mode:u,anchorX:d,anchorY:h,root:m})=>{let g=(0,n.f)(f),y=(0,i.useId)(),v=!0,b=(0,i.useMemo)(()=>(v=!1,{id:y,initial:r,isPresent:o,custom:l,onExitComplete:e=>{for(let t of(g.set(e,!0),g.values()))if(!t)return;s&&s()},register:e=>(g.set(e,!1),()=>g.delete(e))}),[o,g,s]);return c&&v&&(b={...b}),(0,i.useMemo)(()=>{g.forEach((e,t)=>g.set(t,!1))},[o]),i.useEffect(()=>{o||g.size||!s||s()},[o]),e=(0,t.jsx)(p,{pop:"popLayout"===u,isPresent:o,anchorX:d,anchorY:h,root:m,children:e}),(0,t.jsx)(a.f.Provider,{value:b,children:e})};function f(){return new Map}var m=e.i(498208);let g=e=>e.key||"";function y(e){let t=[];return i.Children.forEach(e,e=>{(0,i.isValidElement)(e)&&t.push(e)}),t}e.s(["f",0,({children:e,custom:a,initial:s=!0,onExitComplete:l,presenceAffectsLayout:c=!0,mode:u="sync",propagate:d=!1,anchorX:p="left",anchorY:f="top",root:v})=>{let[b,w]=(0,m.f)(d),x=(0,i.useMemo)(()=>y(e),[e]),C=d&&!b?[]:x.map(g),$=(0,i.useRef)(!0),S=(0,i.useRef)(x),_=(0,n.f)(()=>new Map),T=(0,i.useRef)(new Set),[k,z]=(0,i.useState)(x),[E,R]=(0,i.useState)(x);(0,o.f)(()=>{$.current=!1,S.current=x;for(let e=0;e<E.length;e++){let t=g(E[e]);C.includes(t)?(_.delete(t),T.current.delete(t)):!0!==_.get(t)&&_.set(t,!1)}},[E,C.length,C.join("-")]);let N=[];if(x!==k){let e=[...x];for(let t=0;t<E.length;t++){let i=E[t],r=g(i);C.includes(r)||(e.splice(t,0,i),N.push(i))}return"wait"===u&&N.length&&(e=N),R(y(e)),z(x),null}let{forceRender:P}=(0,i.useContext)(r.f);return(0,t.jsx)(t.Fragment,{children:E.map(e=>{let i=g(e),r=(!d||!!b)&&(x===E||C.includes(i));return(0,t.jsx)(h,{isPresent:r,initial:(!$.current||!!s)&&void 0,custom:a,presenceAffectsLayout:c,mode:u,root:v,onExitComplete:r?void 0:()=>{if(T.current.has(i)||!_.has(i))return;T.current.add(i),_.set(i,!0);let e=!0;_.forEach(t=>{t||(e=!1)}),e&&(P?.(),R(S.current),d&&w?.(),l&&l())},anchorX:p,anchorY:f,children:e},i)})})}],813108)},908033,e=>{var t=e.i(760814);let i=t.U.div.withConfig({displayName:"container__Container",componentId:"sc-8067e12c-0"})`
  box-sizing: content-box;
  margin-left: auto;
  margin-right: auto;
  max-width: 1440px;
  width: 100%;
`;e.s(["f",0,i])},926405,245252,e=>{var t=e.i(760814),i=e.i(341949);let r=t.U.div.withConfig({displayName:"grid__Grid",componentId:"sc-13ee71d1-0"})`
  display: grid;
  gap: var(--spacing-16);
  grid-template-columns: repeat(var(--space-columns), minmax(0, 1fr));

  @media ${i.t} {
    gap: var(--spacing-24);
  }

  @media ${i.o} {
    gap: var(--spacing-32);
  }

  ${({noRowGap:e})=>e&&`
      row-gap: 0;
  `}
`;e.s(["f",0,r],926405);var n=e.i(391398),o=e.i(191788),a=e.i(164927);let s="cf_homepage_benefits_nov2026",l="data-homepage-test",c="data-homepage-variant",u=["control","variant_1"],d={lines:[`**${a.default.mild_bothersome_bloating}`,"Δ Lactobacillus genera",`††${a.default.ingredient_clinical_research}`],primaryStatementOverride:"°These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease."},p=`body[${l}='${s}:variant_1']`,h=t.Q`
  [${c}='variant_1'] {
    display: none;
  }

  ${p} [${c}='control'] {
    display: none;
  }

  ${p} [${c}='variant_1'] {
    display: block;
  }
`,f=()=>{let e=new URLSearchParams(window.location.search).get(s);if(u.includes(e))return e;let t=document.body.getAttribute(l);if(t?.startsWith(`${s}:`)){let e=t.slice(s.length+1);return u.includes(e)?e:"control"}let[i]=performance.getEntriesByType("navigation");return i&&"/"===new URL(i.name).pathname?"control":"variant_1"},m=()=>()=>{};e.s(["w",0,h,"l",0,({variant:e,activeVariant:t,children:i})=>null!==t&&t!==e?null:(0,n.jsx)("div",{"data-homepage-variant":null===t?e:void 0,children:i}),"h",0,d,"g",0,()=>(0,o.useSyncExternalStore)(m,f,()=>null)],245252)}],164927,(e,t,i)=>{t.exports={accessibility:"Accessibility",brand:"Seed",brand_full:"Seed (Seed Health, Inc.)",contact:"Contact",cookies:"Do Not Sell or Share My Personal Information",copyright:"©",consumer_health_data:"Consumer Health Data",curiosity_is:"Science with us—nerdy reads for your inbox",curiosity_is_citation:"By signing up, you consent to receive Seed emails.",daily_pediatric:"PDS-08® Pediatric<br>Daily Synbiotic",daily_synbiotic:"DS-01® Daily<br>Synbiotic",vaginal_synbiotic:"VS-01™ Vaginal<br>Synbiotic",email_address:"Email Address",faq:"Help",inquire:"Inquire",instagram:"Instagram",international:"International",join:"Join",linkedin:"Linkedin",my_account:"My Account",partner:"Partner",phone:"844-646-3586",practitioners:"Practitioners",press:"Press",privacy:"Privacy Policy",refer:"Refer a Friend",reference:"Reference",reviews:"Reviews",science:"Science",seedlabs:"SeedLabs",shipping_billing:"Shipping + Billing",shop:"Shop",sign_up:"Sign Up",social:"Social",support:"Support",sustainability:"Sustainability",terms:"Terms + Conditions",these_statements:"*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.",twitter:"Twitter",us:"Us",ingredient_clinical_research:"Data derived from ingredient-level clinical research",mild_bothersome_bloating:"for individuals with mild to moderately bothersome bloating",visit_seed:"Visit Seed Health",we_are:"We are the consumer innovations division of Seed Health, a microbial sciences company pioneering applications of microbes to improve human and planetary health."}},528865,(e,t,i)=>{t.exports={error_account_unverified:"Verify your account.",error_email:"Enter a valid email address.",error_email_not_found:"Apologies—we do not recognize your email. Try again.",error_invalid_entry:"Apologies—we do not recognize your email or password. Reset your password to manage your subscription.",error_invalid_account:"Apologies—we do not recognize your account. Try login again.",error_generic:"Sorry, we encountered an error. Please try again.",error_password:"Password must be at least 6 characters long.",page_name:"Sign In",page_desc:"Login",page_title:"Hi, sign in.",recover:"Forgot my password",section_title:"Your Account",submit:"Sign In",401:{UNVERIFIED_ACCOUNT:"Your account has not been verified. Please click on the verification link sent to your email and try again.",USER_NOT_FOUND:"Apologies—we do not recognize your account. Try login again."},email:"Email",password:"Password",forgot_password:"Forgot password?"}}]);

//# debugId=fd1e2d31-3c56-66fa-5277-da1ed2a23388
//# sourceMappingURL=28ur7l2uggpa_.js.map