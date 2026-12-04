;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="339c76a6-06e2-0e9a-5048-60bc2223df7f")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[693091,e=>{var t=e.i(391398),i=e.i(793160),s=e.i(191788);e.s(["f",0,function(e,a){class n extends s.Component{sectionRef;constructor(e){super(e),this.state={siteHtmlEl:null,contrast:a?.contrast},this.handleScroll=this.handleScroll.bind(this),this.sectionRef=(0,s.createRef)()}async componentDidMount(){let{siteHtmlEl:e}=this.state;await this.setState({siteHtmlEl:document.querySelector("html")}),e?.classList.add("with-header-contrast"),this.handleScroll(),window.addEventListener("scroll",this.handleScroll)}componentWillUnmount(){let{siteHtmlEl:e}=this.state;e?.classList.remove("with-header-contrast"),window.removeEventListener("scroll",this.handleScroll)}handleScroll(){let{siteHtmlEl:e,contrast:t}=this.state,{top:s,height:a}=this.sectionRef.current.getBoundingClientRect(),n=s<=0&&s>-a,{visible:o,percentage:l}=(0,i.f)(this.sectionRef.current);this.setState({visible:l>0&&o});let r=e?.classList.contains("with-header-contrast");n&&"boolean"==typeof t?t&&!r?e?.classList.add("with-header-contrast"):!t&&r&&e?.classList.remove("with-header-contrast"):void 0===t&&(n?e?.classList.add("with-header-contrast"):e?.classList.remove("with-header-contrast"))}render(){let{visible:i}=this.state;return(0,t.jsx)(e,{sectionRef:this.sectionRef,visible:i,...this.props})}}return n}])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),s=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),s&&s.classList.remove("active");let a=document.querySelector("html"),n=a&&[...a.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));a.classList.remove(e)}a.removeAttribute("page-type"),e.page_type&&a.setAttribute("page-type",e.page_type),e.page_class&&a.classList.add(...e.page_class.split(" "));let o=new CustomEvent("drawer_close");window.dispatchEvent(o)}])},519984,e=>{var t=e.i(391398),i=e.i(191788),s=e.i(41158),a=e.i(958678),n=e.i(694441),o=e.i(573099),l=e.i(781971),r=e.i(710760),c=e.i(693091),d=e.i(760814),p=e.i(341949),h=e.i(816416),m=e.i(216586);let u=d.Q`
  .site-content {
    margin-top: var(--flag-margin);
    .section-bg {
      display: flex;
      justify-content: center;
      align-items: flex-start;
      position: relative;
      height: calc(100vh - 80px);
      padding: 0 30px;
      @media ${p.I} {
        align-items: center;
      }
      @media ${p.o} {
        align-items: flex-end;
        height: calc(880px - 80px);
        padding: 0;
        padding-bottom: 159px;
      }
      .bg {
        position: absolute;
        top: calc(-1 * 80px);
        left: 0;
        background-position: 25% 50%;
        background-repeat: no-repeat;
        background-size: cover;
        width: 100%;
        z-index: 0;
        height: calc(100% + 80px);
        @media ${p.o} {
          background-position: center;
          height: calc(100% + 80px);
          top: calc(-1 * 80px);
        }
      }
      .container {
        position: relative;
        .head {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding-bottom: 80px;
          @media ${p.o} {
            padding-bottom: 0;
          }
          h1 {
            font-size: 64px;
            line-height: 70px;
            width: 100%;
            @media ${p.o} {
              max-width: 890px;
              font-size: 150px;
              line-height: 140px;
              letter-spacing: -1px;
            }
          }
          & > *,
          .subtitle > * {
            color: white;
          }
          .subtitle {
            display: flex;
            align-items: center;
            flex-direction: column;
            position: relative;
            width: 100%;
            @media ${p.o} {
              width: auto;
              flex-direction: row;
            }
            .link {
              width: 262px;
              height: 262px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-direction: column;
              cursor: pointer;
              font-size: 26pt;
              background-color: #1f530f;
              font-weight: 300;
              margin-top: 10px;
              @media ${p.o} {
                position: absolute;
                right: -362px;
                margin-top: 0;
              }
            }
            p {
              align-self: flex-start;
              line-height: 1.3;
              font-weight: 300;
              font-size: 26px;
              margin-top: 30px;
              @media ${p.o} {
                font-size: 30px;
              }
            }
            svg {
              margin: 0 8px;
            }
          }
        }
      }
    }
  }
`,g={page_type:"default",page_class:"page-exam",page_name:n.default.page_name,page_title:n.default.page_title,page_description:n.default.page_desc},f=`${l.f.cloudinary}/f_auto,q_auto,c_fill,g_auto/university`,x=(0,t.jsxs)(a.default,{children:[(0,t.jsx)("title",{children:`${o.default.brand} • ${g.page_title}`}),(0,t.jsx)("meta",{name:"description",content:g.page_description})]}),w=()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("div",{className:"bg",style:{backgroundImage:`url(${f}/gradient_optimized.jpg)`}}),(0,t.jsx)("div",{className:"container",children:(0,t.jsxs)("div",{className:"head",children:[(0,t.jsx)("h1",{className:"title",children:n.default.you_have}),(0,t.jsxs)("div",{className:"subtitle",children:[(0,t.jsx)("p",{children:n.default.now_show}),(0,t.jsxs)(s.default,{href:l.f.university_typeform,prefetch:!1,className:"item-list link",children:[(0,t.jsx)("i",{className:"icon",dangerouslySetInnerHTML:(0,h.f)(r.default.arrow_angle),role:"button"}),n.default.take_exam]})]})]})})]});class v extends i.Component{componentDidMount(){(0,m.f)(g)}render(){let{sectionRef:e}=this.props;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(u,{}),x,(0,t.jsx)("section",{className:"section-bg",ref:e,children:(0,t.jsx)(w,{})})]})}}let _=(0,c.f)(v,{contrast:!0});e.s(["default",0,_])}],802474,(e,t,i)=>{let s="/final-exam";(window.__NEXT_P=window.__NEXT_P||[]).push([s,()=>e.r(519984)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([s])})},694441,(e,t,i)=>{t.exports={now_show:"Now, show us what you’ve learned. 🤓",page_name:"seed-university-exam",page_desc:"SeedUniversity - Exam",page_title:"SeedUniversity - Exam",take_exam:"Take the exam",you_have:"You’ve completed Seed 101"}}]);

//# debugId=339c76a6-06e2-0e9a-5048-60bc2223df7f
//# sourceMappingURL=1_y4wbpvo97hl.js.map