;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="78ccc079-fbf4-8b74-f2f1-60861dd2c0ca")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[694153,e=>{var t=e.i(391398),a=e.i(191788),i=e.i(41158),r=e.i(869436);class s extends a.Component{constructor(e){super(e),this.sendGA=this.sendGA.bind(this)}sendGA(e){e.gaCategory&&e.gaAction&&(0,r.z)(e.gaAction,{},e.gaCategory)}render(){let{data:e,myClass:a}=this.props;return(0,t.jsx)("div",{className:`nav ${a||""}`,children:e.map((e,a)=>(0,t.jsx)(i.default,{href:e.url,prefetch:!1,style:{margin:"0 7px",fontSize:"13px"},className:"link",onClick:()=>this.sendGA(e),children:(0,t.jsx)("span",{children:e.label})},e.label+a))})}}e.s(["f",0,s])},517577,e=>{var t=e.i(391398),a=e.i(760814),i=e.i(148225),r=e.i(816416);let s=a.U.div.withConfig({displayName:"SiteAlert__SiteAlertContainer",componentId:"sc-f12c001e-0"})`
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
`;e.s(["f",0,({type:e,msg:a,show:i,id:n})=>i&&(0,t.jsx)(s,{id:n,className:`site-alert ${e||"info"}`,dangerouslySetInnerHTML:(0,r.f)(a)})])},169371,e=>{var t=e.i(760814),a=e.i(341949);let i=t.m`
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
`;e.s(["f",0,i])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let a=document.querySelector("header"),i=a&&a.querySelector(".item.active");a&&a.classList.remove("active"),i&&i.classList.remove("active");let r=document.querySelector("html"),s=r&&[...r.classList];if(s&&s.length){let e=s.find(e=>e.includes("page"));r.classList.remove(e)}r.removeAttribute("page-type"),e.page_type&&r.setAttribute("page-type",e.page_type),e.page_class&&r.classList.add(...e.page_class.split(" "));let n=new CustomEvent("drawer_close");window.dispatchEvent(n)}])},628772,e=>{var t=e.i(391398),a=e.i(191788),i=e.i(203828),r=e.i(958678),s=e.i(41158),n=e.i(517577),o=e.i(694153),c=e.i(528865),l=e.i(376162),d=e.i(350228),p=e.i(573099),u=e.i(781971),g=e.i(897289),m=e.i(326829),f=e.i(169371),h=e.i(760814),v=e.i(216586);let x=[{label:d.default.contact,url:u.f.contact},{label:d.default.terms,url:u.f.terms}],y=h.Q`
  ${f.f}
`,_={page_type:"auth",page_class:"page-verify-account",page_name:d.default.page_name,page_title:d.default.page_title,page_description:d.default.page_desc,section_title:d.default.section_title,success:d.default.success_account_verified},b=(0,t.jsxs)(r.default,{children:[(0,t.jsx)("title",{children:`${p.default.brand} • ${_.page_title}`}),(0,t.jsx)("meta",{name:"robots",content:"nofollow"})]}),w=(0,t.jsx)("div",{className:"head",children:(0,t.jsx)("h1",{className:"title",children:_.page_title})}),j=e=>{let{hasAlert:a,loading:i}=e;return(0,t.jsx)("div",{className:"body",children:!i&&(0,t.jsxs)("div",{className:"card",children:[(0,t.jsx)("div",{className:"row",children:(0,t.jsx)("div",{className:"title",children:_.section_title})}),(0,t.jsxs)("div",{className:"row",children:[(0,t.jsx)(n.f,{msg:a.msg,type:a.type,show:a.show}),(0,t.jsxs)("div",{className:"cta",children:[(0,t.jsx)(s.default,{href:u.f.login,className:"button",children:c.default.page_name}),(0,t.jsx)(o.f,{data:x})]})]})]})})};class N extends a.Component{constructor(e){super(e),this.state={loading:!0,hasAlert:{msg:null,type:null,show:!1}}}componentDidMount(){(0,v.f)(_);let e=window.location.href.split("/").pop();e?this.verifyToken(e):i.default.push("/404")}async verifyToken(e){if(e){let t={msg:d.default.success_account_verified,type:"success",show:!0};try{await (0,g.Y)(e)}catch(e){t.type="error",e instanceof m.N?t.msg=d.default.error_codes[e.errorCode]:t.msg=l.default.UNKNOWN}this.setState({loading:!1,hasAlert:t})}}render(){let{hasAlert:e,loading:a}=this.state;return(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(y,{}),b,w,(0,t.jsx)(j,{loading:a,hasAlert:e})]})}}e.s(["default",0,N])}],588801,(e,t,a)=>{let i="/verify-account";(window.__NEXT_P=window.__NEXT_P||[]).push([i,()=>e.r(628772)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([i])})},350228,(e,t,a)=>{t.exports={contact:"Contact Us",page_name:"verify",page_desc:"Seed Account activation",page_title:"Account activation",section_title:"Account Activation",success_account_verified:"Success—your account has been activated.",success_email_sent:"A verification email has been sent to your email address.",terms:"Terms of Use",error_codes:{NOT_ALLOWED:"Your account has already been verified.",NOT_FOUND:"We were unable to verify your registration. Please try again."}}}]);

//# debugId=78ccc079-fbf4-8b74-f2f1-60861dd2c0ca
//# sourceMappingURL=11ffdnopsif3i.js.map