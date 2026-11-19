;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="dce28023-a900-9047-c6ce-631f6350be8b")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[319585,114919,842098,547560,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(573099),n=e.i(874286),o=e.i(605990),s=e.i(675466);let r=(0,t.memo)(({data:e})=>{let a=(0,t.useRef)(void 0);return(0,t.useEffect)(()=>{let e=a?.current?.getElementsByTagName("hr");e&&e.length&&(e[0].classList.add("fat"),e[e.length-1].classList.add("fat"))},[]),(0,i.jsx)("div",{ref:a,className:"label",children:(0,i.jsx)("div",{className:"container",children:(0,i.jsx)(s.U,{location:"Label101",data:e})})})}),l=(0,t.memo)(({data:e})=>(0,i.jsx)("section",{className:"help",children:e&&(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)("div",{className:"title",children:n.default.additional_info}),e.map((e,t)=>{let a=e?.fields?.question,n=e?.fields?.response;return(0,i.jsx)(o.f,{index:t,title:a,content:n},a)})]})})),d=(0,t.memo)(e=>{let{hideHelp:t,classNames:a}=e,n=["label-101"],{labelData:o}=e,{help:s}=o;return a&&(n=n.concat(a)),o&&(0,i.jsx)("div",{className:n.join(" "),children:(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)(r,{data:{section:o.label}}),!t&&s&&(0,i.jsx)(l,{data:s})]})})||(0,i.jsx)("div",{})});var c=e.i(760814),p=e.i(341949),h=e.i(148225);let m=c.Q`
  #modal-label-101 {
    .label-101 {
  .help {
    display: block;
    padding: 100px 0;
    background: var(--fill-secondary);
    > .container {
      ${h.P0}
    }
    > .container > .title {
      display: block;
      font-weight: 300;
      font-size: var(--font-size-1000);
      margin: 0 0 var(--spacing-48) 0;
    }
    .site-accordion {
      border-left: 0;
      border-right: 0;
      border-color: #cad1c3;
    }
    .site-accordion .head {
      @media ${p.g} {
        align-items: flex-start;
      }
      padding: var(--spacing-24) 0;
    }
    .site-accordion .head .title {
      display: flex;
      flex-grow: 1;
      flex-direction: column;
      @media ${p.o} {
        flex-direction: row;
        padding: 0;
      }
      font-weight: 400;
      font-size: var(--font-size-400);
      padding-right: var(--spacing-48);
    }
    .site-accordion .head .title span {
      font-size: var(--font-size-350);
      font-weight: 400;
    }
    .site-accordion .body .container {
      background: transparent;
      border-color: #cad1c3;
      padding-right: 0;
      padding-left: 0;
    }
  }
  .label {
    width: 700px;
    display: block;
    max-width: 100%;
    margin: 0 auto;
    @media ${p.o} {
      margin: 200px auto;
    }
    hr {
      border: 0;
    }
    .main {
      border: 2px solid var(--outline-primary);
      padding: var(--spacing-8);
      hr {
        display: block;
        margin: var(--spacing-8) 0;
        border-top: 1px solid var(--outline-primary);
        &.fat {
          border-width: 5px;
        }
      }
      h2 {
        padding: var(--spacing-8) 0;
        font-size: 34px;
        font-weight: 500;
        @media ${p.I} {
          font-size: var(--font-size-1000);
        }
        @media ${p.o} {
          font-size: var(--font-size-1200);
        }
      }
      h3 {
        ${h.fA}
        font-weight: 500;
        font-size: var(--font-size-400);
        text-align: center;
        padding: var(--spacing-8) 0;
        margin: -10px 0;
        border-top: 1px solid var(--outline-primary);
        border-bottom: 1px solid var(--outline-primary);
      }
      ul {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
      }
      li:first-child {
        max-width: 70%;
      }
      p {
        margin: 0;
        padding: 0;
        font-weight: 300;
        font-size: var(--font-size-350);
        @media ${p.I} {
          font-size: var(--font-size-400);
        }
        * {
          font-size: inherit;
          &:not(b) {
            font-weight: 300;
          }
        }
      }
    }
    .foot {
      margin: var(--spacing-24) 0 0;
      .container > div {
        margin-top: var(--spacing-8)/2;
      }
      .container > div:first-child {
        margin-top: 0;
      }
      .container > div:last-child {
        border: 2px solid var(--outline-primary);
        margin-top: var(--spacing-24);
        padding: var(--spacing-8);
      }
      p {
        margin: 0;
        font-weight: 300;
        font-size: var(--font-size-350);
        @media ${p.I} {
          font-size: var(--font-size-400);
        }

        *:not(b) {
          font-weight: 300;
        }
      }
    }
  }
}
.label-101.wide {
  .label {
    width: 820px;
  }
}

    .label-101 .label {
      margin: 0 auto;
      width: 400px;
      padding-right: 35px;
      .main {
        h2 {
          font-size: 34px;
        }
        p {
          font-size: var(--font-size-350);
        }
      }
      .foot {
        p {
          font-size: var(--font-size-350);
        }
      }
    }
    .label-101 .help {
      padding: 145px 0;
    }
    .label-101 .help > .container > .title {
      font-size: var(--font-size-400);
      font-weight: 500;
    }
  }
`,f=(0,t.memo)(({title:e,hideHelp:t,classNames:n,labelData:o})=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(m,{}),e&&(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("h3",{children:e}),(0,i.jsx)("span",{children:a.default.formulation})]}),(0,i.jsx)(d,{hideHelp:t,classNames:n,labelData:o})]}));e.s(["f",0,f],319585);var g=e.i(38041);let u=()=>(0,i.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 9 21",children:[(0,i.jsx)("title",{children:"Facebook"}),(0,i.jsx)("desc",{children:"Facebook"}),(0,i.jsx)("path",{d:"M5.1 10.5L8.3 10.5 8.8 7.2 5.1 7.2 5.1 5.5C5.1 4.6 5.4 3.8 6.6 3.8L8.9 3.8 8.9 0.4 5.6 0.4C2.8 0.4 2 2.4 2 5.1L2 7.2 0.1 7.2 0.1 10.5 2 10.5 2 20.6 5.1 20.6 5.1 10.5Z"})]}),x=()=>(0,i.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 20 20",children:[(0,i.jsx)("title",{children:"Twitter"}),(0,i.jsx)("desc",{children:"Twitter"}),(0,i.jsx)("path",{d:"M19.551 4.208q-.815 1.202-1.956 2.038 0 .082.02.255t.02.255q0 1.589-.469 3.179t-1.426 3.036-2.272 2.567-3.158 1.793-3.963.672q-3.301 0-6.031-1.773.571.041.937.041 2.751 0 4.911-1.671-1.284-.02-2.292-.784T2.456 11.85q.346.082.754.082.55 0 1.039-.163-1.365-.285-2.262-1.365T1.09 7.918v-.041q.774.408 1.773.448-.795-.53-1.263-1.396t-.469-1.864q0-1.019.509-1.997 1.487 1.854 3.596 2.924T9.81 7.184q-.143-.509-.143-.897 0-1.63 1.161-2.781t2.832-1.151q.815 0 1.569.326t1.284.917q1.345-.265 2.506-.958-.428 1.386-1.732 2.18 1.243-.163 2.262-.611z"})]}),v=()=>(0,i.jsxs)("svg",{width:"16",height:"12",viewBox:"0 0 16 12",fill:"none",children:[(0,i.jsx)("rect",{x:"0.5",y:"0.5",width:"15",height:"11",fill:"var(--fill-secondary)",stroke:"#1C3A13"}),(0,i.jsx)("path",{d:"M1 1L8 8L15 1",stroke:"#1C3A13"})]}),b=()=>(0,i.jsxs)("svg",{width:"15",height:"18",viewBox:"0 0 15 18",fill:"none",children:[(0,i.jsx)("rect",{x:"4.5",y:"0.5",width:"10",height:"13",fill:"var(--fill-secondary)",stroke:"#1C3A13"}),(0,i.jsx)("rect",{x:"0.5",y:"4.5",width:"10",height:"13",fill:"var(--fill-secondary)",stroke:"#1C3A13"})]}),y=c.Q`
#modal-share {
  .site-popup-card {
    max-width: 375px;
    padding: 0 var(--spacing-32);
  }
  .head {
    padding-bottom: 0;
    @include clearfix();
  }
  .head > * {
    float: left;
    line-height: 21px;
  }
  .head > p:first-child {
    ${h.pg}
    max-width: 150px;
  }
  .body {
    margin-top: 168px;
  }
  .blurb {
    ${h.fA}
  }
  ul {
    margin-top: 38px;
    border-bottom: 1px solid var(--outline-neutral);
  }
  li {
    display: block;
    border-top: 1px solid var(--outline-neutral);
  }
  a {
    line-height: 50px;
    cursor: pointer;
  }
  a .icon {
    display: inline-block;
    margin-right: var(--spacing-24);
    font-size: 18px;
    width: 18px;
  }
  a .text {
    ${h.fA}
    display: inline-block;
  }
}
`,w=(0,t.memo)(e=>{let{title:t}=e,a=[{id:"facebook",label:`${g.default.share_on} Facebook`,svg:(0,i.jsx)(u,{})},{id:"twitter",label:`${g.default.share_on} Twitter`,svg:(0,i.jsx)(x,{})},{id:"mail",label:g.default.send_email,svg:(0,i.jsx)(v,{})},{id:"pdf",label:g.default.download_pdf,svg:(0,i.jsx)(b,{})}];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(y,{}),(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("p",{children:t}),(0,i.jsx)("span",{children:g.default.share})]}),(0,i.jsx)("div",{className:"body",children:(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)("p",{className:"blurb",children:g.default.share_with}),(0,i.jsx)("ul",{children:a.map(e=>(0,i.jsx)("li",{children:(0,i.jsxs)("a",{role:"link",tabIndex:0,className:"link","aria-label":`Share via ${e.label}`,onClick:()=>(e=>{let i="http://www.",t=document.querySelector("title")?.text,a=encodeURIComponent(window.location.origin+window.location.pathname);if("facebook"===e&&(i+=`facebook.com/share.php/?u=${a}`,window.open(i,"_blank","width=800,height=600")),"twitter"===e&&(i+=`twitter.com/intent/tweet?url=${a}`,window.open(i,"_blank","width=800,height=600")),"mail"===e){let e=`${g.default.share_email_intro}\r
\r
${decodeURIComponent(a)}`;i=`mailto:?subject=${t}&body=${encodeURIComponent(e)}`,window.location.href=i}"pdf"===e&&window.print()})(e.id),children:[(0,i.jsx)("div",{className:"icon",children:e.svg&&(0,i.jsx)("i",{children:e.svg})}),(0,i.jsx)("div",{className:"text",children:e.label})]})},e.label))})]})})]})});e.s(["f",0,w],114919);var j=e.i(689292),_=e.i(857225),k=e.i(710760),N=e.i(816416),z=e.i(156);let S=c.U.button.withConfig({displayName:"site_share__ShareButton",componentId:"sc-ebb37c77-0"})`
  background: none;
  border: none;
  cursor: pointer;
`,C=(0,t.memo)(()=>(0,i.jsx)("div",{className:_.default["site-share"],children:(0,i.jsxs)(S,{className:_.default.link,onClick:()=>{(0,z.f)("modal-share")},"aria-label":a.default.share,type:"button",children:[(0,i.jsx)("span",{className:"label",children:a.default.share}),(0,i.jsx)("i",{className:_.default.icon,dangerouslySetInnerHTML:(0,N.f)(k.default.arrow_next)})]})}));var $=e.i(164927),I=e.i(386084);e.s(["f",0,e=>{let{title:t,stickyMargin:a,handleFilterBy:n,handleFilterList:o,filter:s,filterTitle:r,isScreenLarge:l,pageContent:d,productName:c}=e;return(0,i.jsxs)(I.f,{className:"site-aside","data-sticky-for":1024,"data-margin-top":a,children:[(0,i.jsxs)("div",{className:"head",children:[(0,i.jsx)("div",{className:"title",children:(0,i.jsx)("h1",{children:$.default.reference})}),(0,i.jsx)("div",{className:"subtitle",children:(0,i.jsx)("h2",{children:c})})]}),(0,i.jsxs)("div",{className:"body",children:[(0,i.jsx)(j.f,{overlay:!0,title:r,activeFilter:s,handleFilter:n,list:o(d)}),!l&&(0,i.jsx)("div",{className:"filter-mobile",children:(0,i.jsx)(j.f,{title:t,activeFilter:s,handleFilter:n,list:o(d)})})]}),(0,i.jsx)("div",{className:"foot",children:(0,i.jsx)(C,{})})]})}],842098);var L=e.i(958678);e.s(["f",0,e=>{let{img:t,desc:a,title:n,urlExtension:o}=e,s=`/reference/${o}`,r=t?.url;return(0,i.jsxs)(L.default,{children:[(0,i.jsx)("title",{children:n}),(0,i.jsx)("meta",{name:"description",content:a}),(0,i.jsx)("link",{rel:"canonical",href:s}),(0,i.jsx)("meta",{property:"og:title",content:n}),(0,i.jsx)("meta",{property:"og:image",content:r}),(0,i.jsx)("meta",{property:"og:image:url",content:r}),(0,i.jsx)("meta",{property:"og:image:width",content:"1200"}),(0,i.jsx)("meta",{property:"og:image:height",content:"630"}),(0,i.jsx)("meta",{property:"og:image:secure_url",content:r}),(0,i.jsx)("meta",{property:"og:image:alt",content:n}),(0,i.jsx)("meta",{property:"og:url",content:s}),(0,i.jsx)("meta",{property:"og:type",content:"website"}),(0,i.jsx)("meta",{property:"og:description",content:a}),(0,i.jsx)("meta",{name:"twitter:card",content:"summary"}),(0,i.jsx)("meta",{name:"twitter:image",content:r})]})}],547560)},689292,181637,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(710760),n=e.i(41158),o=e.i(760814),s=e.i(341949),r=e.i(148225),l=e.i(131869),d=e.i(935703),c=e.i(816416),p=e.i(575706);let h=o.U.div.withConfig({displayName:"site-filter__SiteFilterStyled",componentId:"sc-d715c1d1-0"})`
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
    ${r.iq}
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
    @media ${s.o} {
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
`,m=o.U.div.withConfig({displayName:"site-filter__Head",componentId:"sc-d715c1d1-1"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  height: 50px;

  @media ${s.o} {
    display: none;
  }
`,f=o.U.div.withConfig({displayName:"site-filter__Text",componentId:"sc-d715c1d1-2"})`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 100%;
`,g=o.U.div.withConfig({displayName:"site-filter__Title",componentId:"sc-d715c1d1-3"})`
  font-weight: 500;
  text-transform: capitalize;
  margin-right: var(--spacing-8);
`,u=o.U.div.withConfig({displayName:"site-filter__Tag",componentId:"sc-d715c1d1-4"})`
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

  @media ${s.o} {
    transition: none;
    max-height: none !important;
  }
`,b=o.U.div.withConfig({displayName:"site-filter__List",componentId:"sc-d715c1d1-7"})`
  display: block;
  padding-bottom: 25px;
  @media ${s.o} {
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

  @media ${s.o} {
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
    @media ${s.o} {
      display: block;
    }
  }
  &.active:before {
    display: none;
    font-size: 13px;
    margin-right: var(--spacing-8);
    @media ${s.o} {
      display: inline-block;
    }
  }

  &.sub-item {
    margin-left: 35px;
  }
`,w=(0,o.U)(n.default).withConfig({displayName:"site-filter__LinkStyled",componentId:"sc-d715c1d1-9"})`
  text-decoration: none;
`,j=(0,t.memo)(e=>{let{handleFilter:n,list:o,title:r,stickyMargin:j,overlay:_,isSub:k,activeFilter:N}=e,z=o.length>0,S=(0,t.useRef)(void 0),C=(0,t.useRef)(void 0),$=(0,d.f)(s.l)?"lg":"sm",[I,L]=(0,t.useState)(!1),T=(0,t.useCallback)(()=>{L(!I),"sm"===$&&_&&(0,l.f)()},[I,S]),A=(0,t.useMemo)(()=>({maxHeight:I?`${S?.current?.offsetHeight}px`:0}),[I]),q=(0,t.useMemo)(()=>`site-filter site-filter-${$} ${I?"active":""}`,[$,I]);return z&&(0,i.jsxs)(h,{className:q,"data-no-print":!0,"data-sticky-for":j?1024:null,"data-margin-top":j,children:["sm"===$&&(0,i.jsx)(m,{className:"head",ref:C,onClick:T,children:(0,i.jsxs)(f,{className:"text",children:[(0,i.jsx)(g,{className:"title",children:r}),(0,i.jsx)(u,{className:"tag",children:N}),(0,i.jsx)(x,{className:"icon",dangerouslySetInnerHTML:(0,c.f)(a.default.angle)})]})}),(0,i.jsx)(v,{className:"body",style:A,children:(0,i.jsx)(b,{ref:S,className:"list",children:o.map((e,t)=>{let a=N===e?"active":"",o=k&&k(e)?"sub-item":"";return(0,i.jsx)(w,{href:`#${(0,p.f)(e)}`,tabIndex:0,children:(0,i.jsx)(y,{className:["list-item",a,o].join(" "),onClick:i=>{i.preventDefault(),L(!1),n(e),"sm"===$&&_&&(0,l.f)()},children:(0,i.jsx)("span",{className:"tag",children:e})})},t)})})})]})||(0,i.jsx)("div",{})});e.s(["f",0,j],689292),e.s(["f",0,e=>{let i=0;for(;e;)i+=e.offsetTop,e=e.offsetParent;return i}],181637)},682128,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(760814),n=e.i(816416),o=e.i(341949);let s=a.m`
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
`;var r=e.i(710760);let l=a.U.div.withConfig({displayName:"site-popup__SitePopupContainer",componentId:"sc-8503ec-0"})`
  ${s}
`;class d extends t.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:t,type:a}=this.props;return(0,i.jsx)(l,{children:(0,i.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,i.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,i.jsxs)("div",{className:"site-popup-card",children:[(0,i.jsx)("div",{className:"container",children:t}),(0,i.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,n.f)(r.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},951961,e=>{let i=e=>{let i=typeof e;return null!=e&&("object"===i||"function"===i)},t=(e,a,o)=>Array.isArray(e)?e.map(e=>t(e,a)):i(e)?n(e,(e,i)=>t(e,a,i)):a(e,o),a=Symbol(),n=(e,i)=>Object.keys(e).reduce((t,a)=>(t[a]=i(e[a],a,e),t),{}),o=(e,t,s)=>Array.isArray(e)?e.map(e=>t(o(e,t))).filter(e=>e!==a):i(e)?n(e,(e,i)=>o(e,t,i)):t(e,s);e.s(["W",0,(e,i,a)=>t(e,(e,t)=>"nodeType"===t&&"string"==typeof e&&e===`heading-${i}`?`heading-${a}`:e),"T",0,e=>o(e,e=>{if(e&&e instanceof Object&&e.constructor===Object&&"nodeType"in e){let i=e.nodeType,t=e.content;if("string"==typeof i&&i.startsWith("heading-")&&Array.isArray(t)&&1===t.length){let e=t[0];if("value"in e){let i=e.value;if("string"==typeof i&&0===i.length)return a}}}return e})])},575706,e=>{e.s(["f",0,e=>{if(void 0!==e){e=e.toLowerCase();let i=['"',"'","\\","(",")","[","]"];for(let t=0;t<i.length;t+=1)e=e.replace(i[t],"");return"-"==(e=e.replace(/\W+/g,"-")).charAt(e.length-1)&&(e=e.replace(/-+\z/,"")),"-"==e.charAt(0)&&(e=e.replace(/\A-+/,"")),e}}])},216586,e=>{e.s(["f",0,(e,i=!1)=>{i||window.scrollTo(0,0);let t=document.querySelector("header"),a=t&&t.querySelector(".item.active");t&&t.classList.remove("active"),a&&a.classList.remove("active");let n=document.querySelector("html"),o=n&&[...n.classList];if(o&&o.length){let e=o.find(e=>e.includes("page"));n.classList.remove(e)}n.removeAttribute("page-type"),e.page_type&&n.setAttribute("page-type",e.page_type),e.page_class&&n.classList.add(...e.page_class.split(" "));let s=new CustomEvent("drawer_close");window.dispatchEvent(s)}])},131869,e=>{e.s(["f",0,()=>{let e=document.querySelector("html"),i=document.querySelector(".site-fixed-nav-bg");if(i)i.classList.remove("active"),setTimeout(()=>{i.remove(),e.classList.remove("overflow-hidden")},500);else{let i=document.createElement("div");i.classList.add("site-fixed-nav-bg"),document.querySelector("body").appendChild(i),e.classList.add("overflow-hidden"),i.classList.add("active")}}])},240902,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(675466),n=e.i(682128),o=e.i(319585),s=e.i(114919),r=e.i(527638),l=e.i(842098),d=e.i(547560),c=e.i(723777),p=e.i(573099),h=e.i(951961),m=e.i(312895),f=e.i(760814),g=e.i(202138),u=e.i(681174),x=e.i(803629),v=e.i(124590),b=e.i(489422),y=e.i(216586),w=e.i(156);let j=f.Q`
  ${g.V}
`,_=e=>{let[f,g]=(0,t.useState)({stickyMargin:0,sticky:null,isScreenLarge:!1,filter:""}),{pageContent:_,label101:k}=e,N=(0,h.T)(_),{title:z}=N,S=N.description,C=N.poster.shift(),$=e=>((0,u.f)({data:e})||[]).reduce((e,i)=>(0,x.f)(i).split(" ").indexOf("with-anchor")>-1?[...e,i.fields.title]:[...e],[]),I=(e,i)=>{g({...f,filter:e});let t=document.querySelector(".site-content").querySelector(`[data-title="${e}"]`);(0,b.f)({target:t,scr:{sm:90,lg:50},behavior:i})},L=()=>{g({...f,isScreenLarge:(0,v.f)()})},T=({title:e})=>{g({...f,filter:e})};return(0,t.useEffect)(()=>{if(window.addEventListener("resize",L),N){(0,y.f)(e);let i=document.querySelector("header"),t=new r.default(".site-aside"),a=i.offsetHeight+40;g({...f,sticky:t,stickyMargin:a,isScreenLarge:(0,v.f)(),filter:$(N)[0]}),location.hash.includes("#label-101")&&setTimeout(()=>{I("Formulation","auto"),(0,w.f)("modal-label-101")})}return()=>{f.sticky?.destroy(),window.removeEventListener("resize",L)}},[]),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(j,{}),(0,i.jsx)(d.f,{title:`${z} • ${p.default.brand}`,desc:S,img:C,urlExtension:m.g.PDS08_DAILY_KIDS_PROBIOTIC}),(0,i.jsx)("div",{className:"container",children:(0,i.jsxs)("div",{className:"sections-list","data-sticky-container":!0,children:[(0,i.jsx)(l.f,{title:z,filter:f.filter,filterTitle:"PDS-08® Pediatric Daily Synbiotic",pageContent:N,stickyMargin:f.stickyMargin,isScreenLarge:f.isScreenLarge,handleFilterBy:I,handleFilterList:$,productName:c.default.pediatric_daily}),(0,i.jsx)(a.U,{location:"PDS08 Reference",data:N,onVisible:T,exclude:["foot"]})]})}),(0,i.jsx)(a.U,{location:"PDS08 Reference",data:N,onVisible:T,include:"foot"}),(0,i.jsx)(n.f,{id:"modal-label-101",type:"drawer",children:(0,i.jsx)(o.f,{title:z,hideHelp:!0,classNames:["wide"],labelData:k})}),(0,i.jsx)(n.f,{id:"modal-share",type:"drawer",children:(0,i.jsx)(s.f,{title:z})})]})};e.s(["Page08ReferencePage",0,_,"__N_SSG",0,!0,"default",0,_])}],719148,(e,i,t)=>{let a="/reference/pds-wk";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(240902)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([a])})},723777,(e,i,t)=>{i.exports={approach:"Approach",at_the_three:"At the three-hour mark of incubation, the ViaCap®  capsules were fully dissolved and delivered a maximal release of living probiotics—maintaining the full value of the starting dose (10.57 log vs 10.60 log, or about 100%), indicating viability through the end of the small intestine.",beyond_what:"Beyond what is imperative—that all persons, regardless of sex, race, age, gender identity, or sexual orientation deserve acknowledgement in the field of scientific research—diversity in clinical trials is essential.",diversity_equity:"Diversity, Equity + Inclusion in Clinical Research",diversity_equity_etc:"Diversity, Equity and Inclusion in Clinical Research",ds_01_daily_synbiotic:"DS-01® Daily Synbiotic",ensure_accessibility:"Ensure accessibility considerations for products, treatments, and education.",learn_about:"Learn about SeedLabs",our_commitments:"Our Commitments",page_name:"approach",page_desc:"The microbiome marks an evolution of health. Our platform combines human clinical research, proprietary technology, and innovations in biofermentation, formulation, and testing to develop scientifically-validated probiotics for consumer health.",page_title:"Our Science",pediatric_daily:"PDS-08® Pediatric Daily Synbiotic",recruit_diverse:"Recruit a diverse range of physicians and hospital staff at trial sites to ensure cultural awareness and multilingual resources.",remove_enrollment:"Remove enrollment barriers—geography, transportation costs, multilingual materials and scheduling—through partnerships with tech-enabled trial platforms.",set_diversity:"Set diversity recruitment targets.",shime:"SHIME®",shime_r:"SHIME®",strain_taxonomy:"Strain Taxonomy",utilize_technology:"Utilize technology and social media to recruit remotely when possible and to increase reach of enrollment efforts.",we_commit:"We commit to the inclusion of a broad representation of identities and experiences in all aspects of our clinical research to enrich the biological, ethnocultural, and linguistic diversity of our study population, the applicability of the research findings, and to foster inclusiveness in clinical research and equity in health.",yet_the:"The underrepresentation of minority groups in clinical trials has contributed to egregious gender and racial data gaps and significant systemic disparities in care."}},874286,(e,i,t)=>{i.exports={additional_info:"Additional Info"}},38041,(e,i,t)=>{i.exports={download_pdf:"Download PDF",send_email:"Send Email",share:"Share",share_email_intro:"I read this on Seed.com. I thought you might be interested:",share_on:"Share on",share_with:"Share the DS-01® fact sheet with your healthcare practitioner."}},857225,e=>{e.v({icon:"WO2AtG_icon",link:"WO2AtG_link","site-share":"WO2AtG_site-share"})}]);

//# debugId=dce28023-a900-9047-c6ce-631f6350be8b
//# sourceMappingURL=19_xg2g2-3sla.js.map