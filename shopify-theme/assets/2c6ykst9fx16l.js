;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="f1bae387-a51f-d7dd-3d3e-69fb7552e213")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[689292,181637,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(710760),n=e.i(41158),s=e.i(760814),r=e.i(341949),o=e.i(148225),l=e.i(131869),d=e.i(935703),p=e.i(816416),c=e.i(575706);let m=s.U.div.withConfig({displayName:"site-filter__SiteFilterStyled",componentId:"sc-d715c1d1-0"})`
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
    ${o.iq}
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
`,h=s.U.div.withConfig({displayName:"site-filter__Head",componentId:"sc-d715c1d1-1"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  height: 50px;

  @media ${r.o} {
    display: none;
  }
`,g=s.U.div.withConfig({displayName:"site-filter__Text",componentId:"sc-d715c1d1-2"})`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 100%;
`,f=s.U.div.withConfig({displayName:"site-filter__Title",componentId:"sc-d715c1d1-3"})`
  font-weight: 500;
  text-transform: capitalize;
  margin-right: var(--spacing-8);
`,x=s.U.div.withConfig({displayName:"site-filter__Tag",componentId:"sc-d715c1d1-4"})`
  text-overflow: ellipsis;
  overflow: ellipsis;
  white-space: nowrap;
  width: 200px;
`,u=s.U.div.withConfig({displayName:"site-filter__HeadIcon",componentId:"sc-d715c1d1-5"})`
  height: 19px;
  width: 20px;
  overflow: hidden;
  margin-left: auto;
  transform: scale(1.25) rotate(180deg) translateX(7px);

  svg {
    transition: all 0.25s ease;
  }
`,b=s.U.div.withConfig({displayName:"site-filter__Body",componentId:"sc-d715c1d1-6"})`
  transition: all 0.5s ease;
  overflow: hidden;
  width: 100%;

  @media ${r.o} {
    transition: none;
    max-height: none !important;
  }
`,v=s.U.div.withConfig({displayName:"site-filter__List",componentId:"sc-d715c1d1-7"})`
  display: block;
  padding-bottom: 25px;
  @media ${r.o} {
    padding-bottom: 0;
  }
`,y=s.U.div.withConfig({displayName:"site-filter__ListItem",componentId:"sc-d715c1d1-8"})`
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
`,w=(0,s.U)(n.default).withConfig({displayName:"site-filter__LinkStyled",componentId:"sc-d715c1d1-9"})`
  text-decoration: none;
`,j=(0,t.memo)(e=>{let{handleFilter:n,list:s,title:o,stickyMargin:j,overlay:_,isSub:$,activeFilter:S}=e,I=s.length>0,N=(0,t.useRef)(void 0),z=(0,t.useRef)(void 0),k=(0,d.f)(r.l)?"lg":"sm",[D,L]=(0,t.useState)(!1),C=(0,t.useCallback)(()=>{L(!D),"sm"===k&&_&&(0,l.f)()},[D,N]),T=(0,t.useMemo)(()=>({maxHeight:D?`${N?.current?.offsetHeight}px`:0}),[D]),U=(0,t.useMemo)(()=>`site-filter site-filter-${k} ${D?"active":""}`,[k,D]);return I&&(0,i.jsxs)(m,{className:U,"data-no-print":!0,"data-sticky-for":j?1024:null,"data-margin-top":j,children:["sm"===k&&(0,i.jsx)(h,{className:"head",ref:z,onClick:C,children:(0,i.jsxs)(g,{className:"text",children:[(0,i.jsx)(f,{className:"title",children:o}),(0,i.jsx)(x,{className:"tag",children:S}),(0,i.jsx)(u,{className:"icon",dangerouslySetInnerHTML:(0,p.f)(a.default.angle)})]})}),(0,i.jsx)(b,{className:"body",style:T,children:(0,i.jsx)(v,{ref:N,className:"list",children:s.map((e,t)=>{let a=S===e?"active":"",s=$&&$(e)?"sub-item":"";return(0,i.jsx)(w,{href:`#${(0,c.f)(e)}`,tabIndex:0,children:(0,i.jsx)(y,{className:["list-item",a,s].join(" "),onClick:i=>{i.preventDefault(),L(!1),n(e),"sm"===k&&_&&(0,l.f)()},children:(0,i.jsx)("span",{className:"tag",children:e})})},t)})})})]})||(0,i.jsx)("div",{})});e.s(["f",0,j],689292),e.s(["f",0,e=>{let i=0;for(;e;)i+=e.offsetTop,e=e.offsetParent;return i}],181637)},682128,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(760814),n=e.i(816416),s=e.i(341949);let r=a.m`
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

    @media ${s.I} {
      border-radius: 0.5; //possibly broken
      margin: 100px auto;
      max-width: 600px;
    }

    @media ${s.o} {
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

      @media ${s.o} {
        padding: 0 var(--spacing-48);
      }
    }

    .site-popup-exit {
      transform: translateY(-2px);
      right: var(--spacing-32);
      top: var(--spacing-48);

      @media ${s.o} {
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

    @media ${s.o} {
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

    @media ${s.o} {
      display: none;
    }

    &.active {
      opacity: 1;
    }
  }
`;var o=e.i(710760);let l=a.U.div.withConfig({displayName:"site-popup__SitePopupContainer",componentId:"sc-8503ec-0"})`
  ${r}
`;class d extends t.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:t,type:a}=this.props;return(0,i.jsx)(l,{children:(0,i.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,i.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,i.jsxs)("div",{className:"site-popup-card",children:[(0,i.jsx)("div",{className:"container",children:t}),(0,i.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,n.f)(o.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},665759,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(760814);let n=a.q`
  0% {
    transform: translateX(110%);
  }

  100% {
    transform: translateX(-62%);
  }
`,s=a.U.div.withConfig({displayName:"site_marquee__SiteMarqueeStyled",componentId:"sc-7ccf377d-0"})`
  overflow: hidden;
  display: block;
`,r=a.U.div.withConfig({displayName:"site_marquee__SiteMarqueeContainer",componentId:"sc-7ccf377d-1"})`
  position: relative;
  overflow: visible;
  display: block;
`,o=a.U.div.withConfig({displayName:"site_marquee__SiteMarqueeAnim",componentId:"sc-7ccf377d-2"})`
  transition: all 0.25s ease;
  @media (prefers-reduced-motion: no-preference) {
    animation: ${n} 20s linear infinite;
  }
  transform: translateX(110%);
  position: relative;
  white-space: nowrap;
  line-height: 60px;
`,l=(0,t.memo)(({txt:e,children:t})=>(0,i.jsx)(s,{className:"site-marquee",children:(0,i.jsx)(r,{className:"site-marquee-container",children:(0,i.jsx)(o,{className:"site-marquee-anim",children:e||t})})}));e.s(["f",0,l])},575706,e=>{e.s(["f",0,e=>{if(void 0!==e){e=e.toLowerCase();let i=['"',"'","\\","(",")","[","]"];for(let t=0;t<i.length;t+=1)e=e.replace(i[t],"");return"-"==(e=e.replace(/\W+/g,"-")).charAt(e.length-1)&&(e=e.replace(/-+\z/,"")),"-"==e.charAt(0)&&(e=e.replace(/\A-+/,"")),e}}])},216586,e=>{e.s(["f",0,(e,i=!1)=>{i||window.scrollTo(0,0);let t=document.querySelector("header"),a=t&&t.querySelector(".item.active");t&&t.classList.remove("active"),a&&a.classList.remove("active");let n=document.querySelector("html"),s=n&&[...n.classList];if(s&&s.length){let e=s.find(e=>e.includes("page"));n.classList.remove(e)}n.removeAttribute("page-type"),e.page_type&&n.setAttribute("page-type",e.page_type),e.page_class&&n.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])},131869,e=>{e.s(["f",0,()=>{let e=document.querySelector("html"),i=document.querySelector(".site-fixed-nav-bg");if(i)i.classList.remove("active"),setTimeout(()=>{i.remove(),e.classList.remove("overflow-hidden")},500);else{let i=document.createElement("div");i.classList.add("site-fixed-nav-bg"),document.querySelector("body").appendChild(i),e.classList.add("overflow-hidden"),i.classList.add("active")}}])},219994,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(41158),n=e.i(958678),s=e.i(723777),r=e.i(573099),o=e.i(682128),l=e.i(689292),d=e.i(665759),p=e.i(675466),c=e.i(455468),m=e.i(30107),h=e.i(710760),g=e.i(781971),f=e.i(80897),x=e.i(237310),u=e.i(581056),b=e.i(760814);let v=`${g.f.cloudinary}/fl_sanitize/svg/`,y=b.Q`
#modal-shime {
  .body {
    max-width: 100%;
    width: 650px;
    margin: 0 auto;
    padding: 0 0 200px 0;
    display: block;
  }
  .blurb {
    display: block;
    margin-top: 0;
  }
  .blurb img {
    width: 100%;
  }
  .blurb p {
    display: block;
    margin: var(--spacing-48) 0 0;
  }
  .blurb p:nth-child(3) {
    margin: var(--spacing-24) 0 var(--spacing-48);
  }
  .blurb p:nth-child(5) {
    margin: 100px 0;
  }
  .img-wrap {
    margin-top: 40px;
  }
}
`,w=(0,t.memo)(()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(y,{}),(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:s.default.approach}),(0,i.jsx)("span",{children:s.default.shime_r})]}),(0,i.jsx)("div",{className:"body",children:(0,i.jsxs)("div",{className:"blurb",children:[(0,i.jsx)(f.default,{src:"/c_fill,g_auto,f_auto/approach//image_how_it_works",width:1200,height:677,alt:s.default.shime_r,loader:u.default}),(0,i.jsx)("p",{className:"mb4",children:s.default.at_the_three}),(0,i.jsx)("div",{className:"img-wrap",children:(0,i.jsx)(f.default,{src:`${v}/shime-graph-1.svg`,width:1200,height:677,alt:s.default.shime_r,loader:u.default})}),(0,i.jsx)("div",{className:"img-wrap",children:(0,i.jsx)(f.default,{src:`${v}/shime-graph-3.svg`,width:1200,height:677,alt:s.default.shime_r,loader:u.default})})]})})]})),j=(0,t.memo)(()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:s.default.approach}),(0,i.jsx)("span",{children:s.default.strain_taxonomy})]}),(0,i.jsxs)("div",{className:"legend",children:[(0,i.jsx)("div",{className:"title",children:s.default.ds_01_daily_synbiotic}),(0,i.jsxs)("ul",{className:"list",children:[(0,i.jsxs)("li",{children:[(0,i.jsx)("i",{}),"Genus"]}),(0,i.jsxs)("li",{children:[(0,i.jsx)("i",{}),"Species"]}),(0,i.jsxs)("li",{children:[(0,i.jsx)("i",{}),"Strain"]})]})]}),(0,i.jsx)("div",{className:"taxtable",children:(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)("div",{className:"db dn-ns",children:[[["Bifidobacterium"],["adolescentis","SD-BA5-IT"],["breve","SD-BR3-IT","HRVD521-US"],["infantis","SD-M63-JP"],["lactis","SD-CECT8145-SP","SD-BS5-IT","SD-MB2409-IT","HRVD524-US","SD-150-BE"],["longum","SD-BB536-JP","HRVD90b-US","SD-CECT7347-SP"]],[["Lacticaseibacillus"],["casei","SD-CECT9104-SP","HRVD300-US"],["rhamnosus","HRVD113-US","SD-LR6-IT","SD-GG-BE"]],[["Limosilactobacillus"],["fermentum","SD-LF8-IT"],["reuteri","SD-LRE2-IT","SD-RD830-FR"]],[["Lactiplantibacillus"],["plantarum","SD-LP1-IT","SD-LPLDL-UK"]],[["Ligilactobacillus"],["salivarius","SD-LS1-IT"]],[["Lactobacillus"],["crispatus","SD-LCR01-IT"]]].map((e,t)=>(0,i.jsx)("div",{className:`a a${t}`,children:e.map((e,t)=>(0,i.jsx)("div",{className:`b b${t}`,children:e.map((e,t)=>(0,i.jsx)("div",{className:`c c${t}`,children:(0,i.jsx)("span",{children:e})},`c${t}`))},`b${t}`))},`a${t}`))}),(0,i.jsx)("div",{className:"dn db-ns",children:[[["Bifidobacterium"],["adolescentis","breve","infantis","lactis","longum"],["SD-BA5-IT","SD-BR3-IT","SD-M63-JP","SD-CECT8145-SP","SD-BB536-JP"],["","HRVD521-US","","SD-BS5-IT","HRVD90b-US"],["","","","SD-MB2409-IT","SD-CECT7347-SP"],["","","","HRVD524-US",""],["","","","SD-150-BE",""]],[["Lacticaseibacillus","Limosilactobacillus"],["casei","rhamnosus","fermentum","reuteri"],["SD-CECT9104-SP","HRVD113-US","SD-LF8-IT","SD-LRE2-IT"],["HRVD300-US","SD-LR6-IT","","SD-RD830-FR"],["","SD-GG-BE","",""]],[["Lactiplantibacillus","Ligilactobacillus","Lactobacillus"],["plantarum","salivarius","crispatus"],["SD-LP1-IT","SD-LS1-IT","SD-LCR01-IT"],["SD-LPLDL-UK","","",""]]].map((e,t)=>(0,i.jsx)("div",{className:`a a${t}`,children:e.map((e,t)=>(0,i.jsx)("div",{className:`b b${t}`,children:e.map((e,t)=>(0,i.jsx)("div",{className:`c c${t}`,children:(0,i.jsx)("span",{children:e})},`c${t}`))},`b${t}`))},`a${t}`))})]})})]}));var _=e.i(341949);let $=b.Q`
 #modal-diversity {
  .head {
    padding-bottom: 0;
  }
  .body {
    max-width: 100%;
    width: 650px;
    margin: 0 auto;
    padding: 105px 0 200px 0;
    display: block;
  }
  .title {
    display: block;
    font-size: var(--font-size-1000);
    max-width: 100%;
    width: 515px;
    font-weight: 300;
    @media ${_.I} {
      font-size: var(--font-size-800);
      line-height: var(--font-size-1000);
    }
  }
  .blurb {
    display: block;
    margin: 55px 0 0;
  }
  .blurb p {
    display: block;
    margin-top: var(--spacing-24);
    &:first-child {
      margin-top: 0;
    }
  }
  .list {
    display: block;
    margin-top: var(--spacing-48);
  }
  .list * {
    font-size: var(--font-size-400);
  }
  .list li:first-child {
    font-weight: 400;
  }
  .list li {
    display: block;
    padding: var(--spacing-8) 0;
    border-bottom: 1px dashed rgba(0, 0, 0, 0.2);
  }
}
`,S=(0,t.memo)(()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)($,{}),(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:s.default.approach}),(0,i.jsx)("span",{children:s.default.diversity_equity})]}),(0,i.jsxs)("div",{className:"body",children:[(0,i.jsx)("h3",{className:"title",children:s.default.diversity_equity_etc}),(0,i.jsxs)("div",{className:"blurb",children:[(0,i.jsx)("p",{children:s.default.yet_the}),(0,i.jsx)("p",{children:s.default.beyond_what}),(0,i.jsx)("p",{children:s.default.we_commit})]}),(0,i.jsxs)("ul",{className:"list",children:[(0,i.jsx)("li",{children:(0,i.jsx)("b",{children:s.default.our_commitments})}),(0,i.jsx)("li",{children:s.default.set_diversity}),(0,i.jsx)("li",{children:s.default.remove_enrollment}),(0,i.jsx)("li",{children:s.default.recruit_diverse}),(0,i.jsx)("li",{children:s.default.utilize_technology}),(0,i.jsx)("li",{children:s.default.ensure_accessibility})]})]})]}));var I=e.i(148225),N=e.i(681174),z=e.i(849325),k=e.i(816416),D=e.i(216586),L=e.i(181637),C=e.i(124590),T=e.i(803629);let U=b.Q`
  .site-content {
    * {
      color: var(--text-primary);
    }
  }

  .site-filter-lg {
    display: none;
  }

  .site-filter {
    .body .list-item {
      &.active {
        display: block;
      }
    }
  }

  &.with-scrolled header {
    opacity: 0;
    @media ${_.o} {
      opacity: 1;
    }
  }

  [data-mobile-only] {
    display: none !important;
    @media ${_.g} {
      display: block !important;
    }
  }

  [data-desktop-only] {
    display: block !important;
    @media ${_.g} {
      display: none !important;
    }
  }

  #modal-taxonomy {
  .legend {
    @media ${_.I} {
      align-items: center;
      flex-direction: row;
      justify-content: space-between;
    }
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 0 0 100px 0;
  }
  .legend .title {
    @media ${_.I} {
      font-size: 30px;
    }
    font-size: 30px;
    font-weight: 300;
  }
  .legend .list {
    @media ${_.I} {
      margin: 0;
    }
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: var(--spacing-48) 0 0;
  }
  .legend .list li {
    @media ${_.I} {
      margin: 0 0 0 var(--spacing-48);
    }
    display: flex;
    align-items: center;
    font-size: var(--font-size-350);
    margin: 0 var(--spacing-24) 0 0;
  }
  .legend .list li:before {
    content: '';
    width: 1rem;
    height: 1rem;
    display: inline-block;
    border-radius: 50%;
    transform: scale(0.9);
    margin: 0 var(--spacing-8) 0 0;
  }
  .legend .list li:nth-child(1):before {
    background: var(--fill-brand);
  }
  .legend .list li:nth-child(2):before {
    background: rgba(70,107,34, 0.5);
  }
  .legend .list li:nth-child(3):before {
    background: rgba(70,107,34, 0.25);
  }

  .taxtable {
    display: block;
    margin: 0 -20px;
    padding: 0 0 1px;
  }
  .taxtable .container {
    width: 100%;
  }

  @media ${_.I} {
    .taxtable .a {
      display: block;
      margin-bottom: 4rem;
    }
    .taxtable .a .b {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin-bottom: 1rem;
    }
    .taxtable .a .b .c {
      position: relative;
      padding: 0 var(--spacing-24);
    }
    .taxtable span {
      border-radius: 1.25rem;
      min-height: 2.5rem;
      text-align: center;
      display: block;
      background-color: rgba(70,107,34, 0.25);
      font-weight: 500;
      font-size: 12px;
      color: var(--text-primary);

      line-height: calc(2.5rem - 4px);
      padding-top: 4px;
    }
    .taxtable span:empty {
      opacity: 0;
    }
    .taxtable .a .b0 .c span {
      background: var(--fill-brand);
      font-style: italic;
      color: #fff;
      font-size: 14px;
      line-height: 2.5rem;
      padding-top: 0;
    }
    .taxtable .a .b1 {
      margin-top: var(--spacing-48);
    }
    .taxtable .a .b1 .c span:before {
      content: '';
      position: absolute;
      left: 50%;
      bottom: 100%;
      width: 1px;
      height: var(--spacing-48);
      border-right: 1px dashed rgba(0,0,0, 0.5);
    }
    .taxtable .a .b2 {
      margin-top: var(--spacing-48);
    }
    .taxtable .a .b2 .c span:before {
      content: '';
      position: absolute;
      left: 50%;
      bottom: 100%;
      width: 1px;
      height: var(--spacing-48);
      border-right: 1px dashed rgba(0,0,0, 0.5);
    }
    .taxtable .a .b1 .c span {
      background: rgba(70,107,34, 0.5);
      font-size: 14px;
      font-style: italic;
      line-height: 2.5rem;
      padding-top: 0;
    }
    .taxtable .a0 .c {
      width: 20%;
    }
    .taxtable .a0 .b0 .c {
      width: 100%;
    }
    .taxtable .a1 .c {
      width: 25%;
    }
    .taxtable .a1 .b0 .c {
      width: 50%;
    }
    .taxtable .a2 .c {
      width: calc(100% / 3);
    }
  }
  @media ${_.g} {
    .taxtable .a {
      display: block;
      margin-bottom: 4rem;
    }
    .taxtable .a .b {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin-bottom: var(--spacing-48);
    }
    .taxtable .a .b .c {
      width: 100%;
      position: relative;
      margin: var(--spacing-8) 0 0;
      padding: 0 var(--spacing-24);
    }
    .taxtable .a .b .c span {
      background-color: rgba(70,107,34, 0.25);
      border-radius: 1.25rem;
      line-height: 2.5rem;
      height: 2.5rem;
      text-align: center;
      display: block;
      font-weight: 400;
      font-size: 14px;
      color: var(--text-primary);
      float: right;
      width: 50%;
      position: relative;
    }
    .taxtable .a .b .c span:before {
      content: '';
      width: 2rem;
      position: absolute;
      right: 100%;
      top: 50%;
      border-bottom: 1px dashed rgba(0,0,0, 0.5);
    }
    .taxtable .a .b .c span:after {
      content: '';
      height: 4.25rem;
      position: absolute;
      left: -2rem;
      bottom: 20px;
      border-left: 1px dashed rgba(0,0,0, 0.5);
    }
    .taxtable .a .b .c0 {
      margin: 0;
    }
    .taxtable .a .b .c0 span {
      transform: translateX(-50%);
      background: rgba(70,107,34, 0.5);
      margin: 0 0 0 50%;
    }
    .taxtable .a .b0 .c0 span {
      transform: translate(0, 0);
      background: var(--fill-brand);
      font-style: italic;
      color: #fff;
      width: 100%;
      margin: 0;
    }
    .taxtable .a .b0 .c0 span:before {
      display: none;
    }
    .taxtable .a .b .c1 {
      margin: var(--spacing-48) 0 0;
    }

    .taxtable .a .b1 .c0 span:after {
      height: 4.25rem;
    }
    .taxtable .a0 .b2 .c0 span:after {
      height: 11rem;
    }
    .taxtable .a0 .b3 .c0 span:after {
      height: 14.25rem;
    }
    .taxtable .a0 .b4 .c0 span:after {
      height: 11rem;
    }
    .taxtable .a0 .b5 .c0 span:after {
      height: 24rem;
    }

    .taxtable .a1 .b2 .c0 span:after {
      height: 14.25rem;
    }
    .taxtable .a2 .b2 .c0 span:after {
      height: 11rem;
    }
  }
}
`,q=b.U.div.withConfig({displayName:"approach__SectionsList",componentId:"sc-b8830270-0"})`
  section {
    display: block;
    margin: 100px auto 0;
    background-color: var(--color-primary-white);
    @media ${_.I} {
      margin: 115px auto 0;
    }

    > .container {
      ${I.P0};
      display: flex;
      flex-wrap: wrap;
      > * {
        width: 100%;
      }
    }
    .button-tertiary {
      margin-top: 35px;
      background: transparent;
      border: 0;
      display: flex;
      align-items: center;
      text-decoration: none;
      cursor: pointer;
      i,
      .icon {
        height: 26px;
        width: 26px;
        margin: 0 10px 0 0;
      }
    }
    .w-50 {
      width: 100%;
      max-width: 100%;
      @media ${_.o} {
        width: 50%;
      }
      h3 {
        margin-bottom: 20px;
      }
    }
    .column {
      width: 100%;
      margin-bottom: 50px;
      @media ${_.o} {
        padding: 0 100px 50px;
        width: 50%;
      }
      &:last-of-type {
        padding-bottom: 0;
        margin-bottom: 0;
      }
    }
    .column h3 {
      margin-bottom: 20px;
    }

    div[data-type='poster'] {
      .label {
        margin: var(--spacing-24) 0 0;
        line-height: 1;
        * {
          font-size: var(--font-size-300);
        }
        i {
          font-style: italic;
        }
      }
    }

    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      width: 100%;
      position: relative;
      @media ${_.I} {
        justify-content: center;
      }
      margin: 0 0 var(--spacing-48);
      border-top: 1px solid var(--outline-primary);
      position: relative;
      * {
        font-size: var(--font-size-1000);
        padding: var(--spacing-4) 0 0;
        font-weight: 300;
        margin-top: 0;
        @media ${_.o} {
          line-height: 1.5;
          font-size: var(--font-size-1600);
        }
      }
      .num {
        position: relative;
        @media ${_.I} {
          position: absolute;
          left: 0;
          top: 0;
        }
      }
    }
  }

  .s0 {
    margin: 165px 0 0;
    @media ${_.g} {
      margin-top: var(--font-size-1600);
    }
    .intro > * {
      ${I.fA};
      display: block;
      max-width: 100%;
      width: 760px;
      font-size: var(--font-size-400); // 30px
      font-weight: 400;
      margin: 0 0 90px 0;
      @media ${_.I} {
        margin: 0 0 145px 0;
        font-size: var(--font-size-800);
        font-weight: 300;
        line-height: var(--font-size-1000);
      }
    }
    .title {
      max-width: 100%;
      width: 400px;
      h1 {
        font-size: var(--font-size-400);
        font-weight: 500;
        margin-bottom: 22px;
      }
    }
    [data-type='button'] {
      transform: translateX(-10px);
      display: flex;
      justify-content: flex-start;
      height: 25px;
      margin: var(--spacing-48) 0 0;
      @media ${_.I} {
        margin: 27px 0 0;
        pointer-events: none;
      }
      svg {
        transform: translateY(-3px) rotate(90deg);
      }
      span {
        display: none;
      }
      a {
        display: flex;
        align-items: center;
        cursor: pointer;
      }
    }

    .w-50,
    .button-tertiary {
      max-width: 550px;
    }
  }
  .s1 {
    margin: var(--spacing-48) 0 0;
    > .container {
      display: flex;
      flex-wrap: wrap;
    }
    @media ${_.I} {
      margin: 71px 0 0;
    }
    .w-50,
    .button-tertiary {
      max-width: 550px;
    }
    .button-tertiary {
      margin-top: 35px;
    }
    .column {
      max-width: 550px;
      &:last-of-type {
        margin-bottom: 0;
        @media ${_.o} {
          margin-bottom: 50px;
        }
      }
      &.mt4 {
        margin-top: 70px;
        @media ${_.o} {
          margin-top: 50px;
        }
      }
    }
  }
  .s2 {
    .w-50 {
      max-width: 100%;
    }
  }
  .s3 {
    margin: 95px 0 0;
    @media ${_.I} {
      margin: 135px 0 0;
    }
    .column:nth-last-of-type(-n + 2) {
      border-bottom: none;
    }
    .column {
      @media ${_.o} {
        border-bottom: 1px dotted rgba(28, 58, 19, 0.2);
      }
      &:nth-child(3),
      &:nth-child(5),
      &:nth-child(7) {
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      &:nth-child(6) {
        padding-bottom: 0;
        @media ${_.o} {
          margin-bottom: 0;
        }
      }
    }
    .image-flow-cytometry {
      @media ${_.o} {
        padding-top: 20px;
        padding-bottom: 70px;
      }
      > .container {
        @media ${_.o} {
          transform: scale(1.14);
        }
      }
    }
  }
  .s4 {
    @media ${_.I} {
      margin: 100px 0 0;
    }
    @media screen and (min-width: 30em) {
      .dn-ns {
        display: none;
      }
    }
    .intro * {
      ${I.xT};
      font-size: var(--font-size-600);

      @media ${_.I} {
        font-size: var(--font-size-800);
      }
    }
    .blurb {
      margin-bottom: 0;
      .button-tertiary {
        margin: 30px 0 0;
      }
    }
    .poster {
      margin: 55px -30px 0;

      @media ${_.I} {
        margin: 118px 0 0;
      }
      .container {
        @media ${_.I} {
          width: 100%;
          padding: 0 110px;
        }
        width: 100vw;
        overflow: auto;
      }
      .label {
        margin-top: 40px;
        @media ${_.I} {
          padding: 0 110px;
        }
      }
    }
    .swiper-pagination {
      text-align: center;
      margin-top: 35px;
    }
    .caption {
      margin-top: 20px;
      * {
        font-size: 12px;
      }
    }
    .poster img {
      max-width: none;
      max-height: 273px;
      @media ${_.I} {
        width: 100%;
        max-height: unset;
      }
    }
    .poster .swiper-slide {
      max-height: 273px;
    }
  }
  .s5 {
    margin-top: 170px;
    @media ${_.g} {
      margin-top: 100px;
    }
    .mobile {
      width: 100vw;
      margin: 0 -30px;
    }
    .w-50 {
      width: 100%;
      @media ${_.I} {
        width: calc(50% + 100px);
      }
      &:last-of-type {
        @media ${_.I} {
          width: calc(50% - 100px);
          padding-top: 4rem;
          padding-right: 100px;
        }
        h3 {
          font-size: 26px;
          font-weight: 300;
        }
      }
    }
  }
  .s6 {
    .section-title.w-50 {
      justify-content: flex-start;
      width: 50%;
      border-top: none;
      h2 {
        font-size: 50px;
      }
    }
    .content {
      padding-left: 100px;
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      margin: 0 0 80px 0;
      .col {
        &:last-child {
          @media ${_.I} {
            padding-left: 100px;
          }
        }

        @media ${_.I} {
          width: 50%;
        }
        width: 100%;
      }
      .title {
        font-size: var(--font-size-1000);
        font-weight: 300;
        @media ${_.I} {
          font-size: var(--font-size-1200);
        }
      }
      .blurb {
        @media ${_.I} {
          transform: translateY(10px);
          margin: 0;
        }
        margin: var(--spacing-24) 0 0;
      }
    }
    .grid {
      display: block;
      margin: -30px -25px 0;
      > .container {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        flex-direction: flex-start;
        width: 100%;
        padding: 0 25px;
      }
      .card {
        z-index: 1;
        margin-bottom: var(--spacing-4);

        @media ${_.I} {
          margin: 25px 0;
          width: calc(100% / 3);
          margin-bottom: var(--spacing-24);
        }
        @media ${_.o} {
          margin: 25px 0;
          width: 25%;
        }
        width: 50%;
        .text {
          display: block;
          padding-top: var(--spacing-8);
          @media ${_.I} {
            min-height: 58px;
          }
          * {
            @media ${_.I} {
              font-size: var(--font-size-400);
            }
            font-size: var(--font-size-300);
            font-weight: 400;
          }
        }
        .media {
          background-color: var(--fill-primary);
          position: relative;
          max-height: 385px;
          width: 100%;
          overflow: hidden;
        }
      }
    }
    .grid .card {
      .container {
        padding: 25px;

        @media ${_.I} {
          padding: 0 25px;
          border-right: 1px solid var(--outline-neutral);
        }
        @media ${_.g} {
          padding: 25px 15px;
        }
      }

      &:nth-last-child(2),
      &:last-child {
        .container {
          @media ${_.g} {
            padding-bottom: 0;
          }
        }
      }

      &:last-child {
        .container {
          border-right: none;
        }
      }

      &:nth-child(4n) {
        .container {
          @media ${_.o} {
            border-right: none !important;
          }
        }
      }
      &:nth-child(3n) {
        .container {
          @media ${_.I} {
            border-right: none;
          }
          @media ${_.o} {
            border-right: 1px solid var(--outline-neutral);
          }
        }
      }
    }
  }
  .s7 {
    @media ${_.I} {
      margin-top: 175px;
    }
    @media ${_.o} {
      margin-top: 195px;
    }

    .head {
      position: relative;
      display: block;
      overflow: hidden;
      width: 100%;
      margin: 0 0 var(--spacing-48);
      @media ${_.I} {
        height: 92px;
        margin: 0 0 100px;
      }
      .site-marquee {
        border: none;
        h2 {
          display: inline;
        }
      }
      * {
        ${I.xT};
        font-size: var(--font-size-1000);
        white-space: nowrap;
        @media ${_.I} {
          font-size: var(--font-size-1200);
        }
      }
    }
    .link {
      margin-top: 28px;
    }

    .row:nth-child(2) .col {
      margin: var(--spacing-24) 0 0;
      width: 100%;
      @media ${_.I} {
        margin: 96px 0 0;
        width: 50%;
      }
    }

    .list::-webkit-scrollbar {
      display: none;
    }

    .list {
      margin: 0 -30.5px;
      -ms-overflow-style: none;
      scrollbar-width: none;
      padding: 0;
      display: block;
      height: auto;
      overflow-x: auto;
      white-space: nowrap;
      margin-bottom: 20px;
      @media ${_.I} {
        display: flex;
        justify-content: center;
        align-items: center;
        white-space: normal;
        max-width: 1116px;
        width: 100%;
        margin: 0 auto;
        margin-bottom: 96px;
      }
      a {
        display: inline-block;
        white-space: normal;
        @media ${_.I} {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
      }
      span {
        display: none;
        max-width: 80px;
        text-align: center;
        margin: auto;
        font-weight: 500;
        font-size: var(--font-size-400);
        @media ${_.I} {
          display: inline-block;
          max-width: 100%;
        }
      }
      img {
        margin-bottom: var(--spacing-24);
        height: 125px;
        @media ${_.I} {
          height: auto;
        }
      }
    }
  }
  .s8 {
    margin-top: var(--spacing-48);
    @media ${_.o} {
      margin-top: 100px;
    }
    .container {
      padding: 0;
      max-width: 100%;
      position: relative;
    }
    .text {
      ${I.iq};
      ${I.iq};
      transform: translate(-50%, -50%);
      align-items: flex-start;
      flex-direction: column;
      display: flex;
      position: absolute;
      width: 100%;
      max-width: 1440px;
      left: 50%;
      top: 50%;

      @media ${_.o} {
        align-items: flex-end;
      }

      > div[data-type='button'],
      p {
        width: 220px;
      }

      p {
        @media ${_.I} {
          font-size: var(--font-size-800);
          line-height: 40px;
        }
        font-size: var(--font-size-600);
        line-height: 31.2px;
        font-weight: 300;
        color: var(--text-inverse-primary);
      }

      .button {
        height: 60px;
        border-width: 1px;
        margin-top: var(--spacing-24);
        @media ${_.I} {
          height: 50px;
          max-width: 206px;
        }

        span {
          font-size: var(--font-size-350);
          text-transform: none;
          color: var(--text-inverse-primary);
        }

        &:hover,
        &:focus {
          border-color: var(--outline-light);
          background: var(--fill-primary);
          span {
            color: var(--text-primary);
          }
        }
      }
    }
  }

  [data-vimeo-initialized] {
    display: block;
    width: 100%;
  }
  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background: transparent;
  }
`,R={page_type:"default",page_class:"page-approach",page_name:s.default.page_name,page_title:s.default.page_title,page_description:s.default.page_desc},E=()=>(0,i.jsxs)(n.default,{children:[(0,i.jsx)("title",{children:`${r.default.brand} • ${R.page_title}`}),(0,i.jsx)("meta",{name:"description",content:R.page_description}),(0,i.jsx)("link",{rel:"canonical",href:"/approach"})]}),H=(0,t.memo)(({anchorBy:e,anchor:t,anchorsArray:a})=>(0,i.jsx)(l.f,{overlay:!0,title:s.default.approach,list:a,stickyMargin:!1,activeFilter:t,handleFilter:e})),M=(0,x.f)(({data:e,postList:a},n)=>{let s=(0,N.f)({data:e,include:"Our Scientists"})?.shift(),r=(0,z.f)({data:s,type:"heading"}),o=(0,z.f)({data:s,type:"paragraph"}),l=(0,t.memo)(({data:e})=>{let{title:t,subtitle:a,image:n}=e.fields;return(0,i.jsx)("div",{className:"card",children:(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)("div",{className:"media",children:(0,i.jsx)(f.default,{src:`${g.f.cloudinary}/f_auto,q_auto,c_fill,g_face,w_400,ar_4:6/${n.img}`,width:400,height:600,alt:t||`seed ${t}`,loader:u.default})}),(0,i.jsxs)("div",{className:"text",children:[(0,i.jsx)("h3",{className:"title",children:t}),(0,i.jsx)("div",{className:"subtitle",children:a})]})]})})}),d=(0,t.memo)(({postList:e})=>(0,i.jsx)("section",{className:"grid",children:(0,i.jsx)("div",{className:"container",children:e&&e.length>0&&e.map((e,t)=>(0,i.jsx)(l,{data:e},`card${t}`))})}));return(0,i.jsx)("section",{"data-title":"Scientists",id:"section-scientists",ref:n,className:"s6",children:(0,i.jsxs)("div",{className:"container",children:[(0,i.jsxs)("div",{className:"row head",children:[(0,i.jsx)("div",{className:"col",children:(0,i.jsx)("div",{className:"title",dangerouslySetInnerHTML:(0,k.f)((0,c.documentToHtmlString)(r))})}),(0,i.jsx)("div",{className:"col",children:(0,i.jsx)("div",{className:"blurb",dangerouslySetInnerHTML:(0,k.f)((0,c.documentToHtmlString)(o))})})]}),(0,i.jsx)("div",{className:"row",children:(0,i.jsx)(d,{postList:a})})]})})}),P=(0,x.f)(({data:e},t)=>{let n=(0,N.f)({data:e,include:"Seedlabs"})?.shift(),r=(0,z.f)({data:n,type:"heading"}),o=(0,z.f)({data:n,type:"paragraph"}),l=(0,z.f)({data:n,type:"poster"})||[],p=[];for(let e=0;e<20;e+=1)p=[...p,e];return(0,i.jsxs)("section",{id:"section-seedlabs",ref:t,className:"s7",children:[(0,i.jsx)("div",{className:"head",children:(0,i.jsx)(d.f,{children:p.map((e,t)=>(0,i.jsx)("span",{"aria-hidden":t>0,children:(0,i.jsx)(m.f,{content:r},"v")}))})}),(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)("div",{className:"row",children:(0,i.jsx)("div",{className:"list",children:l.map(e=>(0,i.jsxs)("a",{children:[(0,i.jsx)("div",{className:"media",children:(0,i.jsx)(f.default,{src:e.url,width:223,height:223,alt:e.tags[0]||e.title,loader:u.default})}),(0,i.jsx)("span",{children:e.tags[0]})]},e.url))})}),(0,i.jsxs)("div",{className:"row w-50",children:[(0,i.jsx)(m.f,{content:o}),(0,i.jsxs)(a.default,{href:g.f.seedlabs,prefetch:!1,className:"button-tertiary link",children:[(0,i.jsx)("span",{className:"icon",dangerouslySetInnerHTML:(0,k.f)(h.default.arrow_circle)}),(0,i.jsx)("span",{children:s.default.learn_about})]})]})]})]})});e.s(["__N_SSG",0,!0,"default",0,e=>{let[a,n]=(0,t.useState)({ready:!1,anchor:"Overview",isMobileDevice:!1}),s=({title:e})=>{n({...a,anchor:e})},r=(e,i)=>{if("overview"!==e.toLowerCase()){let t=document.querySelector("header"),a=t?.offsetHeight||0,n=document.querySelector(`[data-title="${e}"]`),s=n?(0,L.f)(n):0,r=(0,C.f)()?s-a-90:s-a+16;window.scrollTo({top:r,left:0,behavior:i||"smooth"})}else window.scrollTo({top:0,left:0,behavior:"smooth"})},l=e=>{let i=e?.detail?.reqURL;(window.location.hash.includes("our-scientists")||i&&i.includes("our-scientists"))&&setTimeout(()=>{r("Scientists","auto")},0)};(0,t.useEffect)(()=>((0,D.f)(R),n({...a,ready:!0,isMobileDevice:window.innerWidth<480}),l(),window.addEventListener("link_hash",l),()=>{window.removeEventListener("link_hash",l)}),[]);let{approach:d}=e,c=d&&d.scientistList,m=d?.section?.reduce((e,i)=>(0,T.f)(i).includes("with-anchor")?[...e,i.fields.title]:e,[])||[];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(U,{}),(0,i.jsx)(E,{}),(0,i.jsxs)(q,{children:[(0,i.jsx)(p.U,{data:d,onVisible:s,location:"Approach",exclude:["foot","Our Scientists","Seedlabs","Footer-banner"]}),(0,i.jsx)(M,{data:d,postList:c,onVisible:s}),(0,i.jsx)(P,{data:d,onVisible:s}),(0,i.jsx)(p.U,{data:d,onVisible:s,location:"Approach",include:"Footer-banner"})]}),(0,i.jsx)(H,{anchorBy:r,anchor:a.anchor,anchorsArray:m}),(0,i.jsx)(o.f,{id:"modal-shime",type:"drawer",children:(0,i.jsx)(w,{})}),(0,i.jsx)(o.f,{id:"modal-taxonomy",type:"drawer",children:(0,i.jsx)(j,{})}),(0,i.jsx)(o.f,{id:"modal-diversity",type:"drawer",children:(0,i.jsx)(S,{})})]})}],219994)}],892642,(e,i,t)=>{let a="/approach";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(219994)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([a])})},723777,(e,i,t)=>{i.exports={approach:"Approach",at_the_three:"At the three-hour mark of incubation, the ViaCap®  capsules were fully dissolved and delivered a maximal release of living probiotics—maintaining the full value of the starting dose (10.57 log vs 10.60 log, or about 100%), indicating viability through the end of the small intestine.",beyond_what:"Beyond what is imperative—that all persons, regardless of sex, race, age, gender identity, or sexual orientation deserve acknowledgement in the field of scientific research—diversity in clinical trials is essential.",diversity_equity:"Diversity, Equity + Inclusion in Clinical Research",diversity_equity_etc:"Diversity, Equity and Inclusion in Clinical Research",ds_01_daily_synbiotic:"DS-01® Daily Synbiotic",ensure_accessibility:"Ensure accessibility considerations for products, treatments, and education.",learn_about:"Learn about SeedLabs",our_commitments:"Our Commitments",page_name:"approach",page_desc:"The microbiome marks an evolution of health. Our platform combines human clinical research, proprietary technology, and innovations in biofermentation, formulation, and testing to develop scientifically-validated probiotics for consumer health.",page_title:"Our Science",pediatric_daily:"PDS-08® Pediatric Daily Synbiotic",recruit_diverse:"Recruit a diverse range of physicians and hospital staff at trial sites to ensure cultural awareness and multilingual resources.",remove_enrollment:"Remove enrollment barriers—geography, transportation costs, multilingual materials and scheduling—through partnerships with tech-enabled trial platforms.",set_diversity:"Set diversity recruitment targets.",shime:"SHIME®",shime_r:"SHIME®",strain_taxonomy:"Strain Taxonomy",utilize_technology:"Utilize technology and social media to recruit remotely when possible and to increase reach of enrollment efforts.",we_commit:"We commit to the inclusion of a broad representation of identities and experiences in all aspects of our clinical research to enrich the biological, ethnocultural, and linguistic diversity of our study population, the applicability of the research findings, and to foster inclusiveness in clinical research and equity in health.",yet_the:"The underrepresentation of minority groups in clinical trials has contributed to egregious gender and racial data gaps and significant systemic disparities in care."}}]);

//# debugId=f1bae387-a51f-d7dd-3d3e-69fb7552e213
//# sourceMappingURL=2aw07i47of2jt.js.map