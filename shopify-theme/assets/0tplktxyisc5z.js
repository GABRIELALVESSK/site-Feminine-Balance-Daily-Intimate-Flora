;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="dcb1d61a-82ec-a052-d203-123af8b04016")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[924848,e=>{var t=e.i(391398),i=e.i(191788),o=e.i(760814),a=e.i(341949);let n=o.U.div.withConfig({displayName:"carousel__CarouselContainer",componentId:"sc-96001acc-0"})`
  border-top: ${e=>e.$showBorders?"1px solid var(--outline-neutral)":"none"};
  border-bottom: ${e=>e.$showBorders?"1px solid var(--outline-neutral)":"none"};
  display: flex;
  flex-direction: column;
  padding: ${e=>e.$showBorders?"32px 0":"0"};
  max-width: ${e=>e.$maxWidth?e.$maxWidth:"100%"};

  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
`,r=o.U.div.withConfig({displayName:"carousel__ChildContainer",componentId:"sc-96001acc-1"})`
  display: flex;
  gap: ${e=>e.$slideGap};
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;

  @media ${a.o} {
    gap: ${e=>e.$desktopGap||"24px"};
  }

  & > * {
    scroll-snap-align: start;
    flex: 0 0 100%;
    max-width: 100%;

    @media ${a.o} {
      flex: 0 0
        ${e=>{let t=e.$desktopSlidesToShow,i=parseInt(e.$desktopGap||"24px");return`calc((100% - ${(t-1)*i}px) / ${t})`}};
    }
  }

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
`,s=o.U.div.withConfig({displayName:"carousel__Dots",componentId:"sc-96001acc-2"})`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  cursor: pointer;

  @media ${a.I} {
    margin-bottom: 0px;
  }
`,d=o.U.span.withConfig({displayName:"carousel__Dot",componentId:"sc-96001acc-3"})`
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--fill-neutral-light);
  ${e=>e.$hasActiveBorder&&"border: 1px solid var(--outline-neutral); background-color: var(--fill-brand);"}

  &.active {
    background-color: var(--fill-brand);
    ${e=>e.$hasActiveBorder&&"background-color: var(--fill-neutral-light);"}
  }
`;e.s(["f",0,({children:e,className:o,showBorders:a=!1,maxWidth:l,desktopSlidesToShow:c=1,hasActiveBorder:p=!1,slideGap:m="16px",desktopGap:x,hideDots:h=!1})=>{let u=(0,i.useRef)(void 0),[g,f]=(0,i.useState)(0);return(0,i.useEffect)(()=>{f(0)},[]),(0,t.jsxs)(n,{className:o,$showBorders:a,$maxWidth:l,children:[(0,t.jsx)(r,{className:"carousel-children",ref:u,onScroll:t=>{let{scrollLeft:i,scrollWidth:o}=t.target;f(Math.round(i/(o/e.length)))},$desktopSlidesToShow:c,$slideGap:m,$desktopGap:x,children:e}),!h&&(0,t.jsx)(s,{className:"carousel-dots",children:e.map((e,i)=>(0,t.jsx)(d,{className:i===g?"active":"",onClick:()=>(e=>{let t=u.current.children[e];if(t){let i=t.offsetLeft-u.current.offsetLeft;u.current.scrollLeft=i,f(e)}})(i),$hasActiveBorder:p},i))})]})}])},295378,e=>{var t=e.i(760814);let i=t.q`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,o=t.U.div.withConfig({displayName:"spinner__SiteSpinner",componentId:"sc-a620cbf1-0"})`
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  animation: ${i} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,o])},294093,327402,e=>{var t=e.i(391398),i=e.i(309675),o=e.i(760814),a=e.i(341949),n=e.i(148225),r=e.i(816416);let s=o.U.div.withConfig({displayName:"testimonial__TestimonialContainer",componentId:"sc-b6b3361f-0"})`
  width: 100%;
  ${e=>e["data-no-background"]?"":"background-color: var(--text-inverse-primary);"}
  border-radius: 8px;
  padding: ${e=>e.$isExpert?"24px":"0px"};

  @media ${a.o} {
    padding: ${e=>e.$isExpert?"48px":"0px"};
    ${e=>e.$isExpert?"display: flex; flex-direction: column;":""}

    &.landing-page-testimonial {
      padding: 64px 50px;
    }
  }
`,d=o.U.div.withConfig({displayName:"testimonial__AvatarContainer",componentId:"sc-b6b3361f-1"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;

  image {
    border-radius: 1000px;
  }

  @media (${a.P}) {
    flex-direction: row;
    gap: 20px;
  }
`,l=o.U.div.withConfig({displayName:"testimonial__AvatarPerson",componentId:"sc-b6b3361f-2"})`
  ${e=>e.$isExpert?n.bg:n.l6}
  text-align: ${e=>e.$isExpert?"center":"start"};
  margin-top: 8px;

  @media ${a.o} {
    text-align: start;
  }
`,c=o.U.div.withConfig({displayName:"testimonial__Line2Container",componentId:"sc-b6b3361f-3"})`
  ${n.n7};
  text-align: ${e=>e.$isExpert?"center":"start"};

  @media ${a.o} {
    text-align: start;
  }
`,p=o.U.div.withConfig({displayName:"testimonial__Quote",componentId:"sc-b6b3361f-4"})`
  ${n.eL};
  text-align: ${e=>e.$isExpert?"start":"center"};
  padding: ${e=>e.$isExpert?"0":"16px 0"};

  @media ${a.o} {
    ${e=>e.$isExpert?"margin: auto;":""}
    ${e=>e.$isExpert?n.n7:n.EF};

    i {
      font-size: inherit;
    }
  }

  mark {
    ${n.eL}
    background-color: rgba(175, 186, 223, 0.5);
    padding: 2px 0;

    @media ${a.o} {
      ${n.EF}
      padding: 4px 0;
    }
  }
`;e.s(["f",0,({index:e,showAvatar:o=!1,className:a,content:{name:n,quote:m,age:x,avatar:h,credentials:u,line2:g},isExpert:f=!1,noBackground:_=!1})=>{let y=m?.content?.[0]?.content?.[0]?.value||m,w=h?.fields?.file?.url||h?.thumbnailUrl;return(0,t.jsxs)(s,{className:a,$isExpert:f,"data-no-background":_,children:[o&&(0,t.jsxs)(d,{children:[(0,t.jsx)(i.default,{src:w,alt:n,width:160,height:160,style:{borderRadius:"50%"}}),(0,t.jsxs)(l,{$isExpert:f,children:[n,f?u?`, ${u}`:"":`, ${x}`,f&&(0,t.jsx)(c,{$isExpert:f,children:g})]})]}),(0,t.jsx)(p,{className:"testimonial-quote",dangerouslySetInnerHTML:(0,r.f)(y),$isExpert:f})]},e)}],294093);var m=e.i(869436),x=e.i(706502);let h=()=>(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"45",height:"36",viewBox:"0 0 45 36",fill:"none",children:[(0,t.jsx)("path",{d:"M30.7467 31.125L31.0625 30.9427L30.9572 30.7604H30.7467V31.125ZM32.9569 34.9531L32.6412 35.1354L32.9569 34.9531ZM34.8513 34.9531L35.1671 35.1354L34.8513 34.9531ZM37.0993 31.0596L37.0519 30.6981L36.8735 30.7215L36.7835 30.8773L37.0993 31.0596ZM15.6771 23.4688C15.6771 19.4417 18.9417 16.1771 22.9687 16.1771V15.4479C18.539 15.4479 14.9479 19.039 14.9479 23.4688H15.6771ZM22.9688 30.7604C18.9417 30.7604 15.6771 27.4958 15.6771 23.4688H14.9479C14.9479 27.8985 18.539 31.4896 22.9688 31.4896V30.7604ZM30.7467 30.7604H22.9688V31.4896H30.7467V30.7604ZM33.2726 34.7708L31.0625 30.9427L30.431 31.3073L32.6412 35.1354L33.2726 34.7708ZM34.5356 34.7708C34.2549 35.2569 33.5533 35.2569 33.2726 34.7708L32.6412 35.1354C33.2025 36.1076 34.6058 36.1076 35.1671 35.1354L34.5356 34.7708ZM36.7835 30.8773L34.5356 34.7708L35.1671 35.1354L37.415 31.2419L36.7835 30.8773ZM43.3854 23.4688C43.3854 27.1709 40.626 30.2292 37.0519 30.6981L37.1467 31.421C41.079 30.9052 44.1146 27.5418 44.1146 23.4688H43.3854ZM36.0938 16.1771C40.1208 16.1771 43.3854 19.4417 43.3854 23.4688H44.1146C44.1146 19.039 40.5235 15.4479 36.0938 15.4479V16.1771ZM22.9687 16.1771H36.0938V15.4479H22.9687V16.1771Z",fill:"#1C3A13"}),(0,t.jsx)("circle",{cx:"25.1562",cy:"23.4688",r:"1.09375",fill:"#1C3A13"}),(0,t.jsx)("circle",{cx:"29.5312",cy:"23.4688",r:"1.09375",fill:"#1C3A13"}),(0,t.jsx)("circle",{cx:"33.9062",cy:"23.4688",r:"1.09375",fill:"#1C3A13"}),(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M21.875 7.0625C21.875 3.43813 18.9369 0.5 15.3125 0.5H6.5625C2.93813 0.5 0 3.43813 0 7.0625C0 10.3417 2.40513 13.0591 5.54758 13.547L7.80278 17.4531C8.22377 18.1823 9.27623 18.1823 9.69721 17.4531L11.9074 13.625H15.3125C18.9369 13.625 21.875 10.6869 21.875 7.0625ZM13.2638 4.87354C13.2638 3.73021 12.3757 3.00542 10.967 3.00542C9.46634 3.00542 8.59864 3.75062 8.54759 5.20021H9.75218C9.79301 4.40396 10.2013 4.02625 10.967 4.02625C11.6407 4.02625 12.0388 4.37333 12.0388 4.90417C12.0388 5.35333 11.9368 5.57792 11.2936 6.15979C10.4668 6.89479 10.283 7.2725 10.283 8.30354C10.283 8.39542 10.283 8.50771 10.2932 8.62H11.3038C11.3038 7.61958 11.4468 7.32354 12.2022 6.68042C13.0597 5.95562 13.2638 5.57792 13.2638 4.87354ZM10.1299 10.4167H11.4468V9.20187H10.1299V10.4167Z",fill:"#1C3A13"})]});e.s(["f",0,({title:e,subTitle:i,introText:n,followUpText:r})=>{let s=(0,o.U)(x.r).withConfig({displayName:"sci-care-module__StyledText",componentId:"sc-8aaa3a66-0"})`
    @media ${a.o} {
      max-width: 465px;
    }
  `,d=(0,o.U)(x.q).withConfig({displayName:"sci-care-module__StyledInnerRowContainer",componentId:"sc-8aaa3a66-1"})`
    @media ${a.o} {
      justify-content: space-between;
    }
  `;return(0,t.jsx)(x.V,{children:(0,t.jsxs)(d,{children:[(0,t.jsxs)(s,{children:[(0,t.jsxs)(x.e,{children:[e,(0,t.jsx)("i",{children:(0,t.jsx)(h,{})})]}),(0,t.jsx)(x.P,{children:i}),(0,t.jsxs)(x.Y,{children:["Email ",(0,t.jsx)("a",{style:{display:"inline"},onClick:()=>{(0,m.g)("Email scicare@seed.com","mailto:scicare@seed.com",window.location.href,window.location.pathname,window.location.href)},href:"mailto:scicare@seed.com",children:"scicare@seed.com."})]})]}),(0,t.jsx)(x.j,{children:(0,t.jsx)(x.p,{children:(0,t.jsxs)(x.s,{children:[(0,t.jsx)(x.W,{children:(0,t.jsx)(x.S,{children:n})}),(0,t.jsx)(x.W,{children:(0,t.jsx)(x.S,{children:r})})]})})})]})})}],327402)},125296,e=>{var t=e.i(391398),i=e.i(191788),o=e.i(203828),a=e.i(596639),n=e.i(295378);e.s(["f",0,function(e,{loading:r}={}){return s=>{let{userState:d,isLoadingUser:l}=(0,i.useContext)(a.q),c=!!d?.email;return((0,i.useEffect)(()=>{if(!l&&!c){let e=encodeURIComponent(window.location.pathname+window.location.search+window.location.hash);o.default.push(`/login?redirect=${e}`)}},[l,c]),l||!c)?r?(0,t.jsx)(t.Fragment,{children:r}):(0,t.jsx)("div",{className:"container",style:{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(n.f,{})}):(0,t.jsx)(e,{...s,user:d})}}])},324767,e=>{var t=e.i(391398),i=e.i(191788),o=e.i(605990),a=e.i(869436),n=e.i(760814),r=e.i(148225),s=e.i(341949),d=e.i(816416);let l=n.U.section.withConfig({displayName:"faq-module__Section",componentId:"sc-5fe83850-0"})`
  background-color: var(--fill-primary);
  padding: ${e=>"PDP"===e.origin?"40px 24px 32px 24px":"48px 24px"};
  display: block;

  * {
    color: var(--text-primary);
  }

  .site-accordion {
    .head.expand {
      display: flex;
      flex-direction: row;
      .title {
        ${r.bg}
        padding: 0 20px 0 0;
      }
    }

    .body > .container {
      padding: 6px 0 20px 0;
    }
  }

  @media ${s.o} {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 48px;
    margin: auto;
    max-width: 1440px;
  }
`,c=n.U.hgroup.withConfig({displayName:"faq-module__Headers",componentId:"sc-5fe83850-1"})`
  @media ${s.o} {
    max-width: 327px;
  }
`,p=n.U.h2.withConfig({displayName:"faq-module__Title",componentId:"sc-5fe83850-2"})`
  ${r.Bj}
  margin-bottom: 32px;

  @media ${s.o} {
    ${r.pt}
    margin-bottom: 16px;
  }
`,m=n.U.p.withConfig({displayName:"faq-module__Subtitle",componentId:"sc-5fe83850-3"})`
  ${r.n7}
  margin-bottom: 32px;
  a {
    ${r.n7}
    text-decoration: underline;
  }
`,x=n.U.div.withConfig({displayName:"faq-module__AccordionList",componentId:"sc-5fe83850-4"})`
  @media ${s.o} {
    max-width: 913px;
  }
`,h=(0,i.memo)(({heading:e,subheading:i,faqList:n,origin:r})=>(0,t.jsxs)(l,{id:"learnmore",origin:r,children:[(0,t.jsxs)(c,{children:[(0,t.jsx)(p,{style:{whiteSpace:"pre-wrap"},children:e}),(0,t.jsx)(m,{dangerouslySetInnerHTML:(0,d.f)(i)})]}),(0,t.jsx)(x,{children:n&&n.map((e,i)=>{let n=e.fields;return n&&(0,t.jsx)(o.f,{index:i,title:n.question,content:n.response,onClick:()=>{(0,a.t)(n.question,`FAQ ${r}`,{})}},n.question)})})]}));e.s(["f",0,h])},706502,e=>{var t=e.i(760814),i=e.i(148225),o=e.i(341949);let a=t.U.i.withConfig({displayName:"vs01-styles__ItalicizedWord",componentId:"sc-8df69519-0"})`
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  white-space: nowrap;
`,n=t.U.p.withConfig({displayName:"vs01-styles__Disclaimer",componentId:"sc-8df69519-1"})`
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
`,r=t.U.p.withConfig({displayName:"vs01-styles__DisclaimerContainer",componentId:"sc-8df69519-2"})`
  margin-top: 32px;

  @media ${o.o} {
    margin-top: 40px;
  }
`,s=t.U.section.withConfig({displayName:"vs01-styles__LightGreenContainer",componentId:"sc-8df69519-3"})`
  background-color: var(--fill-secondary);
  scroll-margin-top: 112px;
`,d=t.U.section.withConfig({displayName:"vs01-styles__GreenContainer",componentId:"sc-8df69519-4"})`
  background-color: var(--fill-neutral-light);
`,l=t.U.section.withConfig({displayName:"vs01-styles__GrayContainer",componentId:"sc-8df69519-5"})`
  background-color: var(--fill-primary);
  scroll-margin-top: 112px;
`,c=t.U.section.withConfig({displayName:"vs01-styles__RadialGradientContainer",componentId:"sc-8df69519-6"})`
  background-image: radial-gradient(
    819.19% 101.33% at 100% 50%,
    #c4d2d3 0%,
    #c3cdce 55.37%,
    #e2e7e8 100%
  );
  scroll-margin-top: 112px;
`,p=t.U.div.withConfig({displayName:"vs01-styles__GridContainer",componentId:"sc-8df69519-7"})`
  display: grid;
  grid-template-columns: auto; /* Single column by default for mobile */
  grid-template-rows: auto; /* Auto-sized rows */
  grid-gap: 10px; /* Add some space between components */
  padding: 48px 24px;

  @media ${o.o} {
    grid-template-columns: ${e=>e.gridTemplateColumns?`${e.gridTemplateColumns}`:"repeat(2, 1fr)"};
    grid-template-rows: auto; /* Auto-sized rows */
    grid-column-gap: 144px; /* Add some space between components */
    padding: 48px;
    max-width: 1440px;
    margin: auto;

    .comp1 {
      grid-column: 1; /* Comp1 stays in the first column */
      grid-row: 1; /* Comp1 spans across two rows */
      position: sticky;
      top: 156px;
      height: fit-content;
      width: 100%;
      padding-bottom: ${e=>e.whatToExpect?"0":"200px"};
    }
    .comp2 {
      grid-column: 2; /* Comp2 moves to the second column */
      grid-row: 1;
      padding: 0;
    }
    .comp3 {
      grid-column: 1; /* Comp3 shares the same column as Comp1 */
      grid-row: 1;
      align-self: end;
    }
  }
`,m=t.U.div.withConfig({displayName:"vs01-styles__DrawerColumnContainer",componentId:"sc-8df69519-8"})`
  @media ${o.o} {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    padding-top: 48px;
  }
`,x=t.U.div.withConfig({displayName:"vs01-styles__DrawerRowContainer",componentId:"sc-8df69519-9"})`
  display: flex;
  flex-direction: column;
  padding-top: 24px;

  @media ${o.o} {
    padding: 48px 0;
    flex-direction: row;
  }
`,h=t.U.div.withConfig({displayName:"vs01-styles__InnerColumnContainer",componentId:"sc-8df69519-10"})`
  padding: 40px 2.5em 32px 30px;

  @media ${o.o} {
    display: flex;
    flex-direction: column;
    padding: 48px;
    margin: auto;
    max-width: 1440px;
  }
`,u=t.U.div.withConfig({displayName:"vs01-styles__InnerRowContainer",componentId:"sc-8df69519-11"})`
  padding: 40px 24px 32px 24px;

  @media ${o.o} {
    display: flex;
    flex-direction: row;
    padding: 48px;
    margin: auto;
    max-width: 1440px;
  }
`,g=t.U.div.withConfig({displayName:"vs01-styles__RowContainer",componentId:"sc-8df69519-12"})`
  margin-top: 24px;

  .rfm-marquee {
    margin-right: -3px;
  }

  @media ${o.o} {
    margin-top: 48px;
  }
`,f=t.U.div.withConfig({displayName:"vs01-styles__Text",componentId:"sc-8df69519-13"})`
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media ${o.o} {
    gap: 24px;
    width: 50%;

    &.sticky {
      position: sticky;
      top: 0;
      align-self: flex-start;
    }
  }
`,_=t.U.h2.withConfig({displayName:"vs01-styles__Title",componentId:"sc-8df69519-14"})`
  ${i.Bj}
  img, i {
    margin-left: 1em;
  }

  @media ${o.o} {
    ${i.pt}
    letter-spacing: -0.01em;

    &.lp-hero-title {
      ${i.zV}
      letter-spacing: -0.56px;
    }
  }
`,y=t.U.h2.withConfig({displayName:"vs01-styles__BigTitle",componentId:"sc-8df69519-15"})`
  ${i.Es}

  @media ${o.o} {
    ${i.OB}
  }
`,w=t.U.h3.withConfig({displayName:"vs01-styles__Subtitle",componentId:"sc-8df69519-16"})`
  ${i.Ak}
  padding-top: 24px;

  @media ${o.o} {
    padding-top: 32px;
    ${i.Es}
  }
`,v=t.U.h4.withConfig({displayName:"vs01-styles__CitationsTitle",componentId:"sc-8df69519-17"})`
  ${i.mJ}
  padding-bottom: 24px;
  text-transform: uppercase;
  color: var(--text-secondary) !important;

  @media ${o.o} {
    ${i.mJ}
  }
`,b=t.U.h6.withConfig({displayName:"vs01-styles__DrawerHeader",componentId:"sc-8df69519-18"})`
  ${i.Xz}
  padding-top: 24px;

  @media ${o.o} {
    ${i.mJ}
  }
`,C=t.U.div.withConfig({displayName:"vs01-styles__Citation",componentId:"sc-8df69519-19"})`
  ${i.Ex}
  padding-bottom: 24px;

  a {
    font-size: inherit;
  }

  @media ${o.o} {
    ${i.Ex}
  }
`,$=t.U.div.withConfig({displayName:"vs01-styles__Caption",componentId:"sc-8df69519-20"})`
  font-weight: 400 !important;
  font-size: 12px !important;
  line-height: 16px !important;
  color: var(--text-secondary);
`,j=t.U.p.withConfig({displayName:"vs01-styles__Paragraph",componentId:"sc-8df69519-21"})`
  ${i.l6}

  @media ${o.o} {
    ${i.n7}
  }
`,I=t.U.div.withConfig({displayName:"vs01-styles__PillWrapper",componentId:"sc-8df69519-22"})`
  border: 1px solid var(--outline-primary);
  border-radius: 32px;
  width: fit-content;
  padding: 0px 12px;
  height: 21px;

  p {
    ${i.x5}
    margin: auto 0;
    color: var(--text-inverse-primary);
    line-height: 21px;
    margin-top: -0.5px;
  }

  @media ${o.o} {
    border: 1px solid var(--outline-primary);
    padding: 0px 12px;
    p {
      color: var(--text-primary);
      margin-bottom: -1.5px;
      line-height: 21px;
    }
  }
`,k=t.U.aside.withConfig({displayName:"vs01-styles__Aside",componentId:"sc-8df69519-23"})`
  ${i.l6}
  padding-top: 0.25em;
  a {
    text-decoration: underline;
    ${i.l6}
  }

  @media ${o.o} {
    ${i.n7}

    a {
      ${i.n7}
      display: block;
    }
  }
`,N=t.U.button.withConfig({displayName:"vs01-styles__OpenDrawerButton",componentId:"sc-8df69519-24"})`
  display: flex;
  gap: 8px;
  cursor: pointer;
  color: var(--text-secondary);
  border: none;
  background-color: transparent;
`,S=t.U.span.withConfig({displayName:"vs01-styles__OpenDrawerText",componentId:"sc-8df69519-25"})`
  ${i.l6};
  color: var(--text-secondary);
`,U=t.U.div.withConfig({displayName:"vs01-styles__ImageSection",componentId:"sc-8df69519-26"})`
  margin: 0px;

  @media ${o.o} {
    margin-left: 2em;
  }
`,L=t.U.div.withConfig({displayName:"vs01-styles__ChatBackground",componentId:"sc-8df69519-27"})`
  display: none;

  @media ${o.o} {
    display: inline-block;
    background-color: var(--fill-primary);
    border-radius: 8px;
    width: 100%;
    max-width: 659px;
  }
`,T=t.U.div.withConfig({displayName:"vs01-styles__ChatSection",componentId:"sc-8df69519-28"})`
  padding: 20px 0 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`,E=t.U.div.withConfig({displayName:"vs01-styles__RightColumn",componentId:"sc-8df69519-29"})`
  padding: 20px 0 28px 0;
  flex-direction: column;
  gap: 4px;

  @media ${o.o} {
    padding: 20px 0 28px 114px;
  }
`,q=t.U.div.withConfig({displayName:"vs01-styles__ChatBubble",componentId:"sc-8df69519-30"})`
  background-color: var(--guidance-secondary);
  padding: 0 20px;
  border-radius: 8px;

  &:first-child {
    padding: 16px 20px;
    width: 75%;
  }

  &:last-child {
    width: fit-content;
  }

  &:last-child:after {
    content: '';
    position: relative;
    border: 0px solid;
    display: block;
    width: 0;
    z-index: 0;
    bottom: -6px;
    right: 36px;
    width: 16px;
    height: 16px;
    background-color: transparent;
    border-top-left-radius: 100%;
    border-bottom-left-radius: 100%;
    border-bottom-right-radius: 100%;
    box-shadow: 7px -6px 0px 8px var(--guidance-secondary);
  }

  &:last-child:before {
    z-index: 1;
    content: '';
    position: relative;
    display: block;
    width: 16px;
    height: 16px;
    bottom: -36px;
    right: 37px;
    background-color: var(--fill-primary);
    box-shadow: -2px 2px 0px 3px var(--fill-primary);
  }
`,M=t.U.span.withConfig({displayName:"vs01-styles__ChatText",componentId:"sc-8df69519-31"})`
  ${i.Ak}
`,A=t.U.h3.withConfig({displayName:"vs01-styles__Eyebrow",componentId:"sc-8df69519-32"})`
  ${i.oo}
  letter-spacing: .04em;
  color: var(--text-secondary);
  text-transform: uppercase;
`;e.s(["Y",0,k,"v",0,y,"i",0,$,"p",0,L,"W",0,q,"s",0,T,"S",0,M,"x",0,C,"y",0,v,"u",0,n,"w",0,r,"$",0,m,"J",0,b,"g",0,x,"T",0,A,"z",0,l,"U",0,d,"_",0,p,"j",0,U,"X",0,h,"q",0,u,"Z",0,a,"V",0,s,"a",0,N,"R",0,S,"P",0,j,"A",0,I,"b",0,c,"c",0,E,"d",0,g,"B",0,w,"r",0,f,"e",0,_])},200638,e=>{var t=e.i(191788),i=e.i(855938),o=e.i(833874),a=e.i(596639),n=e.i(565290),r=e.i(36004),s=e.i(908178);let d="Unable to add subscription to cart. Please try again.";e.s(["o",0,d,"s",0,()=>{let{reactivateSubscriptionToCart:e}=(0,t.useContext)(i.$),{refillProducts:l,getProduct:c}=(0,t.useContext)(o.R),{userState:p}=(0,t.useContext)(a.q),{effectiveCountryCode:m}=(0,t.useContext)(s.U),[x,h]=(0,t.useState)(!1),[u,g]=(0,t.useState)(null);return{reactivate:async t=>{if(x)return!0;g(null);let i=(0,n.f)(t.productSku),o=l?.[i];if(!o?.id)return!1;let a=(0,r.k)(t.productSku,m,c(t.productSku).maxReactivationQuantity);if(a<=0)return g(`Error—The maximum quantity allowed is ${a}.`),!1;h(!0);try{let i=await e({subscriptionId:t.id,quantity:t.quantity<a?t.quantity:a,refillVariant:o,buyerEmail:p?.email});return i||g(d),i}finally{h(!1)}},isReactivating:x,error:u}}])},565290,e=>{var t=e.i(312895);t.g.DAILY_SYNBIOTIC_REFILL,t.g.DAILY_SYNBIOTIC_REFILL_2MO,t.g.DAILY_SYNBIOTIC_REFILL_3MO,t.g.DAILY_SYNBIOTIC_REFILL_6MO,t.g.DAILY_MULTIVITAMIN_REFILL,t.g.ENERGY_FOCUS_REFILL,t.g.SLEEP_RESTORE_REFILL,t.g.PDS08_DAILY_KIDS_PROBIOTIC_REFILL,t.g.VAGINAL_SYNBIOTIC_SUSTAIN,e.s(["f",0,e=>(e.includes("-wk")&&(e=e.replace("-wk","-rf")),"vs-rf-3mo"===e)?t.g.VAGINAL_SYNBIOTIC_SUSTAIN:e])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let i=document.querySelector("header"),o=i&&i.querySelector(".item.active");i&&i.classList.remove("active"),o&&o.classList.remove("active");let a=document.querySelector("html"),n=a&&[...a.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));a.classList.remove(e)}a.removeAttribute("page-type"),e.page_type&&a.setAttribute("page-type",e.page_type),e.page_class&&a.classList.add(...e.page_class.split(" "));let r=new CustomEvent("drawer_close");window.dispatchEvent(r)}])},210194,e=>{var t=e.i(391398),i=e.i(191788),o=e.i(958678),a=e.i(781971),n=e.i(102078),r=e.i(125296),s=e.i(41158),d=e.i(760814),l=e.i(341949),c=e.i(148225),p=e.i(706502);let m=()=>(0,t.jsxs)("svg",{width:"26",height:"26",viewBox:"0 0 26 26",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[" ",(0,t.jsx)("circle",{cx:"12.5",cy:"12.9561",r:"12",stroke:"#1C3A13"})," ",(0,t.jsx)("path",{d:"M6 12.7056L19 12.7056",stroke:"#1C3A13"})," ",(0,t.jsx)("path",{d:"M13.7507 7.45606L19.001 12.7063L13.7507 17.9565",stroke:"#1C3A13"})," "]}),x=(0,d.U)(s.default).withConfig({displayName:"navigation-card__StyledLink",componentId:"sc-40096db-0"})`
  text-decoration: none;
`,h=d.U.div.withConfig({displayName:"navigation-card__Container",componentId:"sc-40096db-1"})`
  border-radius: 8px;
  background-image: url(${e=>e.backgroundMobileImage});
  background-size: cover;
  height: 205px;
  text-align: center;
  padding-top: 16px;

  @media ${l.I} {
    background-image: url(${e=>e.backgroundTabletImage});
    min-height: 240px;
    padding-top: 20px;
  }

  @media ${l.o} {
    background-image: url(${e=>e.backgroundImage});
    background-size: cover;
    min-height: 296px;
    padding-top: 24px;
  }
`,u=d.U.p.withConfig({displayName:"navigation-card__Title",componentId:"sc-40096db-2"})`
  ${c.n7}
  align-items: center;
  display: flex;
  justify-content: center;
  margin: 0;

  svg {
    width: 16px;
    height: 16px;
    stroke-width: 2px;
    margin-left: 4px;
    margin-bottom: 3px;

    circle {
      r: 11.5;
    }
  }

  @media ${l.o} {
    ${c.Ak}
  }
`,g=({backgroundImage:e,backgroundMobileImage:i,backgroundTabletImage:o,url:a,text:n,onClick:r})=>(0,t.jsx)(x,{href:a,onClick:r,children:(0,t.jsx)(h,{backgroundImage:e,backgroundMobileImage:i,backgroundTabletImage:o,children:(0,t.jsxs)(u,{children:[n,(0,t.jsx)(m,{})]})})});var f=e.i(715367);let _=d.U.div.withConfig({displayName:"lp-hero__Container",componentId:"sc-8e7a6bca-0"})`
  background-image: url(https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714596403/vs-01/LP_Hero_Mobile.jpg);
  background-size: cover;
  padding: 32px 24px;

  @media ${l.o} {
    background-image: url(https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714596403/vs-01/LP_Hero.jpg);
    border-radius: 0 0 8px 8px;
    padding: 48px 32px;
    margin: 0 auto;
    max-width: 1344px;
  }
`,y=d.U.div.withConfig({displayName:"lp-hero__NavigationContainer",componentId:"sc-8e7a6bca-1"})`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  column-gap: 16px;
  row-gap: 16px;
  margin: 24px;

  a:first-child {
    grid-row: 1;
    grid-column-end: span 2;
  }
  a:not(:first-child) {
    grid-row: 2;
  }

  @media ${l.o} {
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: 1fr;
    column-gap: 24px;
    row-gap: 0;
    margin: 48px auto;
    max-width: 1440px;
    padding: 0 48px;

    a:first-child,
    a:not(:first-child) {
      grid-row: 1;
      grid-column-end: unset;
    }
  }
`,w=d.U.div.withConfig({displayName:"lp-hero__TitleContainer",componentId:"sc-8e7a6bca-2"})`
  margin-top: 118px;
  max-width: 522px;

  @media ${l.o} {
    margin-top: 188px;
  }
`,v=d.U.h2.withConfig({displayName:"lp-hero__Subtitle",componentId:"sc-8e7a6bca-3"})`
  ${c.l6}
  margin-top: 16px;

  @media ${l.o} {
    ${c.Ak}
    margin-top: 24px;
  }
`,b=(0,d.U)(s.default).withConfig({displayName:"lp-hero__StyledLink",componentId:"sc-8e7a6bca-4"})`
  ${c.l6}
  color: var(--text-secondary);

  @media ${l.o} {
    ${c.n7}
    color: var(--text-secondary);
  }
`,C=()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(_,{className:"lp-hero",children:[(0,t.jsx)(b,{href:"/account/home",onClick:()=>(0,f.f)("My Account","VS-01 LP"),children:"My Account"}),(0,t.jsxs)(w,{children:[(0,t.jsx)(p.e,{className:"lp-hero-title",children:n.default.lp_hero_title}),(0,t.jsx)(v,{children:n.default.lp_hero_subtitle})]})]}),(0,t.jsxs)(y,{children:[(0,t.jsx)(g,{backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715112336/vs-01/When_to_Start.png",backgroundMobileImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715112335/vs-01/When_to_Start_Mobile.png",backgroundTabletImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1716252925/vs-01/When_to_Start_Tablet.png",text:"When to Use",url:"#when-to-use",onClick:()=>(0,f.f)("When to Use","VS-01 LP")}),(0,t.jsx)(g,{backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715112335/vs-01/How_to_Use.png",backgroundMobileImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715112334/vs-01/How_to_Use_Mobile.png",backgroundTabletImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1716252925/vs-01/How_to_Use_Tablet.png",text:"How to Use",url:"#how-to-use",onClick:()=>(0,f.f)("How to Use","VS-01 LP")}),(0,t.jsx)(g,{backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715112335/vs-01/What_to_Expect.png",backgroundMobileImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1715112334/vs-01/What_to_Expect_Mobile.png",backgroundTabletImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1716252925/vs-01/What_to_Expect_Tablet.png",text:"What to Expect",url:"#what-to-expect",onClick:()=>(0,f.f)("What to Expect","VS-01 LP")})]})]});var $=e.i(309675);let j=d.U.div.withConfig({displayName:"image-text-card__ContentCard",componentId:"sc-b5a307d6-0"})`
  align-items: center;
  border-radius: 8px;
  border: ${e=>e.borderColor?`1px solid ${e.borderColor}`:"none"};
  background: ${e=>e.backgroundColor?`${e.backgroundColor}`:"none"};
  display: flex;
  gap: 16px;
  height: fit-content;
  padding-right: 16px;
`,I=d.U.div.withConfig({displayName:"image-text-card__ImageContainer",componentId:"sc-b5a307d6-1"})`
  display: flex;
  position: relative;
  min-width: 98px;
  min-height: 103px;
  border-radius: 6px 0px 0px 6px;
  overflow: hidden;
  background-color: ${e=>e.backgroundColor||"inherit"};

  @media ${l.o} {
    min-height: 182px;
    min-width: 164px;
  }
`,k=d.U.div.withConfig({displayName:"image-text-card__ContentContainer",componentId:"sc-b5a307d6-2"})`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,N=d.U.div.withConfig({displayName:"image-text-card__EyebrowText",componentId:"sc-b5a307d6-3"})`
  ${c.i8}
  text-transform: uppercase;
  color: var(--text-secondary);
  letter-spacing: 0.48px;

  @media ${l.o} {
    ${c.YS}
    color: var(--text-secondary);
    letter-spacing: 0.64px;
  }
`,S=d.U.div.withConfig({displayName:"image-text-card__ContentText",componentId:"sc-b5a307d6-4"})`
  ${c.Ex};
  i {
    font-size: 12px;
    line-height: 16px;
  }

  @media ${l.o} {
    ${c.l6};
    i {
      font-size: 14px;
      line-height: 20px;
    }
  }
`,U=({image:e,text:i,eyebrowText:o,borderColor:a,backgroundColor:n})=>(0,t.jsxs)(j,{borderColor:a,backgroundColor:n,children:[(0,t.jsx)(I,{children:(0,t.jsx)($.default,{src:e.src,alt:e.alt,fill:e.fill})}),(0,t.jsxs)(k,{children:[(0,t.jsx)(N,{children:o}),(0,t.jsx)(S,{dangerouslySetInnerHTML:{__html:i}})]})]}),L=d.U.div.withConfig({displayName:"when-to-use__TabContainer",componentId:"sc-96e97055-0"})`
  display: flex;
`,T=d.U.div.withConfig({displayName:"when-to-use__ImageContainer",componentId:"sc-96e97055-1"})`
  position: relative;
  img {
    border-radius: 0 0 8px 8px;
    border-right: 1px solid #D4E2E2;
    border-bottom: 1px solid #D4E2E2;
    border-left: 1px solid #D4E2E2;
    position: static !important; /* Next Image fill prop sets this to absolute */
  }
  .desktop-only {
    display: none;
  }
  @media ${l.o} {
    .desktop-only {
      display: block;
    }
    .mobile-only {
      display: none;
    }
  }
`,E=d.U.div.withConfig({displayName:"when-to-use__ToggleTab",componentId:"sc-96e97055-2"})`
  background-color: var(--fill-neutral-light);
  border-bottom: 2px solid var(--outline-neutral);
  border-radius: 8px 8px 0 0;
  cursor: pointer;
  margin: auto;
  padding: 16px;
  position: relative;
  text-align: center;
  width: 50%;
  z-index: 0;

  &.active {
    background-color: #D4E2E2;
    border-bottom: 2px solid var(--outline-primary);
    box-shadow: ${e=>"reset"===e.activeTab?"2px 0px 4px 0px rgba(0, 0, 0, 0.1)":"-2px 0px 4px 0px rgba(0, 0, 0, 0.1)"};
    z-index: 1;
  }
`,q=d.U.div.withConfig({displayName:"when-to-use__ImageTextCardContainer",componentId:"sc-96e97055-3"})`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media ${l.o} {
    gap: 16px;
    z-index: 1;
  }
`,M={src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1713976799/vs-01/Tip.png",alt:"Track your schedule",fill:!0},A=()=>{let[e,o]=(0,i.useState)("reset"),a=e=>{o(e),(0,f.f)(`Tab ${"reset"===e?"Month Reset":"Monthly Sustain"}`,"VS-01 LP")};return(0,t.jsx)(p.z,{id:"when-to-use",children:(0,t.jsxs)(p._,{children:[(0,t.jsxs)(p.r,{className:"comp1",children:[(0,t.jsx)(p.e,{"data-title":"when-to-use",children:n.default.when_to_use_title}),(0,t.jsx)(p.P,{children:n.default.when_to_use_subtitle})]}),(0,t.jsxs)(p.c,{className:"comp2",children:[(0,t.jsxs)(L,{children:[(0,t.jsx)(E,{className:"reset"===e?"active":"",id:"reset",onClick:e=>a(e.target.id),activeTab:e,children:"Month 1 • Reset"}),(0,t.jsx)(E,{className:"reset"===e?"":"active",id:"sustain",onClick:e=>a(e.target.id),activeTab:e,children:"Monthly • Sustain"})]}),(0,t.jsxs)(T,{children:[(0,t.jsx)($.default,{className:"desktop-only",src:"reset"===e?"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Reset_Desktop.png":"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Sustain_Desktop.png",alt:"reset"===e?"Reset Calendar":"Sustain Calendar",fill:!0}),(0,t.jsx)($.default,{className:"mobile-only",src:"reset"===e?"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Reset_Mobile.png":"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Sustain_Mobile.png",alt:"reset"===e?"Reset Calendar":"Sustain Calendar",fill:!0})]})]}),(0,t.jsx)(q,{className:"comp3",children:(0,t.jsx)(U,{image:M,text:n.default.personal_schedule,eyebrowText:n.default.track_your_schedule,backgroundColor:"var(--fill-bright)",borderColor:"#D4E2E2"})})]})})},z=d.U.div.withConfig({displayName:"how-to-use__Container",componentId:"sc-63a744ec-0"})`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 48px 24px;

  @media ${l.o} {
    gap: 64px;
    padding: 64px 48px;
    max-width: 1440px;
    margin: 0 auto;
  }
`,P=d.U.div.withConfig({displayName:"how-to-use__ContentContainer",componentId:"sc-63a744ec-1"})`
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media ${l.o} {
    flex-direction: row;
  }
`,V=d.U.div.withConfig({displayName:"how-to-use__Content",componentId:"sc-63a744ec-2"})`
  display: flex;
  flex-direction: row;
  gap: 16px;
  align-items: flex-start;
  align-self: stretch;

  @media ${l.o} {
    flex-direction: column;
    max-width: 45%;
    flex: 1 1 0;
  }
`,R=d.U.img.withConfig({displayName:"how-to-use__ImageContainer",componentId:"sc-63a744ec-3"})`
  display: flex;
  border-radius: 8px;
  border: 0.5px solid var(--outline-primary);

  position: relative;
  img {
    position: static !important;
  }
  max-width: 40%;

  @media ${l.o} {
    max-width: 100%;
  }
`,H=d.U.div.withConfig({displayName:"how-to-use__TextContainer",componentId:"sc-63a744ec-4"})`
  display: flex;
  flex-direction: row;
  gap: 8px;
`,D=d.U.div.withConfig({displayName:"how-to-use__ContentTextContainer",componentId:"sc-63a744ec-5"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`,B=d.U.div.withConfig({displayName:"how-to-use__ContentTitle",componentId:"sc-63a744ec-6"})`
  ${c.mJ};

  @media ${l.o} {
    ${c.dM};
  }
`,F=d.U.div.withConfig({displayName:"how-to-use__ContentText",componentId:"sc-63a744ec-7"})`
  ${c.Ex};

  @media ${l.o} {
    ${c.n7};
  }
`,W=["Prepare","Load","Insert","Dispose"],Y=[n.default.how_to_use_prepare,n.default.how_to_use_load,n.default.how_to_use_insert,n.default.how_to_use_dispose],O=["https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Prepare.png","https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Load.png","https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Insert.png","https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Dispose.png"],Z=()=>(0,t.jsx)(p.V,{id:"how-to-use",children:(0,t.jsxs)(z,{children:[(0,t.jsx)(p.r,{children:(0,t.jsx)(p.e,{"data-title":"how-to-use",children:"VS-01™ Step-By-Step"})}),(0,t.jsx)(P,{children:W.map((e,i)=>(0,t.jsxs)(V,{children:[(0,t.jsx)(R,{src:O[i]}),(0,t.jsx)(H,{children:(0,t.jsxs)(D,{children:[(0,t.jsx)(B,{children:e}),(0,t.jsx)(F,{children:Y[i]})]})})]}))})]})});var G=e.i(924848),J=e.i(294093);let Q=d.U.section.withConfig({displayName:"lp-testimonials__TestimonialSection",componentId:"sc-73fc2119-0"})`
  padding: 32px 24px;

  @media ${l.o} {
    padding: 0 48px;
    max-width: 1440px;
    margin: 0 auto;

    .lp-testimonial-carousel > .carousel-dots {
      display: none;
    }
  }
`,X=({testimonials:e})=>(0,t.jsx)(Q,{children:(0,t.jsx)(G.f,{desktopSlidesToShow:3,className:"lp-testimonial-carousel",children:e.map((e,i)=>(0,t.jsx)(J.f,{index:i,content:e,className:"landing-page-testimonial"}))})});var K=e.i(816416);let ee=d.U.div.withConfig({displayName:"timeline__TimelineContainer",componentId:"sc-d6359540-0"})`
  visibility: visible;
`,et=d.U.div.withConfig({displayName:"timeline__TimelineSection",componentId:"sc-d6359540-1"})`
  padding-left: 16px;
  border-left: 1px dashed #778971;
  padding-bottom: ${e=>e.last?"0":"12px"};
`,ei=d.U.div.withConfig({displayName:"timeline__TimelineBorderSection",componentId:"sc-d6359540-2"})`
  border: 10px solid transparent;
  border-bottom: none;
  border-right: none;
  transform: translate(-4px, 2px);
  border-image: ${e=>0===e.index?"url(https://res.cloudinary.com/dljz0lko8/image/upload/q_auto/v1714497141/timelineTriangle.svg) 10":"url(https://res.cloudinary.com/dljz0lko8/image/upload/q_auto/v1714493949/timelineBorderEllipse.svg) 10 round"};
`,eo=d.U.div.withConfig({displayName:"timeline__TimelineDate",componentId:"sc-d6359540-3"})`
  ${c.oz};
  transform: translate(0px, -18px);
`,ea=d.U.div.withConfig({displayName:"timeline__TimelineBody",componentId:"sc-d6359540-4"})`
  ${c.l6}
  margin-bottom: 12px;
  transform: translate(0px, -18px);

  i {
    ${c.l6}
    white-space: nowrap;
    font-style: italic;
  }
`,en=({title:e,text:i,index:o,length:a})=>(0,t.jsxs)(ee,{children:[(0,t.jsx)(ei,{index:o}),(0,t.jsxs)(et,{last:o===a-1,children:[(0,t.jsx)(eo,{children:e}),(0,t.jsx)(ea,{dangerouslySetInnerHTML:(0,K.f)(i)})]})]}),er=d.U.div.withConfig({displayName:"what-to-expect__ContentContainer",componentId:"sc-af2cba45-0"})`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  padding: 20px 0 28px 0;

  @media ${l.o} {
    max-width: 660px;
    margin-right: 114px;
    padding: 0 0 28px 114px;
  }
`,es=[{title:n.default.what_to_expect_day_1,text:n.default.what_to_expect_day_1_content},{title:n.default.what_to_expect_week_1,text:n.default.what_to_expect_week_1_content},{title:n.default.what_to_expect_week_3,text:n.default.what_to_expect_week_3_content},{title:n.default.what_to_expect_ongoing,text:n.default.what_to_expect_ongoing_content}],ed=()=>(0,t.jsx)(p.b,{id:"what-to-expect",children:(0,t.jsxs)(p._,{whatToExpect:!0,children:[(0,t.jsxs)(p.r,{className:"comp1",children:[(0,t.jsx)(p.e,{"data-title":"what-to-expect",children:n.default.what_to_expect_title}),(0,t.jsx)(p.P,{children:n.default.what_to_expect_subtitle})]}),(0,t.jsx)(er,{className:"comp2",children:es.map((e,i,o)=>(0,t.jsx)(en,{title:e.title,text:e.text,index:i,length:o.length}))})]})});var el=e.i(869436),ec=e.i(203828),ep=e.i(200638);let em=d.U.section.withConfig({displayName:"reschedule__RescheduleContainer",componentId:"sc-92cb5f4f-0"})`
  display: flex;
  padding: 40px 24px;
  flex-direction: column;
  gap: 40px;

  @media ${l.o} {
    flex-direction: row;
    padding: 80px 48px;
    margin: auto;
    max-width: 1440px;
    justify-content: space-between;
    gap: 80px;
  }
`,ex=d.U.div.withConfig({displayName:"reschedule__RescheduleModule",componentId:"sc-92cb5f4f-1"})`
  display: flex;
  flex-direction: row;
  gap: 16px;

  @media ${l.o} {
    gap: 32px;
    flex: 1 1 0;
  }
`,eh=d.U.div.withConfig({displayName:"reschedule__ImageContainer",componentId:"sc-92cb5f4f-2"})`
  display: flex;
  width: 75px;
  object-fit: contain;
  border-radius: 8px;
  padding: 24px 16px;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  position: relative;
  overflow: hidden;

  @media ${l.o} {
    width: 150px;
  }
`,eu=d.U.div.withConfig({displayName:"reschedule__ContentContainer",componentId:"sc-92cb5f4f-3"})`
  display: flex;
  padding: 24px 0px;
  flex-direction: column;
  gap: 16px;
  width: -webkit-fill-available;

  @media ${l.o} {
    gap: 24px;
  }
`,eg=d.U.div.withConfig({displayName:"reschedule__TextContentContainer",componentId:"sc-92cb5f4f-4"})`
  display: flex;
  flex-direction: column;

  @media ${l.o} {
    gap: 8px;
  }
`,ef=d.U.div.withConfig({displayName:"reschedule__ContentSubtext",componentId:"sc-92cb5f4f-5"})`
  ${c.l6}

  @media ${l.o} {
    ${c.n7}
  }
`,e_=d.U.div.withConfig({displayName:"reschedule__ContentText",componentId:"sc-92cb5f4f-6"})`
  ${c.yI}

  @media ${l.o} {
    ${c.Bj}
  }
`,ey=d.U.div.withConfig({displayName:"reschedule__ButtonContentContainer",componentId:"sc-92cb5f4f-7"})`
  display: flex;
  flex-direction: row;
  gap: 8px;
  height: 36px;

  @media ${l.o} {
    height: 48px;
  }
`,ew=(0,d.U)(s.default).withConfig({displayName:"reschedule__StyledLink",componentId:"sc-92cb5f4f-8"})`
  text-decoration: none;
  width: -webkit-fill-available;

  &:focus,
  &:hover,
  &:visited,
  &:link,
  &:active {
    text-decoration: none;
  }

  @media ${l.o} {
    width: 80%;
  }
`,ev=d.U.button.withConfig({displayName:"reschedule__ButtonReactivate",componentId:"sc-92cb5f4f-9"})`
  gap: 8px;
  height: 40px;
  color: var(--text-inverse-primary);
  background-color: var(--fill-brand);
  padding: 12px;
  margin-bottom: 24px;
  width: 100%;
  border: none;

  &:hover {
    cursor: pointer;
    color: var(--text-inverse-primary);
  }
`,eb=d.U.button.withConfig({displayName:"reschedule__ButtonSmall",componentId:"sc-92cb5f4f-10"})`
  height: 36px;
  width: 100%;
  white-space: nowrap;
  background-color: ${e=>e.background?e.background:e.$isTransparent?"transparent":"var(--fill-brand)"};
  color: ${e=>e.theme.color?e.theme.color:"#FFFFFF"};
  border: ${e=>e.border?e.border:e.$isTransparent?"1px solid #FFFFFF":0};
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};

  @media ${l.o} {
    height: 48px;
  }
`,eC=({vsSubscriptions:e})=>{let[o,a]=(0,i.useState)(!1),[r,s]=(0,i.useState)(!1),[d,l]=(0,i.useState)(null),[c,m]=(0,i.useState)(null),x=(0,ec.useRouter)(),{reactivate:h}=(0,ep.s)(),u=async e=>{e.preventDefault(),!d||((0,f.f)("Reactivate","VS-01 LP"),await h(d)||x.push(`/account/subscriptions/${d.id}/reactivate`))},g=e.filter(e=>{if("active"===e.state)return e});return(0,i.useEffect)(()=>{d?(m(new Date(d?.current_period_ends_at).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})),d?.state==="active"&&d?.last_order?.order_invoices.length&&d?.last_order?.order_invoices[0].payment_state==="failed"&&s(!0)):(!g||0===g.length)&&e.length?(a(!0),l(e.reduce((e,t)=>{let i=new Date(e.currentPeriodEndsAt);return new Date(t.currentPeriodEndsAt)<i?t:e}))):l(g.reduce((e,t)=>{let i=new Date(e.currentPeriodEndsAt);return new Date(t.currentPeriodEndsAt)<i?t:e}))},[d]),(0,t.jsxs)(em,{children:[(0,t.jsxs)(p.r,{children:[(0,t.jsx)(p.e,{children:"Sync Your Shipments"}),(0,t.jsx)(p.P,{children:n.default.reschedule_text})]}),(0,t.jsxs)(ex,{children:[(0,t.jsx)(eh,{children:(0,t.jsx)($.default,{alt:"VS-01 Tablet",src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714514582/vs-01/Tablet_with_BG.png",fill:!0,objectFit:"cover"})}),o?(0,t.jsxs)(eu,{children:[(0,t.jsx)(eg,{children:(0,t.jsx)(e_,{children:"Cancelled"})}),(0,t.jsx)(ey,{children:(0,t.jsx)(ew,{href:`/account/subscriptions/${d.id}/reactivate`,onClick:u,children:(0,t.jsx)(ev,{type:"button",children:"Reactivate"})})})]}):r?(0,t.jsxs)(eu,{children:[(0,t.jsx)(eg,{children:(0,t.jsx)(e_,{children:"Payment Failed"})}),(0,t.jsx)(ey,{children:(0,t.jsx)(ew,{href:"/account/",onClick:()=>(0,f.f)("Update Payment","VS-01 LP"),children:(0,t.jsx)(ev,{type:"button",children:"Update Payment"})})})]}):(0,t.jsxs)(eu,{children:[(0,t.jsxs)(eg,{children:[(0,t.jsx)(ef,{children:"Next VS-01™ Shipment"}),(0,t.jsx)(e_,{children:c})]}),(0,t.jsxs)(ey,{children:[(0,t.jsx)(eb,{style:{color:"var(--text-primary)"},border:"1px solid var(--outline-primary)",background:"var(--fill-bright)",onClick:()=>{(0,el.t)("Edit Date","VS-01 Member LP",{}),x.push({pathname:"/account/subscriptions",query:{reschedule:d.id}})},children:"Edit Date"}),(0,t.jsx)(eb,{style:{color:"var(--text-inverse-primary)"},border:"1px solid var(--outline-primary)",onClick:()=>{(0,el.t)("Ship Now","VS-01 Member LP",{}),x.push({pathname:"/account/subscriptions",query:{reschedule:d.id,shipNow:!0}})},children:"Ship ASAP"})]})]})]})]})};var e$=e.i(327402),ej=e.i(324767);let eI=d.U.div.withConfig({displayName:"lp-sticky-nav__Container",componentId:"sc-60e501ca-0"})`
  background-color: var(--fill-primary);
  display: flex;
  justify-content: space-between;
  padding: 16px 24px;

  position: fixed;
  top: 0;
  left: 0;
  opacity: ${e=>e.showStickyNav?"1":"0"};
  width: 100%;
  z-index: 2;
  transition: ${e=>e.showStickyNav?"all 0.3s ease":"none"};
  visibility: ${e=>e.showStickyNav?"visible":"hidden"};
  transform: translateY(80px);

  @media ${l.o} {
    justify-content: flex-start;
    gap: 48px;
    padding: 16px 48px;
  }
`,ek=d.U.a.withConfig({displayName:"lp-sticky-nav__StyledLink",componentId:"sc-60e501ca-1"})`
  ${c.l6}
  text-decoration: none;

  &.active {
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`,eN=({showStickyNav:e,activeMenuItem:i})=>(0,t.jsxs)(eI,{id:"lp-mobile-subnav",showStickyNav:e,children:[(0,t.jsx)(ek,{className:"when-to-use"===i?"active":"",href:"#when-to-use","data-section":"when-to-use",onClick:()=>(0,f.f)("When to Use","VS-01 LP Subnav"),children:"When to Use"}),(0,t.jsx)(ek,{className:"how-to-use"===i?"active":"",href:"#how-to-use","data-section":"how-to-use",onClick:()=>(0,f.f)("How to Use","VS-01 LP Subnav"),children:"How to Use"}),(0,t.jsx)(ek,{className:"what-to-expect"===i?"active":"",href:"#what-to-expect","data-section":"what-to-expect",onClick:()=>(0,f.f)("What to Expect","VS-01 LP Subnav"),children:"What to Expect"})]});var eS=e.i(216586),eU=e.i(435187);let eL={page_type:"default",page_class:"page-how-vs01-works",page_name:n.default.page_name,page_title:n.default.page_title,page_description:n.default.page_desc},eT=()=>(0,t.jsxs)(o.default,{children:[(0,t.jsx)("title",{children:`Seed • ${eL.page_title}`}),(0,t.jsx)("meta",{name:"description",content:eL.page_description})]}),eE=({testimonials:e,faqList:o})=>{let[r,s]=(0,i.useState)(!1),[d,l]=(0,i.useState)(""),{data:c,isPending:p}=(0,eU.X)(),[m,x]=(0,i.useState)([]),h=e=>{let{top:t,height:i}=e.getBoundingClientRect();t<=180&&180<t+i&&l(e.dataset.title)};return(0,i.useEffect)(()=>{(0,eS.f)(eL);let e=document.querySelector('[data-title="when-to-use"'),t=document.querySelector('[data-title="how-to-use"'),i=document.querySelector('[data-title="what-to-expect"'),o=()=>{h(e),h(t),h(i),window.scrollY>780?s(!0):s(!1)};return window.addEventListener("scroll",o),()=>{window.removeEventListener("scroll",o)}},[]),(0,i.useEffect)(()=>{if(window.location.hash){let e=document.querySelector(window.location.hash);e&&e.scrollIntoView()}},[]),(0,i.useEffect)(()=>{p||x(c.filter(e=>{if(e.productSku.includes("vs"))return e}))},[c,p]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(eT,{}),(0,t.jsx)(C,{}),(0,t.jsx)(A,{}),(0,t.jsx)(Z,{}),(0,t.jsx)(ed,{}),(0,t.jsx)(X,{testimonials:e}),m.length>0&&(0,t.jsx)(eC,{vsSubscriptions:m}),(0,t.jsx)(e$.f,{title:n.default.lp_scicare_title,subTitle:n.default.scicare_subtitle,introText:n.default.scicare_intro_text,followUpText:n.default.scicare_follow_up_text}),(0,t.jsx)(ej.f,{origin:"LP",heading:"Questions?\nLet us guide you.",subheading:`Explore common FAQs here. For more information, visit our <a href=${a.f.faq}>FAQ page</a>.`,faqList:o}),(0,t.jsx)(eN,{showStickyNav:r,activeMenuItem:d})]})},eq=(0,r.f)(eE);e.s(["HowVS01Works",0,eE,"__N_SSG",0,!0,"default",0,eq],210194)}],923924,(e,t,i)=>{let o="/pdp/how-vs01-works";(window.__NEXT_P=window.__NEXT_P||[]).push([o,()=>e.r(210194)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([o])})},102078,(e,t,i)=>{t.exports={page_name:"How VS-01 Works",page_desc:"Learn how the VS-01 product works.",page_title:"How VS-01 Works",lp_hero_title:"Optimal Vaginal Health Starts Here",lp_hero_subtitle:"A balanced microbiome is the foundation for gynecological, urogenital, and reproductive health—and you’re well on your way.",personal_schedule:"Fill out the calendar inside your VS-01™ pack to keep track of your protocol.",track_your_schedule:"Track your schedule",how_to_use_prepare:"Wash your hands and gently press a VS-01™ vaginal tablet out of the aluminum pack.",how_to_use_load:"Place the tablet into the applicator. The tablet is in the correct place when it's protruding halfway out of the applicator.",how_to_use_insert:"Insert the applicator into your vagina and push the inner tube towards you to release (just like a tampon).",how_to_use_dispose:"Dispose of the applicator in the trash. Note that each applicator is a Class I Medical Device and cannot be recycled.",how_to_use_vaginal_dryness:"If you experience significant vaginal dryness, please consult your doctor or consider taking VS-01™ alongside with a squalene and hyaluronic based vaginal lubricant.",what_to_expect_day_1:"Day 1",what_to_expect_week_1:"Week 1",what_to_expect_week_3:"Week 3",what_to_expect_ongoing:"Month 2 + Ongoing",what_to_expect_day_1_content:"You begin your Month 1 Reset— a balanced vaginal microbiome free from disruption is ahead.",what_to_expect_week_1_content:"You may notice discharge as the tablet dissolves and interacts with your vaginal tissue—to maximize comfort, we recommend inserting at night and wearing a liner or pad.",what_to_expect_week_3_content:"Congratulations on hitting day 21 of your Month 1 Reset. In a randomized double-blind study, this is when 90% of participants reached an optimal vaginal microbiome dominated by <i>L. crispatus.</i>",what_to_expect_ongoing_content:"As you continue your monthly Sustain (2 tablets per month), you may notice day-to-day disruptors don’t impact your vaginal health the way they used to.",when_to_use_title:"Stay on Schedule",when_to_use_subtitle:"Begin VS-01™ the day after your period ends (spotting is okay). If you don’t menstruate regularly, start any time.",what_to_expect_title:"Your First Two Months",what_to_expect_subtitle:"Clinically validated to rapidly replenish beneficial bacteria, restore balance within 21 days, and protect from daily pH disruption ongoing.",pdp_scicare_title:"Meet SciCare",lp_scicare_title:"Speak to SciCare",scicare_subtitle:"Skip the searches—our team of experts is here to answer your questions about the vaginal microbiome, VS-01™, and beyond.",scicare_intro_text:"Hi, I’m Jordie from SciCare. I’m happy to answer any of your VS-01™ questions.",scicare_follow_up_text:"How can I help you?",reschedule_text:"You know your body best-set your VS-01™ schedule to align with what makes sense for your unique cycle. It's best to start Sustain right after your period ends."}}]);

//# debugId=dcb1d61a-82ec-a052-d203-123af8b04016
//# sourceMappingURL=1u9ulkj5-gb5s.js.map