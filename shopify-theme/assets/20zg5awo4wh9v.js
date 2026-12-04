;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="4ac02fa2-173b-d41b-9491-3338ddb51c48")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[689292,181637,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(710760),s=e.i(41158),o=e.i(760814),r=e.i(341949),n=e.i(148225),l=e.i(131869),d=e.i(935703),p=e.i(816416),c=e.i(575706);let m=o.U.div.withConfig({displayName:"site-filter__SiteFilterStyled",componentId:"sc-d715c1d1-0"})`
  width: 100%;

  * {
    font-size: 16px;
  }

  &.active {
    .head {
      .title {
        font-weight: 500;
      }
      .icon svg {
        transform: translateY(-2px) rotate(180deg);
      }
    }
  }

  &.site-filter-lg {
    padding: 0 var(--spacing-48) 0 0;
    position: relative;
    width: 100%;
    border: 0;
    margin: 0;
  }

  &.site-filter-sm {
    transition: all 0.25s ease;
    transform: translateY(-80px);
    ${n.iq}
    border-bottom: 1px solid var(--outline-neutral);
    background-color: #fff;
    position: fixed;
    z-index: 25;
    margin: 0;
    left: 0;
    top: 0;

    .head {
      height: 60px;

      .text {
        width: 100%;
      }
    }

    .body {
      .list-item {
        line-height: 16px;
        margin-bottom: 0;
        padding: 10px 0;
        .tag {
          text-align: left;
          width: 100%;
          border: none;
          font-size: 14px;
        }
      }
      .list-item.active {
        font-weight: 500;
      }
    }
  }

  html.with-scrolled &.site-filter-sm {
    transform: translateY(0);
    @media ${r.o} {
      display: none;
    }
  }

  .filter-mobile & {
    &.active {
      .head {
        .icon svg {
          transform: translateY(-2px) rotate(180deg);
        }
      }
    }

    &.site-filter-sm {
      margin: 50px 0 50px;
      transform: none;
      position: relative;
      border-top: 1px solid #1c3a1333;
      border-bottom: 1px solid #1c3a1333;
      padding: 0;
      z-index: 1;

      .head {
        border: 0;
        padding: 0;
        .text {
          width: 100%;
        }
        .title {
          display: none;
        }
        .icon {
          margin-left: auto;
          svg {
            transform: translateY(2px);
          }
        }
        .tag {
          font-size: 14px;
        }
      }

      .body {
        padding: 0;
        .list {
          padding: 0 0 25px 0;
        }

        .list-item {
          padding: 10px 0;
          &:nth-child(2) {
            padding: 0 0 10px;
          }
        }
      }
    }
  }
`,u=o.U.div.withConfig({displayName:"site-filter__Head",componentId:"sc-d715c1d1-1"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  height: 50px;

  @media ${r.o} {
    display: none;
  }
`,h=o.U.div.withConfig({displayName:"site-filter__Text",componentId:"sc-d715c1d1-2"})`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 100%;
`,g=o.U.div.withConfig({displayName:"site-filter__Title",componentId:"sc-d715c1d1-3"})`
  font-weight: 500;
  text-transform: capitalize;
  margin-right: var(--spacing-8);
`,f=o.U.div.withConfig({displayName:"site-filter__Tag",componentId:"sc-d715c1d1-4"})`
  text-overflow: ellipsis;
  overflow: ellipsis;
  white-space: nowrap;
  width: 200px;
`,x=o.U.div.withConfig({displayName:"site-filter__HeadIcon",componentId:"sc-d715c1d1-5"})`
  height: 19px;
  width: 20px;
  overflow: hidden;
  margin-left: auto;
  transform: scale(1.25) rotate(180deg) translateX(7px);

  svg {
    transition: all 0.25s ease;
  }
`,v=o.U.div.withConfig({displayName:"site-filter__Body",componentId:"sc-d715c1d1-6"})`
  transition: all 0.5s ease;
  overflow: hidden;
  width: 100%;

  @media ${r.o} {
    transition: none;
    max-height: none !important;
  }
`,b=o.U.div.withConfig({displayName:"site-filter__List",componentId:"sc-d715c1d1-7"})`
  display: block;
  padding-bottom: 25px;
  @media ${r.o} {
    padding-bottom: 0;
  }
`,y=o.U.div.withConfig({displayName:"site-filter__ListItem",componentId:"sc-d715c1d1-8"})`
  line-height: 16px;
  margin-bottom: 0;
  padding: 5px 0;

  .tag {
    text-align: left;
    width: 100%;
    border: none;
    font-size: 14px;
  }

  &.active {
    font-weight: 500;
  }

  transition: opacity 0.5s ease;
  margin-bottom: var(--spacing-24);
  cursor: pointer;
  opacity: 0.8;

  @media ${r.o} {
    margin-bottom: var(--spacing-8);
  }

  &:hover {
    opacity: 1;
  }
  &:last-child {
    margin-bottom: 0;
  }
  &.active {
    display: none;
    opacity: 1;
    @media ${r.o} {
      display: block;
    }
  }
  &.active:before {
    display: none;
    font-size: 13px;
    margin-right: var(--spacing-8);
    @media ${r.o} {
      display: inline-block;
    }
  }

  &.sub-item {
    margin-left: 35px;
  }
`,w=(0,o.U)(s.default).withConfig({displayName:"site-filter__LinkStyled",componentId:"sc-d715c1d1-9"})`
  text-decoration: none;
`,j=(0,t.memo)(e=>{let{handleFilter:s,list:o,title:n,stickyMargin:j,overlay:_,isSub:N,activeFilter:S}=e,C=o.length>0,k=(0,t.useRef)(void 0),L=(0,t.useRef)(void 0),$=(0,d.f)(r.l)?"lg":"sm",[q,z]=(0,t.useState)(!1),I=(0,t.useCallback)(()=>{z(!q),"sm"===$&&_&&(0,l.f)()},[q,k]),F=(0,t.useMemo)(()=>({maxHeight:q?`${k?.current?.offsetHeight}px`:0}),[q]),E=(0,t.useMemo)(()=>`site-filter site-filter-${$} ${q?"active":""}`,[$,q]);return C&&(0,i.jsxs)(m,{className:E,"data-no-print":!0,"data-sticky-for":j?1024:null,"data-margin-top":j,children:["sm"===$&&(0,i.jsx)(u,{className:"head",ref:L,onClick:I,children:(0,i.jsxs)(h,{className:"text",children:[(0,i.jsx)(g,{className:"title",children:n}),(0,i.jsx)(f,{className:"tag",children:S}),(0,i.jsx)(x,{className:"icon",dangerouslySetInnerHTML:(0,p.f)(a.default.angle)})]})}),(0,i.jsx)(v,{className:"body",style:F,children:(0,i.jsx)(b,{ref:k,className:"list",children:o.map((e,t)=>{let a=S===e?"active":"",o=N&&N(e)?"sub-item":"";return(0,i.jsx)(w,{href:`#${(0,c.f)(e)}`,tabIndex:0,children:(0,i.jsx)(y,{className:["list-item",a,o].join(" "),onClick:i=>{i.preventDefault(),z(!1),s(e),"sm"===$&&_&&(0,l.f)()},children:(0,i.jsx)("span",{className:"tag",children:e})})},t)})})})]})||(0,i.jsx)("div",{})});e.s(["f",0,j],689292),e.s(["f",0,e=>{let i=0;for(;e;)i+=e.offsetTop,e=e.offsetParent;return i}],181637)},682128,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(760814),s=e.i(816416),o=e.i(341949);let r=a.m`
  .site-popup {
    align-items: flex-start;
    justify-content: center;
    display: none;
    position: fixed;
    overflow: auto;
    z-index: 9999;
    height: 100vh;
    width: 100%;
    left: 0;
    bottom: 0;
    bottom: env(safe-area-inset-bottom);
    &.active {
      display: flex;
    }
  }

  .site-popup-bg {
    background: rgba(255, 255, 255, 0.75);
    position: fixed;
    height: 100%;
    width: 100%;
    left: 0;
    top: 0;
  }

  .site-popup-card {
    padding: var(--spacing-48) 0;
    background-color: var(--fill-neutral-light);
    margin: var(--spacing-48) auto;
    width: calc(100% - 60px);
    position: relative;
    height: auto;

    @media ${o.I} {
      border-radius: 0.5; //possibly broken
      margin: 100px auto;
      max-width: 600px;
    }

    @media ${o.o} {
      margin: 200px auto;
      max-width: 1200px;
      width: 80%;
    }

    animation: slide-up 0.25s ease;
    display: flex;
    flex-direction: column;
  }

  .site-popup-exit {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: var(--font-size-400);
    position: absolute;
    cursor: pointer;
    z-index: 9999;
    color: #000;
    right: 0;
    top: 0;
    width: 30px;
    height: 30px;
    line-height: 30px;
    background: transparent;
    border: 0;

    &:hover,
    &:focus {
      color: var(--text-primary);
    }
  }

  .site-popup-drawer {
    transform: translateX(100%);
    border-radius: 0;
    display: flex;
    flex-direction: column;
    color: var(--text-primary);

    .site-popup-bg {
      background-color: var(--fill-brand);
    }

    .site-popup-card {
      border-radius: 0;
      overflow-y: auto;
      padding: 0 var(--spacing-32);
      margin: 0 0 0 auto;
      background-color: var(--fill-secondary);
      height: 100%;
      width: 100%;

      @media ${o.o} {
        padding: 0 var(--spacing-48);
      }
    }

    .site-popup-exit {
      transform: translateY(-2px);
      right: var(--spacing-32);
      top: var(--spacing-48);

      @media ${o.o} {
        transform: translate(-5px, -3px);
        right: var(--spacing-48);
        top: 45px;
      }
    }

    .site-popup-card > .container {
      width: 100%;

      > .head {
        display: block;
        padding: 45px 0 80px;

        * {
          display: inline-block;
          font-size: var(--font-size-350);
        }

        .title {
          font-weight: 500;
          margin-right: var(--spacing-24);
        }

        h3,
        p {
          font-family: var(--flag-font-family);
          font-weight: 500;
          margin: 0 var(--spacing-24) 0 0;
        }

        span {
          font-weight: 400;
        }
      }

      > .body {
        padding-bottom: 100px;
      }
    }
  }

  .site-popup-modal.active.animation-out .site-popup-bg,
  .site-popup-drawer.active.animation-out .site-popup-bg,
  .site-popup-modal .site-popup-bg,
  .site-popup-drawer .site-popup-bg {
    background-color: rgba(28, 58, 19, 0.4);
    transition: opacity 0.2s ease;
    animation-delay: 0.5s;
    opacity: 0;
    backdrop-filter: blur(5px);
  }

  .site-popup-modal.active.animation-out .site-popup-bg,
  .site-popup-modal .site-popup-bg {
    transition: opacity 1.5s ease;
    animation-delay: 0s;
  }

  .site-popup-drawer.active .site-popup-bg,
  .site-popup-modal.active .site-popup-bg {
    opacity: 1;
  }

  .site-popup-drawer.active.animation-out .site-popup-card,
  .site-popup-modal.active.animation-out .site-popup-card,
  .site-popup-drawer .site-popup-card {
    transition: transform 0.5s ease;
    transform: translateX(100%);
  }

  .site-popup-drawer.active .site-popup-card {
    transform: translateX(0);
  }

  .site-popup-drawer.active {
    transform: translateX(0);
    height: 100%;
    max-width: 100%;
    overflow-x: hidden;
    position: fixed;
  }

  .site-popup-drawer .site-popup-exit {
    display: flex;
    align-items: center;
    justify-content: center;
    transform: scale(1.25);
    text-align: center;
    font-size: var(--font-size-400);
    position: absolute;
    cursor: pointer;
    z-index: 9999;
    color: #000;
    width: 30px;
    height: 30px;
    line-height: 30px;
    right: 30px;
    top: 42px;

    @media ${o.o} {
      right: 45px;
    }

    * {
      stroke: var(--outline-primary);
      fill: var(--fill-brand);
    }
  }

  .site-fixed-nav-bg {
    transition: opacity 0.4s ease-in-out;
    position: fixed;
    height: 100%;
    width: 100%;
    display: block;
    z-index: 1;
    opacity: 0;
    left: 0;
    top: 0;
    background: rgba(28, 58, 19, 0.7);
    backdrop-filter: blur(5px);

    @media ${o.o} {
      display: none;
    }

    &.active {
      opacity: 1;
    }
  }
`;var n=e.i(710760);let l=a.U.div.withConfig({displayName:"site-popup__SitePopupContainer",componentId:"sc-8503ec-0"})`
  ${r}
`;class d extends t.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:t,type:a}=this.props;return(0,i.jsx)(l,{children:(0,i.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,i.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,i.jsxs)("div",{className:"site-popup-card",children:[(0,i.jsx)("div",{className:"container",children:t}),(0,i.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,s.f)(n.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},575706,e=>{e.s(["f",0,e=>{if(void 0!==e){e=e.toLowerCase();let i=['"',"'","\\","(",")","[","]"];for(let t=0;t<i.length;t+=1)e=e.replace(i[t],"");return"-"==(e=e.replace(/\W+/g,"-")).charAt(e.length-1)&&(e=e.replace(/-+\z/,"")),"-"==e.charAt(0)&&(e=e.replace(/\A-+/,"")),e}}])},216586,e=>{e.s(["f",0,(e,i=!1)=>{i||window.scrollTo(0,0);let t=document.querySelector("header"),a=t&&t.querySelector(".item.active");t&&t.classList.remove("active"),a&&a.classList.remove("active");let s=document.querySelector("html"),o=s&&[...s.classList];if(o&&o.length){let e=o.find(e=>e.includes("page"));s.classList.remove(e)}s.removeAttribute("page-type"),e.page_type&&s.setAttribute("page-type",e.page_type),e.page_class&&s.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])},131869,e=>{e.s(["f",0,()=>{let e=document.querySelector("html"),i=document.querySelector(".site-fixed-nav-bg");if(i)i.classList.remove("active"),setTimeout(()=>{i.remove(),e.classList.remove("overflow-hidden")},500);else{let i=document.createElement("div");i.classList.add("site-fixed-nav-bg"),document.querySelector("body").appendChild(i),e.classList.add("overflow-hidden"),i.classList.add("active")}}])},863361,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(386084),s=e.i(133577),o=e.i(573099),r=e.i(875670),n=e.i(958678),l=e.i(675466),d=e.i(689292),p=e.i(682128),c=e.i(527638),m=e.i(760814),u=e.i(202138),h=e.i(124590),g=e.i(681174),f=e.i(803629),x=e.i(489422),v=e.i(216586),b=e.i(341949);let y=m.Q`
  ${u.V}
  ${u.h}

  &.with-scrolled header {
    opacity: 0;
    @media ${b.o} {
      opacity: 1;
    }
  }
`,w={page_type:"default",page_class:"page-new-sustainability",page_name:r.default.page_name,page_title:r.default.page_title,page_description:r.default.page_desc},j=()=>(0,i.jsxs)(n.default,{children:[(0,i.jsx)("title",{children:`${o.default.brand} • ${w.page_title}`}),(0,i.jsx)("meta",{name:"description",content:w.page_description}),(0,i.jsx)("link",{rel:"canonical",href:"/sustainability"})]}),_=(0,t.memo)(()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:"Sustainability"}),(0,i.jsx)("span",{children:"Biodegradable Algae Paper"})]}),(0,i.jsx)("div",{className:"body",children:(0,i.jsx)("div",{className:"blurb",children:(0,i.jsx)("p",{children:s.default.lg})})})]})),N=(0,t.memo)(()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:"Sustainability"}),(0,i.jsx)("span",{children:"Biodegradable Paper Foam"})]}),(0,i.jsx)("div",{className:"body",children:(0,i.jsx)("div",{className:"blurb",children:(0,i.jsx)("p",{children:s.default.lg})})})]})),S=(0,t.memo)(()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:"Sustainability"}),(0,i.jsx)("span",{children:"Biofilm Refill Protection Pouch"})]}),(0,i.jsx)("div",{className:"body",children:(0,i.jsx)("div",{className:"blurb",children:(0,i.jsx)("p",{children:s.default.lg})})})]})),C=(0,t.memo)(()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:"Sustainability"}),(0,i.jsx)("span",{children:"Dissolvable Corn-Based Barrier Foam"})]}),(0,i.jsx)("div",{className:"body",children:(0,i.jsx)("div",{className:"blurb",children:(0,i.jsx)("p",{children:s.default.lg})})})]})),k=e=>{let{stickyMargin:t,handleFilterBy:s,handleFilterList:o,filter:n,isScreenLarge:l,pageContent:p}=e;return(0,i.jsxs)(a.f,{className:"site-aside","data-sticky-for":1024,"data-margin-top":t,children:[(0,i.jsx)("div",{className:"head",children:(0,i.jsx)("div",{className:"title",children:(0,i.jsx)("h1",{children:r.default.page_title})})}),(0,i.jsxs)("div",{className:"body",children:[(0,i.jsx)(d.f,{overlay:!0,title:r.default.page_title,activeFilter:n,handleFilter:s,list:o(p)}),!l&&(0,i.jsx)("div",{className:"filter-mobile",children:(0,i.jsx)(d.f,{title:r.default.page_title,activeFilter:n,handleFilter:s,list:o(p)})})]})]})},L=e=>{let{data:t,onVisible:a}=e;return(0,i.jsx)("div",{className:"hero-section",children:(0,i.jsx)(l.U,{location:"Sustainability",data:{heroSection:t},onVisible:a})})};e.s(["__N_SSG",0,!0,"default",0,e=>{let{pageContent:a,page_title:s}=e,[o,r]=(0,t.useState)({stickyMargin:0,sticky:null,isScreenLargeBoolean:!1}),n=()=>{0===window.scrollY?document.querySelector("html").classList.add("with-header-contrast"):document.querySelector("html").classList.remove("with-header-contrast")},d=()=>{r({...o,isScreenLargeBoolean:(0,h.f)()})},m=e=>((0,g.f)({data:e})||[]).reduce((e,i)=>(0,f.f)(i).split(" ").indexOf("with-anchor")>-1?[...e,i.fields.title]:[...e],[]),u=({title:e})=>{r({...o,filter:e})};(0,t.useEffect)(()=>{(0,v.f)(w),document.querySelector("html").classList.add("with-header-contrast"),window.addEventListener("resize",d),window.addEventListener("scroll",n);let e=document.querySelector("header"),i=new c.default(".site-aside"),t=e.offsetHeight+40;return r({...o,sticky:i,stickyMargin:t,isScreenLargeBoolean:(0,h.f)(),filter:m(a)[0]}),()=>{window.removeEventListener("scroll",n),window.removeEventListener("resize",d),document.querySelector("html").classList.remove("with-header-contrast")}},[]);let{stickyMargin:b,filter:$,isScreenLargeBoolean:q}=o,z=a?.heroSection;return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(y,{}),(0,i.jsx)(j,{}),(0,i.jsxs)(i.Fragment,{children:[z&&(0,i.jsx)(L,{data:z,onVisible:u}),(0,i.jsx)("div",{className:"container",children:(0,i.jsxs)("div",{className:"sections-list","data-sticky-container":!0,children:[(0,i.jsx)(k,{title:s||"",filter:$,pageContent:a,stickyMargin:b,isScreenLarge:q,handleFilterBy:(e,i)=>{r({...o,filter:e});let t=document.querySelector(".site-content").querySelector(`[data-title="${e}"]`);(0,x.f)({target:t,scr:{sm:90,lg:50},behavior:i})},handleFilterList:m}),(0,i.jsx)(l.U,{location:"Sustainability",data:a,onVisible:u})]})})]}),(0,i.jsx)(p.f,{type:"drawer",id:"modal-algae-paper",children:(0,i.jsx)(_,{})}),(0,i.jsx)(p.f,{type:"drawer",id:"modal-paper-foam",children:(0,i.jsx)(N,{})}),(0,i.jsx)(p.f,{type:"drawer",id:"modal-protection-pouch",children:(0,i.jsx)(S,{})}),(0,i.jsx)(p.f,{type:"drawer",id:"modal-barrier-foam",children:(0,i.jsx)(C,{})})]})}])}],384257,(e,i,t)=>{let a="/sustainability";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(863361)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([a])})},133577,(e,i,t)=>{i.exports={lg:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque congue elit sit amet turpis dictum fermentum. Vivamus velit quam, consequat vitae erat ac, suscipit hendrerit augue. Sed feugiat, erat at malesuada vehicula, purus risus blandit leo, vitae euismod massa orci ac orci. Aliquam dignissim hendrerit tortor, id maximus nisl scelerisque ac. Fusce vel vehicula quam, eu commodo urna. In et iaculis nisi. Vestibulum gravida faucibus felis, eu consectetur nulla vehicula at. Nam eu risus et leo dictum aliquam nec at diam. Nunc pharetra accumsan tincidunt. Cras ultrices leo vitae neque auctor, eget consectetur quam iaculis. "}},875670,(e,i,t)=>{i.exports={page_name:"sustainability",page_desc:"Human and planetary health are the same. Each element of our Sustainable Refill System is designed to protect your Daily Synbiotic, while being gentler on our Earth.",page_title:"Sustainability"}}]);

//# debugId=4ac02fa2-173b-d41b-9491-3338ddb51c48
//# sourceMappingURL=25f5g8dga593f.js.map