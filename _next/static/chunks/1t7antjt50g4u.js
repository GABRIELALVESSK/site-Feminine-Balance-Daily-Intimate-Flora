;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="78e0e8ee-049f-579a-6a84-77076337f1c6")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,767700,(t,e,i)=>{let s="/contact";(window.__NEXT_P=window.__NEXT_P||[]).push([s,()=>t.r(777423)]),e.hot&&e.hot.dispose(function(){window.__NEXT_P.push([s])})},693091,t=>{"use strict";var e=t.i(391398),i=t.i(793160),s=t.i(191788);t.s(["f",0,function(t,a){class n extends s.Component{sectionRef;constructor(t){super(t),this.state={siteHtmlEl:null,contrast:a?.contrast},this.handleScroll=this.handleScroll.bind(this),this.sectionRef=(0,s.createRef)()}async componentDidMount(){let{siteHtmlEl:t}=this.state;await this.setState({siteHtmlEl:document.querySelector("html")}),t?.classList.add("with-header-contrast"),this.handleScroll(),window.addEventListener("scroll",this.handleScroll)}componentWillUnmount(){let{siteHtmlEl:t}=this.state;t?.classList.remove("with-header-contrast"),window.removeEventListener("scroll",this.handleScroll)}handleScroll(){let{siteHtmlEl:t,contrast:e}=this.state,{top:s,height:a}=this.sectionRef.current.getBoundingClientRect(),n=s<=0&&s>-a,{visible:o,percentage:r}=(0,i.f)(this.sectionRef.current);this.setState({visible:r>0&&o});let c=t?.classList.contains("with-header-contrast");n&&"boolean"==typeof e?e&&!c?t?.classList.add("with-header-contrast"):!e&&c&&t?.classList.remove("with-header-contrast"):void 0===e&&(n?t?.classList.add("with-header-contrast"):t?.classList.remove("with-header-contrast"))}render(){let{visible:i}=this.state;return(0,e.jsx)(t,{sectionRef:this.sectionRef,visible:i,...this.props})}}return n}])},348615,(t,e,i)=>{e.exports={page_name:"contact-us",page_desc:"For us, 1+1=3. Our ecosystem thrives through mutualistic partnership and our collective is ever-expanding. If you are an inspired dot, please connect.",page_title:"Contact Us"}},777423,t=>{"use strict";var e=t.i(391398),i=t.i(191788),s=t.i(958678),a=t.i(194182),n=t.i(348615),o=t.i(573099),r=t.i(693091),c=t.i(760814),l=t.i(341949),d=t.i(849325),h=t.i(681174);let p=c.Q`
  .site-content {
    margin-top: var(--flag-margin);
    > .container {
      padding-top: 60px;
      @media ${l.o} {
        padding-top: 0;
        width: 60%;
      }
    }
    .section-bg {
      position: relative;
      display: flex;
      align-items: flex-end;
      height: 20vh;
      h1 {
        color: white;
        font-size: 50px;
        font-weight: 300;
        line-height: 110%;
        margin-bottom: 10px;
      }
      .container {
        margin: 0 auto;
        position: relative;
        z-index: 2;
      }
      .bg {
        height: 100%;
        background-repeat: no-repeat;
        background-position: center;
        top: 0;
        background-size: cover;
        position: absolute;
        width: 100%;
        z-index: 0;
        left: 0;
        @media ${l.o} {
          height: calc(100% + 80px);
          top: calc(-1 * 48px);
        }
      }
    }
    .site-alert {
      background: none;
      margin-top: 40px;
      max-width: 100%;
      width: 530px;
      padding: 0;
      border: 0;
      &.success {
        @media ${l.o} {
          font-size: 30px;
          font-weight: 300;
          color: var(--text-primary);
          margin-top: 0px;
        }
      }
    }
  }
`,u={page_type:"default",page_class:"page-contact",page_name:n.default.page_name,page_title:n.default.page_title,page_description:n.default.page_desc},g=(0,i.memo)(function(){return(0,e.jsxs)(s.default,{children:[(0,e.jsx)("title",{children:`${o.default.brand} • ${u.page_title}`}),(0,e.jsx)("meta",{name:"description",content:u.page_description})]})}),m=(0,i.memo)((0,r.f)(({data:t,sectionRef:i})=>{let s=(0,d.f)({data:t,type:"poster"}),a=s&&s[0]&&s[0].url||"";return(0,e.jsx)(e.Fragment,{children:(0,e.jsx)("div",{className:"bg",ref:i,style:{backgroundImage:`url(${a})`}})})}));t.s(["__N_SSG",0,!0,"default",0,({page:t})=>{let s=(0,i.createRef)(),n=(0,h.f)({data:t,include:"contact--hero"})?.shift(),o=(0,i.useRef)(null);return(0,i.useEffect)(()=>{if(o.current){if(o.current.children.length>0)return;let t=document.createElement("script");t.src="https://contact.gorgias.help/api/contact-forms/loader.js?v=3",t.defer=!0,t.setAttribute("data-gorgias-loader-contact-form",""),t.setAttribute("data-gorgias-contact-form-uid","c9s3vgyb"),o.current.appendChild(t)}},[]),(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(p,{}),(0,e.jsx)(g,{}),(0,e.jsx)(a.default,{src:"https://www.google.com/recaptcha/api.js",strategy:"afterInteractive"}),(0,e.jsx)("section",{className:"section-bg",ref:s,children:(0,e.jsx)(m,{data:n})}),(0,e.jsx)("div",{className:"container",ref:o})]})}])}]);

//# debugId=78e0e8ee-049f-579a-6a84-77076337f1c6
//# sourceMappingURL=0tkr9r3w5moco.js.map