;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="ededac74-83e7-2fed-78d7-4d145dc91742")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,290178,(e,t,i)=>{let s="/seeduniversitytypeform";(window.__NEXT_P=window.__NEXT_P||[]).push([s,()=>e.r(188948)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([s])})},216586,e=>{"use strict";e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),s=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),s&&s.classList.remove("active");let a=document.querySelector("html"),n=a&&[...a.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));a.classList.remove(e)}a.removeAttribute("page-type"),e.page_type&&a.setAttribute("page-type",e.page_type),e.page_class&&a.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])},150381,(e,t,i)=>{t.exports={page_name:"seed-university-type-form",page_desc:"SeedUniversity - Final Exam",page_title:"SeedUniversity - Final Exam"}},188948,e=>{"use strict";var t=e.i(391398),i=e.i(191788),s=e.i(958678),a=e.i(150381),n=e.i(573099),r=e.i(760814),o=e.i(216586);let l={page_type:"blank",page_class:"page-seed-university-typeform",page_name:a.default.page_name,page_title:a.default.page_title,page_description:a.default.page_desc},p=r.Q`
  .site-content {
    padding-top: 0;
    height: 100vh;
    iframe {
      height: 100vh;
      border: 0;
    }
  }
`,d=()=>(0,t.jsxs)(s.default,{children:[(0,t.jsx)("title",{children:`${n.default.brand} • ${l.page_title}`}),(0,t.jsx)("meta",{name:"description",content:l.page_description})]});class c extends i.Component{static async getInitialProps({req:e}){return{...l,pageLayout:"blank"}}componentDidMount(){(0,o.f)(l)}render(){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(p,{}),(0,t.jsx)(d,{}),(0,t.jsx)("iframe",{id:"typeform",title:"University Type Form",width:"100%",height:"100%",src:"https://seed-health.typeform.com/to/HlUV2F"})]})}}e.s(["default",0,c])}]);

//# debugId=ededac74-83e7-2fed-78d7-4d145dc91742
//# sourceMappingURL=2zhxnto8a699-.js.map