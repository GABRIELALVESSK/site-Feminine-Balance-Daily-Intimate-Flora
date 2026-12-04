;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="aea5ba91-eb1c-566f-882f-0a7b9d9d2d8c")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[517577,e=>{var t=e.i(391398),a=e.i(760814),i=e.i(148225),r=e.i(816416);let o=a.U.div.withConfig({displayName:"SiteAlert__SiteAlertContainer",componentId:"sc-f12c001e-0"})`
  background: var(--fill-primary);
  ${i.n7}
  padding: 10px;
  margin-top: 20px;
  ${e=>e.theme.height?`height: ${e.theme.height}`:null};

  ::first-letter {
    text-transform: capitalize;
  }
  &.info {
    border-top: 2px solid var(--text-warning);
    color: var(--text-error);
  }
  &.error {
    border-top: 2px solid var(--outline-error);
    color: var(--text-error);
  }
  &.success {
    border-top: 2px solid #19a974;
    color: #19a974;
  }
`;e.s(["f",0,({type:e,msg:a,show:i,id:n})=>i&&(0,t.jsx)(o,{id:n,className:`site-alert ${e||"info"}`,dangerouslySetInnerHTML:(0,r.f)(a)})])},169371,e=>{var t=e.i(760814),a=e.i(341949);let i=t.m`
  a {
    cursor: pointer;
  }
  .site-content {
    .body {
      display: block;
      padding: 100px 0;
    }
    .head {
      .title {
        color: var(--text-primary);
      }
    }
    .card {
      border: 1px solid var(--outline-neutral);
      background: #fff;
      max-width: 100%;
      margin: 0 auto;
      width: 600px;
    }
    .card .title {
      display: flex;
      justify-content: center;
      align-items: center;
      border-bottom: 1px solid var(--outline-neutral);
      font-size: var(--font-size-400);
      min-height: 48px;
      font-weight: 500;
      color: var(--text-primary);
    }
    .card .form {
      margin: var(--spacing-24) auto;
      margin: 2rem auto;
      max-width: 550px;
      padding: 0 var(--spacing-24);
      display: block;
      @media ${a.I} {
        padding: 0;
      }
    }
    .card input {
      border: 0;
      border-bottom: 1px solid var(--outline-primary);
      &:not(:first-child) {
        margin-top: var(--spacing-48);
      }
      &::placeholder {
        color: var(--text-primary);
      }
    }
    .card .cta {
      justify-content: space-between;
      align-items: center;
      margin: var(--spacing-48) 0 0;

      @media ${a.I} {
        display: flex;
      }
    }
    .card .nav {
      @media ${a.g} {
        display: block;
        margin-top: var(--spacing-48);
      }
    }
    .card .link {
      margin: 0 0 0 var(--spacing-24);
      @media ${a.g} {
        margin: var(--spacing-24) auto 0;
        display: block;
        width: fit-content;
      }
    }
    .card .link:hover,
    .card .link:focus {
      text-decoration: underline;
    }
    .card .link span {
      color: var(--text-primary);
      font-size: var(--font-size-400);
    }
    .card .button-resend {
      margin: var(--spacing-48) 0 0;
      width: 100% !important;
      cursor: pointer;
    }
    .card #g-recaptcha {
      margin-top: var(--spacing-48);
    }
  }

  .page-verify-account .site-content {
    .row:last-child {
      padding: 0 var(--spacing-24) var(--spacing-24);
    }
    .card .cta {
      margin: 0;
      @media ${a.I} {
        margin: 50px 0 0;
      }
    }
  }
`;e.s(["f",0,i])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let a=document.querySelector("header"),i=a&&a.querySelector(".item.active");a&&a.classList.remove("active"),i&&i.classList.remove("active");let r=document.querySelector("html"),o=r&&[...r.classList];if(o&&o.length){let e=o.find(e=>e.includes("page"));r.classList.remove(e)}r.removeAttribute("page-type"),e.page_type&&r.setAttribute("page-type",e.page_type),e.page_class&&r.classList.add(...e.page_class.split(" "));let n=new CustomEvent("drawer_close");window.dispatchEvent(n)}])},583760,e=>{var t=e.i(391398),a=e.i(191788),i=e.i(958678),r=e.i(194182),o=e.i(596639),n=e.i(435187),s=e.i(528865),l=e.i(573099),c=e.i(897289),d=e.i(326829),p=e.i(612462),u=e.i(855938),g=e.i(833874),m=e.i(974909),f=e.i(869436),h=e.i(517577),w=e.i(760814),y=e.i(728576),v=e.i(531530),x=e.i(41158);let _=w.U.input.withConfig({displayName:"form-login__LoginSubmit",componentId:"sc-3bf46052-0"})`
  background-color: var(--fill-brand);
  color: var(--text-inverse-primary);

  &:hover {
    background-color: var(--fill-brand);
    color: var(--text-inverse-primary);
  }
`,b=({setReady:e,initialEmail:i=""})=>{let{setUserState:r}=(0,a.useContext)(o.q),{userCart:n}=(0,a.useContext)(u.$),{products:l}=(0,a.useContext)(g.R),[w,b]=(0,a.useState)({email:i,password:"",loading:!1,verified:!1,hasError:!1,hasAlert:{msg:null,type:null,show:!1}});async function j(e){let{id:t}=e.target;b({...w,[t]:e.target.value})}async function C(){let{email:e,password:t}=w;return(0,y.f)(e)?!t||t.length<6?{msg:s.default.error_password,type:"error",show:!0}:void 0:{msg:s.default.error_email,type:"error",show:!0}}async function S(){let t=(await (0,c.U)()).data,a=(0,v.k)("seed_cart_items");(0,f.v)(t.externalId,(0,f.x)(t)),(0,f.z)("Login",{info:"Login",social:"Manual",source:"signup",cartItems:a}),r(t),b({...t,verified:!0,hasError:!1,hasAlert:{msg:null,type:"success",show:!0}}),"function"==typeof e&&e(!0)}async function k(e,t){try{await (0,c.K)({username:e,password:t});let a=(0,m.S)(n.cart,l);return(0,f.z)("Checkout Step Completed",{step:0,buttonName:"sign in",stepName:"account",products:a,product_skus:a.map(e=>e.sku)}),await S()}catch(a){let e=s.default.error_email_not_found;a instanceof d.N&&(e=(0,d.Z)(a.errorCode,e));let t={msg:e,type:"error",show:!0};return b({...w,verified:!1,hasError:!0,hasAlert:t,loading:!1})}}async function N(e){e.preventDefault();let{hasAlert:t,email:a,password:i}=w;if(t.show=!1,b({...w,hasAlert:t}),!w.loading){b({...w,loading:!0});let e=await C();e?b({...w,verified:!1,hasError:!0,hasAlert:e,loading:!1}):await k(a,i)}}return(0,a.useEffect)(()=>{i&&!w.email&&b(e=>({...e,email:i}))},[i]),(0,t.jsxs)("form",{noValidate:!0,className:"form form-login",onSubmit:N,children:[(0,t.jsx)(p.f,{setUserUpper:b,fromCheckout:!1}),(0,t.jsx)("div",{style:{width:"100%",height:"20px",borderBottom:"1px solid #d2d8d0",textAlign:"center",margin:"25px 0 0 0",color:"#1C3A13"},children:(0,t.jsx)("span",{style:{fontSize:"16px",backgroundColor:"white",padding:"0 10px",color:"black",lineHeight:"2.5"},children:"or"})}),(0,t.jsx)("input",{style:{marginTop:"40px"},id:"email",type:"email",value:w.email,onChange:j,placeholder:s.default.email}),(0,t.jsx)("input",{id:"password",type:"password",autoComplete:"off",value:w.password,onChange:j,placeholder:s.default.password}),(0,t.jsxs)("div",{id:"sign-in-cta-block",className:"cta",style:{justifyContent:"space-between"},children:[(0,t.jsx)(_,{"data-testid":"login-submit",id:"login-submit",type:"submit",className:`button${w.loading?" disabled":""}`,value:s.default.submit}),(0,t.jsx)("div",{className:"links",children:(0,t.jsx)(x.default,{id:"forgot-password-link",href:"/recover",onClick:()=>(0,f.t)("forgot password","login page",{}),children:s.default.forgot_password})})]}),(0,t.jsx)(h.f,{msg:w.hasAlert.msg,type:w.hasAlert.type,show:w.hasAlert.show})]})};var j=e.i(203828),C=e.i(61976);let S=w.U.p.withConfig({displayName:"login-gateway-router__GatewaySubtitle",componentId:"sc-cc0fe9e0-0"})`
  color: var(--text-primary);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.4;
  margin-bottom: var(--spacing-24);
  text-align: center;
`,k=w.U.input.withConfig({displayName:"login-gateway-router__GatewaySubmit",componentId:"sc-cc0fe9e0-1"})`
  background-color: var(--fill-brand);
  color: var(--text-inverse-primary);

  &:hover {
    background-color: var(--fill-brand);
    color: var(--text-inverse-primary);
  }
`,N=w.U.div.withConfig({displayName:"login-gateway-router__GatewayCtaRow",componentId:"sc-cc0fe9e0-2"})`
  display: flex;
  justify-content: flex-end;
  margin-top: var(--spacing-48);
`,E=({onRecurlyResolved:e,initialEmail:i=""})=>{let{clearAuthFormErrors:r}=(0,a.useContext)(o.q),n=(0,j.useRouter)(),[l,d]=(0,a.useState)(i),[p,u]=(0,a.useState)(!1),[g,m]=(0,a.useState)({msg:void 0,type:null,show:!1}),f=async t=>{if(t.preventDefault(),u(!0),m({msg:void 0,type:null,show:!1}),!l||!(0,y.f)(l)){m({msg:s.default.error_email,type:"error",show:!0}),u(!1);return}try{let t=await (0,c.l)(l);if(200!==t.status){m({msg:s.default.error_generic,type:"error",show:!0}),u(!1);return}let{gateway:a}=t.data;if("shopify"===a){let e="string"==typeof n.query.redirect?n.query.redirect:void 0,t=await (0,c.u)(e);200===t.status&&t.data?.authorizationUrl?((0,C.f)("pending_shopify_login","true"),window.location.href=t.data.authorizationUrl):(m({msg:s.default.error_generic,type:"error",show:!0}),u(!1))}else e(l),u(!1)}catch(e){console.error("Error determining login gateway:",e),m({msg:s.default.error_generic,type:"error",show:!0}),u(!1)}};return(0,t.jsxs)("form",{noValidate:!0,className:"form form-login",onSubmit:f,children:[(0,t.jsx)(S,{children:"Enter your email to access your account."}),(0,t.jsx)("input",{id:"email",type:"email",value:l,onChange:e=>{r(),m({msg:void 0,type:null,show:!1}),d(e.target.value)},placeholder:s.default.email}),(0,t.jsx)(N,{children:(0,t.jsx)(k,{"data-testid":"gateway-submit",id:"gateway-submit",type:"submit",className:`button${p?" disabled":""}`,value:"Continue",disabled:p})}),(0,t.jsx)(h.f,{msg:g.msg,type:g.type,show:g.show})]})};var U=e.i(169371),$=e.i(216586),A=e.i(677755),R=e.i(74706),L=e.i(795650);let I={page_type:"auth",page_class:"page-login",page_name:s.default.page_name,page_title:s.default.page_title,page_description:s.default.page_desc,section_title:s.default.section_title},z=w.Q`
  ${U.f}
`,T=(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(i.default,{children:[(0,t.jsx)("title",{children:`${l.default.brand} • ${I.page_title}`}),(0,t.jsx)("meta",{name:"description",content:I.page_description})]}),(0,t.jsx)(r.default,{src:"https://www.google.com/recaptcha/api.js",strategy:"afterInteractive"})]}),P=(0,t.jsx)("div",{className:"head",children:(0,t.jsx)("h1",{className:"title",children:s.default.page_title})});e.s(["default",0,()=>{let[e,i]=(0,a.useState)(!1),[r,s]=(0,a.useState)(""),[l,d]=(0,a.useState)(!1),{userState:p,setUserState:u}=(0,a.useContext)(o.q),{data:g}=(0,n.X)(),{featureFlags:m}=(0,R.X)(),f=m.isRolloutLoginEnabled;if(e){let e=new URLSearchParams(window.location.search).get("redirect");e&&e.match(/^\/[^/\\]/)?window.location.href=window.location.origin+e:window.location.href=`${window.location.origin}${(0,L.X)(p,g)}`}return(0,a.useEffect)(()=>{(0,$.f)(I);{let e=new URLSearchParams(window.location.search),t=e.get("email"),a=e.get("gateway");t&&s(decodeURIComponent(t)),"recurly"===a&&d(!0)}},[]),(0,a.useEffect)(()=>{{let e=new URLSearchParams(window.location.search),t=e.get("shopify_auth"),a=e.get("email"),i=e.get("error");"success"===t?(async()=>{try{let e=(0,A.parseCookies)().seed_shopify_cart_id;e&&a&&await (0,c.N)({cartID:e,email:decodeURIComponent(a)});let t=await (0,c.U)();200===t.status&&t.data&&u(t.data)}catch(e){console.error("Error completing Shopify auth:",e)}})():"shopify_auth_failed"===i&&(console.error("Shopify authentication failed:",e.get("message")),(0,C.f)("pending_shopify_login",null))}},[]),(0,a.useEffect)(()=>{let e=new URLSearchParams(window.location.search).get("redirect");if(p){let t=e||(0,L.X)(p,g);window.location.href=t}},[p]),(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(z,{}),T,P,(0,t.jsx)("div",{className:"body",children:(0,t.jsxs)("div",{className:"card",children:[(0,t.jsx)("div",{className:"title",children:I.section_title}),!f||l?(0,t.jsx)(b,{setReady:i,initialEmail:r}):(0,t.jsx)(E,{onRecurlyResolved:e=>{s(e),d(!0)},initialEmail:r})]})})]})}],583760)}],43087,(e,t,a)=>{let i="/login";(window.__NEXT_P=window.__NEXT_P||[]).push([i,()=>e.r(583760)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([i])})}]);

//# debugId=aea5ba91-eb1c-566f-882f-0a7b9d9d2d8c
//# sourceMappingURL=3zhg0uuyf3jbt.js.map