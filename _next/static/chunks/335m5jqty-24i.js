;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="9360cebb-8204-76c2-4b97-fe2893e8866c")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[319585,114919,842098,547560,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(573099),o=e.i(874286),n=e.i(605990),s=e.i(675466);let r=(0,i.memo)(({data:e})=>{let a=(0,i.useRef)(void 0);return(0,i.useEffect)(()=>{let e=a?.current?.getElementsByTagName("hr");e&&e.length&&(e[0].classList.add("fat"),e[e.length-1].classList.add("fat"))},[]),(0,t.jsx)("div",{ref:a,className:"label",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsx)(s.U,{location:"Label101",data:e})})})}),l=(0,i.memo)(({data:e})=>(0,t.jsx)("section",{className:"help",children:e&&(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"title",children:o.default.additional_info}),e.map((e,i)=>{let a=e?.fields?.question,o=e?.fields?.response;return(0,t.jsx)(n.f,{index:i,title:a,content:o},a)})]})})),d=(0,i.memo)(e=>{let{hideHelp:i,classNames:a}=e,o=["label-101"],{labelData:n}=e,{help:s}=n;return a&&(o=o.concat(a)),n&&(0,t.jsx)("div",{className:o.join(" "),children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(r,{data:{section:n.label}}),!i&&s&&(0,t.jsx)(l,{data:s})]})})||(0,t.jsx)("div",{})});var p=e.i(760814),c=e.i(341949),h=e.i(148225);let m=p.Q`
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
      @media ${c.g} {
        align-items: flex-start;
      }
      padding: var(--spacing-24) 0;
    }
    .site-accordion .head .title {
      display: flex;
      flex-grow: 1;
      flex-direction: column;
      @media ${c.o} {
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
    @media ${c.o} {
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
        @media ${c.I} {
          font-size: var(--font-size-1000);
        }
        @media ${c.o} {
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
        @media ${c.I} {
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
        @media ${c.I} {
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
`,f=(0,i.memo)(({title:e,hideHelp:i,classNames:o,labelData:n})=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(m,{}),e&&(0,t.jsxs)("div",{className:"head",children:[(0,t.jsx)("h3",{children:e}),(0,t.jsx)("span",{children:a.default.formulation})]}),(0,t.jsx)(d,{hideHelp:i,classNames:o,labelData:n})]}));e.s(["f",0,f],319585);var g=e.i(38041);let x=()=>(0,t.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 9 21",children:[(0,t.jsx)("title",{children:"Facebook"}),(0,t.jsx)("desc",{children:"Facebook"}),(0,t.jsx)("path",{d:"M5.1 10.5L8.3 10.5 8.8 7.2 5.1 7.2 5.1 5.5C5.1 4.6 5.4 3.8 6.6 3.8L8.9 3.8 8.9 0.4 5.6 0.4C2.8 0.4 2 2.4 2 5.1L2 7.2 0.1 7.2 0.1 10.5 2 10.5 2 20.6 5.1 20.6 5.1 10.5Z"})]}),u=()=>(0,t.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 20 20",children:[(0,t.jsx)("title",{children:"Twitter"}),(0,t.jsx)("desc",{children:"Twitter"}),(0,t.jsx)("path",{d:"M19.551 4.208q-.815 1.202-1.956 2.038 0 .082.02.255t.02.255q0 1.589-.469 3.179t-1.426 3.036-2.272 2.567-3.158 1.793-3.963.672q-3.301 0-6.031-1.773.571.041.937.041 2.751 0 4.911-1.671-1.284-.02-2.292-.784T2.456 11.85q.346.082.754.082.55 0 1.039-.163-1.365-.285-2.262-1.365T1.09 7.918v-.041q.774.408 1.773.448-.795-.53-1.263-1.396t-.469-1.864q0-1.019.509-1.997 1.487 1.854 3.596 2.924T9.81 7.184q-.143-.509-.143-.897 0-1.63 1.161-2.781t2.832-1.151q.815 0 1.569.326t1.284.917q1.345-.265 2.506-.958-.428 1.386-1.732 2.18 1.243-.163 2.262-.611z"})]}),v=()=>(0,t.jsxs)("svg",{width:"16",height:"12",viewBox:"0 0 16 12",fill:"none",children:[(0,t.jsx)("rect",{x:"0.5",y:"0.5",width:"15",height:"11",fill:"var(--fill-secondary)",stroke:"#1C3A13"}),(0,t.jsx)("path",{d:"M1 1L8 8L15 1",stroke:"#1C3A13"})]}),b=()=>(0,t.jsxs)("svg",{width:"15",height:"18",viewBox:"0 0 15 18",fill:"none",children:[(0,t.jsx)("rect",{x:"4.5",y:"0.5",width:"10",height:"13",fill:"var(--fill-secondary)",stroke:"#1C3A13"}),(0,t.jsx)("rect",{x:"0.5",y:"4.5",width:"10",height:"13",fill:"var(--fill-secondary)",stroke:"#1C3A13"})]}),y=p.Q`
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
`,w=(0,i.memo)(e=>{let{title:i}=e,a=[{id:"facebook",label:`${g.default.share_on} Facebook`,svg:(0,t.jsx)(x,{})},{id:"twitter",label:`${g.default.share_on} Twitter`,svg:(0,t.jsx)(u,{})},{id:"mail",label:g.default.send_email,svg:(0,t.jsx)(v,{})},{id:"pdf",label:g.default.download_pdf,svg:(0,t.jsx)(b,{})}];return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(y,{}),(0,t.jsxs)("div",{className:"head",children:[(0,t.jsx)("p",{children:i}),(0,t.jsx)("span",{children:g.default.share})]}),(0,t.jsx)("div",{className:"body",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("p",{className:"blurb",children:g.default.share_with}),(0,t.jsx)("ul",{children:a.map(e=>(0,t.jsx)("li",{children:(0,t.jsxs)("a",{role:"link",tabIndex:0,className:"link","aria-label":`Share via ${e.label}`,onClick:()=>(e=>{let t="http://www.",i=document.querySelector("title")?.text,a=encodeURIComponent(window.location.origin+window.location.pathname);if("facebook"===e&&(t+=`facebook.com/share.php/?u=${a}`,window.open(t,"_blank","width=800,height=600")),"twitter"===e&&(t+=`twitter.com/intent/tweet?url=${a}`,window.open(t,"_blank","width=800,height=600")),"mail"===e){let e=`${g.default.share_email_intro}\r
\r
${decodeURIComponent(a)}`;t=`mailto:?subject=${i}&body=${encodeURIComponent(e)}`,window.location.href=t}"pdf"===e&&window.print()})(e.id),children:[(0,t.jsx)("div",{className:"icon",children:e.svg&&(0,t.jsx)("i",{children:e.svg})}),(0,t.jsx)("div",{className:"text",children:e.label})]})},e.label))})]})})]})});e.s(["f",0,w],114919);var j=e.i(689292),_=e.i(857225),k=e.i(710760),N=e.i(816416),z=e.i(156);let $=p.U.button.withConfig({displayName:"site_share__ShareButton",componentId:"sc-ebb37c77-0"})`
  background: none;
  border: none;
  cursor: pointer;
`,S=(0,i.memo)(()=>(0,t.jsx)("div",{className:_.default["site-share"],children:(0,t.jsxs)($,{className:_.default.link,onClick:()=>{(0,z.f)("modal-share")},"aria-label":a.default.share,type:"button",children:[(0,t.jsx)("span",{className:"label",children:a.default.share}),(0,t.jsx)("i",{className:_.default.icon,dangerouslySetInnerHTML:(0,N.f)(k.default.arrow_next)})]})}));var C=e.i(164927),L=e.i(386084);e.s(["f",0,e=>{let{title:i,stickyMargin:a,handleFilterBy:o,handleFilterList:n,filter:s,filterTitle:r,isScreenLarge:l,pageContent:d,productName:p}=e;return(0,t.jsxs)(L.f,{className:"site-aside","data-sticky-for":1024,"data-margin-top":a,children:[(0,t.jsxs)("div",{className:"head",children:[(0,t.jsx)("div",{className:"title",children:(0,t.jsx)("h1",{children:C.default.reference})}),(0,t.jsx)("div",{className:"subtitle",children:(0,t.jsx)("h2",{children:p})})]}),(0,t.jsxs)("div",{className:"body",children:[(0,t.jsx)(j.f,{overlay:!0,title:r,activeFilter:s,handleFilter:o,list:n(d)}),!l&&(0,t.jsx)("div",{className:"filter-mobile",children:(0,t.jsx)(j.f,{title:i,activeFilter:s,handleFilter:o,list:n(d)})})]}),(0,t.jsx)("div",{className:"foot",children:(0,t.jsx)(S,{})})]})}],842098);var I=e.i(958678);e.s(["f",0,e=>{let{img:i,desc:a,title:o,urlExtension:n}=e,s=`/reference/${n}`,r=i?.url;return(0,t.jsxs)(I.default,{children:[(0,t.jsx)("title",{children:o}),(0,t.jsx)("meta",{name:"description",content:a}),(0,t.jsx)("link",{rel:"canonical",href:s}),(0,t.jsx)("meta",{property:"og:title",content:o}),(0,t.jsx)("meta",{property:"og:image",content:r}),(0,t.jsx)("meta",{property:"og:image:url",content:r}),(0,t.jsx)("meta",{property:"og:image:width",content:"1200"}),(0,t.jsx)("meta",{property:"og:image:height",content:"630"}),(0,t.jsx)("meta",{property:"og:image:secure_url",content:r}),(0,t.jsx)("meta",{property:"og:image:alt",content:o}),(0,t.jsx)("meta",{property:"og:url",content:s}),(0,t.jsx)("meta",{property:"og:type",content:"website"}),(0,t.jsx)("meta",{property:"og:description",content:a}),(0,t.jsx)("meta",{name:"twitter:card",content:"summary"}),(0,t.jsx)("meta",{name:"twitter:image",content:r})]})}],547560)},689292,181637,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(710760),o=e.i(41158),n=e.i(760814),s=e.i(341949),r=e.i(148225),l=e.i(131869),d=e.i(935703),p=e.i(816416),c=e.i(575706);let h=n.U.div.withConfig({displayName:"site-filter__SiteFilterStyled",componentId:"sc-d715c1d1-0"})`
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
`,m=n.U.div.withConfig({displayName:"site-filter__Head",componentId:"sc-d715c1d1-1"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  height: 50px;

  @media ${s.o} {
    display: none;
  }
`,f=n.U.div.withConfig({displayName:"site-filter__Text",componentId:"sc-d715c1d1-2"})`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 100%;
`,g=n.U.div.withConfig({displayName:"site-filter__Title",componentId:"sc-d715c1d1-3"})`
  font-weight: 500;
  text-transform: capitalize;
  margin-right: var(--spacing-8);
`,x=n.U.div.withConfig({displayName:"site-filter__Tag",componentId:"sc-d715c1d1-4"})`
  text-overflow: ellipsis;
  overflow: ellipsis;
  white-space: nowrap;
  width: 200px;
`,u=n.U.div.withConfig({displayName:"site-filter__HeadIcon",componentId:"sc-d715c1d1-5"})`
  height: 19px;
  width: 20px;
  overflow: hidden;
  margin-left: auto;
  transform: scale(1.25) rotate(180deg) translateX(7px);

  svg {
    transition: all 0.25s ease;
  }
`,v=n.U.div.withConfig({displayName:"site-filter__Body",componentId:"sc-d715c1d1-6"})`
  transition: all 0.5s ease;
  overflow: hidden;
  width: 100%;

  @media ${s.o} {
    transition: none;
    max-height: none !important;
  }
`,b=n.U.div.withConfig({displayName:"site-filter__List",componentId:"sc-d715c1d1-7"})`
  display: block;
  padding-bottom: 25px;
  @media ${s.o} {
    padding-bottom: 0;
  }
`,y=n.U.div.withConfig({displayName:"site-filter__ListItem",componentId:"sc-d715c1d1-8"})`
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
`,w=(0,n.U)(o.default).withConfig({displayName:"site-filter__LinkStyled",componentId:"sc-d715c1d1-9"})`
  text-decoration: none;
`,j=(0,i.memo)(e=>{let{handleFilter:o,list:n,title:r,stickyMargin:j,overlay:_,isSub:k,activeFilter:N}=e,z=n.length>0,$=(0,i.useRef)(void 0),S=(0,i.useRef)(void 0),C=(0,d.f)(s.l)?"lg":"sm",[L,I]=(0,i.useState)(!1),T=(0,i.useCallback)(()=>{I(!L),"sm"===C&&_&&(0,l.f)()},[L,$]),A=(0,i.useMemo)(()=>({maxHeight:L?`${$?.current?.offsetHeight}px`:0}),[L]),q=(0,i.useMemo)(()=>`site-filter site-filter-${C} ${L?"active":""}`,[C,L]);return z&&(0,t.jsxs)(h,{className:q,"data-no-print":!0,"data-sticky-for":j?1024:null,"data-margin-top":j,children:["sm"===C&&(0,t.jsx)(m,{className:"head",ref:S,onClick:T,children:(0,t.jsxs)(f,{className:"text",children:[(0,t.jsx)(g,{className:"title",children:r}),(0,t.jsx)(x,{className:"tag",children:N}),(0,t.jsx)(u,{className:"icon",dangerouslySetInnerHTML:(0,p.f)(a.default.angle)})]})}),(0,t.jsx)(v,{className:"body",style:A,children:(0,t.jsx)(b,{ref:$,className:"list",children:n.map((e,i)=>{let a=N===e?"active":"",n=k&&k(e)?"sub-item":"";return(0,t.jsx)(w,{href:`#${(0,c.f)(e)}`,tabIndex:0,children:(0,t.jsx)(y,{className:["list-item",a,n].join(" "),onClick:t=>{t.preventDefault(),I(!1),o(e),"sm"===C&&_&&(0,l.f)()},children:(0,t.jsx)("span",{className:"tag",children:e})})},i)})})})]})||(0,t.jsx)("div",{})});e.s(["f",0,j],689292),e.s(["f",0,e=>{let t=0;for(;e;)t+=e.offsetTop,e=e.offsetParent;return t}],181637)},682128,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(760814),o=e.i(816416),n=e.i(341949);let s=a.m`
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

    @media ${n.I} {
      border-radius: 0.5; //possibly broken
      margin: 100px auto;
      max-width: 600px;
    }

    @media ${n.o} {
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

      @media ${n.o} {
        padding: 0 var(--spacing-48);
      }
    }

    .site-popup-exit {
      transform: translateY(-2px);
      right: var(--spacing-32);
      top: var(--spacing-48);

      @media ${n.o} {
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

    @media ${n.o} {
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

    @media ${n.o} {
      display: none;
    }

    &.active {
      opacity: 1;
    }
  }
`;var r=e.i(710760);let l=a.U.div.withConfig({displayName:"site-popup__SitePopupContainer",componentId:"sc-8503ec-0"})`
  ${s}
`;class d extends i.Component{constructor(e){super(e),this.handleCloseModal=this.handleCloseModal.bind(this)}handleCloseModal(){let e=new CustomEvent("popup_close",{detail:this.props.id});window.dispatchEvent(e)}render(){let{id:e,children:i,type:a}=this.props;return(0,t.jsx)(l,{children:(0,t.jsxs)("div",{id:e,"data-no-print":!0,className:`site-popup${{drawer:" site-popup-drawer",modal:" site-popup-modal"}[a]}`,children:[(0,t.jsx)("div",{onClick:this.handleCloseModal,className:"site-popup-bg"}),(0,t.jsxs)("div",{className:"site-popup-card",children:[(0,t.jsx)("div",{className:"container",children:i}),(0,t.jsx)("button",{onClick:this.handleCloseModal,className:"site-popup-exit","aria-label":"Close popup",dangerouslySetInnerHTML:(0,o.f)(r.default.cross),type:"button"})]})]})})}}e.s(["f",0,d],682128)},951961,e=>{let t=e=>{let t=typeof e;return null!=e&&("object"===t||"function"===t)},i=(e,a,n)=>Array.isArray(e)?e.map(e=>i(e,a)):t(e)?o(e,(e,t)=>i(e,a,t)):a(e,n),a=Symbol(),o=(e,t)=>Object.keys(e).reduce((i,a)=>(i[a]=t(e[a],a,e),i),{}),n=(e,i,s)=>Array.isArray(e)?e.map(e=>i(n(e,i))).filter(e=>e!==a):t(e)?o(e,(e,t)=>n(e,i,t)):i(e,s);e.s(["W",0,(e,t,a)=>i(e,(e,i)=>"nodeType"===i&&"string"==typeof e&&e===`heading-${t}`?`heading-${a}`:e),"T",0,e=>n(e,e=>{if(e&&e instanceof Object&&e.constructor===Object&&"nodeType"in e){let t=e.nodeType,i=e.content;if("string"==typeof t&&t.startsWith("heading-")&&Array.isArray(i)&&1===i.length){let e=i[0];if("value"in e){let t=e.value;if("string"==typeof t&&0===t.length)return a}}}return e})])},575706,e=>{e.s(["f",0,e=>{if(void 0!==e){e=e.toLowerCase();let t=['"',"'","\\","(",")","[","]"];for(let i=0;i<t.length;i+=1)e=e.replace(t[i],"");return"-"==(e=e.replace(/\W+/g,"-")).charAt(e.length-1)&&(e=e.replace(/-+\z/,"")),"-"==e.charAt(0)&&(e=e.replace(/\A-+/,"")),e}}])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),a=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),a&&a.classList.remove("active");let o=document.querySelector("html"),n=o&&[...o.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));o.classList.remove(e)}o.removeAttribute("page-type"),e.page_type&&o.setAttribute("page-type",e.page_type),e.page_class&&o.classList.add(...e.page_class.split(" "));let s=new CustomEvent("drawer_close");window.dispatchEvent(s)}])},131869,e=>{e.s(["f",0,()=>{let e=document.querySelector("html"),t=document.querySelector(".site-fixed-nav-bg");if(t)t.classList.remove("active"),setTimeout(()=>{t.remove(),e.classList.remove("overflow-hidden")},500);else{let t=document.createElement("div");t.classList.add("site-fixed-nav-bg"),document.querySelector("body").appendChild(t),e.classList.add("overflow-hidden"),t.classList.add("active")}}])},174267,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(675466),o=e.i(682128),n=e.i(319585),s=e.i(114919),r=e.i(527638),l=e.i(842098),d=e.i(547560),p=e.i(573099),c=e.i(738221),h=e.i(951961),m=e.i(312895),f=e.i(760814),g=e.i(202138),x=e.i(681174),u=e.i(803629),v=e.i(489422),b=e.i(124590),y=e.i(156),w=e.i(216586);let j=f.Q`
  ${g.V}
`,_=e=>{let[f,g]=(0,i.useState)({stickyMargin:0,sticky:null,isScreenLarge:!1,filter:""}),{pageContent:_,label101:k}=e,N=(0,h.T)(_),{title:z}=N,$=N.description,S=N.poster.shift(),C=e=>((0,x.f)({data:e})||[]).reduce((e,t)=>(0,u.f)(t).split(" ").indexOf("with-anchor")>-1?[...e,t.fields.title]:[...e],[]),L=(e,t)=>{g({...f,filter:e});let i=document.querySelector(".site-content").querySelector(`[data-title="${e}"]`);(0,v.f)({target:i,scr:{sm:90,lg:50},behavior:t})},I=()=>{g({...f,isScreenLarge:(0,b.f)()})},T=({title:e})=>{g({...f,filter:e})};return(0,i.useEffect)(()=>{if(window.addEventListener("resize",I),N){(0,w.f)(e);let t=document.querySelector("header"),i=new r.default(".site-aside"),a=t.offsetHeight+40;g({...f,sticky:i,stickyMargin:a,isScreenLarge:(0,b.f)(),filter:C(N)[0]}),location.hash.includes("#label-101")&&setTimeout(()=>{L("Formulation","auto"),(0,y.f)("modal-label-101")})}return()=>{f.sticky?.destroy(),window.removeEventListener("resize",I)}},[]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(j,{}),(0,t.jsx)(d.f,{title:`${z} • ${p.default.brand}`,desc:$,img:S,urlExtension:m.g.VAGINAL_SYNBIOTIC}),(0,t.jsx)("div",{className:"container",children:(0,t.jsxs)("div",{className:"sections-list","data-sticky-container":!0,children:[(0,t.jsx)(l.f,{title:z,filter:f.filter,filterTitle:"VS-01™ Vaginal Synbiotic",pageContent:N,stickyMargin:f.stickyMargin,isScreenLarge:f.isScreenLarge,handleFilterBy:L,handleFilterList:C,productName:c.default.product_title}),(0,t.jsx)(a.U,{location:"VS01 Reference",data:N,onVisible:T,exclude:["foot"]})]})}),(0,t.jsx)(a.U,{location:"VS01 Reference",data:N,onVisible:T,include:"foot"}),(0,t.jsx)(o.f,{id:"modal-label-101",type:"drawer",children:(0,t.jsx)(n.f,{title:z,labelData:k})}),(0,t.jsx)(o.f,{id:"modal-share",type:"drawer",children:(0,t.jsx)(s.f,{title:z})})]})};e.s(["PageReference",0,_,"__N_SSG",0,!0,"default",0,_])}],22059,(e,t,i)=>{let a="/reference/vs-wk";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(174267)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},874286,(e,t,i)=>{t.exports={additional_info:"Additional Info"}},38041,(e,t,i)=>{t.exports={download_pdf:"Download PDF",send_email:"Send Email",share:"Share",share_email_intro:"I read this on Seed.com. I thought you might be interested:",share_on:"Share on",share_with:"Share the DS-01® fact sheet with your healthcare practitioner."}},738221,(e,t,i)=>{t.exports={page_name:"pdp-vaginal-synbiotic",page_desc:"Proactive vaginal care—finally. VS-01™ Vaginal Synbiotic is a clinically validated suppository that addresses the source, not just the symptoms.",page_title:"VS-01™ Vaginal Health Probiotic for Women - Seed",drawer_subheader:"A Victory for Vaginal Health",drawer_body:"Propelled by the unmet needs in women’s health, we partnered with Dr. Jacques Ravel to transform over two decades of vaginal microbiome sampling and metagenomic research into real world impact.",product_title:"VS-01™ Vaginal Synbiotic"}},857225,e=>{e.v({icon:"WO2AtG_icon",link:"WO2AtG_link","site-share":"WO2AtG_site-share"})}]);

//# debugId=9360cebb-8204-76c2-4b97-fe2893e8866c
//# sourceMappingURL=11cikc6u1tv_6.js.map