;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="08ed37b1-6cea-9849-3e1d-12b138aa768f")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[295378,e=>{var i=e.i(760814);let t=i.q`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,r=i.U.div.withConfig({displayName:"spinner__SiteSpinner",componentId:"sc-a620cbf1-0"})`
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  animation: ${t} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,r])},125296,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(203828),n=e.i(596639),a=e.i(295378);e.s(["f",0,function(e,{loading:s}={}){return o=>{let{userState:c,isLoadingUser:l}=(0,t.useContext)(n.q),d=!!c?.email;return((0,t.useEffect)(()=>{if(!l&&!d){let e=encodeURIComponent(window.location.pathname+window.location.search+window.location.hash);r.default.push(`/login?redirect=${e}`)}},[l,d]),l||!d)?s?(0,i.jsx)(i.Fragment,{children:s}):(0,i.jsx)("div",{className:"container",style:{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,i.jsx)(a.f,{})}):(0,i.jsx)(e,{...o,user:c})}}])},426261,e=>{var i=e.i(329081),t=e.i(402358),r=e.i(207203);e.s(["f",0,(e,n)=>{var a,s;let o,c,l,d;window.location.assign((a=e,s=n,l=Array.isArray(c=a[i.L]??a[i.a])?c[0]:c,d=new URLSearchParams({[t.f]:"true"}),l&&d.set(i.L,l),`${o=s.replace(/-\d+mo$/,""),r.U[o.replace("-rf","-wk")]?.pdpUrl??r.U[o]?.pdpUrl??"/"}?${d.toString()}`))}])},565290,e=>{var i=e.i(312895);i.g.DAILY_SYNBIOTIC_REFILL,i.g.DAILY_SYNBIOTIC_REFILL_2MO,i.g.DAILY_SYNBIOTIC_REFILL_3MO,i.g.DAILY_SYNBIOTIC_REFILL_6MO,i.g.DAILY_MULTIVITAMIN_REFILL,i.g.ENERGY_FOCUS_REFILL,i.g.SLEEP_RESTORE_REFILL,i.g.PDS08_DAILY_KIDS_PROBIOTIC_REFILL,i.g.VAGINAL_SYNBIOTIC_SUSTAIN,e.s(["f",0,e=>(e.includes("-wk")&&(e=e.replace("-wk","-rf")),"vs-rf-3mo"===e)?i.g.VAGINAL_SYNBIOTIC_SUSTAIN:e])},528391,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(596639),n=e.i(833874),a=e.i(203828),s=e.i(295378),o=e.i(125296),c=e.i(760814),l=e.i(833021),d=e.i(435187),u=e.i(562124),f=e.i(565290),I=e.i(426261);let p=c.U.div.withConfig({displayName:"reactivate__SpinnerWrapper",componentId:"sc-832bda37-0"})`
  height: 20rem;
  padding: 8rem;
  display: flex;
  justify-content: center;
`,_=(0,o.f)(()=>{let{userState:e}=(0,t.useContext)(r.q),{getProduct:o,products:c}=(0,t.useContext)(n.R),{data:_,isPending:h}=(0,d.X)(),[L,g]=(0,t.useState)(!1),m=(0,a.useRouter)(),S=e=>{L||(g(!0),m.push(e))},w=async i=>{let t=(0,f.f)(i.productSku),r=o(t)?.shopifyData;if(!r){console.error("Unable to find refill variant for reactivation"),S("/account/subscriptions");return}(await (0,u.f)({subscriptionId:i.id,quantity:i.quantity,refillVariant:r,buyerEmail:e?.email})).success?(0,I.f)(m.query,t):S("/account/subscriptions")};return(0,t.useEffect)(()=>{if(!L&&!h&&c.length&&e&&m.isReady)if(0===_.length)S("/account");else{let{product:e}=m.query,i=e?_?.find(i=>(0,l.Q)(i)&&i.productSku.startsWith(e.toString())):_?.find(l.Q);i?(g(!0),w(i)):S("/account/subscriptions")}},[e,m,h,c]),(0,i.jsx)(p,{children:(0,i.jsx)(s.f,{})})});e.s(["default",0,_])}],14647,(e,i,t)=>{let r="/account/subscriptions/reactivate";(window.__NEXT_P=window.__NEXT_P||[]).push([r,()=>e.r(528391)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([r])})}]);

//# debugId=08ed37b1-6cea-9849-3e1d-12b138aa768f
//# sourceMappingURL=2q_xxt7m-_dax.js.map