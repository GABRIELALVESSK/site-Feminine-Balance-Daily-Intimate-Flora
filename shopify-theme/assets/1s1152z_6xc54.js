;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="80da46c7-3eab-0df5-5c30-e712fd9ce712")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[694153,e=>{var t=e.i(391398),a=e.i(191788),s=e.i(41158),r=e.i(869436);class i extends a.Component{constructor(e){super(e),this.sendGA=this.sendGA.bind(this)}sendGA(e){e.gaCategory&&e.gaAction&&(0,r.z)(e.gaAction,{},e.gaCategory)}render(){let{data:e,myClass:a}=this.props;return(0,t.jsx)("div",{className:`nav ${a||""}`,children:e.map((e,a)=>(0,t.jsx)(s.default,{href:e.url,prefetch:!1,style:{margin:"0 7px",fontSize:"13px"},className:"link",onClick:()=>this.sendGA(e),children:(0,t.jsx)("span",{children:e.label})},e.label+a))})}}e.s(["f",0,i])},517577,e=>{var t=e.i(391398),a=e.i(760814),s=e.i(148225),r=e.i(816416);let i=a.U.div.withConfig({displayName:"SiteAlert__SiteAlertContainer",componentId:"sc-f12c001e-0"})`
  background: var(--fill-primary);
  ${s.n7}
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
`;e.s(["f",0,({type:e,msg:a,show:s,id:o})=>s&&(0,t.jsx)(i,{id:o,className:`site-alert ${e||"info"}`,dangerouslySetInnerHTML:(0,r.f)(a)})])},169371,e=>{var t=e.i(760814),a=e.i(341949);let s=t.m`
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
`;e.s(["f",0,s])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let a=document.querySelector("header"),s=a&&a.querySelector(".item.active");a&&a.classList.remove("active"),s&&s.classList.remove("active");let r=document.querySelector("html"),i=r&&[...r.classList];if(i&&i.length){let e=i.find(e=>e.includes("page"));r.classList.remove(e)}r.removeAttribute("page-type"),e.page_type&&r.setAttribute("page-type",e.page_type),e.page_class&&r.classList.add(...e.page_class.split(" "));let o=new CustomEvent("drawer_close");window.dispatchEvent(o)}])},766135,e=>{var t=e.i(391398),a=e.i(191788),s=e.i(958678),r=e.i(573099),i=e.i(817018),o=e.i(517577),n=a,l=e.i(376162),d=e.i(955721),c=e.i(781971),p=e.i(41158),h=e.i(897289),m=e.i(694153),u=e.i(326829);let g=[{label:i.default.login,url:c.f.login}];class f extends n.Component{constructor(e){super(e),this.state={password:"",confirmPassword:"",loading:!1,hasForm:!0,hasError:!1,hasAlert:{msg:null,type:null,show:!1}},this.handleSubmit=this.handleSubmit.bind(this),this.handleChange=this.handleChange.bind(this)}async handleChange(e){let{id:t}=e.target;this.setState({[t]:e.target.value})}async handleError(){let{confirmPassword:e,password:t}=this.state;return t.length<6?(await this.setState({hasError:!0,hasAlert:{msg:i.default.error_password,type:"error",show:!0}}),i.default.error_password):t!==e?(await this.setState({hasError:!0,hasAlert:{msg:i.default.error_mismatch,type:"error",show:!0}}),i.default.error_mismatch):void 0}async handleSubmit(e){e.preventDefault();let{hasAlert:t,password:a}=this.state,{token:s}=this.props;if(t.show=!1,await this.setState({hasAlert:t}),await this.setState({loading:!0}),await this.handleError())this.setState({loading:!1});else{let e={show:!0,msg:d.default.success,type:"success"};try{await (0,h.d)({password:a,token:s})}catch(t){e.type="error",t instanceof u.N?e.msg=d.default.error_codes[t.errorCode]:e.msg=l.default.UNKNOWN}this.setState({hasAlert:e,hasForm:!0,loading:!1})}}render(){let{hasAlert:e,hasForm:a,loading:s}=this.state;return(0,t.jsxs)("form",{noValidate:!0,className:"form form-reset-password",onSubmit:this.handleSubmit,children:[a&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("input",{id:"password",type:"password",autoComplete:"off",value:this.state.password,onChange:this.handleChange,placeholder:i.default.password}),(0,t.jsx)("input",{id:"confirmPassword",type:"password",autoComplete:"off",value:this.state.confirmPassword,onChange:this.handleChange,placeholder:i.default.confirm_password}),(0,t.jsxs)("div",{className:"cta",children:[(0,t.jsx)("input",{type:"submit",value:i.default.submit,className:`button ${s?"disabled":""}`}),(0,t.jsx)(m.f,{data:g})]})]}),(0,t.jsx)(o.f,{msg:e.msg,type:e.type,show:e.show}),!a&&(0,t.jsx)(p.default,{href:"/login",prefetch:!1,className:"button button-login",children:r.default.signin})]})}}var w=e.i(760814),x=e.i(169371),v=e.i(216586);let y={page_type:"auth",page_class:"page-reset-password",page_name:i.default.page_name,page_title:i.default.page_title,page_description:i.default.page_desc,section_title:i.default.section_title},_=w.Q`
  ${x.f}
`,b=(0,t.jsxs)(s.default,{children:[(0,t.jsx)("title",{children:`${r.default.brand} • ${y.page_title}`}),(0,t.jsx)("meta",{name:"description",content:y.page_description}),(0,t.jsx)("meta",{name:"robots",content:"nofollow"})]}),j=(0,t.jsx)("div",{className:"head",children:(0,t.jsx)("h1",{className:"title",children:y.page_title})}),N=e=>{let{hasAlert:a,token:s}=e;return(0,t.jsx)("div",{className:"body",children:(0,t.jsxs)("div",{className:"card",children:[(0,t.jsx)("div",{className:"title",children:y.section_title}),s&&(0,t.jsx)(f,{token:s}),(0,t.jsx)(o.f,{msg:a.msg,type:a.type,show:a.show})]})})},S=e=>{let{token:s}=e,[r]=(0,a.useState)({hasAlert:{msg:null,type:null,show:!1}});return(0,a.useEffect)(()=>{(0,v.f)(y)},[]),(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(_,{}),b,j,(0,t.jsx)(N,{hasAlert:r.hasAlert,token:s})]})};S.getInitialProps=async({query:e,req:t})=>{let a=t?t.params&&t.params.token:e.token;return{...y,token:a}},e.s(["default",0,S],766135)}],274834,(e,t,a)=>{let s="/reset-password";(window.__NEXT_P=window.__NEXT_P||[]).push([s,()=>e.r(766135)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([s])})},955721,(e,t,a)=>{t.exports={error_token_invalid:"Your password reset link has expired. Try again.",error_token_not_found:"We were unable to locate the account associated with the reset link.",success:"Success—your password has been updated.",success_email_sent:"We’ve sent a password reset email to your email address.",success_email_sent_2:"Check your email to reset your password.",404:{USER_NOT_FOUND:"We’re sorry—we do not recognize your email address. Try again or contact care@seed.com for assistance."},error_codes:{NOT_FOUND:"Your password reset link has expired. Try again.",INVALID_TOKEN:"We were unable to locate the account associated with the reset link."}}},817018,(e,t,a)=>{t.exports={confirm_password:"Confirm password",error_mismatch:"Enter the same password in both fields.",error_password:"Password must be at least 6 characters long.",login:"Sign in",page_name:"reset-password",page_desc:"Reset Password",page_title:"It happens to the best of us.",password:"Password",section_title:"Enter New Password",submit:"Update Password"}}]);

//# debugId=80da46c7-3eab-0df5-5c30-e712fd9ce712
//# sourceMappingURL=21aiamgu3qokn.js.map