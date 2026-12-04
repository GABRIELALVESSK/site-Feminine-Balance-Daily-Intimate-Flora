;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="01aae3a7-6ace-3b4e-c8a7-638064c6c94b")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,707649,(e,i,t)=>{let a="/practitioners";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(395254)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([a])})},358700,(e,i,t)=>{i.exports=[{id:"Primary Care",name:"Primary Care Provider"},{id:"Pediatrician",name:"Pediatrician"},{id:"OBGYN",name:"OB-GYN"},{id:"Specialty Care Physician",name:"Specialty Care Physician"},{id:"Naturopathic Doctor",name:"Naturopathic Doctor"},{id:"Chiropractor",name:"Chiropractor"},{id:"Acupuncturist",name:"Acupuncturist"},{id:"Dietitian",name:"Dietitian"},{id:"Other",name:"Other"}]},78560,(e,i,t)=>{i.exports={page_desc:"Seed - Practitioner Application",page_title:"Practitioner Program"}},395254,e=>{"use strict";var i=e.i(391398),t=e.i(958678),a=e.i(194182),n=e.i(839956),o=e.i(760814),r=e.i(148225),s=e.i(781971),d=e.i(869436);let l=o.U.header.withConfig({displayName:"header-fullscript__Header",componentId:"sc-f13322b6-0"})`
  position: fixed;
  z-index: 1000;
  background-color: var(--guidance-secondary);
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
`,c=o.U.span.withConfig({displayName:"header-fullscript__Text",componentId:"sc-f13322b6-1"})`
  ${r.dM};
  color: var(--text-primary);
`,p=o.U.div.withConfig({displayName:"header-fullscript__TextContainer",componentId:"sc-f13322b6-2"})`
  padding: 3.5px 0;
`,m=o.U.a.withConfig({displayName:"header-fullscript__FullscriptLink",componentId:"sc-f13322b6-3"})`
  ${r.dM};
`,h=({hashedAccountInfo:e})=>(0,i.jsx)(l,{children:(0,i.jsxs)(p,{children:[(0,i.jsx)(c,{children:"We are now on "}),(0,i.jsx)(m,{href:s.f.fullscript,target:"_blank",rel:"noopener noreferrer",onClick:()=>{(0,d.g)("Fullscript",s.f.fullscript,"/practitioners","/practitioners",window.location.href,{hashedAccountInfo:e})},"aria-label":"Seed on Fullscript®. Opens in a new tab.",children:"Fullscript®"})]})});var x=e.i(191788),f=e.i(341949),g=e.i(487478),C=e.i(498776),u=e.i(58521),y=e.i(582732);let w=o.U.video.withConfig({displayName:"patient-care-hero__VideoStyled",componentId:"sc-36caa588-0"})`
  max-width: 100%;
  max-height: 100%;
  min-width: 100%;
  min-height: 100%;
  object-fit: var(--media-object-fit, contain);
  object-position: var(--media-object-position, 50% 50%);
`,b=o.U.div.withConfig({displayName:"patient-care-hero__Content",componentId:"sc-36caa588-1"})`
  display: flex;
  flex-direction: column;
  padding-top: 35px;
  position: relative;
  width: 100%;
`,j=o.U.div.withConfig({displayName:"patient-care-hero__VideoWrapperMobile",componentId:"sc-36caa588-2"})`
  @media ${f.I} {
    display: none;
  }
`,_=o.U.div.withConfig({displayName:"patient-care-hero__VideoWrapperDesktop",componentId:"sc-36caa588-3"})`
  @media ${f.g} {
    display: none;
  }
`,v=(0,o.U)(g.f.div).withConfig({displayName:"patient-care-hero__LogoWrapper",componentId:"sc-36caa588-4"})`
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  padding-left: 0px !important;
  margin-top: 20px;

  @media ${f.g} {
    padding-left: 24px !important;
  }

  &.logo-wrapper-desktop {
    @media ${f.g} {
      display: none;
    }
  }

  &.logo-wrapper-mobile {
    @media ${f.I} {
      display: none;
    }
  }
`,k=o.U.h1.withConfig({displayName:"patient-care-hero__HeroText",componentId:"sc-36caa588-5"})`
  ${r.dN};
  color: var(--text-inverse-primary);
  font-weight: 350;
  font-size: 52px;
  line-height: 100%;
  letter-spacing: -0.52px;
  padding: 0 48px 48px 48px;
  position: absolute;
  bottom: 0;
  width: 100%;
  z-index: 1;

  @media ${f.I} {
    font-size: 7vw;
    line-height: 90%;
    letter-spacing: -2.16px;
  }

  @media ${f.L} {
    padding: 0 24px 24px 24px;
  }

  @media ${f.i} {
    font-size: 108px;
  }
`,N=()=>{let e=(0,x.useRef)(null),t=(0,x.useRef)(null),a=((e,i)=>{let[{start:t,distance:a},n]=(0,x.useState)({start:0,distance:0}),{scrollY:o}=(0,u.f)();return(0,x.useEffect)(()=>{let t=e.current,a=i.current;if(!t||!a)return;let o=()=>{if(!t.offsetParent)return void n({start:0,distance:0});let e=(document.querySelector("header")?.offsetHeight||35)+20,i=document.querySelector(".seed-logo"),o=a.offsetHeight-t.offsetHeight-(i?.offsetHeight??0)-e-45;n({start:a.getBoundingClientRect().top+window.scrollY+t.offsetTop-e,distance:Math.max(o,0)})};o();let r=new ResizeObserver(o);return r.observe(a),window.addEventListener("resize",o),()=>{r.disconnect(),window.removeEventListener("resize",o)}},[e,i]),(0,y.f)(o,[t,t+Math.max(a,1)],[0,a],{clamp:!0})})(t,e);return(0,i.jsx)("section",{children:(0,i.jsxs)(b,{className:"patient-content",ref:e,children:[(0,i.jsx)(j,{children:(0,i.jsx)(w,{playsInline:!0,"webkit-playsinline":!0,autoPlay:!0,loop:!0,muted:!0,children:(0,i.jsx)("source",{src:"https://res.cloudinary.com/dljz0lko8/video/upload/v1748378191/practitioners/HCP_homepage_mobile.mp4",type:"video/mp4"})})}),(0,i.jsx)(_,{children:(0,i.jsx)(w,{playsInline:!0,"webkit-playsinline":!0,autoPlay:!0,loop:!0,muted:!0,children:(0,i.jsx)("source",{src:"https://res.cloudinary.com/dljz0lko8/video/upload/v1748378192/practitioners/HCP_homepage.mp4",type:"video/mp4"})})}),(0,i.jsx)(v,{className:"logo-wrapper-desktop",ref:t,style:{y:a},children:(0,i.jsx)(C.f,{light:!0,size:"natural",fontSize:"16px",onClick:()=>{},$variant:"practitioners"})}),(0,i.jsx)(v,{className:"logo-wrapper-mobile",children:(0,i.jsx)(C.f,{light:!0,fontSize:"16px",onClick:()=>{},$variant:"practitioners"})}),(0,i.jsx)(k,{children:"Our Microbiome Innovations Transform Patient Care"})]})})};var $=e.i(41158);let I=o.U.section.withConfig({displayName:"connect-cta__Section",componentId:"sc-d6fce5c5-0"})`
  background-color: var(--guidance-secondary);
  padding: 24px 48px;
  display: flex;
  flex-direction: column;
  margin-top: -8px;

  @media ${f.g} {
    padding: 24px;
    gap: 0px;
  }

  @media ${f.o} {
    flex-direction: row;
    gap: 145px;
  }
`,L=o.U.p.withConfig({displayName:"connect-cta__Description",componentId:"sc-d6fce5c5-1"})`
  ${r.Ak}
  color: var(--text-primary);
  margin-bottom: 24px;
  width: 100%;

  @media ${f.o} {
    margin-bottom: 0px;
    width: 48%;
  }
`,U=o.U.div.withConfig({displayName:"connect-cta__PractitionerContainer",componentId:"sc-d6fce5c5-2"})`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
  flex-shrink: 0;
  align-self: stretch;

  @media ${f.g} {
    width: 100%;
  }

  @media ${f.o} {
    flex-direction: column;
  }
`,M=o.U.button.withConfig({displayName:"connect-cta__PractitionerButton",componentId:"sc-d6fce5c5-3"})`
  ${r.tH}
  background-color: var(--guidance-secondary);
  display: flex;
  height: 60px;
  padding: 12px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  border: 1px solid var(--outline-primary);
  cursor: pointer;
  width: 398px;
`,S=e=>(0,i.jsxs)(I,{children:[(0,i.jsx)(L,{children:"We founded Seed Health to realize the microbiome as a radical new pathway for well-being. We pioneer breakthrough research to develop clinically validated innovations. We’re on a mission to set a new standard and evolve our paradigms of care."}),(0,i.jsx)(U,{children:(0,i.jsx)($.default,{prefetch:!1,href:"#form-hcp",legacyBehavior:!0,children:(0,i.jsx)(M,{onClick:()=>{(0,d.t)("Connect with HCP","Practitioners",e)},children:"Connect with Our Practitioner Team"})})})]});var V=e.i(605990),A=e.i(455468),H=e.i(816416),P=e.i(935703),T=e.i(222433);let Z=o.U.div.withConfig({displayName:"benefits__BannerTile",componentId:"sc-ebed8cce-0"})`
  position: relative;
  overflow: hidden;
  border-radius: 32px;
  flex: 1;

  @media ${f.g} {
    aspect-ratio: 1;
    flex: none;
  }
`,B=o.U.img.withConfig({displayName:"benefits__BannerTileImage",componentId:"sc-ebed8cce-1"})`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`,F=o.U.div.withConfig({displayName:"benefits__BannerTileVideo",componentId:"sc-ebed8cce-2"})`
  video {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 100%;
    max-height: 100%;
  }
`,O=o.U.section.withConfig({displayName:"benefits__Section",componentId:"sc-ebed8cce-3"})`
  justify-content: space-between;
  align-items: start;
  background-color: var(--fill-primary);
  display: flex;
  padding: 48px 48px;
  gap: 24px;

  @media ${f.g} {
    flex-direction: column;
    padding: 48px 24px;
    gap: 0px;
  }
`,D=o.U.div.withConfig({displayName:"benefits__LeftColumn",componentId:"sc-ebed8cce-4"})`
  width: 50%;
  align-self: stretch;

  @media ${f.g} {
    width: 100%;
  }
`,z=o.U.div.withConfig({displayName:"benefits__ImageContainer",componentId:"sc-ebed8cce-5"})`
  display: flex;
  height: 100%;
`,R=o.U.div.withConfig({displayName:"benefits__Content",componentId:"sc-ebed8cce-6"})`
  flex-grow: 1;
  flex-basis: 0%;
  flex-direction: column;
  display: flex;
  margin: 0 0 0 0;

  @media (max-width: 991px) {
    max-width: 100%;
  }

  @media ${f.o} {
    padding-top: 24px;
    padding-bottom: 24px;
  }

  /* Only the stacked tile sits in this column; the desktop one is in ImageContainer. */
  > ${Z} {
    margin-top: 24px;

    @media ${f.g} {
      margin-bottom: 24px;
    }
  }
`,E=o.U.h1.withConfig({displayName:"benefits__Title",componentId:"sc-ebed8cce-7"})`
  ${r.ng}
  color: var(--text-primary);
  letter-spacing: -1.44px;

  @media ${f.g} {
    ${r.pt}
    letter-spacing: -0.4px;
    max-width: 300px;
  }
`,W=o.U.div.withConfig({displayName:"benefits__Description",componentId:"sc-ebed8cce-8"})`
  ${r.n7}
  margin-top: 48px;
  margin-bottom: 48px;

  @media ${f.g} {
    margin-top: 0px;
  }
`,q=o.U.div.withConfig({displayName:"benefits__AccordionContainer",componentId:"sc-ebed8cce-9"})`
  .site-accordion p {
    color: var(--text-primary);
  }

  .site-accordion ul {
    padding-left: 10px;
    padding-right: 10px;
    list-style-type: inherit;
  }

  .site-accordion ul li p {
    display: inline;
  }
`,G=()=>(0,i.jsxs)(Z,{children:[(0,i.jsx)(B,{src:"https://cdn.shopify.com/s/files/1/0929/7828/2785/files/ds-tal.webp?v=1773682254",alt:"",loading:"lazy"}),(0,i.jsx)(F,{children:(0,i.jsx)(T.f,{src:"https://cdn.shopify.com/videos/c/o/v/86df104a49fa418288ea51d5c093a744.mov",backupSrc:"https://cdn.shopify.com/videos/c/vp/86df104a49fa418288ea51d5c093a744/86df104a49fa418288ea51d5c093a744.HD-720p-1.6Mbps-80056925.mp4"})})]}),Y=({benefits:e,description:t})=>{let a=!(0,P.f)(f.l);return(0,i.jsxs)(O,{className:"benefits-section",children:[!a&&(0,i.jsx)(D,{children:(0,i.jsx)(z,{className:"capsule-container-desktop",children:(0,i.jsx)(G,{})})}),(0,i.jsxs)(R,{children:[(0,i.jsx)(E,{children:"DS-01® Daily Synbiotic is now available for your healthcare practice."}),a?(0,i.jsx)(G,{}):null,t&&(0,i.jsx)(W,{dangerouslySetInnerHTML:(0,H.f)((0,A.documentToHtmlString)(t))}),(0,i.jsx)(q,{children:Object.keys(e).map((t,n)=>(0,i.jsx)(V.f,{title:t,hasContentLeft:!0,hasSmallSpacing:!0,hasLargeTitle:!a,overwriteTitleColor:"green",content:e[t],index:n},t))})]})]})},X=()=>(0,i.jsxs)("svg",{width:"48",height:"41",viewBox:"0 0 48 41",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[" ",(0,i.jsx)("path",{d:"M42.9945 0.727528C42.5933 0.324947 42.0591 0.0824217 41.492 0.0453685C32.7041 -0.494116 27.0195 3.94661 24.001 8.12427C20.9781 3.94661 15.2934 -0.498576 6.50564 0.0453685C5.93703 0.0817624 5.40121 0.324306 4.99865 0.727528C-0.645881 6.37206 -0.00830808 15.2669 0.0496532 16.1363C0.400506 19.6821 1.51709 23.1095 3.32223 26.1814C6.07316 31.0011 11.7489 37.408 23.203 40.6227L23.3857 40.6762L23.515 40.7074L23.6934 40.7386C23.7957 40.7474 23.8986 40.7474 24.001 40.7386C24.0989 40.7474 24.1974 40.7474 24.2952 40.7386L24.4558 40.7119L24.603 40.6762L24.8036 40.6182C45.9727 34.6616 47.8097 17.7682 47.9345 16.1854C47.9925 15.6681 48.7683 6.50136 42.9945 0.727528ZM21.6737 20.3853L15.3871 13.6083C15.1805 13.3778 14.9301 13.1908 14.6505 13.0581C14.3709 12.9254 14.0676 12.8497 13.7585 12.8354C13.4494 12.8211 13.1403 12.8685 12.8497 12.9747C12.559 13.0811 12.2924 13.2443 12.0655 13.4546C11.8385 13.6651 11.6557 13.9185 11.5277 14.2002C11.3996 14.482 11.3291 14.7866 11.3199 15.0959C11.3108 15.4052 11.3633 15.7134 11.4745 16.0023C11.5856 16.2911 11.7532 16.5549 11.9674 16.7783L21.6559 27.2202V35.2233C5.60501 29.3826 4.73559 16.4261 4.71331 15.8554C4.7111 15.8138 4.7111 15.7721 4.71331 15.7306C4.71331 15.6593 4.10248 8.98923 7.72283 4.65998H8.00371C10.8835 4.61313 13.7134 5.41459 16.1409 6.96452C18.5686 8.51445 20.4864 10.7443 21.6559 13.3764V13.4166L21.6737 20.3853ZM43.2976 15.7395C43.2955 15.7781 43.2955 15.8168 43.2976 15.8554C43.2664 16.435 42.4059 29.3871 26.3551 35.2278H26.3329V27.2426L26.3551 27.2202L36.0302 16.7783C36.2383 16.5534 36.4001 16.2898 36.5065 16.0025C36.6127 15.7151 36.6613 15.4096 36.6495 15.1035C36.6377 14.7972 36.5657 14.4965 36.4377 14.2181C36.3096 13.9398 36.1279 13.6894 35.9032 13.4812C35.6783 13.2731 35.4146 13.1112 35.1273 13.005C34.8399 12.8987 34.5345 12.8501 34.2282 12.8619C33.9221 12.8737 33.6213 12.9457 33.3429 13.0737C33.0645 13.2019 32.8142 13.3835 32.606 13.6083L26.3417 20.363H26.3194V13.4255L26.3417 13.3764C27.1175 11.6465 30.8315 4.66443 40.0162 4.66443H40.2837C43.8772 8.97139 43.3021 15.6726 43.2976 15.7395Z",fill:"#88B04B"})," "]});var K=e.i(720549),J=e.i(309675);let Q=o.U.section.withConfig({displayName:"recommend-on-fullscript__Section",componentId:"sc-bae0a79f-0"})`
  background-color: var(--fill-bright);
  display: flex;
  justify-content: center;
  padding: 48px 48px;
  flex-direction: column;

  @media ${f.g} {
    padding: 48px 24px;
  }

  @media ${f.o} {
    flex-direction: row;
    justify-content: space-between;
    padding: 0 48px 72px 48px;
  }
`,ee=o.U.div.withConfig({displayName:"recommend-on-fullscript__Content",componentId:"sc-bae0a79f-1"})`
  align-self: center;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 24px;
  width: 100%;
  flex-shrink: 0;

  @media ${f.o} {
    width: 50%;
    margin-bottom: 0;
  }
`,ei=o.U.div.withConfig({displayName:"recommend-on-fullscript__Title",componentId:"sc-bae0a79f-2"})`
  ${r.Bj}

  span {
    ${r.Bj}
  }

  .lt-break {
    display: none;
  }

  .sm-break {
    display: none;
  }

  @media ${f.o} {
    ${r.OB}
    letter-spacing: -0.48px;

    span {
      ${r.OB}
      letter-spacing: -5.28px;
    }
  }

  @media (${f.P}) {
    .lt-break {
      display: block;
    }
  }

  @media ${f.g} {
    .sm-break {
      display: block;
    }
  }
`,et=o.U.p.withConfig({displayName:"recommend-on-fullscript__Description",componentId:"sc-bae0a79f-3"})`
  ${r.n7}
  max-width: 518px;

  .sm-break {
    display: none;
  }

  @media ${f.g} {
    .sm-break {
      display: block;
    }
  }
`,ea=(0,o.U)(K.f).withConfig({displayName:"recommend-on-fullscript__FullscriptButton",componentId:"sc-bae0a79f-4"})`
  ${r.IX}
  padding: 0;
  height: 60px;
  text-decoration: none;

  @media ${f.o} {
    max-width: 288px;
  }
`,en=()=>(0,i.jsxs)(Q,{className:"recommend-section",children:[(0,i.jsx)("div",{style:{position:"relative",width:"100%",aspectRatio:"660/495",margin:"0 auto"},children:(0,i.jsx)(J.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1789147404/practitioners/fullscriptproducts.png",alt:"Seed Product Family",fill:!0,style:{objectFit:"contain"}})}),(0,i.jsxs)(ee,{children:[(0,i.jsx)(X,{}),(0,i.jsx)(ei,{children:"Recommend Seed Synbiotics to Your Patients with Fullscript"}),(0,i.jsx)(et,{children:"Seamlessly access Seed supplements through Fullscript® for direct delivery to your patients or convenient distribution from your office."}),(0,i.jsx)(ea,{as:"a",href:s.f.fullscript,target:"_blank",rel:"noopener noreferrer","aria-label":"Seed on Fullscript®. Opens in a new tab.",children:"Recommend Seed on Fullscript®"})]})]}),eo=()=>(0,i.jsxs)("svg",{width:"66",height:"66",viewBox:"0 0 66 66",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[" ",(0,i.jsx)("path",{d:"M65 32.7451C65 50.4091 50.664 64.7451 33 64.7451C15.336 64.7451 1 50.4091 1 32.7451C1 15.0811 15.336 0.745117 33 0.745117C50.664 0.745117 65 15.0171 65 32.7451Z",stroke:"#1C3A13"})," ",(0,i.jsxs)("mask",{id:"mask0_2113_1213",style:{maskType:"alpha"},maskUnits:"userSpaceOnUse",x:"1",y:"0",width:"64",height:"65",children:[" ",(0,i.jsx)("path",{d:"M65 32.7451C65 50.4091 50.664 64.7451 33 64.7451C15.336 64.7451 1 50.4091 1 32.7451C1 15.0811 15.336 0.745117 33 0.745117C50.664 0.745117 65 15.0171 65 32.7451Z",fill:"#D9D9D9"})," "]})," ",(0,i.jsxs)("g",{mask:"url(#mask0_2113_1213)",children:[" ",(0,i.jsx)("path",{d:"M39.5781 49.8118L40.0111 49.5618L39.8668 49.3118H39.5781V49.8118ZM42.8978 55.5618L42.4648 55.8118L42.4648 55.8118L42.8978 55.5618ZM45.4959 55.5618L45.9289 55.8118L45.9289 55.8118L45.4959 55.5618ZM48.8709 49.7161L48.8059 49.2203L48.5613 49.2524L48.4379 49.4661L48.8709 49.7161ZM17.5 38.6118C17.5 32.7024 22.2906 27.9118 28.2 27.9118V26.9118C21.7383 26.9118 16.5 32.1501 16.5 38.6118H17.5ZM28.2 49.3118C22.2906 49.3118 17.5 44.5213 17.5 38.6118H16.5C16.5 45.0735 21.7383 50.3118 28.2 50.3118V49.3118ZM39.5781 49.3118H28.2V50.3118H39.5781V49.3118ZM43.3309 55.3118L40.0111 49.5618L39.1451 50.0618L42.4648 55.8118L43.3309 55.3118ZM45.0629 55.3118C44.678 55.9785 43.7158 55.9785 43.3309 55.3118L42.4648 55.8118C43.2346 57.1451 45.1591 57.1451 45.9289 55.8118L45.0629 55.3118ZM48.4379 49.4661L45.0629 55.3118L45.9289 55.8118L49.304 49.9661L48.4379 49.4661ZM58.1 38.6118C58.1 44.0445 54.0507 48.5323 48.8059 49.2203L48.936 50.2118C54.672 49.4593 59.1 44.5531 59.1 38.6118H58.1ZM47.4 27.9118C53.3094 27.9118 58.1 32.7024 58.1 38.6118H59.1C59.1 32.1501 53.8617 26.9118 47.4 26.9118V27.9118ZM28.2 27.9118H47.4V26.9118H28.2V27.9118Z",fill:"#1C3A13"})," ",(0,i.jsx)("circle",{cx:"31.3998",cy:"38.6118",r:"1.6",fill:"#1C3A13"})," ",(0,i.jsx)("circle",{cx:"37.7997",cy:"38.6118",r:"1.6",fill:"#1C3A13"})," ",(0,i.jsx)("circle",{cx:"44.1996",cy:"38.6118",r:"1.6",fill:"#1C3A13"})," ",(0,i.jsxs)("g",{filter:"url(#filter0_d_2113_1213)",children:[" ",(0,i.jsx)("path",{d:"M13.0853 25.2785V24.7785H12.7966L12.6523 25.0285L13.0853 25.2785ZM9.76554 31.0285L10.1986 31.2785L10.1986 31.2785L9.76554 31.0285ZM7.16747 31.0285L7.60048 30.7785L7.60048 30.7785L7.16747 31.0285ZM3.78182 25.1643L4.21483 24.9143L4.09512 24.707L3.85853 24.6703L3.78182 25.1643ZM28.1665 15.6785C28.1665 10.1004 23.6446 5.57846 18.0665 5.57846V6.57846C23.0923 6.57846 27.1665 10.6527 27.1665 15.6785H28.1665ZM18.0665 25.7785C23.6446 25.7785 28.1665 21.2565 28.1665 15.6785H27.1665C27.1665 20.7043 23.0923 24.7785 18.0665 24.7785V25.7785ZM13.0853 25.7785H18.0665V24.7785H13.0853V25.7785ZM10.1986 31.2785L13.5183 25.5285L12.6523 25.0285L9.33253 30.7785L10.1986 31.2785ZM6.73445 31.2785C7.50425 32.6118 9.42875 32.6118 10.1986 31.2785L9.33253 30.7785C8.94763 31.4451 7.98538 31.4451 7.60048 30.7785L6.73445 31.2785ZM3.34881 25.4143L6.73445 31.2785L7.60048 30.7785L4.21483 24.9143L3.34881 25.4143ZM-4.8335 15.6785C-4.8335 20.7258 -1.13168 24.9075 3.70511 25.6584L3.85853 24.6703C-0.498568 23.9938 -3.8335 20.2251 -3.8335 15.6785H-4.8335ZM5.26651 5.57846C-0.311569 5.57846 -4.8335 10.1004 -4.8335 15.6785H-3.8335C-3.8335 10.6527 0.240715 6.57846 5.26651 6.57846V5.57846ZM18.0665 5.57846H5.26651V6.57846H18.0665V5.57846Z",fill:"#1C3A13"})," "]})," "]})," ",(0,i.jsxs)("defs",{children:[" ",(0,i.jsxs)("filter",{id:"filter0_d_2113_1213",x:"-32.9585",y:"-18.0465",width:"89.25",height:"82.95",filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB",children:[" ",(0,i.jsx)("feFlood",{"flood-opacity":"0",result:"BackgroundImageFix"})," ",(0,i.jsx)("feColorMatrix",{in:"SourceAlpha",type:"matrix",values:"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",result:"hardAlpha"})," ",(0,i.jsx)("feOffset",{dy:"4.5"})," ",(0,i.jsx)("feGaussianBlur",{stdDeviation:"14.0625"})," ",(0,i.jsx)("feComposite",{in2:"hardAlpha",operator:"out"})," ",(0,i.jsx)("feColorMatrix",{type:"matrix",values:"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"})," ",(0,i.jsx)("feBlend",{mode:"normal",in2:"BackgroundImageFix",result:"effect1_dropShadow_2113_1213"})," ",(0,i.jsx)("feBlend",{mode:"normal",in:"SourceGraphic",in2:"effect1_dropShadow_2113_1213",result:"shape"})," "]})," "]})," "]}),er=()=>(0,i.jsxs)("svg",{width:"66",height:"66",viewBox:"0 0 66 66",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[" ",(0,i.jsxs)("g",{id:"Group 1256",children:[" ",(0,i.jsxs)("g",{id:"Group 417",children:[" ",(0,i.jsx)("path",{id:"Vector",fillRule:"evenodd",clipRule:"evenodd",d:"M64.9999 32.7452C64.9999 50.4176 50.6726 64.7451 33 64.7451C15.3275 64.7451 1 50.4176 1 32.7452C1 15.0704 15.3275 0.745117 33 0.745117C50.6726 0.745117 64.9999 15.0704 64.9999 32.7452Z",stroke:"#1C3A13"})," "]})," ",(0,i.jsxs)("g",{id:"Group 1247",children:[" ",(0,i.jsx)("path",{id:"Vector 1",d:"M31.7082 7.14508C31.0638 10.6537 29.3728 15.015 26.8211 17.5666C25.6419 18.7459 24.1966 20.1418 23.4066 21.5637C23.0743 22.1619 21.6585 25.3995 22.6784 24.0396",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 2",d:"M27.355 17.064C29.471 16.7722 33.9676 16.7885 36.7228 13.7578",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 3",d:"M40.7373 7.43634C42.7127 10.0702 46.2018 12.7011 49.3464 13.8446C51.0155 14.4516 52.6467 16.0815 54.007 17.1944C55.205 18.1746 56.2705 19.3729 56.758 20.8354",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 4",d:"M47.146 13.262C44.1121 14.943 40.9182 15.7632 38.1162 17.6312",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 5",d:"M46.8549 19.379C45.6725 21.3989 42.2554 25.5009 39.508 24.6869C38.0153 24.2446 35.6923 24.1531 34.1031 24.0396C33.2413 23.978 32.4762 23.7483 31.5786 23.7483",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 6",d:"M40.5801 25.0541C44.2001 28.9051 47.0801 28.5851 48.8946 28.1176",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 7",d:"M51.5161 21.1266C52.8836 24.5051 54.9052 27.527 55.8692 30.9009C56.7617 34.0248 56.1767 43.8916 56.1767 40.6427",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 9",d:"M49.5488 39.5888C49.4185 40.3127 49.4453 41.0569 49.284 41.7738C49.1765 42.2519 48.9671 42.7014 48.8849 43.1856C48.7725 43.8475 48.7168 44.4767 48.7168 45.152C48.7168 45.6338 48.7556 46.0566 48.9269 46.5134C49.0409 46.8174 49.2175 47.0934 49.242 47.4252C49.2983 48.1848 49.5686 48.9094 49.4563 49.6816C49.1985 51.4541 48.9853 53.2096 48.5277 54.938C48.3813 55.4913 48.2209 56.2585 47.847 56.7154C47.7042 56.89 47.5636 57.0755 47.4479 57.27C47.3795 57.3849 47.3536 57.7352 47.2798 57.5137",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 10",d:"M49.3975 48.2866C50.7679 47.9917 52.1499 48.0597 53.5446 48.0597C54.1574 48.0597 54.7796 47.896 55.3808 47.7908C56.2221 47.6436 56.9408 47.5531 57.4901 46.8664C57.6087 46.7182 57.8748 46.3926 58.0196 46.3202",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 11",d:"M44.3301 50.0262C43.7786 50.9866 43.4905 51.9995 43.0023 52.9759C42.6819 53.6168 42.1109 54.2119 41.6073 54.7154C40.1361 56.1866 38.2444 57.0732 36.582 58.2701C35.7948 58.8369 34.8683 59.1909 33.8928 59.2702C33.3727 59.3124 32.886 59.3574 32.3802 59.4803C32.0343 59.5642 31.6588 59.4896 31.3255 59.5937C30.9073 59.7244 30.4355 59.4046 30.0188 59.4046C29.8419 59.4046 29.2823 59.4864 29.2036 59.329",stroke:"#1C3A13","stroke-linecap":"round","stroke-dasharray":"2 6"})," ",(0,i.jsx)("path",{id:"Vector 13",d:"M29.8848 39.362C30.1003 39.9846 30.4092 40.554 30.6075 41.1771C30.7314 41.5665 30.8988 41.9787 31.1117 42.3284C31.5191 42.9977 31.9907 43.6116 32.4983 44.2067C33.0036 44.799 33.6072 44.9943 34.2126 45.4294C35.2501 46.175 36.1092 46.8015 37.3976 47.0681C38.3569 47.2666 39.3375 47.2996 40.3052 47.4378C41.1357 47.5565 42.0882 47.6475 42.8936 47.379",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 15",d:"M31.8511 34.6727C33.1294 35.1536 34.5919 35.5976 35.7083 36.4123C36.2925 36.8386 36.9104 37.1972 37.5235 37.5804C38.7678 38.3581 39.9709 39.2678 41.1497 40.1519C41.5975 40.4877 42.0619 40.7616 42.4396 41.1813C42.8003 41.5821 42.9813 42.089 43.2884 42.5217C43.4854 42.7994 43.7353 43.0147 43.8766 43.3327C43.9302 43.4532 43.9562 43.8125 44.0279 43.5974",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 16",d:"M39.2026 38.0037C40.7087 37.2314 41.4871 36.7866 42.289 35.24C42.5782 34.6823 42.857 34.1463 43.3899 33.8072C43.7656 33.568 45.4041 33.1661 45.8152 33.0443",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 17",d:"M32.9857 28.8491C31.4931 28.8491 30.0116 28.9442 28.5234 29.0003C27.5673 29.0364 26.6288 29.1516 25.6661 29.1516C24.2892 29.1516 22.9554 28.8532 21.6114 28.5844C20.7386 28.4098 19.9086 27.8028 19.1113 27.4163C18.5298 27.1343 17.9678 26.8497 17.4012 26.5381C16.5893 26.0915 15.6229 25.6725 14.6826 25.6725",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 18",d:"M21.4888 28.6979C23.7828 29.115 24.8513 30.9197 25.5351 32.9711C25.8793 34.0038 26.3378 35.5358 27.3125 36.1855",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsxs)("g",{id:"Group 2608584",children:[" ",(0,i.jsx)("path",{id:"Vector 19",d:"M21.3376 44.4629C21.047 46.1417 20.8838 47.9031 20.8838 49.6059C20.8838 50.2788 20.9101 50.9454 20.9636 51.6143C21.0208 52.3289 21.4067 52.8131 21.7578 53.3875C22.0174 53.8124 22.9008 54.2344 23.3629 54.3707C23.8613 54.5178 24.3872 54.6546 24.9091 54.6733C25.7967 54.7049 28.2582 55.8267 27.4638 55.4296",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 20",d:"M21.1117 52.4044C19.8041 52.0162 18.4874 51.4072 17.2544 50.8161C16.839 50.6169 16.3827 50.5471 15.9603 50.3623C15.611 50.2095 15.1812 49.9462 14.7964 49.9127C14.5351 49.89 14.2643 49.9085 14.0022 49.9085C13.664 49.9085 13.2743 49.789 12.9476 49.8707C12.7005 49.9325 12.4101 49.99 12.2627 50.211",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 21",d:"M27.9998 50.1143C29.3447 50.342 30.7252 50.7876 32.0205 51.2258C32.4569 51.3734 32.9183 51.3877 33.3599 51.5202C33.7251 51.6297 34.1835 51.8393 34.5696 51.8261C34.8316 51.8171 35.0983 51.7661 35.3584 51.7345C35.6942 51.6937 36.0955 51.7653 36.4099 51.6448C36.6477 51.5537 36.9291 51.4616 37.0488 51.2243",stroke:"#1C3A13","stroke-linecap":"round"})," "]})," ",(0,i.jsx)("path",{id:"Vector 21_2",d:"M27.0791 41.8058C26.2804 40.213 24.908 39.0248 23.6955 37.7606C23.3248 37.374 23.0161 36.9904 22.5148 36.7613C22.1686 36.6032 21.8184 36.4851 21.4702 36.3347C20.9874 36.1261 20.4667 35.9628 20.0225 36.3086C19.4714 36.7375 18.9349 37.0712 18.4639 37.598C17.9278 38.1977 17.4502 38.8453 16.9184 39.4401C16.3742 40.0488 15.8049 40.6367 15.3324 41.3024C14.9519 41.8384 14.4092 42.1775 14.2818 42.8431",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 23",d:"M8.55591 24.4623C8.66064 25.0384 8.71449 25.6332 8.70717 26.2187C8.69933 26.8458 8.47585 27.4409 8.37103 28.0549C8.19755 29.071 7.96518 30.1619 7.95085 31.1936C7.92586 32.9924 7.79958 34.7734 7.79958 36.5804C7.79958 38.2984 7.71082 39.9655 8.16094 41.6309C8.31603 42.2048 8.57719 42.7931 9.05172 43.1814C9.16522 43.2743 9.43443 43.4859 9.57695 43.5175C9.7587 43.5579 9.63398 43.5397 9.69039 43.3705",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 24",d:"M8.10254 35.1267C8.98471 34.4249 9.74202 33.5798 10.5984 32.8745C11.2709 32.3207 11.7957 31.8689 12.6405 31.5551C13.6458 31.1817 14.8124 31.1181 15.8759 31.1181C16.4256 31.1181 17.0753 31.1662 17.481 31.5719",stroke:"#1C3A13","stroke-linecap":"round"})," ",(0,i.jsx)("path",{id:"Vector 25",d:"M23.8346 8.05008C23.053 8.53713 22.3007 9.0545 21.4479 9.41146C20.6394 9.74993 19.8829 10.0971 19.1495 10.5796C17.8203 11.4541 16.4765 12.3058 15.1536 13.1931C13.4184 14.3569 11.8524 15.6609 10.4518 17.2016C10.1366 17.5483 10.0094 17.9677 9.90137 18.4117",stroke:"#1C3A13","stroke-linecap":"round","stroke-dasharray":"2 8"})," "]})," "]})," "]});var es=e.i(964717);let ed=o.U.div.withConfig({displayName:"grow-with-seed__Container",componentId:"sc-11c1478f-0"})`
  background-color: var(--fill-secondary);
  padding: 72px 48px 72px 48px;

  @media ${f.g} {
    padding: 48px 24px 48px 24px;
  }
`,el=o.U.section.withConfig({displayName:"grow-with-seed__Section",componentId:"sc-11c1478f-1"})`
  display: flex;

  @media (max-width: 991px) {
    flex-direction: column;
    align-items: stretch;
    gap: 0px;
  }
`,ec=o.U.div.withConfig({displayName:"grow-with-seed__LeftColumn",componentId:"sc-11c1478f-2"})`
  display: flex;
  flex-direction: row;
  line-height: normal;
  width: 50%;
  margin-left: 0px;
  gap: 48px;

  @media (max-width: 991px) {
    width: 100%;
    flex-direction: column;
  }
`,ep=o.U.div.withConfig({displayName:"grow-with-seed__RightColumn",componentId:"sc-11c1478f-3"})`
  display: flex;
  flex-direction: row;
  line-height: normal;
  width: 50%;
  margin-left: 0px;
  gap: 48px;

  @media (max-width: 991px) {
    width: 100%;
    flex-direction: column;
    padding-top: 24px;
    margin-top: 48px;
  }
`,em=o.U.h1.withConfig({displayName:"grow-with-seed__Title",componentId:"sc-11c1478f-4"})`
  ${r.OB}
  color: var(--text-primary);
  letter-spacing: -0.48px;
`,eh=o.U.p.withConfig({displayName:"grow-with-seed__Description",componentId:"sc-11c1478f-5"})`
  ${r.n7}
  color: var(--text-primary);
  margin-top: 24px;

  .lt-break {
    display: none;
  }

  @media ${f.g} {
    margin-top: 12px;
  }

  @media (${f.P}) {
    .lt-break {
      display: block;
    }
  }
`,ex=o.U.div.withConfig({displayName:"grow-with-seed__CardWrapper",componentId:"sc-11c1478f-6"})`
  align-items: flex-start;
  display: flex;
  flex-direction: column;
`,ef=o.U.div.withConfig({displayName:"grow-with-seed__CardTitle",componentId:"sc-11c1478f-7"})`
  ${r.yI}
  align-self: stretch;
  margin-top: 24px;
`,eg=o.U.div.withConfig({displayName:"grow-with-seed__CardDescription",componentId:"sc-11c1478f-8"})`
  ${r.n7}
  align-self: stretch;
  margin-top: 24px;
`,eC=o.U.div.withConfig({displayName:"grow-with-seed__LinkWrapper",componentId:"sc-11c1478f-9"})`
  display: flex;
  align-items: center;
  margin-top: 24px;
  color: var(--outline-primary);

  @media ${f.g} {
    margin-bottom: 24px;
  }
`,eu=()=>{(0,d.g)("Email to HCP",s.f.email_practitioners,"/practitioners","/practitioners",window.location.href)},ey=()=>(0,i.jsx)(ed,{children:(0,i.jsxs)(el,{children:[(0,i.jsx)(ec,{children:(0,i.jsxs)(ex,{children:[(0,i.jsx)(em,{children:"Grow with Seed"}),(0,i.jsxs)(eh,{children:["Our resources and healthcare education are designed to empower ",(0,i.jsx)("br",{className:"lt-break"}),"practitioners across the patient journey."]})]})}),(0,i.jsxs)(ep,{children:[(0,i.jsxs)(ex,{children:[(0,i.jsx)(er,{}),(0,i.jsxs)(ef,{children:["Enrich Your Microbiome",(0,i.jsx)("br",{})," Education"]}),(0,i.jsx)(eg,{children:"With a deep commitment to education and to providing actionable insights, we translate foundational concepts, our latest research, and discoveries from the frontlines of microbiome science."}),(0,i.jsxs)(eC,{children:[(0,i.jsx)(es.f,{name:"arrow-right",size:"lg"}),(0,i.jsx)($.default,{prefetch:!1,href:"#form-hcp",children:"Sign up for Education"})]})]}),(0,i.jsxs)(ex,{children:[(0,i.jsx)(eo,{}),(0,i.jsxs)(ef,{children:["Connect with our",(0,i.jsx)("br",{})," Practitioner Team"]}),(0,i.jsx)(eg,{children:"The skilled clinicians on our team are here to answer your questions and provide the information you need to make important patient decisions. We collaborate closely with our R+D team to provide clinician-to-clinician responses."}),(0,i.jsxs)(eC,{children:[(0,i.jsx)(es.f,{name:"arrow-right",size:"lg"}),(0,i.jsx)("a",{href:s.f.email_practitioners,onClick:eu,children:"Connect with Clinical Specialists"})]})]})]})]})});var ew=e.i(80897);let eb=()=>(0,i.jsxs)("svg",{width:"25",height:"25",viewBox:"0 0 25 25",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[" ",(0,i.jsxs)("mask",{id:"mask0_1646_604",style:{maskType:"alpha"},maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"25",height:"25",children:[" ",(0,i.jsx)("rect",{x:"0.5",y:"0.942261",width:"24",height:"24",fill:"#D9D9D9"})," "]})," ",(0,i.jsxs)("g",{mask:"url(#mask0_1646_604)",children:[" ",(0,i.jsx)("path",{d:"M12 17.4423H13V13.4423H17V12.4423H13V8.44226H12V12.4423H8V13.4423H12V17.4423ZM12.5034 21.9423C11.2588 21.9423 10.0887 21.7061 8.9931 21.2338C7.89748 20.7615 6.94444 20.1204 6.13397 19.3107C5.32352 18.501 4.68192 17.5489 4.20915 16.4543C3.73638 15.3597 3.5 14.1901 3.5 12.9456C3.5 11.7011 3.73616 10.531 4.20848 9.43536C4.68081 8.33974 5.32183 7.3867 6.13153 6.57624C6.94123 5.76579 7.89337 5.12418 8.98795 4.65141C10.0826 4.17864 11.2521 3.94226 12.4966 3.94226C13.7412 3.94226 14.9113 4.17842 16.0069 4.65074C17.1025 5.12307 18.0556 5.76409 18.866 6.57379C19.6765 7.38349 20.3181 8.33563 20.7908 9.43021C21.2636 10.5248 21.5 11.6944 21.5 12.9389C21.5 14.1835 21.2638 15.3535 20.7915 16.4492C20.3192 17.5448 19.6782 18.4978 18.8685 19.3083C18.0588 20.1187 17.1066 20.7603 16.012 21.2331C14.9174 21.7059 13.7479 21.9423 12.5034 21.9423ZM12.5 20.9423C14.7333 20.9423 16.625 20.1673 18.175 18.6173C19.725 17.0673 20.5 15.1756 20.5 12.9423C20.5 10.7089 19.725 8.81726 18.175 7.26726C16.625 5.71726 14.7333 4.94226 12.5 4.94226C10.2667 4.94226 8.375 5.71726 6.825 7.26726C5.275 8.81726 4.5 10.7089 4.5 12.9423C4.5 15.1756 5.275 17.0673 6.825 18.6173C8.375 20.1673 10.2667 20.9423 12.5 20.9423Z",fill:"#1C3A13"})," "]})," "]});var ej=e.i(581056);let e_=o.U.section.withConfig({displayName:"board-members__Section",componentId:"sc-e9b5be3a-0"})`
  background: linear-gradient(
    180deg,
    rgba(249, 249, 249, 0) 0%,
    var(--fill-primary) 100%
  );
  display: flex;
  justify-content: center;
  flex-direction: column;
  padding: 48px 24px;
  gap: 24px;

  @media ${f.o} {
    padding: 48px 48px 24px 48px;
    gap: 0;
  }
`,ev=o.U.div.withConfig({displayName:"board-members__Title",componentId:"sc-e9b5be3a-1"})`
  ${r.OB}
  letter-spacing: -0.48px;
  margin-right: auto;

  @media ${f.g} {
    ${r.Bj}
  }

  @media ${f.o} {
    padding-bottom: 96px;
  }
`,ek=o.U.div.withConfig({displayName:"board-members__Content",componentId:"sc-e9b5be3a-2"})`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;

  @media ${f.o} {
    gap: 48px;
  }
`,eN=o.U.div.withConfig({displayName:"board-members__Card",componentId:"sc-e9b5be3a-3"})`
  @media ${f.I} {
    width: calc(25% - 18px);
  }

  @media ${f.o} {
    width: calc(25% - 36px);
  }

  width: calc(50% - 12px);
`,e$=o.U.div.withConfig({displayName:"board-members__Media",componentId:"sc-e9b5be3a-4"})`
  max-width: 300px;
`,eI=o.U.div.withConfig({displayName:"board-members__BoardMemberInfo",componentId:"sc-e9b5be3a-5"})`
  max-width: 300px;
  margin-top: 15px;
  ${r.n7}
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;

  @media ${f.g} {
    ${r.nc}
  }

  @media ${f.o} {
    margin-top: 14px;
  }
`,eL=o.U.div.withConfig({displayName:"board-members__Name",componentId:"sc-e9b5be3a-6"})`
  font: inherit;
  color: var(--text-primary);
`,eU=o.U.div.withConfig({displayName:"board-members__FieldOfStudy",componentId:"sc-e9b5be3a-7"})`
  font: inherit;
  color: #1c3a13cc;
`,eM=o.U.div.withConfig({displayName:"board-members__ShowMoreWrapper",componentId:"sc-e9b5be3a-8"})`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 0;

  @media ${f.o} {
    padding-top: 24px;
  }
`,eS=o.U.button.withConfig({displayName:"board-members__ShowMore",componentId:"sc-e9b5be3a-9"})`
  ${r.l6}
  display: flex;
  justify-content: center;
  align-items: center;
  background: inherit;
  border: none;
  cursor: pointer;
  text-decoration: underline;
`,eV=o.U.div.withConfig({displayName:"board-members__Padding",componentId:"sc-e9b5be3a-10"})`
  height: 24px;

  @media ${f.g} {
    display: none;
`,eA=({boardMembers:e})=>{let[t,a]=(0,x.useState)(!1),n=t?e:e.slice(0,4);return(0,i.jsxs)(e_,{children:[(0,i.jsxs)(ev,{children:["Select Clinical + Scientific",(0,i.jsx)("br",{}),"Board Members"]}),(0,i.jsx)(ek,{children:n.map(e=>(0,i.jsxs)(eN,{children:[(0,i.jsx)(e$,{children:(0,i.jsx)(ew.default,{src:`${s.f.cloudinary}/f_auto,q_auto,c_fill,g_face,w_400,ar_4:6/${e.image}`,width:400,height:600,alt:`${e.name} ${e.fieldOfStudy}`,loader:ej.default})}),(0,i.jsxs)(eI,{children:[(0,i.jsx)(eL,{children:e.name}),(0,i.jsx)(eU,{children:e.fieldOfStudy})]})]},e.name))}),t?(0,i.jsx)(eV,{}):(0,i.jsx)(eM,{children:(0,i.jsxs)(eS,{type:"button",onClick:()=>a(!0),children:[(0,i.jsx)(eb,{}),"Show More"]})})]})},eH=o.U.div.withConfig({displayName:"microbial-innovation__Container",componentId:"sc-891d939b-0"})`
  background-color: var(--fill-primary);
  padding: 72px 48px 72px 48px;

  @media ${f.g} {
    padding: 48px 24px 48px 24px;
  }
`,eP=o.U.section.withConfig({displayName:"microbial-innovation__Section",componentId:"sc-891d939b-1"})`
  gap: 96px;
  display: flex;

  @media ${f.g} {
    flex-direction: column;
    align-items: stretch;
    gap: 0px;
  }
`,eT=o.U.div.withConfig({displayName:"microbial-innovation__TextContainer",componentId:"sc-891d939b-2"})`
  display: flex;
  flex-direction: column;
  line-height: normal;
  width: 46%;
  margin-left: 0px;

  @media (max-width: 991px) {
    width: 100%;
  }
`,eZ=o.U.h1.withConfig({displayName:"microbial-innovation__Title",componentId:"sc-891d939b-3"})`
  ${r.ng}
  color: var(--text-primary);
  letter-spacing: -1.44px;

  @media (max-width: 991px) {
    max-width: 100%;
    font-size: 40px;
    line-height: 49px;
  }
`,eB=o.U.p.withConfig({displayName:"microbial-innovation__Description",componentId:"sc-891d939b-4"})`
  ${r.n7}
  color: var(--text-primary);
  margin-top: 48px;
`,eF=o.U.div.withConfig({displayName:"microbial-innovation__ImageContainer",componentId:"sc-891d939b-5"})`
  line-height: normal;
  width: 44%;
  margin-top: 35px;

  @media ${f.g} {
    width: 100%;
    margin-top: 48px;
  }
`,eO=()=>{let e=!(0,P.f)(f.l);return(0,i.jsx)(eH,{children:(0,i.jsxs)(eP,{children:[(0,i.jsxs)(eT,{children:[(0,i.jsx)(eZ,{children:"Who is Seed?"}),e&&(0,i.jsx)(eF,{children:(0,i.jsx)(ew.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1702517918/practitioners/innovations-armpits-bees-culture-earth.png",loader:ej.default,width:1104,height:1104,alt:"armpits, bees, culture, earth"})}),(0,i.jsx)(eB,{children:"Seed Health is a microbiome science company pioneering clinically validated innovations for gut and whole body health. Rooted in rigorous research and peer-reviewed studies, the company is setting new standards for efficacy, safety, and trust in the biotics category. Seed’s pipeline of gut-directed innovations, developed in collaboration with world-renowned researchers and clinicians, harnesses the microbiome as a driver of longevity, systemic health, and daily wellbeing. Grounded in the ethos that human and planetary health are interconnected, SeedLabs, the company’s environmental research division, advances microbial interventions to enhance biodiversity and help restore ecosystems impacted by human activity."})]}),!e&&(0,i.jsx)(eF,{children:(0,i.jsx)(ew.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1702517918/practitioners/innovations-armpits-bees-culture-earth.png",loader:ej.default,width:1104,height:1104,alt:"armpits, bees, culture, earth"})})]})})};var eD=e.i(897289),ez=e.i(358700),eR=e.i(573099),eE=e.i(830188),eW=e.i(68468),eq=e.i(728576);let eG=o.U.section.withConfig({displayName:"form-hcp-new__Section",componentId:"sc-f162306c-0"})`
  display: flex;
  flex-direction: row;
  gap: 48px;
  padding: 48px;

  @media ${f.L} {
    flex-direction: column;
    gap: 24px;
    padding: 24px;
  }
`,eY=o.U.div.withConfig({displayName:"form-hcp-new__LeftColumn",componentId:"sc-f162306c-1"})`
  display: flex;
  flex-direction: column;
  width: 50%;
  gap: 48px;

  @media ${f.g} {
    width: 100%;
    gap: 24px;
  }

  @media ${f.L} {
    width: 100%;
    gap: 24px;
  }
`,eX=o.U.div.withConfig({displayName:"form-hcp-new__Title",componentId:"sc-f162306c-2"})`
  ${r.OB}

  @media ${f.g} {
    ${r.Bj}
  }
`,eK=o.U.p.withConfig({displayName:"form-hcp-new__Description",componentId:"sc-f162306c-3"})`
  ${r.yI}
  .lt-break {
    display: none;
  }

  @media (${f.P}) {
    .lt-break {
      display: inline;
    }
  }

  @media ${f.g} {
    ${r.n7}
  }
`,eJ=o.U.div.withConfig({displayName:"form-hcp-new__RightColumn",componentId:"sc-f162306c-4"})`
  display: flex;
  justify-content: center;
  align-items: center;
`,eQ=o.U.div.withConfig({displayName:"form-hcp-new__FormContainer",componentId:"sc-f162306c-5"})`
  width: 74%;
  justify-content: center;
  border-radius: var(--spacing-sm, 4px);
  border: 1px solid var(--outline-neutral);
  display: flex;
  flex-direction: column;
  padding: 24px;

  @media ${f.g} {
    border: none;
    padding: 0px;
    margin-left: 0px;
    width: 100%;
  }
`,e1=o.U.div.withConfig({displayName:"form-hcp-new__FormTitle",componentId:"sc-f162306c-6"})`
  ${r.yI}
  text-align: center;
  margin-bottom: 12px;
`,e4=o.U.div.withConfig({displayName:"form-hcp-new__FormText",componentId:"sc-f162306c-7"})`
  ${r.l6}
  text-align: center;
  max-width: 250px;
  margin: auto;
  margin-bottom: 12px;
`,e0=o.U.input.withConfig({displayName:"form-hcp-new__Input",componentId:"sc-f162306c-8"})`
  ${r.V5}
  color: var(--text-primary);
  border-top: none;
  border-left: none;
  border-right: none;
  border-bottom: 1px solid var(--outline-neutral);
  width: 100%;
  margin-bottom: 16px;
  padding: 10px 0;

  &::placeholder {
    /* Chrome, Firefox, Opera, Safari 10.1+ */
    color: var(--text-primary);
    opacity: 1; /* Firefox */
  }

  &:-ms-input-placeholder {
    /* Internet Explorer 10-11 */
    color: var(--text-primary);
  }

  &::-ms-input-placeholder {
    /* Microsoft Edge */
    color: var(--text-primary);
  }
`,e3=o.U.div.withConfig({displayName:"form-hcp-new__SelectContainer",componentId:"sc-f162306c-9"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--outline-neutral);
  margin-bottom: 24px;
  padding: 3px 0;
  color: var(--fill-brand);

  @media ${f.g} {
    margin-bottom: 36px;
  }
`,e5=o.U.select.withConfig({displayName:"form-hcp-new__Select",componentId:"sc-f162306c-10"})`
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  color: var(--text-primary);
  border: none;
  width: 100%;
`,e2=o.U.div.withConfig({displayName:"form-hcp-new__ConsentText",componentId:"sc-f162306c-11"})`
  ${r.Ex}
  color: var(--text-secondary);
  margin-top: 20px;
`,e8=()=>{let[e,t]=(0,x.useState)({email:"",First_Name:"",Last_Name:"",hcp_type:"",loading:!1,errorCount:0,errors:null,show:!0,hasError:!1,hasAlert:{msg:null,type:null,show:!1},verified:!1}),[a,o]=(0,x.useState)(!1),{hashedAccountInfo:r}=(0,n.f)();async function s(){let{email:i}=e,t={email:null,First_Name:null,Last_Name:null,hcp_type:null};""===e.hcp_type&&(t.hcp_type=eR.default.error_job_required);let a=/^[a-zA-Z]{2,}$/;return a.test(e.First_Name)||(t.First_Name="Please enter a valid first name"),a.test(e.Last_Name)||(t.Last_Name="Please enter a valid last name"),(0,eq.f)(i)||(t.email=eE.default.error_email),t}let l=(0,x.useCallback)(e=>{let{id:i,value:a}=e.target;t(e=>({...e,[i]:a}))},[]);async function c(i){i.preventDefault();let{email:a,First_Name:n,Last_Name:l,hcp_type:c,hasAlert:p,loading:m}=e;p.show=!1,t({...e,hasAlert:p});let h=await s(),x=Object.values(h).every(e=>null===e);if(!x){let i={msg:h.email||h.First_Name||h.Last_Name||h.hcp_type,type:"error",show:!0};t({...e,hasAlert:i,errorCount:Object.keys(h).length});return}if(!m&&x){let i=await (0,eD.p)({First_Name:n,Last_Name:l,email:a,hcp_type:c,"Inquiry Date":new Date().toLocaleDateString("en-US"),"Lead Source":"LP"}),s={msg:i.data.msg,type:200===i.status?"success":"error",show:!0};if(200===i.status){o(!0),t({...e,hasAlert:s,loading:!1});let i=await (0,eW.f)({firstName:n,lastName:l,email:a});(0,d.U)(null,{name:`${n} ${l}`,firstName:n,lastName:l,email:a,hcpType:c},"HCP Form Submitted",{email:a,First_Name:n,Last_Name:l,hcp_type:c,hashedUserInfo:i,hashedAccountInfo:r})}else t(i=>({...i,errorCount:e.errorCount+1,hasAlert:s,loading:!1}))}}return(0,i.jsxs)(eG,{id:"form-hcp",children:[(0,i.jsxs)(eY,{children:[(0,i.jsxs)(eX,{children:["Real clinicians,",(0,i.jsx)("br",{})," here to support."]}),(0,i.jsxs)(eK,{children:["Our Practitioner Team is here ready to help you ",(0,i.jsx)("br",{className:"lt-break"}),"integrate DS-01® into your practice."]})]}),(0,i.jsx)(eJ,{children:(0,i.jsxs)(eQ,{children:[(0,i.jsx)(e1,{children:"Ready to learn more?"}),(0,i.jsx)(e4,{children:"Access practitioner resources, and your complimentary DS-01® product trial."}),(0,i.jsxs)("form",{noValidate:!0,onSubmit:c,className:"form",children:[(0,i.jsx)(e0,{id:"email",required:!0,"aria-label":"Email address",role:"textbox",placeholder:"Email",onChange:l}),(0,i.jsx)(e0,{id:"First_Name",required:!0,"aria-label":"First Name",role:"textbox",placeholder:"First Name",onChange:l}),(0,i.jsx)(e0,{id:"Last_Name",required:!0,"aria-label":"Last Name",role:"textbox",placeholder:"Last Name",onChange:l}),(0,i.jsxs)(e3,{children:[(0,i.jsxs)(e5,{id:"hcp_type","aria-label":"Healthcare Certification",defaultValue:"no",onChange:l,children:[(0,i.jsx)("option",{value:"",children:"Healthcare Certification"},""),ez.default.map(e=>(0,i.jsx)("option",{value:e.id,children:e.name},e.name))]}),(0,i.jsx)(es.f,{name:"chevron-down",size:"md"})]}),(0,i.jsx)(K.f,{"aria-label":"Submit",role:"button",type:"submit",value:"Submit",theme:{height:"60px"},children:"Connect with Our Practitioner Team"}),!a&&(0,i.jsx)(e2,{children:"By signing up, you consent to receive healthcare practitioner communications from Seed."})]}),(0,i.jsx)("p",{style:{color:a?"#1C3A13":"red",background:a?"#E9F0CA":null,height:"60px",width:"342px",padding:"8px",gap:"10px",maxWidth:"100%"},children:e.hasAlert.msg})]})})]})},e6=o.U.footer.withConfig({displayName:"hcp-footer__Footer",componentId:"sc-d04ecfa0-0"})`
  background: var(--fill-neutral-light);
`,e7=o.U.section.withConfig({displayName:"hcp-footer__Content",componentId:"sc-d04ecfa0-1"})`
  display: flex;
  padding: 24px 48px;

  @media ${f.g} {
    padding: 24px 24px;
  }
`,e9=o.U.small.withConfig({displayName:"hcp-footer__Disclaimer",componentId:"sc-d04ecfa0-2"})`
  width: 100%;
  padding: 12px;
  border: 1px solid var(--outline-neutral);

  p,
  i,
  b,
  u {
    ${r.tp}
    color: var(--text-secondary);
  }

  b {
    font-weight: 500;
  }

  @media ${f.o} {
    width: 413px;
  }
`,ie=({disclaimer:e})=>(0,i.jsx)(e6,{children:(0,i.jsx)(e7,{children:e&&(0,i.jsx)(e9,{dangerouslySetInnerHTML:(0,H.f)((0,A.documentToHtmlString)(e))})})});var ii=e.i(78560);let it={page_title:ii.default.page_title,page_description:ii.default.page_desc},ia=()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(t.default,{children:[(0,i.jsx)("title",{children:`${eR.default.brand} • ${it.page_title}`}),(0,i.jsx)("meta",{name:"description",content:it.page_description})]}),(0,i.jsx)(a.default,{src:s.f.recaptcha,strategy:"afterInteractive"})]});e.s(["__N_SSG",0,!0,"default",0,({benefitsSection:e,boardMembersSection:t,footerSection:a})=>{let{hashedAccountInfo:o}=(0,n.f)();return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(ia,{}),(0,i.jsx)(h,{hashedAccountInfo:o}),(0,i.jsx)(N,{}),(0,i.jsx)(S,{hashedAccountInfo:o}),(0,i.jsx)(Y,{benefits:e.benefits,description:e.description}),(0,i.jsx)(en,{}),(0,i.jsx)(ey,{}),(0,i.jsx)(eA,{boardMembers:t.boardMembers}),(0,i.jsx)(eO,{}),(0,i.jsx)(e8,{}),(0,i.jsx)(ie,{disclaimer:a.disclaimer})]})}],395254)}]);

//# debugId=01aae3a7-6ace-3b4e-c8a7-638064c6c94b
//# sourceMappingURL=3nlh80ehbrhio.js.map