;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="010b9356-999e-31c3-a555-02b46d9b6275")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[575706,e=>{e.s(["f",0,e=>{if(void 0!==e){e=e.toLowerCase();let t=['"',"'","\\","(",")","[","]"];for(let i=0;i<t.length;i+=1)e=e.replace(t[i],"");return"-"==(e=e.replace(/\W+/g,"-")).charAt(e.length-1)&&(e=e.replace(/-+\z/,"")),"-"==e.charAt(0)&&(e=e.replace(/\A-+/,"")),e}}])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),a=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),a&&a.classList.remove("active");let n=document.querySelector("html"),o=n&&[...n.classList];if(o&&o.length){let e=o.find(e=>e.includes("page"));n.classList.remove(e)}n.removeAttribute("page-type"),e.page_type&&n.setAttribute("page-type",e.page_type),e.page_class&&n.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])},384700,e=>{var t=e.i(391398),i=e.i(191788),a=e.i(455468),n=e.i(958678),o=e.i(80897),r=e.i(747210),s=e.i(573099),l=e.i(675466),d=e.i(30107),p=e.i(581056),c=e.i(760814),h=e.i(341949),m=e.i(148225),g=e.i(681174),f=e.i(849325),x=e.i(575706),u=e.i(816416),v=e.i(216586);let b=c.Q`
  .site-content {
    > .container {
      padding-top: 35px;
      @media ${h.o} {
        padding-top: 165px;
      }
      .swiper-wrapper {
        height: 100% !important;
      }
    }

    * {
      color: var(--text-primary);
    }

    .hero {
      display: block;
    }
    .hero > .container {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
    }
    .hero .row {
      display: flex;
      flex-direction: column;
      @media ${h.o} {
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-start;
      }
      width: 100%;
    }
    .hero .title {
      width: 100%;
      margin-bottom: 50px;
      @media ${h.o} {
        width: 25%;
        margin-bottom: 0;
        font-size: var(--font-size-1200);
      }
    }
    .hero .subtext {
      @media ${h.o} {
        display: none;
      }
    }
    .hero .title h1 {
      font-size: 26px;
      @media ${h.o} {
        font-size: var(--font-size-1000);
      }
      @media ${h.i} {
        font-size: var(--font-size-1200);
      }
    }
    .hero .intro {
      display: flex;
      flex-grow: 1;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      width: 100%;
      margin-bottom: 40px;
      @media ${h.o} {
        width: 75%;
        margin-bottom: 0;
      }
    }
    .hero .intro p {
      ${m.xT}
      width: 100%;
      font-size: var(--font-size-400);
      font-weight: 400;
      line-height: 24px;
      @media ${h.o} {
        max-width: 800px;
        font-size: var(--font-size-800);
        line-height: 40px;
        font-weight: 300;
      }
    }
    .hero .intro p:empty {
      display: none;
    }
    .hero .intro p:not(:first-child) {
      margin-top: var(--spacing-24);
    }
    .hero .intro p:last-child {
      display: block;
    }
    .hero .navi {
      ${m.GK}
      margin: 20px -30px 0;
      padding: 0 var(--spacing-32);
      display: block;
      height: auto;
      overflow-x: auto;
      white-space: nowrap;

      @media ${h.o} {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 100px 0 0;
        width: 100%;
        white-space: normal;
      }
    }
    .hero .navi li {
      display: inline-block;
      width: 30.25%;
      @media ${h.I} {
        width: 23.25%;
      }
      @media ${h.o} {
        width: auto;
      }
    }
    .hero .navi a {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      white-space: normal;
    }
    .hero .navi a span {
      font-size: 13px;
      padding: 0 var(--spacing-8);
      text-align: center;
      font-weight: 500;
      max-width: 80px;
      margin: auto;
      margin-top: 20px;
      @media ${h.o} {
        font-size: var(--font-size-400);
        max-width: 100%;
      }
    }
    .hero .navi img {
      margin-bottom: var(--spacing-24);
      width: 100%;
      @media ${h.o} {
        width: 175px;
      }
      @media ${h.i} {
        width: 223px;
      }
    }

    .head > .title {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      flex-wrap: wrap;
      border-top: 1px solid var(--outline-primary);
      margin: 70px 0 15px 0;
      position: relative;

      @media ${h.o} {
        justify-content: center;
        margin: 110px 0 50px;
        flex-wrap: nowrap;
      }
    }
    .head > .title * {
      ${m.xT}
      padding: 10px 0 0;
      font-size: 40px;
      @media ${h.o} {
        padding: 25px 0 0;
        font-size: 50px;
      }
    }
    .head .label {
      display: block;
      border-bottom: 1px dashed var(--outline-neutral);
      padding: 30px 0 40px;
      margin: 0 0 45px;
      @media ${h.o} {
        margin: 0 0 35px;
        padding: 0 0 35px;
        display: none;
      }
      &:empty {
        display: none;
      }
    }
    .head .label * {
      ${m.xT}
      font-size: 26px;
      line-height: 34px;
    }
    .head .num {
      margin-right: auto;
      @media ${h.o} {
        display: block;
        position: absolute;
        left: 0;
        top: 0;
      }
    }
    .head .coming-title {
      width: 100%;
      * {
        font-size: 16px;
        font-weight: 400;
        line-height: 24px;
        padding-top: 15px;
      }
      @media ${h.o} {
        padding-top: 0;
        position: absolute;
        right: 0;
        bottom: 5px;
        width: auto;
      }
    }

    .banner {
      display: block;
    }
    .banner .container {
      position: relative;
    }
    .banner .text {
      display: none;
      @media ${h.o} {
        display: flex;
        justify-content: center;
        align-items: center;
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        padding: 0 var(--spacing-48) 0 0;
      }
    }
    .banner .text p {
      ${m.xT}
      font-size: var(--font-size-800);
      line-height: 40px;
      max-width: 100%;
      color: #fff;
      width: 532px;
    }
    .banner .media {
      ${(0,m.TW)("4x3")}
      @media ${h.o} {
        padding-bottom: 56.25%;
      }
    }
    .banner .poster {
      ${m.Uv}
      background-size: cover;
    }

    .body {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: flex-start;
      position: relative;

      @media ${h.o} {
        margin: 60px 0 0;
      }
    }
    .authors {
      border-bottom: 1px dashed var(--outline-neutral);
      padding: 0 0 40px;
      margin: 0 0 45px;
      width: 100%;
      @media ${h.o} {
        border: 0;
        width: 25%;
        padding: 0;
        margin-bottom: 0;
        position: absolute;
        left: 0;
        top: 0;
      }
    }
    .authors > .container > .title {
      font-weight: 500;
      margin: 0 0 40px;
      @media ${h.o} {
        margin: 0 0 35px;
      }
    }
    .authors .author {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      margin: 0 0 14px;
      width: 100%;
      &:last-child {
        margin: 0;
      }
      .text {
        margin-left: 10px;
      }
    }
    .authors .author .text * {
      font-size: var(--font-size-400);
      font-weight: 400;
    }
    .authors .author img {
      margin-right: var(--spacing-8);
      max-width: 70px;
      @media ${h.o} {
        margin-right: var(--spacing-24);
      }
    }

    .content {
      width: 100%;
    }
    .content > .container {
      @media ${h.o} {
        max-width: 445px;
        margin: auto;
        width: 100%;
      }
      @media ${h.i} {
        max-width: 645px;
      }
    }
    .content hr {
      border: 0;
      display: block;
      margin: 40px 0 45px;
      border-top: 1px dashed var(--outline-neutral);
      @media ${h.o} {
        margin: var(--spacing-48) 0;
      }
    }
    .content h1,
    .content h2,
    .content h3,
    .content h4,
    .content h5,
    .content h6 {
      display: block;
      font-weight: 500;
      &:not(:first-child) {
        padding: 35px 0 0;
        @media ${h.o} {
          padding: var(--spacing-48) 0 0;
        }
      }
    }
    .content h1 {
      font-size: var(--font-size-1200);
    }
    .content h2 {
      font-size: var(--font-size-1000);
    }
    .content h3 {
      font-size: var(--font-size-800);
    }
    .content h4 {
      font-size: var(--font-size-600);
    }
    .content h5 {
      font-size: var(--font-size-400);
    }
    .content h6 {
      font-size: var(--font-size-350);
    }
    .content p {
      font-size: var(--font-size-400);
      &:not(:first-child) {
        padding-top: var(--spacing-24);
      }
      > br:first-child {
        display: none;
      }
    }
    .content small {
      font-size: var(--font-size-300);
      font-weight: 400;
      display: block;
    }
    .content small * {
      text-decoration: none;
      font-size: var(--font-size-300);
    }

    .swiper {
      margin: var(--spacing-48) 0 0;
      @media ${h.o} {
        margin: var(--spacing-48) 0 0;
        height: 740px;
      }
    }
    .swiper-pagination-bullets {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 5px;
      z-index: 1;
      position: relative;
      margin: 25px 0;
      @media ${h.o} {
        margin: 0;
        position: absolute;
        bottom: 30px;
        left: 0;
      }
    }
    .swiper-pagination-bullet {
      display: inline-block;
      height: 5px;
      width: 5px;
      margin: 3.5px;
      border-radius: 50%;
      background: var(--fill-neutral-light);
      border: none;
      @media ${h.o} {
        background: transparent;
        border: 1px solid #fff;
      }
      &:hover,
      &:focus,
      &.swiper-pagination-bullet-active {
        background: var(--fill-brand);
        @media ${h.o} {
          background: #fff;
        }
      }
    }
    .s-coming-soon {
      .head > .title {
        justify-content: center;
      }
      .head > .title * {
        ${m.xT}
        padding: 25px 0 0;
        font-size: 30px;
        @media ${h.o} {
          font-size: 50px;
        }
      }
    }
  }
`,w={page_type:"default",page_class:"page-seed-labs",page_name:r.default.page_name,page_title:r.default.page_title,page_description:r.default.page_desc},y=(0,t.jsxs)(n.default,{children:[(0,t.jsx)("title",{children:`${s.default.brand} • ${w.page_title}`}),(0,t.jsx)("meta",{name:"description",content:w.page_description})]}),j=(0,i.memo)(({page:e,handleScrollTo:i})=>{let a=(0,g.f)({data:e,exclude:["Hero"]});return(0,t.jsx)("ul",{className:"navi",children:a.map((e,a)=>{let{title:n}=e.fields,r=(0,x.f)(n),s=(0,f.f)({data:e,type:"poster"})[0]?.url;return(0,t.jsx)("li",{children:(0,t.jsxs)("a",{href:`#${r}`,onClick:e=>i(e),onKeyDown:e=>{if("Enter"===e.key){e.preventDefault();let t=document.getElementById(r);t&&t.scrollIntoView({behavior:"smooth"})}},children:[(0,t.jsx)(o.default,{src:s,alt:n,width:175,height:175,loader:p.default}),(0,t.jsx)("span",{children:n})]})},a)})})}),$=(0,i.memo)(({page:e,handleScrollTo:i})=>{let n=(0,g.f)({data:e,include:"Hero"})?.shift(),o=(0,f.f)({data:n,type:"heading"}),r=(0,f.f)({data:n,type:"paragraph"}),s=(0,f.f)({data:n,title:"Tap to explore"});return(0,t.jsx)("section",{className:"hero",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsxs)("div",{className:"row",children:[(0,t.jsx)("div",{className:"title",dangerouslySetInnerHTML:(0,u.f)((0,a.documentToHtmlString)(o))}),(0,t.jsx)("div",{className:"intro",dangerouslySetInnerHTML:(0,u.f)((0,a.documentToHtmlString)(r))}),(0,t.jsx)("div",{className:"subtext",dangerouslySetInnerHTML:(0,u.f)((0,a.documentToHtmlString)(s))})]}),(0,t.jsx)(j,{page:e,handleScrollTo:i})]})})}),z=(0,i.memo)(({title:e,authors:i})=>!i||i.length<=0?null:(0,t.jsx)("div",{className:"authors",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"title",children:e}),(0,t.jsx)("div",{className:"list",children:i.map((e,i)=>{let a=e.fields,n=a?.title,r=a?.subtitle,s=a?.image["grid-bubble"];return(0,t.jsxs)("div",{className:"author",children:[(0,t.jsx)(o.default,{src:s,alt:n,width:70,height:70,loader:p.default}),(0,t.jsxs)("div",{className:"text",children:[(0,t.jsx)("div",{className:"title",children:n}),(0,t.jsx)("div",{className:"subtitle",children:r})]})]},i)})})]})})),T=({index:e,section:i,collective:n})=>{let o=i?.fields?.title,r=i?.fields?.class||[],s=(0,f.f)({data:i,type:"slider"}),p=s.slide.length>1,c=(0,f.f)({data:i,type:"paragraph"}),h=(0,f.f)({data:i,type:"small"}),m=(0,f.f)({data:i,type:"tag"}),g=m&&m.title,v=r.includes("coming-soon"),b=m&&n.filter(e=>m?.tag?.indexOf(e.fields.slug)>-1)||null,w=(0,t.jsxs)("div",{className:"head",children:[(0,t.jsxs)("h2",{className:"title",children:[(0,t.jsxs)("span",{className:"num",children:["0",e+1]}),(0,t.jsx)("span",{children:o}),v&&(0,t.jsx)("div",{className:"coming-title",children:(0,t.jsx)(d.f,{content:(0,f.f)({data:i,title:"coming"})})})]}),(0,t.jsx)(l.m,{title:o,data:s,params:p?{pagination:{el:".swiper-pagination",type:"bullets",clickable:!0}}:{}}),(0,t.jsx)("div",{className:"label",dangerouslySetInnerHTML:(0,u.f)((0,a.documentToHtmlString)((0,f.f)({data:s?.slide[0],type:"paragraph"})))})]}),y=(0,t.jsxs)("div",{className:"body",children:[(0,t.jsx)(z,{title:g,authors:b}),(0,t.jsx)("div",{className:"content",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{dangerouslySetInnerHTML:(0,u.f)((0,a.documentToHtmlString)(c).replace(/\n/g,"</br>"))}),(0,t.jsx)("small",{dangerouslySetInnerHTML:(0,u.f)((0,a.documentToHtmlString)(h).replace(/\n/g,"</br>"))})]})})]}),j=(0,x.f)(o);return(0,t.jsx)("section",{className:`s-${(0,x.f)(o)}`,id:j,children:(0,t.jsxs)("div",{className:"container",children:[w,!v&&y]})})},N=({page:e,collective:i})=>{let a=(0,g.f)({data:e,exclude:["Hero"]});return(0,t.jsx)(t.Fragment,{children:a.map((e,a)=>(0,t.jsx)(T,{section:e,index:a,collective:i},a))})};e.s(["__N_SSG",0,!0,"default",0,e=>{let{seedlabs:a,collective:n}=e;return(0,i.useEffect)(()=>{(0,v.f)(w)}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(b,{}),y,a&&n&&(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)($,{page:a,handleScrollTo:e=>{e.preventDefault();let t=e.currentTarget.getAttribute("href")?.replace("#","");if(!t)return;let i=document.getElementById(t),a=document.querySelector('header[role="banner"]');if(!i||!a)return;let n=i.offsetTop-a.offsetHeight+1;window.scrollTo({top:n,left:0,behavior:"smooth"})}}),(0,t.jsx)(N,{page:a,collective:n})]})]})}])}],783882,(e,t,i)=>{let a="/seedlabs";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(384700)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},747210,(e,t,i)=>{t.exports={page_name:"seedlabs",page_desc:"Our environmental R+D arm, SeedLabs, develops novel applications of bacteria, partnering with kindred innovators to solve some of the biggest challenges facing our planet.",page_title:"SeedLabs"}}]);

//# debugId=010b9356-999e-31c3-a555-02b46d9b6275
//# sourceMappingURL=3fgu41h6sgqvd.js.map