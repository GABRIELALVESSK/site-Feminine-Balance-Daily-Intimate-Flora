;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="f31523f4-e039-4ea5-0ebd-d775b311dc1e")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,342368,i=>{var e=i.i(391398),t=i.i(760814),a=i.i(710760),o=i.i(455468),n=i.i(309675),l=i.i(993579),s=i.i(816416),r=i.i(341949);let d=t.q`
  from {
    visibility: hidden;
  }
  to {
    visibility: visible;
  }
`,c=t.q`
  from {
    visibility: visible;
  }
  to {
    visibility: hidden;
  }
`,p=t.U.details.withConfig({displayName:"accordion__Details",componentId:"sc-d12a336c-0"})`
  display: block;
  font-family: var(--flag-font-family);
  &:not(:first-child) {
    margin-top: -1px;
  }
  border-top: 1px solid ${({$borderColor:i})=>i};
  ${({$borderRight:i,$borderColor:e})=>i?`border-right: 1px solid ${e}`:""};
  ${({$borderLeft:i,$borderColor:e})=>i?`border-left: 1px solid ${e}`:""};

  &[open] {
    border-bottom: ${({$borderBottomOpened:i})=>i||"0"};
  }
`,g=t.U.summary.withConfig({displayName:"accordion__Summary",componentId:"sc-d12a336c-1"})`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  transition: padding-bottom 0.25s ease;
  padding: ${({$titlePadding:i})=>i||"var(--spacing-24) 0"};
  cursor: pointer;

  /* Hide the default disclosure triangle in Safari */
  &::-webkit-details-marker {
    display: none;
  }
`,m=t.U.div.withConfig({displayName:"accordion__TitleContainer",componentId:"sc-d12a336c-2"})`
  display: flex;
  flex-direction: column;
`,u=t.U.div.withConfig({displayName:"accordion__TitleAndThumbnailContainer",componentId:"sc-d12a336c-3"})`
  display: flex;
  align-items: center;

  img {
    margin-right: ${({$thumbnailMarginRight:i})=>i||"0"};
  }
`,f=t.U.div.withConfig({displayName:"accordion__Title",componentId:"sc-d12a336c-4"})`
  font-family: var(--flag-font-family);
  line-height: 1.5 !important;
  font-size: ${({$titleFontSize:i})=>i||"14px"};
  padding-right: 50px;
  font-weight: ${({$titleFontWeight:i})=>i||"500"};

  * {
    font-weight: 500;
    font-size: 16px;
    line-height: 1.5 !important;
  }
`,h=t.U.div.withConfig({displayName:"accordion__Subtitle",componentId:"sc-d12a336c-5"})`
  font-size: ${({$subtitleFontSize:i})=>i||"14px"};
  font-weight: ${({$subtitleFontWeight:i})=>i||"400"};
`,x=t.U.div.withConfig({displayName:"accordion__Icon",componentId:"sc-d12a336c-6"})`
  display: flex;
  align-items: flex-start;
  height: 100%;
  margin-right: ${({$iconMargin:i})=>i||"var(--spacing-8)"};
  ${({$iconPaddingTop:i})=>i?`padding-top: ${i};`:""};

  svg {
    fill: ${({$iconColor:i})=>i};
    stroke: ${({$iconColor:i})=>i};
    transform: translateY(2px);

    * {
      fill: ${({$iconColor:i})=>i};
      stroke: ${({$iconColor:i})=>i};
    }
  }
`,b=(0,t.U)(x).withConfig({displayName:"accordion__IconPlus",componentId:"sc-d12a336c-7"})`
  ${p}[open] & {
    display: none;
  }
`,y=(0,t.U)(x).withConfig({displayName:"accordion__IconMinus",componentId:"sc-d12a336c-8"})`
  display: none;

  ${p}[open] & {
    display: flex;
  }

  svg {
    transform: translateY(8px);
  }
`,v=t.U.div.withConfig({displayName:"accordion__Body",componentId:"sc-d12a336c-9"})`
  visibility: hidden;
  animation: ${c} ${({$closeSpeed:i})=>i||"0.25s"}
    ease-out;
  height: auto;
  max-height: 0;
  overflow: hidden;
  display: flex;
  transition: max-height ${({$closeSpeed:i})=>i||"0.25s"} ease-out;
  transition-delay: 0s;

  ${({$borderRight:i,$borderColor:e})=>i?`border-right: 1px solid ${e}`:""};
  ${({$borderLeft:i,$borderColor:e})=>i?`border-left: 1px solid ${e}`:""};

  ${p}[open] + & {
    visibility: visible;
    animation: ${d} ${({$openSpeed:i})=>i||"0.75s"} ease;
    height: auto;
    overflow: hidden;
    max-height: ${({$maxOpenHeight:i})=>i||"500px"};
    transition: max-height ${({$openSpeed:i})=>i||"0.75s"} ease;
    transition-delay: 0s;
  }

  p {
    display: block;
  }

  p:empty {
    margin: var(--spacing-24) 0 0;
  }

  p:first-child {
    margin-top: 0;
    padding-top: 0;
  }

  p:not(:first-child) {
    margin-top: var(--spacing-24);
  }
`,j=t.U.div.withConfig({displayName:"accordion__Container",componentId:"sc-d12a336c-10"})`
  padding: ${({$desktopPaddingVertical:i})=>i||"var(--spacing-24)"}
    0;
  border-top: 0;
  text-align: left;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  background: transparent;

  @media ${r.g} {
    padding: ${({$containerPaddingTop:i})=>i||"0"}
      ${({$containerPaddingRight:i})=>i||"0"}
      var(--spacing-24)
      ${({$containerPaddingLeft:i})=>i||"0"};
  }

  > * {
    line-height: 1.5;
    font-size: 14px;
    margin-bottom: var(--spacing-8);
    &:last-child {
      margin-bottom: var(--spacing-24);
      @media ${r.g} {
        margin-bottom: 0;
      }
    }
  }
`,_=t.U.div.withConfig({displayName:"accordion__HtmlContentContainer",componentId:"sc-d12a336c-11"})`
  p {
    ${({$fontSize:i})=>i?`font-size: ${i};`:""}
  }
`,$=t.U.div.withConfig({displayName:"accordion__BottomBorder",componentId:"sc-d12a336c-12"})`
  border-bottom: 1px solid ${({$borderColor:i})=>i};
`,w={renderNode:{"unordered-list":(i,e)=>`<ul>${e(i.content)}</ul>`,"list-item":(i,e)=>`<li>${e(i.content)}</li>`,"embedded-entry-block":i=>{let{data:{target:{sys:{contentType:{sys:{id:e}}},fields:{paragraph:t}}}}=i;return"small"!==e?null:`<small>${(0,o.documentToHtmlString)(t)}</small>`}}};i.s(["f",0,i=>{let{children:t,title:r,thumbnailSrc:d,thumbnailHeight:c=80,thumbnailWidth:x=70,subtitle:k,accordionGroupName:z,accordionGroupLength:N,index:C,iconColor:I="#fff",iconMargin:P,borderColor:S="#ffffff33",titleFontSize:M,titleFontWeight:T,subtitleFontSize:F,subtitleFontWeight:U,openSpeed:L,closeSpeed:q,maxOpenHeight:O,htmlContent:E,htmlContentOptions:B,htmlContentFontSize:A,onClick:R,borderRight:H=!1,borderLeft:D=!1,containerPaddingLeft:V,containerPaddingRight:G,containerPaddingTop:W,titlePadding:Y,iconPaddingTop:X,borderBottomOpened:K,desktopPaddingVertical:Q,thumbnailMarginRight:J}=i;return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(p,{name:z,id:(0,l.f)(r),$borderColor:S,$borderRight:H,$borderLeft:D,$borderBottomOpened:K,onClick:R,children:(0,e.jsxs)(g,{$titlePadding:Y,children:[(0,e.jsxs)(m,{children:[(0,e.jsxs)(u,{$thumbnailMarginRight:J,children:[d?(0,e.jsx)(n.default,{src:d,alt:"icon",width:x,height:c}):null,(0,e.jsx)(f,{dangerouslySetInnerHTML:(0,s.f)(r),$titleFontSize:M,$titleFontWeight:T})]}),k?(0,e.jsx)(h,{dangerouslySetInnerHTML:(0,s.f)(k),$subtitleFontSize:F,$subtitleFontWeight:U}):null]}),(0,e.jsx)(b,{dangerouslySetInnerHTML:(0,s.f)(a.default.plus),$iconColor:I,$iconMargin:P,$iconPaddingTop:X}),(0,e.jsx)(y,{dangerouslySetInnerHTML:(0,s.f)(a.default.minus),$iconColor:I,$iconMargin:P,$iconPaddingTop:X})]})}),(0,e.jsx)(v,{$openSpeed:L,$closeSpeed:q,$maxOpenHeight:O,$borderColor:S,$borderLeft:D,$borderRight:H,children:(0,e.jsxs)(j,{$containerPaddingLeft:V,$containerPaddingRight:G,$containerPaddingTop:W,$desktopPaddingVertical:Q,children:[E?(0,e.jsx)(_,{$fontSize:A,dangerouslySetInnerHTML:(0,s.f)((0,o.documentToHtmlString)(E,B||w).replace(/\n/g,"</br>"))}):null,t]})}),C===N-1&&(0,e.jsx)($,{$borderColor:S})]})}])},872205,70580,i=>{var e=i.i(391398),t=i.i(869436),a=i.i(191788),o=i.i(469141),n=i.i(114168),l=i.i(760814);let s=l.U.div.withConfig({displayName:"page-hero-carousel-desktop__ImageGalleryWrapper",componentId:"sc-e1854ab6-0"})`
  display: none;
  padding-top: 24px;
  padding-right: 22px;

  @media (max-width: 1023px) {
    display: none;
  }

  .image-gallery-image {
    max-height: 1000px;
  }

  .image-gallery-thumbnails-container {
    display: flex;
    cursor: default;
  }

  .image-gallery-thumbnails {
    padding: 0;
  }

  .image-gallery-thumbnail {
    width: 109px;
    border: none;
  }

  .image-gallery-thumbnail.active {
    img {
      border: 1px solid var(--outline-neutral);
    }
  }

  .image-gallery-thumbnail:hover {
    img {
      border: 1px solid #bbc3b8;
    }
  }
`,r=[{thumbnail:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,h_160,c_fill/v1714078835/daily-synbiotic/hero-carousel/jar-capsules.jpg",original:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078835/daily-synbiotic/hero-carousel/jar-capsules.jpg",originalAlt:"jar capsules",thumbnailAlt:"jar capsules",loading:"lazy"},{thumbnail:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,h_160,c_fill/v1714078836/daily-synbiotic/hero-carousel/welcome-kit.jpg",original:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078836/daily-synbiotic/hero-carousel/welcome-kit.jpg",originalAlt:"welcome kit",thumbnailAlt:"welcome kit",loading:"lazy"},{thumbnail:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,h_160,c_fill/v1714078834/daily-synbiotic/hero-carousel/inside.jpg",original:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/inside.jpg",originalAlt:"inside capsule",thumbnailAlt:"inside capsule",loading:"lazy"},{thumbnail:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,h_160,c_fill/v1714078834/daily-synbiotic/hero-carousel/formulation.jpg",original:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/formulation.jpg",originalAlt:"vegan, no preservatives, no binders, dairy-tested, gluten-tested, nut-tested",thumbnailAlt:"vegan, no preservatives, no binders, dairy-tested, gluten-tested, nut-tested",loading:"lazy"}];i.s(["f",0,()=>{let{ref:i,inView:l}=(0,n.E)({triggerOnce:!0});return(0,a.useEffect)(()=>{l&&(0,t.z)("Desktop Hero Image Viewed",{imageName:r[0].original.split("/").pop().split(".").shift()})},[l]),(0,e.jsx)(s,{ref:i,id:"hero-carousel-desktop",children:(0,e.jsx)(o.f,{items:r,lazyLoad:!0,thumbnailPosition:"bottom",showNav:!1,showPlayButton:!1,showFullscreenButton:!1,disableThumbnailScroll:!0,onThumbnailClick:(i,e)=>{(0,t.z)("Desktop Hero Image Viewed",{imageName:r[e].original.split("/").pop().split(".").shift()})}})})}],872205);var d=i.i(30107),c=i.i(951961),p=i.i(309675);let g=l.U.div.withConfig({displayName:"engineered-pill__PillContainer",componentId:"sc-2a9d9c9f-0"})`
  height: 60%;
  width: 60%;
  margin: auto;
  z-index: 0;
`,m=l.U.div.withConfig({displayName:"engineered-pill__PillTopContainer",componentId:"sc-2a9d9c9f-1"})`
  position: relative;
  height: 20%;
  z-index: 1;
  top: ${({$scrollPosition:i})=>`${i}px`};
`,u=l.U.div.withConfig({displayName:"engineered-pill__PillCenterContainer",componentId:"sc-2a9d9c9f-2"})`
  position: absolute;
  height: 15%;
  width: 15%;
  top: 28%;
  left: 42.5%;
  z-index: 0;
`,f=l.U.div.withConfig({displayName:"engineered-pill__PillBottomContainer",componentId:"sc-2a9d9c9f-3"})`
  position: relative;
  height: 28%;
  top: ${({$scrollPosition:i})=>`calc(75% - ${i}px)`};
  z-index: 0;
`,h=()=>{let i=(0,a.useRef)(null),[t,o]=(0,a.useState)(0);return(0,a.useEffect)(()=>{let e=()=>{if(i.current){var e,t;let a;o((e=i.current,t=window.innerWidth,a=e.getBoundingClientRect().top+window.pageYOffset,Math.max(Math.min(window.pageYOffset-a+(t<=475?75:250),175),0)))}};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}},[]),(0,e.jsxs)(g,{ref:i,children:[(0,e.jsx)(m,{$scrollPosition:t,children:(0,e.jsx)(p.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1702577667/get-started-flow/top-outer-1_2x.png",alt:"pillTop",layout:"fill",objectFit:"contain"})}),(0,e.jsx)(u,{children:(0,e.jsx)(p.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1702577667/get-started-flow/inner-3_2x.png",alt:"pillCenter",layout:"fill",objectFit:"contain"})}),(0,e.jsx)(f,{$scrollPosition:t,children:(0,e.jsx)(p.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1702577667/get-started-flow/bottom-outer-2_2x.png",alt:"pillBottom",layout:"fill",objectFit:"contain"})})]})};var x=i.i(341949),b=i.i(148225),y=i.i(849325),v=i.i(793160),j=i.i(124590);let _=l.U.section.withConfig({displayName:"engineered__SEngineered",componentId:"sc-ba03c600-0"})`
  background-size: cover;
  display: block;
  position: relative;
  padding: var(--spacing-48) 0 0;

  @media ${x.o} {
    padding: 100px 0;
  }

  * {
    color: var(--text-inverse-primary);
  }

  > .container {
    ${b.P0};
    height: 700px;
    position: relative;
    display: block;

    @media ${x.o} {
      height: 700px;
    }
  }

  .title {
    ${b.hT};
    width: 100%;
    position: absolute;
    z-index: 1;
    width: calc(100% - 60px);
    left: 30px;
    top: 10px;

    @media ${x.o} {
      top: 0;
      left: 50px;
    }

    h2 {
      ${b.xT};
      letter-spacing: var(--flag-letter-spacing-1);
      @media ${x.I} {
        letter-spacing: var(--flag-letter-spacing-2);
      }
      font-size: 36px;
      text-align: center;
      display: block;

      @media ${x.o} {
        font-size: 50px;
        max-width: 350px;
        text-align: left;
      }
    }
  }

  .blurb {
    ${b.P0};
    justify-content: flex-start;
    display: flex;
    height: 0;

    .container {
      width: calc(100% - 60px);
      transition: opacity 0.5s ease;
      transform: translateY(-50%);
      left: 30px;
      position: absolute;
      max-width: 100%;
      top: 80%;

      @media ${x.o} {
        left: 50px;
        z-index: 1;
        width: 325px;
        top: 50%;
      }

      h3,
      h6 {
        display: block;
        padding-bottom: var(--spacing-24);
        font-size: 16px;
        font-weight: 500;
        text-align: center;

        @media ${x.o} {
          text-align: left;
        }
      }

      p {
        font-size: 16px;
        display: block;
        text-align: center;
        margin: 0 auto;

        @media ${x.o} {
          text-align: left;
          margin: 0;
        }
      }
    }
  }

  .legend {
    ${b.hT};
    ${b.iq};
    transform: translateX(-50%);
    justify-content: flex-end;
    display: flex;
    transition: all 0.3s ease-in-out;
    position: absolute;
    opacity: 1;
    z-index: 1;
    left: 50%;

    .container {
      padding: var(--spacing-24) 0 0;
      display: block;
      position: relative;
      text-align: left;
      width: 100%;

      @media ${x.o} {
        width: calc(300px - var(--spacing-24));
        padding: 0;
      }
    }

    h3,
    h6 {
      display: inline-block;
      text-align: left;
      font-weight: 500;
      max-width: 120px;
      font-size: 13px;
      margin: 0 0 var(--spacing-24);
      position: relative;

      @media ${x.o} {
        font-size: 16px;
        max-width: 100%;
      }

      &:before {
        right: calc(100% + 6px);
        top: -2px;
        font-size: 12px;
        position: absolute;
      }
    }
  }

  .legend p {
    display: none;
    text-align: left;
    font-size: 16px;

    @media ${x.o} {
      display: block;
    }
  }

  .legend .container:after {
    content: '';
    width: 1px;
    height: 100%;
    top: 0;
    background: var(--fill-primary);
    position: absolute;
    display: none;

    @media ${x.o} {
      display: none;
      right: calc(100% + var(--spacing-24));
    }
  }

  .legend .container:before {
    content: '';
    height: 1px;
    background: var(--fill-primary);
    position: absolute;
    width: 36%;
    top: 0;

    @media ${x.o} {
      display: none;
      right: calc(100% + var(--spacing-24));
      width: 115px;
      top: 50%;
    }
  }

  .legend.l1 {
    top: 37%;

    @media ${x.o} {
      top: auto;
      bottom: 22%;
    }

    .container {
      text-align: right;

      @media ${x.o} {
        text-align: left;
      }

      &:before {
        right: 0;

        @media ${x.o} {
          right: calc(100% + var(--spacing-24));
        }
      }
    }

    h6:before {
      @media ${x.o} {
        content: '2';
      }
    }
  }

  .legend.l2 {
    bottom: 33%;

    @media ${x.o} {
      top: 20%;
      bottom: auto;
    }

    .container {
      text-align: left;

      &:before {
        left: 0;

        @media ${x.o} {
          left: auto;
          right: calc(100% + var(--spacing-24));
        }
      }
    }

    h6:before {
      @media ${x.o} {
        content: '1';
      }
    }
  }

  .scroll-anim-area {
    transform: translateY(-50%);
    position: absolute;
    height: 15%;
    width: 100%;
    top: 45%;
    left: 0;

    @media ${x.I} {
      height: 10%;
      top: 35%;
    }
  }

  .legend {
    transition: opacity 0.5s ease;
    opacity: 0;

    &.start {
      opacity: 1;
    }

    @media ${x.o} {
      opacity: 0;
    }
  }

  &.with-anim-start .blurb .container {
    opacity: 1;
  }

  &.with-anim-end .blurb .container {
    opacity: 0;
  }

  &.anim-started .media {
    &:after,
    &:before {
      opacity: 0;
    }
  }
`,$=l.U.div.withConfig({displayName:"engineered__MobileBackgroundContainer",componentId:"sc-ba03c600-1"})`
  display: none;
  @media ${x.L} {
    display: flex;
  }
`,w=l.U.div.withConfig({displayName:"engineered__DesktopBackgroundContainer",componentId:"sc-ba03c600-2"})`
  display: flex;
  @media ${x.L} {
    display: none;
  }
`,k=(0,a.memo)(({data:i})=>{let t=(0,a.useRef)(null),o=(0,a.useCallback)(i=>{t.current=i},[]),n=(0,a.useRef)(null),l=(0,a.useRef)(null),s=(0,y.f)({data:i,type:"heading"}),r=(0,y.f)({data:i,title:"Prebiotic Outer Capsule"}),g=(0,y.f)({data:i,title:"Probiotic Inner Capsule"}),m=(0,y.f)({data:i,title:"Delivery Technology"}),u=(0,y.f)({data:i,type:"poster"});m=(0,c.W)(m,6,3),g=(0,c.W)(g,6,3),r=(0,c.W)(r,6,3);let f=(0,e.jsx)("div",{className:"title",children:(0,e.jsx)(d.f,{content:s})}),x=(0,e.jsx)("div",{className:"blurb",children:(0,e.jsx)("div",{className:"container",children:(0,e.jsx)(d.f,{content:m})})}),b=(0,a.forwardRef)(({data:i},t)=>(0,e.jsx)("div",{className:"legend l1",ref:t,children:(0,e.jsx)("div",{className:"container",children:(0,e.jsx)(d.f,{content:i})})})),k=(0,a.forwardRef)(({data:i},t)=>(0,e.jsx)("div",{className:"legend l2",ref:t,children:(0,e.jsx)("div",{className:"container",children:(0,e.jsx)(d.f,{content:i})})})),z=(0,a.useCallback)(()=>{let i=t.current,e=n.current,a=l.current,{percentage:o,visible:s,percentageWithBottom:r}=i&&(0,v.f)(i),{height:d}=i&&i.getBoundingClientRect(),c=(0,j.f)(),p=49,g=110*d/100,m=c?80:75,u=c?50:-85,f=c?50:-85,h=c?o:Math.abs(o),x=c?Math.abs(o)>=95||s&&o<0:o<0&&o>(c?40:-90),b=c?(Math.abs(o)>=u||s&&o<0)&&!x:h>u&&!x,y=c?(Math.abs(o)>=f||s&&o<0)&&!x:h>f&&!x;if(b?e.classList.add("start"):e.classList.remove("start"),y?a.classList.add("start"):a.classList.remove("start"),x?i.classList.remove("with-anim-end"):i.classList.add("with-anim-end"),s&&(c?h>=m:r>=m)){let e=d-d*m/100,t=g-d*r/100,a=(c?e:Math.abs(d*m/100-g))/49,o=Math.abs(Math.floor(t/a));t>0&&o>49?p=49:t>=0&&o<49?p=o:t<0&&(p=1);let n=Math.floor((e-(d-d*r/100))/a)-49,l=n>0?1:Math.abs(n),s=Math.abs(p)>0?Math.abs(p):1;i.querySelectorAll(".ds").forEach(i=>{i.classList.remove("ds")});let u=i.querySelector(`.i${Math.abs(c?l:s)}`);u&&u.classList.add("ds")}(!x&&c?h>=m:r>=m)?i.classList.add("anim-started"):i.classList.remove("anim-started")},[]);return(0,a.useEffect)(()=>(window.addEventListener("scroll",z),()=>{window.removeEventListener("scroll",z)}),[]),(0,e.jsxs)(_,{ref:o,className:"with-anim-start",children:[(0,e.jsx)($,{children:(0,e.jsx)(p.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1/assets/Seed_textured_background_green_M",alt:"Background image",layout:"fill",objectFit:"cover"})}),(0,e.jsx)(w,{children:(0,e.jsx)(p.default,{src:u[0].secure_url,alt:"Background image",layout:"fill",objectFit:"cover"})}),(0,e.jsxs)("div",{className:"container",children:[(0,e.jsx)(h,{}),f,x,(0,e.jsx)(b,{ref:n,data:g}),(0,e.jsx)(k,{ref:l,data:r})]}),(0,e.jsx)("div",{className:"scroll-anim-area"})]})});i.s(["f",0,k],70580)},268268,763574,531549,727717,i=>{var e=i.i(391398),t=i.i(191788),a=i.i(781971),o=i.i(80897),n=i.i(30107),l=i.i(869436),s=i.i(78381),r=i.i(581056),d=i.i(342368),c=i.i(341949),p=i.i(760814),g=i.i(148225),m=i.i(849325);let u=[{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/vegan.svg",text:"Vegan"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/gluten-tested.svg",text:"Gluten-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/dairy-tested.svg",text:"Dairy-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/soy-tested.svg",text:"Soy-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/nuts-tested.svg",text:"Nuts-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/shellfish-tested.svg",text:"Shellfish-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/sesame-tested.svg",text:"Sesame-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/glyphosate-tested.svg",text:"Glyphosate/AMPA-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/corn-tested.svg",text:"Corn-tested"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/no-binders.svg",text:"No binders"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/no-preservatives.svg",text:"No Preservatives"},{img:"https://res.cloudinary.com/dljz0lko8/image/upload/v1738635955/formulation-icons/prop-65.svg",text:"Prop. 65 Compliant"}],f=p.U.section.withConfig({displayName:"formulation__FormulationSection",componentId:"sc-41066fdd-0"})`
  display: block;
  padding: var(--spacing-48) 0;
  @media ${c.o} {
    padding: 80px 0 100px 0;
  }

  * {
    color: var(--text-primary);
  }

  > .container {
    ${g.P0}
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    height: auto;
    position: relative;
    width: 100%;
  }

  .intro {
    padding: 0 var(--spacing-24) 0 0;
    display: block;
    width: 100%;

    @media ${c.o} {
      width: 25%;
    }
  }

  .intro h2 {
    ${g.xT}
    letter-spacing: var(--flag-letter-spacing-1);
    @media ${c.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }
    font-size: 36px;
    text-align: left;
    display: block;

    @media ${c.o} {
      font-size: 50px;
    }
  }

  .intro p {
    flex-direction: column;
    display: flex;
    margin: var(--spacing-24) 0 0;
  }

  .intro p strong {
    font-size: 16px;
  }

  .intro p a {
    display: flex;
    align-items: center;
    font-size: 16px;
    margin: var(--spacing-48) 0 0;
    cursor: pointer;
    display: none;
  }

  .intro .blurb a i {
    height: 25px;
    overflow: hidden;
    margin: 0 var(--spacing-8) 0 0;
  }

  .intro .blurb a span {
    font-weight: 400;
  }

  .intro .blurb small {
    margin-top: var(--spacing-24);
  }

  // TABLE
  .table {
    display: flex;
    flex-direction: column;
    margin-top: var(--spacing-48);
    width: 100%;

    @media ${c.o} {
      margin-top: 0;
      width: 70%;
    }
  }

  .table > .body-sm {
    display: flex;
    flex-direction: column;
    margin: 0 0 30px 0;

    @media ${c.o} {
      display: none;
    }
  }

  .table > .body-lg {
    flex-direction: column;
    display: none;

    @media ${c.o} {
      display: flex;
    }
  }

  .table .box {
    border: 1px solid var(--outline-neutral);
    margin-top: var(--spacing-48);
    padding: 0 var(--spacing-24);
    padding-bottom: 0;
    display: block;
    overflow: hidden;
  }

  .table .box .img {
    max-width: 150px;
    transform: translateX(-37px);
  }

  .table .box:first-child {
    margin-top: 0;
  }

  .table .box:last-child {
    padding-top: 0;
  }

  .table .box h6 {
    font-size: 16px;
    font-weight: 500;
  }

  .table .box p {
    font-size: 16px;
    margin: var(--spacing-24) 0;
  }

  .table .box .list {
    display: block;
    margin-bottom: -1px;
  }

  .table .foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    margin: 0;
    width: 100%;

    @media ${c.o} {
      transform: translateX(-35px);
      justify-content: flex-start;
    }
  }

  .table .foot .item {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    margin: var(--spacing-24) 0 0;
    padding: 0 var(--spacing-8);
    width: 50%;

    @media ${c.I} {
      width: 25%;
    }

    @media ${c.o} {
      text-align: center;
      justify-content: center;
      flex-direction: column;
      margin: var(--spacing-48) 0 0;
      padding: 0;
    }

    @media (${c.P}) {
      width: 16%;
    }
  }

  .table .foot .item img {
    width: 40px;
  }

  .table .foot .item span {
    width: calc(100% - 48px);
    font-size: 12px;

    @media ${c.o} {
      margin: var(--spacing-24) 0 0;
      font-size: 13px;
      width: 100%;
      height: 40px;
    }

    margin: 0 0 0 var(--spacing-8);
    font-weight: 400;
  }
`,h=(0,t.memo)(i=>{if(!i?.sectionFormulation)return null;let{data:{sectionFormulation:t,sectionEngineered:c},formulation:p}=i,g=(0,m.f)({data:t,title:"heading"}),h=(0,m.f)({data:c,title:"Prebiotic Outer Capsule"}),x=(0,m.f)({data:c,title:"Probiotic Inner Capsule"}),b=(0,e.jsx)("div",{className:"intro",children:(0,e.jsx)("div",{className:"container",children:(0,e.jsx)(n.f,{content:g})})}),y=(0,e.jsxs)("div",{className:"body body-sm",children:[(0,e.jsxs)("div",{className:"box",children:[(0,e.jsx)("div",{className:"img",children:(0,e.jsx)(o.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/daily-synbiotic/Seed_PDP_04_Formulation_Mobile_Probiotic_NEW.png",width:360,height:360,alt:s.default.probiotic_inner,loader:r.default})}),(0,e.jsx)(n.f,{content:x}),(0,e.jsx)("div",{className:"list",children:p&&p.map((i,t)=>{let a=i.fields;return a&&"Microbiota-Accessible Prebiotic™ [MAP]"!==a.title&&"Other Ingredients"!==a.title&&(0,e.jsx)(d.f,{index:t,title:a.title,iconColor:"var(--text-primary)",borderColor:"var(--outline-neutral)",titleFontSize:"16px",subtitleFontSize:"16px",maxOpenHeight:"850px",subtitle:a.subtitle,htmlContent:a.description,accordionGroupLength:p.length,accordionGroupName:"formulation",onClick:()=>{(0,l.z)("Button Clicked",{buttonName:`formulation name = ${a.title}`,location:"Formulation Module"})}},a.title)})})]}),(0,e.jsxs)("div",{className:"box",children:[(0,e.jsx)("div",{className:"img",children:(0,e.jsx)(o.default,{src:`${a.f.cloudinary}/f_auto,q_auto/daily-synbiotic/Seed_PDP_04_Formulation_Mobile_Prebiotic_NEW.png`,width:360,height:360,alt:s.default.prebiotic_outer,loader:r.default})}),(0,e.jsx)(n.f,{content:h})]}),(0,e.jsx)("div",{className:"box",children:(0,e.jsx)("div",{className:"list",children:p&&p.map((i,t)=>{let a=i?.fields||null;return a&&"Other Ingredients"===a.title&&(0,e.jsx)(d.f,{index:t,title:a.title,iconColor:"var(--text-primary)",borderColor:"transparent",titleFontSize:"16px",maxOpenHeight:"200px",htmlContent:a.description,htmlContentFontSize:"14px !important",accordionGroupLength:1,accordionGroupName:"other-ingredients",onClick:()=>{(0,l.z)("Button Clicked",{buttonName:`formulation name = ${a.title}`,location:"Formulation Module"})}},a.title)})})})]}),v=(0,e.jsx)("div",{className:"body body-lg",children:p&&p.map((i,t)=>{let a=i?.fields||null;return a&&(0,e.jsx)(d.f,{index:t,title:a.title,iconColor:"var(--text-primary)",borderColor:"var(--outline-neutral)",titleFontSize:"16px",subtitleFontSize:"16px",maxOpenHeight:"850px",subtitle:a.subtitle,htmlContent:a.description,accordionGroupLength:p.length,accordionGroupName:"formulation-lg",onClick:()=>{(0,l.z)("Button Clicked",{buttonName:`formulation name = ${a.title}`,location:"Formulation Module"})}},a.title)})}),j=(0,e.jsx)("div",{className:"foot",children:u.map(i=>{let t=i.img||null,a=i.text||null,n="No Preservatives"===a?"nowrap":"";return t&&a&&(0,e.jsxs)("div",{className:"item",children:[(0,e.jsx)(o.default,{src:t,width:40,loader:r.default,height:40,alt:a}),(0,e.jsx)("span",{className:n,children:a})]},a)})}),_=p&&(0,e.jsxs)("div",{className:"table",children:[y,v,j]});return p&&(0,e.jsx)(f,{children:(0,e.jsxs)("div",{className:"container",children:[b,_]})})});i.s(["f",0,h],268268);let x=p.U.section.withConfig({displayName:"curious__StyledSection",componentId:"sc-b1b865c9-0"})`
  display: block;
  background-color: #fff;
  padding: var(--spacing-48) 0;

  @media ${c.o} {
    padding: 120px 0;
  }

  * {
    color: var(--text-primary);
  }
`,b=p.U.div.withConfig({displayName:"curious__StyledContainer",componentId:"sc-b1b865c9-1"})`
  ${g.P0}
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  height: auto;
  position: relative;

  h2 {
    font-size: 36px;
    width: 100%;
    span {
      font-size: 36px;
      font-weight: 300;
      line-height: 26px;
    }

    @media ${c.o} {
      font-size: 50px;
      width: 30%;
      span {
        font-size: 50px;
        font-weight: 300;
        line-height: 42px;
      }
    }
  }

  h2 br {
    @media ${c.I} {
      display: none;
    }
  }
`,y=p.U.div.withConfig({displayName:"curious__StyledList",componentId:"sc-b1b865c9-2"})`
  @media ${c.o} {
    margin: 0;
    width: 65%;
  }
  width: 100%;
  margin: var(--spacing-48) 0 0;
`,v=(0,t.memo)(({data:i,curiousList:t})=>{let a=(0,m.f)({data:i,title:"heading"});return(0,e.jsx)(x,{children:(0,e.jsxs)(b,{id:"learnmore",children:[(0,e.jsx)(n.f,{content:a}),(0,e.jsx)(y,{children:t&&t.map((i,a)=>{let o=i.fields;return o&&(0,e.jsx)(d.f,{index:a,title:o.question,accordionGroupLength:t.length,accordionGroupName:"curious",htmlContent:o.response,iconColor:"var(--text-primary)",iconMargin:"0px",borderColor:"var(--outline-neutral)",titleFontSize:"16px",onClick:()=>{(0,l.z)("Button Clicked",{buttonName:o.question,location:"FAQ"})}},o.question)})})]})})});i.s(["f",0,v],763574);var j=i.i(114168);let _=`${a.f.cloudinary}/q_auto,c_fill,g_auto,f_auto/daily-synbiotic/`,$=`${a.f.cloudinary}/q_auto,c_fill,g_auto,f_auto/sustainability/`,w=p.Q`
  #modal-sustainability {
.section {
    display: flex;
    justify-content: space-between;
    border-top: 1px solid var(--outline-primary);
    padding: var(--spacing-24) 0;
  }
  .section .text {
    @media ${c.o} {
      width: 31%;
    }
    width: 100%;

    ul {
      list-style-type: none;
      list-style-position: outside;
      padding: 15px 0 0 0;
    }
    li {
      margin: var(--spacing-24) 0 0;
      font-size: var(--font-size-400);
      position: relative;
      font-weight: 400;
      display: block;

      &:nth-child(4) {
        margin: var(--spacing-48) 0 0;
      }

      @media ${c.o} {
        padding: 0 0 0 var(--spacing-24);
      }
    }
    .img {
      width: 100%;
      display: block;
      background-position: center;
      background-repeat: no-repeat;
      background-size: 100% auto;
      background-color: var(--fill-secondary);
      background-blend-mode: multiply;
      @media ${c.o} {
        display: none;
      }
      &:after {
        font-size: var(--font-size-400);
        position: absolute;
        top: 0;
        right: 0;
      }
      &.i1 {
        transform: translateX(6%);
        padding-bottom: 80%;
        &:after {
          top: -2%;
          right: 12%;
          content: '1';
        }
        &:before {
          ${(0,g.rF)("#f6f7ef00","var(--fill-secondary)")}
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 40px;
          z-index: 1;
        }
      }
      &.i2 {
        padding-bottom: 80%;
        background-size: 140% auto;
        transform: translateY(-20px);
        &:after {
          top: 22%;
          right: 32%;
          content: '2';
        }
      }
      &.i3 {
        padding-bottom: 70%;
        background-size: 120% auto;
        transform: translateY(-20px);
        &:after {
          top: 17%;
          right: 39%;
          content: '3';
        }
      }
      &.i4 {
        padding-bottom: 80%;
        background-size: 105% auto;
        transform: translateX(10%);
        &:after {
          top: -3%;
          right: 19%;
          content: '4';
        }
      }
      &.i5 {
        padding-bottom: 90%;
        &:after {
          top: 14%;
          right: 22%;
          content: '5';
        }
      }
      &.i6 {
        padding-bottom: 85%;
        background-size: 40% auto;
        &:after {
          top: 10%;
          right: 36%;
          content: '6';
        }
      }
    }
    .int {
      transform: translate(-2px, -8px);
      padding: 0 calc(10px / 2) 0 0;
      font-size: var(--font-size-300);
      display: inline-block;
      font-weight: 400;
      @media ${c.o} {
        transform: translateY(-2px);
        padding: 0 var(--spacing-8) 0 0;
        padding: 0;
        position: absolute;
        top: 5px;
        left: 0;
      }
    }
  }
  .section .media {
    display: none;
    width: 60%;
    background: transparent;
    flex-wrap: wrap;
    @media ${c.o} {
      display: flex;
      padding: var(--spacing-48) 0 0;
    }

    .img {
      position: relative;
      width: 50%;
      padding-bottom: 40%;
      background-position: center;
      background-repeat: no-repeat;
      background-size: 100% auto;
      background-color: var(--fill-secondary);
      background-blend-mode: multiply;
    }
    .i1 {
      z-index: 1;
      &:after {
        ${(0,g.rF)("#f6f7ef00","var(--fill-secondary)")}
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 40px;
      }
    }
    .i2 {
      margin-top: -40px;
      background-size: 130% auto;
    }
    .i3 {
      margin-top: -60px;
      background-size: 120% auto;
    }
    .i4 {
      transform: translateX(8%);
      background-size: 105% auto;
    }
    .i5 {
      background-size: auto 120%;
      background-position: center;
    }
    .i6 {
      background-size: 57% auto;
      background-position: center -5px;
    }

    i {
      font-style: normal;
      position: absolute;
    }
    .i1 i {
      top: -4%;
      left: 84%;
    }
    .i2 i {
      top: 26%;
      left: 64%;
    }
    .i3 i {
      top: 24%;
      left: 58%;
    }
    .i4 i {
      top: -4%;
      left: 79%;
    }
    .i5 i {
      left: 80%;
      top: 7%;
    }
    .i6 i {
      top: 10%;
      left: 63%;
    }
  }
  .section.s2 {
    margin-top: var(--spacing-48);
    padding: var(--spacing-24) 0 200px;
  }
  .section.s2 .media {
    @media ${c.o} {
      padding: 45px 0 0;
    }
  }
}
`,k=(0,t.memo)(()=>{let{ref:i,inView:t}=(0,j.E)({triggerOnce:!0}),{ref:a,inView:o}=(0,j.E)({triggerOnce:!0}),{ref:n,inView:l}=(0,j.E)({triggerOnce:!0}),{ref:r,inView:d}=(0,j.E)({triggerOnce:!0}),{ref:c,inView:p}=(0,j.E)({triggerOnce:!0}),{ref:g,inView:m}=(0,j.E)({triggerOnce:!0}),{ref:u,inView:f}=(0,j.E)({triggerOnce:!0}),{ref:h,inView:x}=(0,j.E)({triggerOnce:!0}),{ref:b,inView:y}=(0,j.E)({triggerOnce:!0}),{ref:v,inView:k}=(0,j.E)({triggerOnce:!0});return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(w,{}),(0,e.jsxs)("div",{className:"head",children:[(0,e.jsx)("div",{className:"title",children:s.default.ds_01_daily_synbiotic}),(0,e.jsx)("span",{children:s.default.sustainable_ref})]}),(0,e.jsxs)("div",{className:"section s1",children:[(0,e.jsxs)("div",{className:"text",children:[(0,e.jsx)("strong",{children:s.default.welcome_kit}),(0,e.jsxs)("ul",{children:[(0,e.jsxs)("li",{children:[(0,e.jsx)("div",{ref:i,className:"img i1",style:{backgroundImage:t?`url(${$}image_foam_desktop_new.png)`:"none"}}),(0,e.jsx)("span",{className:"int",children:"1"}),(0,e.jsx)("span",{children:s.default.your_bio})]}),(0,e.jsxs)("li",{children:[(0,e.jsx)("div",{ref:a,className:"img i2",style:{backgroundImage:o?`url(${$}image_s2_jar.png)`:"none"}}),(0,e.jsx)("span",{className:"int",children:"2"}),(0,e.jsx)("span",{children:s.default.while_glass})]}),(0,e.jsxs)("li",{children:[(0,e.jsx)("div",{ref:n,className:"img i3",style:{backgroundImage:l?`url(${$}image_156_b14vyi.png)`:"none"}}),(0,e.jsx)("span",{className:"int",children:"3"}),(0,e.jsx)("span",{children:s.default.routines_are})]}),(0,e.jsxs)("li",{children:[(0,e.jsx)("div",{ref:r,className:"img i4",style:{backgroundImage:d?`url(${$}image_left_box_desktop.png)`:"none"}}),(0,e.jsx)("span",{className:"int",children:"4"}),(0,e.jsx)("span",{children:s.default.your_shipping})]})]})]}),(0,e.jsxs)("div",{className:"media",children:[(0,e.jsx)("div",{ref:c,className:"img i1",style:{backgroundImage:p?`url(${$}image_foam_desktop_new.png)`:"none"},children:(0,e.jsx)("i",{children:"1"})}),(0,e.jsx)("div",{ref:g,className:"img i2",style:{backgroundImage:m?`url(${$}image_s2_jar.png)`:"none"},children:(0,e.jsx)("i",{children:"2"})}),(0,e.jsx)("div",{ref:u,className:"img i3",style:{backgroundImage:f?`url(${$}image_156_b14vyi.png)`:"none"},children:(0,e.jsx)("i",{children:"3"})}),(0,e.jsx)("div",{ref:h,className:"img i4",style:{backgroundImage:x?`url(${$}image_left_box_desktop.png)`:"none"},children:(0,e.jsx)("i",{children:"4"})})]})]}),(0,e.jsxs)("div",{className:"section s2",children:[(0,e.jsxs)("div",{className:"text",children:[(0,e.jsx)("strong",{children:s.default.monthly_refill}),(0,e.jsx)("ul",{children:(0,e.jsxs)("li",{children:[(0,e.jsx)("div",{ref:b,className:"img i5",style:{backgroundImage:y?`url(${_}Seed_PDP_Pouch_Overlay_Mobile.jpg)`:"none"}}),(0,e.jsx)("span",{className:"int",children:"5"}),(0,e.jsx)("span",{children:s.default.our_home})]})})]}),(0,e.jsx)("div",{className:"media",children:(0,e.jsx)("div",{ref:v,className:"img i5",style:{backgroundImage:k?`url(${_}Seed_PDP_Pouch_594.jpg)`:"none"},children:(0,e.jsx)("i",{children:"5"})})})]})]})});i.s(["f",0,k],531549);var z=i.i(508745);let N=p.U.div.withConfig({displayName:"probiotics-table__Container",componentId:"sc-f5e3c2c9-0"})`
  background-color: var(--text-inverse-primary);
`,C=p.U.div.withConfig({displayName:"probiotics-table__InternalContainer",componentId:"sc-f5e3c2c9-1"})`
  margin: 0px auto;
  display: flex;
  flex-direction: column;
  gap: 64px;
  max-width: 1440px;
  padding: 48px;
  padding-top: 80px;
  width: 100%;

  @media ${c.g} {
    padding: 48px 24px 32px 24px;
    gap: 48px;
  }
`,I=p.U.div.withConfig({displayName:"probiotics-table__Header",componentId:"sc-f5e3c2c9-2"})`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 40%;

  @media ${c.g} {
    width: 100%;
  }
`,P=p.U.div.withConfig({displayName:"probiotics-table__Title",componentId:"sc-f5e3c2c9-3"})`
  ${g.pt};
  font-size: 50px;

  @media ${c.g} {
    ${g.Bj};
    font-size: 36px;
  }
`,S=p.U.div.withConfig({displayName:"probiotics-table__SubTitle",componentId:"sc-f5e3c2c9-4"})`
  ${g.n7}

  @media ${c.g} {
    ${g.l6};
  }
`;i.s(["f",0,()=>(0,e.jsx)("section",{children:(0,e.jsx)(N,{children:(0,e.jsxs)(C,{children:[(0,e.jsxs)(I,{children:[(0,e.jsx)(P,{children:"Not all probiotics are created equal."}),(0,e.jsx)(S,{children:"DS-01® is formulated with 24 strains not commonly found in other probiotics or foods."})]}),(0,e.jsx)(z.f,{chartData:{columnTitles:["DS-01™","OTC Probiotics","Fermented Food + Drinks"],rows:[{title:"24 clinically studied probiotic strains",values:[!0,"Rare",!1]},{title:"Engineered for precision delivery to the colon",values:[!0,"Rare",!1]},{title:"Third-party tested for quality, pesticides, and allergens",values:[!0,"Rare",!1]},{title:"No refrigeration required",values:[!0,"Rare",!1]},{title:"FODMAP diet compatible",values:[!0,!1,"Rare"]}]}})]})})})],727717)}])})();

//# debugId=f31523f4-e039-4ea5-0ebd-d775b311dc1e
//# sourceMappingURL=23dsch3eopzeu.js.map