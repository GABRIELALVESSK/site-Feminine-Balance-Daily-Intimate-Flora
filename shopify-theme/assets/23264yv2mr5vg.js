;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="b33bbd4f-9069-7f85-22bc-e3e73f537e79")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[564908,e=>{var i=e.i(363131),t=e.i(760814),a=e.i(341949),r=e.i(297497);let o=t.Q`
  ${(0,r.f)({})}

  main {
    margin-top: var(--flag-margin);
    overflow: hidden;
  }

  #buy-now-button-navi {
    display: none;
  }

  #target-top-block {
    margin-top: 4.5rem;
  }


  // TODO: Schalago -- this block will need to be removed when we launch the redesign
  header {
    background: transparent !important;
    border-color: transparent !important;
    color: var(--text-inverse-primary) !important;
    position: absolute !important;

    * {
      color: inherit !important;
    }
  }

  .site-content {
    padding: 0;
  }

  .site-dot {
    i {
      background-color: var(--text-inverse-primary);
    }
  }

  #site-mobnav-toggle > svg > line {
    stroke: var(--text-primary);
    color: var(--text-inverse-primary);
    fill: var(--fill-primary);
  }
  
  #cart-button-og, #site-basket-counter {
    color: var(--text-inverse-primary);
  }

  .site-footer {
    margin-top: 0;
  }
`,n=t.U.div.withConfig({displayName:"shared-styles__PageContent",componentId:"sc-9ad2ee20-0"})`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  max-width: 439px;
  margin: -1px auto;

  text-align: center;

  #seed-header-svg {
    margin-top: 60px;
  }

  @media ${a.L} {
    padding: 0 20px;
  }
`,d=t.U.h1.withConfig({displayName:"shared-styles__StyledPageHeader",componentId:"sc-9ad2ee20-1"})`
  margin-top: 72px;
  font-family: var(--flag-font-family);
  color: var(--text-inverse-primary);
  font-weight: 350;
  font-size: 48px;
  font-size: 56px;

  @media ${a.L} {
    font-weight: 350;
    font-size: 32px;
    line-height: 40px;
  }
`,l=(0,t.U)(i.U).withConfig({displayName:"shared-styles__StyledText1",componentId:"sc-9ad2ee20-2"})`
  margin-top: 32px;
  padding: 0px;
  color: var(--text-inverse-primary);

  @media ${a.L} {
    text-align: center;
    padding: 0 20px;
  }
`,s=t.U.div.withConfig({displayName:"shared-styles__BackgroundImage",componentId:"sc-9ad2ee20-3"})`
  background-image: url(${"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1717685627/web-onboarding/Desktop/Backgrounds/1x/Textured_Background.png"});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 1000px;
  min-width: min-content;
  overflow: hidden;
  @media ${a.L} {
    background-image: url(${"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1/assets/Seed_textured_background_green_M"});
    width: 100%;
  }
`;e.s(["C",0,s,"g",0,n,"X",0,o,"d",0,d,"M",0,l])},453223,431947,e=>{var i=e.i(391398),t=e.i(309675),a=e.i(760814),r=e.i(62800),o=e.i(260719),n=e.i(363131),d=e.i(341949);let l=a.U.div.withConfig({displayName:"product-review__ProductReviewContainer",componentId:"sc-f6d6e494-0"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-radius: 8px;
  gap: 12px;
  background-color: ${({backgroundColor:e})=>e||"var(--fill-bright)"};
  min-width: 50%;

  @media ${d.I} {
    min-width: 30%;
    gap: 24px;
  }

  @media ${d.o} {
    min-width: 23%;
  }
`,s=a.U.div.withConfig({displayName:"product-review__ImageContainer",componentId:"sc-f6d6e494-1"})`
  width: 100%;

  @media ${d.I} {
    max-width: 360px;
  }

  img {
    border-radius: 8px;
  }
`,c=a.U.div.withConfig({displayName:"product-review__StarRating",componentId:"sc-f6d6e494-2"})`
  display: flex;
  justify-content: center;
  margin-top: 8px;
  margin-bottom: 8px;
`,p=a.U.div.withConfig({displayName:"product-review__NameSection",componentId:"sc-f6d6e494-3"})`
  display: flex;
  align-items: center;
  gap: 8px;

  p {
    margin-top: 5px;
  }
`;e.s(["f",0,({image:e,quote:a,starRating:d,name:m,theme:h})=>(0,i.jsxs)(l,{backgroundColor:h?.backgroundColor,children:[(0,i.jsx)(s,{children:(0,i.jsx)(t.default,{src:e,alt:a,width:120,height:120,layout:"responsive",objectFit:"cover"})}),(0,i.jsx)(c,{children:(()=>{let e=[];for(let t=0;t<d;t++)e.push((0,i.jsx)(o.f,{},t));return e})()}),(0,i.jsx)(n.U,{children:a}),(0,i.jsxs)(p,{children:[(0,i.jsx)(n.T,{children:m.toUpperCase()}),(0,i.jsx)(r.f,{})]})]})],453223);var m=e.i(191788),h=e.i(964717);let g=a.U.div.withConfig({displayName:"simple-carousel__CarouselContainer",componentId:"sc-bf9edd15-0"})`
  display: flex;
  flex-direction: column;
  max-width: ${e=>e.$maxWidth?e.$maxWidth:"100%"};
  position: relative;
`,u=a.U.div.withConfig({displayName:"simple-carousel__NavContainer",componentId:"sc-bf9edd15-1"})`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 18px;
  margin-bottom: 8px;
  justify-content: space-between;
`,x=a.U.button.withConfig({displayName:"simple-carousel__NavButton",componentId:"sc-bf9edd15-2"})`
  border: none;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  background-color: transparent;
  color: var(--fill-brand);
`,f=a.U.div.withConfig({displayName:"simple-carousel__ChildContainer",componentId:"sc-bf9edd15-3"})`
  display: flex;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  overflow-x: scroll;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  // Reusable variables for gap and slide width calculations
  --gap: 12px;
  --desktop-gap: 16px;

  // i realize how ugly this is but it's necessary to properly calculate width
  --slide-width: calc(100% / ${e=>e.$desktopSlidesToShow});
  --max-width: calc(
    (100% - (var(--gap) * (${e=>e.$desktopSlidesToShow} - 1))) /
      ${e=>e.$desktopSlidesToShow}
  );
  --desktop-max-width: calc(
    (
        100% -
          (var(--desktop-gap) * (${e=>e.$desktopSlidesToShow} - 1))
      ) /
      ${e=>e.$desktopSlidesToShow}
  );

  & > * {
    scroll-snap-align: start;
    flex: 0 0 var(--slide-width);
    max-width: var(--max-width);

    @media ${d.o} {
      flex: 0 0 var(--slide-width);
      max-width: var(--desktop-max-width);
    }
  }

  // Only apply the gap to children that are not the last one
  & > *:not(:last-child) {
    margin-right: ${e=>e.$mobileMargin};

    @media ${d.o} {
      margin-right: var(--desktop-gap);
    }
  }

  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
`,y=a.U.div.withConfig({displayName:"simple-carousel__ButtonsContainer",componentId:"sc-bf9edd15-4"})`
  margin-top: -8px;
`;e.s(["f",0,({children:e,maxWidth:t,desktopSlidesToShow:a=1,showNav:r=!1,mobileChildrenMargin:o="12px",navTitle:d})=>{let l=(0,m.useRef)(null),s=(0,m.useRef)(0),[c,p]=(0,m.useState)(!0),[b,w]=(0,m.useState)(!1),v=()=>{if(!l.current)return;let e=l.current.scrollLeft,i=l.current.scrollWidth,t=l.current.clientWidth;p(0===e),w(e+t>=i)};return(0,m.useEffect)(()=>{let e=()=>{s.current=(()=>{if(!l.current)return 0;let e=l.current.children[0];return e?e.getBoundingClientRect().width+(parseFloat(window.getComputedStyle(e).marginRight)||0)+(parseFloat(window.getComputedStyle(l.current).gap)||0):0})(),v()};return e(),window.addEventListener("resize",e),l.current&&l.current.addEventListener("scroll",v),()=>{window.removeEventListener("resize",e),l.current&&l.current.removeEventListener("scroll",v)}},[]),(0,m.useEffect)(()=>{c||(l.current.scrollLeft=0,p(!0))},[e]),(0,i.jsxs)(g,{$maxWidth:t,children:[r?(0,i.jsxs)(u,{children:[d?(0,i.jsx)(n.T,{children:d}):null,(0,i.jsxs)(y,{children:[(0,i.jsx)(x,{onClick:()=>{l.current&&l.current.scrollBy({left:-s.current,behavior:"smooth"})},disabled:c,children:(0,i.jsx)(h.f,{name:"chevron-left",size:"lg"})}),(0,i.jsx)(x,{onClick:()=>{l.current&&l.current.scrollBy({left:s.current,behavior:"smooth"})},disabled:b,children:(0,i.jsx)(h.f,{name:"chevron-right",size:"lg"})})]})]}):null,(0,i.jsx)(f,{ref:l,$desktopSlidesToShow:a,$mobileMargin:o,children:e})]})}],431947)},295378,e=>{var i=e.i(760814);let t=i.q`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,a=i.U.div.withConfig({displayName:"spinner__SiteSpinner",componentId:"sc-a620cbf1-0"})`
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  animation: ${t} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,a])},297497,e=>{var i=e.i(760814),t=e.i(902037),a=e.i(813878),r=e.i(545838),o=e.i(188777);let n=i.m`
  body.ready,
  body.ready html {
    overflow-x: unset;
  }

  img {
    max-width: 100%;
  }
`,d=i.m`
  body {
    opacity: 1 !important;
  }
`,l=i.m`
  .site-content > .container {
    max-width: 100%;
    padding: 0;
  }

  .tableel th {
    font-weight: inherit;
  }
`;e.s(["f",0,({disabled:e=!1,includeLayout:s=!1,includeForms:c=!1,includePdpModule:p=!1})=>i.m`
  ${n}
  ${t.f}
  ${c?o.f:""}
  ${s?r.f:""}
  ${a.f}

  ${!e?d:""}
  ${p?l:""}
`])},62800,e=>{var i=e.i(391398);e.s(["f",0,({fill:e="var(--fill-brand)",stroke:t="var(--fill-primary)"})=>(0,i.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:(0,i.jsxs)("g",{id:"check-circle",children:[(0,i.jsx)("path",{id:"Icon",d:"M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z",fill:e}),(0,i.jsx)("path",{id:"Icon_2",d:"M9 12L11 14L15 10",stroke:t,strokeLinecap:"square"})]})})])},260719,e=>{var i=e.i(391398);e.s(["f",0,({height:e="24",width:t="24",fill:a="#EBB057"})=>(0,i.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:e,viewBox:"0 0 24 24",fill:"none",children:(0,i.jsx)("g",{id:"star-01",children:(0,i.jsx)("path",{id:"Icon",d:"M11.2827 3.45356C11.5131 2.98662 11.6284 2.75315 11.7848 2.67856C11.9209 2.61366 12.0791 2.61366 12.2152 2.67856C12.3717 2.75315 12.4869 2.98662 12.7174 3.45356L14.9041 7.88353C14.9721 8.02138 15.0061 8.0903 15.0558 8.14382C15.0999 8.1912 15.1527 8.22959 15.2113 8.25687C15.2776 8.28767 15.3536 8.29878 15.5057 8.32102L20.397 9.03595C20.9121 9.11124 21.1696 9.14888 21.2888 9.27468C21.3925 9.38414 21.4412 9.53454 21.4215 9.68402C21.3988 9.85582 21.2124 10.0374 20.8395 10.4006L17.3014 13.8467C17.1912 13.9541 17.136 14.0078 17.1004 14.0717C17.0689 14.1283 17.0487 14.1905 17.0409 14.2548C17.0321 14.3274 17.0451 14.4032 17.0711 14.555L17.906 19.4224C17.994 19.9357 18.038 20.1924 17.9553 20.3447C17.8833 20.4773 17.7554 20.5702 17.6071 20.5977C17.4366 20.6293 17.2061 20.5081 16.7451 20.2657L12.3724 17.9661C12.2361 17.8944 12.168 17.8586 12.0962 17.8445C12.0327 17.8321 11.9673 17.8321 11.9038 17.8445C11.832 17.8586 11.7639 17.8944 11.6277 17.9661L7.25492 20.2657C6.79392 20.5081 6.56341 20.6293 6.39297 20.5977C6.24468 20.5702 6.11672 20.4773 6.04474 20.3447C5.962 20.1924 6.00603 19.9357 6.09407 19.4224L6.92889 14.555C6.95491 14.4032 6.96793 14.3274 6.95912 14.2548C6.95132 14.1905 6.93111 14.1283 6.89961 14.0717C6.86402 14.0078 6.80888 13.9541 6.69859 13.8467L3.16056 10.4006C2.78766 10.0374 2.60121 9.85582 2.57853 9.68402C2.55879 9.53454 2.60755 9.38414 2.71125 9.27468C2.83044 9.14888 3.08797 9.11124 3.60304 9.03595L8.49431 8.32102C8.64642 8.29878 8.72248 8.28767 8.78872 8.25687C8.84736 8.22959 8.90016 8.1912 8.94419 8.14382C8.99391 8.0903 9.02793 8.02138 9.09597 7.88353L11.2827 3.45356Z",fill:a})})})])},38505,e=>{var i=e.i(391398),t=e.i(191788),a=e.i(855938),r=e.i(760814),o=e.i(958678),n=e.i(341949),d=e.i(309675);let l=r.q`
  0% {
    transform: scale(1);
    width: 120px;
    height: 120px;
  }
  100% {
    transform: scale(1);
    width: 280px;
    height: 280px;
  }
`,s="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1726082183/daily-synbiotic/Target-animation/589a5863fe2e6d21ec065760d74a851d27303059.png",c="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1726082179/daily-synbiotic/Target-animation/5c6690e1e4f6e5ba4cc36f443b0023594dc94746.png",p="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1726082169/daily-synbiotic/Target-animation/f9af9e8ce3a127ee5cf39d86831f1f8918a9e7da.png",m="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1726082159/daily-synbiotic/Target-animation/2a796d30bc35a24632dc4f7eb64808e599cb0db5.png",h="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1726082129/daily-synbiotic/Target-animation/46bc56c0ac6b0262b3f0dfd2c69dd6dd89bc601f.png",g=100/15,u=r.q`
  0% {
    background-color: transparent;
    opacity: 0;
  }
  ${+g}% {
    background-image: url(${c});
    opacity: 0;
  }
  ${3*g}% {
    background-image: url(${c});
    opacity: 1;
  }
  ${6*g}% {
    background-image: url(${s});
    opacity: 1;
  }
  ${9*g}% {
    background-image: url(${p});
    opacity: 1;
  }
  ${12*g}% {
    background-image: url(${m});
    opacity: 1;
  }
  ${15*g}% {
    background-image: url(${h});
    opacity: 1;
  }
`,x=r.U.div.withConfig({displayName:"target-circle-image__OuterCircleContainer",componentId:"sc-d358a45-0"})`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 400px;
  height: 400px;
  position: relative;
`,f=r.U.div.withConfig({displayName:"target-circle-image__AnimatedImage",componentId:"sc-d358a45-1"})`
  position: relative;
  border-radius: 50%;
  overflow: hidden;
  background-size: cover;
  transform-origin: center; /* Ensure the circle grows from the center */
  animation:
    ${l} 4s cubic-bezier(0.65, 0, 0.35, 1) forwards 0.04s,
    ${u} 4s cubic-bezier(0.65, 0, 0.35, 1) forwards;
`,y=[c,s,p,h,m],b=()=>(0,i.jsxs)(x,{children:[y.map((e,t)=>(0,i.jsx)(d.default,{src:e,alt:"image",width:0,height:0},"image"+t)),(0,i.jsx)(f,{})]});var w=e.i(295378);let v="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1717685627/web-onboarding/Desktop/Backgrounds/1x/Textured_Background.png",j="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1/assets/Seed_textured_background_green_M",_=100/15,C=r.q`
  ${0*_}% {
    background-color: white;
    opacity: 1;
  }
  ${2*_}% {
    background-color: var(--fill-primary);
    opacity: 1;
  }
  ${4*_}% {
    background-color: var(--fill-secondary);
    opacity: 1;
  }
  ${6*_}% {
    background-color: var(--guidance-secondary);
    opacity: 1;
  }
  ${8*_}% {
    background-color: var(--fill-brand);
    opacity: 1;
  }
  ${10*_}% {
    background-color: var(--fill-brand);
    opacity: 1;
  }
  ${12*_}% {
    background-color: 'transparent';
    opacity: 1;
  }
  ${15*_}% {
    background-color: 'transparent';
    opacity: 1;
  }
`,k=r.U.div.withConfig({displayName:"image-and-email-capture__BackgroundContainer",componentId:"sc-febd147-0"})`
  position: relative;
  width: 100%;
  height: 100%;
`,I=r.U.div.withConfig({displayName:"image-and-email-capture__Overlay",componentId:"sc-febd147-1"})`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  animation: ${C} 4s cubic-bezier(0.65, 0, 0.35, 1) forwards;
`,S=r.U.div.withConfig({displayName:"image-and-email-capture__GreenContainer",componentId:"sc-febd147-2"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;

  background:
    linear-gradient(180deg, rgba(28, 58, 19, 0) 0%, var(--fill-brand) 100%),
    url(${v}) lightgray 50% / cover no-repeat;

  @media ${n.L} {
    background:
      linear-gradient(180deg, rgba(28, 58, 19, 0) 0%, var(--fill-brand) 100%),
      url(${j}) lightgray 50% / cover no-repeat;
  }

  padding: 20px;
  padding-top: 60px;

  H2 {
    color: var(--text-inverse-primary);
  }

  p {
    color: var(--text-inverse-primary);
    text-align: center;
  }

  animation: ${C} 4s cubic-bezier(0.65, 0, 0.35, 1) forwards;
`,$=r.q`
  0% {
    opacity: 0;
    transform: translateY(20px); /* Start 20px below */
  }
  ${13*_}% {
    opacity: 0;
    transform: translateY(20px); /* Start 20px below */
  }
  ${15*_}% {
    opacity: 1;
    transform: translateY(0); /* End at the original position */
  }
`,N=r.U.div.withConfig({displayName:"image-and-email-capture__ContentContainer",componentId:"sc-febd147-3"})`
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: ${$} 4s linear forwards
  margin-top: 16px;
  max-width: 430px;

  @media ${n.g} {
    max-width: 320px;
  }
  #site-spinner {
    margin-top: 24px;
    width: 50px;
    height: 50px;
  }
`,L=r.U.div.withConfig({displayName:"image-and-email-capture__SpinnerContainer",componentId:"sc-febd147-4"})`
  height: 100px;
`,U=r.U.h1.withConfig({displayName:"image-and-email-capture__StyledTitle",componentId:"sc-febd147-5"})`
  color: var(--text-inverse-primary);
  text-align: center;
  font-weight: 300;
  font-size: 50px;
  line-height: 50px;
`,D=r.U.p.withConfig({displayName:"image-and-email-capture__StyledText",componentId:"sc-febd147-6"})`
  margin: 1rem 0;
  color: var(--text-inverse-primary) !important;
  width: 102%;
`,T="lightbox-inline-form-bbc7b6c1-d741-4303-be4d-5a20d3aab4c8",z=(0,r.U)(d.default).withConfig({displayName:"image-and-email-capture__DesktopImagePreload",componentId:"sc-febd147-7"})`
  display: none;

  @media ${n.o} {
    display: block;
  }
`,B=(0,r.U)(d.default).withConfig({displayName:"image-and-email-capture__MoblieImagePreload",componentId:"sc-febd147-8"})`
  display: block;

  @media ${n.o} {
    display: none;
  }
`,R=()=>{let[e,a]=(0,t.useState)(!0);return(0,t.useEffect)(()=>{let e=()=>{let e=`lightbox-iframe-${T.split("lightbox-inline-form-")[1]}`;document.querySelector(`iframe[id="${e}"]`)&&a(!1)};e();let i=setInterval(e,500);return()=>{clearInterval(i)}},[]),(0,i.jsx)(k,{children:(0,i.jsxs)(S,{id:"target-top-block",children:[(0,i.jsx)(I,{}),(0,i.jsx)(z,{src:v,alt:"",width:0,height:0}),(0,i.jsx)(B,{src:j,alt:"",width:0,height:0}),(0,i.jsx)(b,{}),(0,i.jsxs)(N,{children:[(0,i.jsx)(U,{children:"Save on Seed"}),(0,i.jsx)(D,{children:"Not ready to restock? Enter your email below and we'll send you a code to use anytime."}),(0,i.jsx)("div",{id:T,style:{textAlign:"center",color:"white"}}),e?(0,i.jsx)(L,{children:(0,i.jsx)(w.f,{id:"site-spinner"})}):null]})]})})};var P=e.i(329452);let q=({fillColor:e})=>(0,i.jsx)("svg",{width:"19",height:"18",viewBox:"0 0 19 18",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,i.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.00001 0.166504C10.5566 0.166504 12.0192 0.569141 13.2893 1.27595L12.55 2.01522C11.4843 1.4725 10.2779 1.1665 9.00001 1.1665C4.67377 1.1665 1.16667 4.67361 1.16667 8.99984C1.16667 13.3261 4.67377 16.8332 9.00001 16.8332C13.3109 16.8332 16.8085 13.3508 16.8332 9.04571L17.7872 8.09169C17.8177 8.39026 17.8333 8.69322 17.8333 8.99984C17.8333 13.8784 13.8785 17.8332 9.00001 17.8332C4.12149 17.8332 0.166672 13.8784 0.166672 8.99984C0.166672 4.12132 4.12149 0.166504 9.00001 0.166504ZM9.35356 11.5758L18.798 2.13139L18.0909 1.42428L9 10.5152L5.46467 6.97983L4.75756 7.68694L8.64645 11.5758L9 11.9294L9.35356 11.5758Z",fill:e||"#1C3A13"})});var E=e.i(363131),A=e.i(148225);let O=r.U.div.withConfig({displayName:"styles__Discount",componentId:"sc-13a90497-0"})`
  text-decoration: line-through;
  color: var(--text-disabled) !important;

  p {
    color: var(--text-disabled);
  }
`,M=r.U.div.withConfig({displayName:"styles__DiscountPill",componentId:"sc-13a90497-1"})`
  background-color: var(--guidance-primary);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 5px;
`,Y=r.U.h2.withConfig({displayName:"styles__TargetH2",componentId:"sc-13a90497-2"})`
  ${A.Bj}
  color: #1C3A13;
`,H=r.U.div.withConfig({displayName:"styles__Row",componentId:"sc-13a90497-3"})`
  margin: 0.5rem 0;
  width: 100%;

  &.center {
    text-align: center;
  }
`;var F=e.i(833874),W=e.i(115669),X=e.i(312895);let K=(e,i)=>(0,W.i)(e-e*i),G=()=>{let{getProduct:e}=(0,t.useContext)(F.R),i=e(X.g.DAILY_SYNBIOTIC).price,a=e(X.g.PDS08_DAILY_KIDS_PROBIOTIC).price,r=(0,W.i)(i),o=(0,W.i)(a);return{ds01DiscountText:K(i,.2),pds08DiscountText:K(a,.2),ds01PriceText:r,pds08PriceText:o}},V=r.U.div.withConfig({displayName:"sales-pitch-section__SalesPitchContainer",componentId:"sc-a947a3b7-0"})`
  display: flex;
  background-color: var(--fill-secondary);
  border-radius: 10px;
  margin: 1.5rem;
  padding: 24px 16px;
  gap: 1rem;

  .desktop {
    display: none;
  }

  @media ${n.I} {
    margin: 1.5rem;
    padding: 2rem;
    gap: 1rem;
  }

  @media ${n.L} {
    flex-direction: column;
  }

  @media ${n.o} {
    margin: 3rem;
    padding: 3rem 2rem;
    gap: 1rem;
    flex-direction: row;
  }

  @media (min-width: 1325px) {
    .desktop {
      display: flex;
    }
    .mobile {
      display: none;
    }
  }

  box-sizing: border-box;
`,Z=r.U.div.withConfig({displayName:"sales-pitch-section__SubscriptionDataSection",componentId:"sc-a947a3b7-1"})`
  display: flex;
  flex-direction: column;
  min-width: 50%;
  h2 {
    margin-bottom: 1.5rem;
  }

  @media ${n.I} {
    padding-right: 3rem;
  }
`,J=r.U.div.withConfig({displayName:"sales-pitch-section__WhySubscribeSection",componentId:"sc-a947a3b7-2"})`
  display: flex;
  flex-direction: column;
`,Q=r.U.div.withConfig({displayName:"sales-pitch-section__SubscriptionDataCard",componentId:"sc-a947a3b7-3"})`
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  max-width: 100%;
  background-color: white;
  padding: 1.5rem;
  border-radius: 10px;
  margin-top: 1.5rem;
`,ee=r.U.div.withConfig({displayName:"sales-pitch-section__PriceBlock",componentId:"sc-a947a3b7-4"})`
  display: flex;
  flex-direction: column;
  ${({borderRight:e})=>e?"border-right: 1px solid var(--outline-neutral)":"none"};
  width: 33.33%;
  max-width: 33.33%;

  #your-price {
    color: #4DBF29;
  }
`,ei=r.U.div.withConfig({displayName:"sales-pitch-section__PitchRow",componentId:"sc-a947a3b7-5"})`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 1rem 0;

  svg {
    min-width: 20px;
    margin-right: 1rem;
  }

  border-bottom: 1px solid var(--outline-neutral);
  ${({last:e})=>e&&"border-bottom: none"};
`,et=["$10 monthly savings on DS-01®","Whole body health, delivered monthly","Free travel vial with your Welcome Kit","Free flexible shipping in the US","Sustainable refill system to minimize waste","Access to SciCare for all health and product-related questions","30-day risk-free guarantee"],ea=()=>{let{ds01PriceText:e,ds01DiscountText:t}=G();return(0,i.jsxs)(V,{children:[(0,i.jsxs)(Z,{children:[(0,i.jsxs)(Y,{children:["Unlock Monthly Savings With a",(0,i.jsx)("br",{}),"DS-01® Subscription"]}),(0,i.jsx)(E.X,{children:"Save $10 monthly, plus an additional 20% off your first order*."}),(0,i.jsxs)(Q,{children:[(0,i.jsxs)(P.f,{theme:{justify:"space-between"},children:[(0,i.jsx)(E.X,{children:"DS-01®"}),(0,i.jsx)(M,{className:"mobile",children:(0,i.jsx)(E.j,{children:"20% off"})})]}),(0,i.jsxs)(P.f,{className:"body",theme:{margin:"1rem 0",justify:"space-around"},children:[(0,i.jsxs)(ee,{borderRight:!0,children:[(0,i.jsx)(E.X,{children:"Store price"}),(0,i.jsx)(O,{children:(0,i.jsx)(E.a,{children:"$59.99"})})]}),(0,i.jsxs)(ee,{borderRight:!0,children:[(0,i.jsx)(E.X,{children:"Seed price"}),(0,i.jsx)(O,{children:(0,i.jsx)(E.a,{children:e})})]}),(0,i.jsxs)(ee,{children:[(0,i.jsx)(E.X,{id:"your-price",children:"Your price"}),(0,i.jsxs)(P.f,{theme:{padding:"none"},children:[(0,i.jsx)(E.a,{children:t}),(0,i.jsx)(M,{className:"desktop",children:(0,i.jsx)(E.j,{children:"20% off"})})]})]})]}),(0,i.jsx)(E.Y,{children:"*20% off your first month for new members only."})]})]}),(0,i.jsxs)(J,{children:[(0,i.jsx)(P.f,{children:(0,i.jsx)(E.T,{children:"WHY BECOME A MEMBER?"})}),et.map((e,t)=>(0,i.jsxs)(ei,{last:t===et.length-1,children:[(0,i.jsx)(q,{}),(0,i.jsx)(E.X,{children:e})]},t))]})]})},er=({productDesc:e,headerFirstLine:t,headerSecondLine:a,className:r})=>(0,i.jsxs)("div",{className:r,children:[(0,i.jsx)(H,{children:(0,i.jsx)(E.T,{className:"faded-text",children:e})}),(0,i.jsx)(H,{children:(0,i.jsxs)(Y,{children:[" ",t,(0,i.jsx)("br",{}),a]})})]});var eo=e.i(720549),en=e.i(41158),ed=e.i(869436);let el=(0,r.U)(er).withConfig({displayName:"product-heroes__MobileProductHeader",componentId:"sc-8f1e5e11-0"})`
  visibility: hidden;
  height: 0;
  width: 0;
  overflow: hidden;
  padding: 0 1rem;

  @media ${n.v} {
    visibility: visible;
    height: auto;
    width: 100%;
    overflow: visible;
  }
`,es=(0,r.U)(er).withConfig({displayName:"product-heroes__DesktopProductHeader",componentId:"sc-8f1e5e11-1"})`
  @media ${n.v} {
    visibility: hidden;
    height: 0px;
  }
`,ec=r.U.div.withConfig({displayName:"product-heroes__ProductHeroContainer",componentId:"sc-8f1e5e11-2"})`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: '2rem 0';
  padding: 50px 75px;
  color: var(--text-inverse-primary);

  @media ${n.v} {
    flex-direction: column;
    padding: 50px 25px;

    &.hero-2 {
      flex-direction: column-reverse;
    }
  }

  #ds-01-jar {
    min-width: 320px;
    max-width: 500px;
  }

  #pds-kit {
    min-width: 320px;
    max-width: 500px;
  }
`,ep=r.U.div.withConfig({displayName:"product-heroes__ProductDetailsDisplay",componentId:"sc-8f1e5e11-3"})`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  flex-direction: column;
  width: 50%;
  padding: 0 1rem;

  .faded-text {
    color: var(--text-disabled);
  }

  .align-center {
    align-self: center;
  }

  a {
    text-decoration: underline;
  }

  @media ${n.v} {
    width: 100%;
    .desktop-product-header {
      visibility: hidden;
      height: 0px;
    }
  }
`,em=r.U.div.withConfig({displayName:"product-heroes__ImageContainer",componentId:"sc-8f1e5e11-4"})`
  display: flex;
  justify-content: center;
  align-items: center;
`,eh=(0,r.U)(eo.f).withConfig({displayName:"product-heroes__ButtonStyled",componentId:"sc-8f1e5e11-5"})`
  font-family: var(--flag-font-family);
  font-weight: 500;
`,eg=()=>{let{openCart:e}=(0,t.useContext)(a.$),{ds01DiscountText:r,ds01PriceText:o,pds08DiscountText:n,pds08PriceText:l}=G(),s=i=>{let t={[X.g.DAILY_SYNBIOTIC]:"Start DS-01",[X.g.PDS08_DAILY_KIDS_PROBIOTIC]:"Start PDS-08","vs-01":"Start VS-01"};(0,ed.z)("Button Clicked",{buttonName:t[i],location:window.location.pathname}),e({skus:[i],promoCode:"TARGET20"})},c=e=>{(0,ed.t)("View Full Product Details",window.location.pathname,{product:e})};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(ec,{children:[(0,i.jsx)(el,{productDesc:"DAILY GUT + WHOLE BODY HEALTH",headerFirstLine:"DS-01®",headerSecondLine:"Daily Synbiotic"}),(0,i.jsx)(em,{children:(0,i.jsx)(d.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1724856865/daily-synbiotic/ds-target.png",width:660,height:320,alt:"Synbitoic jar and travel vail",id:"ds-01-jar",layout:"responsive"})}),(0,i.jsxs)(ep,{children:[(0,i.jsx)(es,{productDesc:"DAILY GUT + WHOLE BODY HEALTH",headerFirstLine:"DS-01®",headerSecondLine:"Daily Synbiotic"}),(0,i.jsx)(H,{children:(0,i.jsx)(E.X,{children:"2-in-1 probiotic and prebiotic to support whole body benefits in and beyond the gut, including healthy regularity, ease of bloating, immune function, skin health, heart health, and gut-barrier integrity."})}),(0,i.jsxs)(P.f,{children:[(0,i.jsx)(O,{children:(0,i.jsx)(E.a,{children:o})}),(0,i.jsx)(E.a,{children:r}),(0,i.jsx)(M,{children:(0,i.jsx)(E.j,{children:"20% off 1st month"})})]}),(0,i.jsx)(H,{children:(0,i.jsx)(E.v,{className:"faded-text",children:"Free Welcome Kit with order"})}),(0,i.jsx)(H,{children:(0,i.jsx)(eh,{className:"button","data-testid":"add-to-cart-cta",onClick:()=>s(X.g.DAILY_SYNBIOTIC),type:"button",children:"Start Now"})}),(0,i.jsx)(H,{className:"center",children:(0,i.jsx)(en.default,{href:"/daily-synbiotic",onClick:()=>c("DS-01"),children:"View full product details"})})]})]}),(0,i.jsxs)(ec,{className:"hero-2",children:[(0,i.jsxs)(ep,{children:[(0,i.jsx)(es,{productDesc:"DAILY GUT + IMMUNE HEALTH FOR KIDS",headerFirstLine:"PDS-08®",headerSecondLine:"Pediatric Daily Synbiotic"}),(0,i.jsx)(H,{children:(0,i.jsx)(E.X,{children:"2-in-1 probiotic and prebiotic with 5g of fiber to support healthy regularity, healthy stool consistency, and immune health in children ages 3-17 with intermittent constipation."})}),(0,i.jsxs)(P.f,{children:[(0,i.jsx)(O,{children:(0,i.jsx)(E.a,{children:l})}),(0,i.jsx)(E.a,{children:n}),(0,i.jsx)(M,{children:(0,i.jsx)(E.j,{children:"20% off 1st month"})})]}),(0,i.jsx)(H,{children:(0,i.jsx)(E.v,{className:"faded-text",children:"Free Welcome Kit with order"})}),(0,i.jsx)(H,{children:(0,i.jsx)(eh,{className:"button","data-testid":"add-to-cart-cta",onClick:()=>s(X.g.PDS08_DAILY_KIDS_PROBIOTIC),type:"button",children:"Start Now"})}),(0,i.jsx)(H,{className:"center",children:(0,i.jsx)(en.default,{href:"/pds08-daily-kids-probiotic",onClick:()=>c("PDS-08"),children:"View full product details"})})]}),(0,i.jsx)(em,{children:(0,i.jsx)(d.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1649204580/pediatric-daily-synbiotic/pds-target.png",width:500,height:280,id:"pds-kit",alt:"Pediatric synbitoic kit",layout:"responsive"})}),(0,i.jsx)(el,{productDesc:"DAILY GUT + IMMUNE HEALTH FOR KIDS",headerFirstLine:"PDS-08®",headerSecondLine:"Pediatric Daily Synbiotic"})]})]})};var eu=e.i(453223),ex=e.i(431947);let ef=r.U.section.withConfig({displayName:"testimonial-carousel__Container",componentId:"sc-881397c6-0"})`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 5rem 0 5rem 3rem;

  @media ${n.g} {
    padding: 4rem 0 4rem 2rem;
    border-top: 1px solid var(--outline-neutral);
  }

  @media ${n.I} {
    flex-direction: row;
  }

  @media ${n.o} {
    margin-top: 62px;
    padding: 3rem 1.5rem;
  }

  max-width: 1440px;
  @media ${n.o} {
    margin: auto;
    margin-top: 100px;

    padding: 5rem 3rem 5rem 6rem;
  }

  @media ${n.v} {
    h2 {
      font-size: 36px !important;
    }
  }
`,ey=r.U.div.withConfig({displayName:"testimonial-carousel__StyledH2Wrapper",componentId:"sc-881397c6-1"})`
  min-width: 30%;
  color: #000;
  margin: 0px 12px 20px 0px;

  @media ${n.o} {
    margin: 0px 20px 0px 0px;
  }
`,eb=[{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397488/daily-synbiotic/jillian-e-review_2x.jpg",quote:"”It’s really helping my daily bowel movements and keeping me regular.”",starRating:5,name:"Jillian E."},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397487/daily-synbiotic/cameron-b-review_2x.jpg",quote:"“I felt really good throughout the day. I became regular. In about two weeks after taking it, I wasn't bloated.”",starRating:5,name:"Cameron B."},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397487/daily-synbiotic/alice-v-review.png",quote:"“The first thing I do when I get up in the morning is have my Seed with water. And then I poop, and I just feel great.”",starRating:5,name:"Alice V."},{image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1718397487/daily-synbiotic/zam-t-review_2x.jpg",quote:"“I immediately noticed how much lighter I felt around my belly. It really helps me stay regular, and you’re not bloated at all.”",starRating:5,name:"ZAM T."}],ew=()=>(0,i.jsxs)(ef,{children:[(0,i.jsx)(ey,{children:(0,i.jsxs)(Y,{children:["Real Results,",(0,i.jsx)("br",{}),"From Real Members"]})}),(0,i.jsx)(ex.f,{desktopSlidesToShow:4,children:eb.map((e,t)=>(0,i.jsx)(eu.f,{image:e.image,quote:e.quote,starRating:e.starRating,name:e.name,theme:{backgroundColor:"var(--fill-secondary)"}},t))})]});var ev=e.i(564908);let ej=r.U.div.withConfig({displayName:"target__TestimonialContainer",componentId:"sc-7d1deffc-0"})`
  background-color: var(--fill-secondary);
`,e_=r.U.div.withConfig({displayName:"target__PageDesign",componentId:"sc-7d1deffc-1"})`
  margin-top: -80px;
  padding: 0;
`;e.s(["__N_SSG",0,!0,"default",0,()=>{let{setPromoCode:e}=(0,t.useContext)(a.$);return e("TARGET20"),(0,i.jsxs)(e_,{children:[(0,i.jsx)(ev.X,{}),(0,i.jsxs)(o.default,{children:[(0,i.jsx)("title",{children:"Seed • Target"}),(0,i.jsx)("meta",{name:"description",content:"Seed Gut Reset exclusively available at Target. Save when you shop direct from Seed."}),(0,i.jsx)("meta",{name:"robots",content:"noindex"})]}),(0,i.jsx)(R,{}),(0,i.jsx)(ea,{}),(0,i.jsx)(eg,{}),(0,i.jsx)(ej,{children:(0,i.jsx)(ew,{})})]})}],38505)}],813271,(e,i,t)=>{let a="/target";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(38505)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([a])})}]);

//# debugId=b33bbd4f-9069-7f85-22bc-e3e73f537e79
//# sourceMappingURL=0h3khnak6oos0.js.map