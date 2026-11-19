;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="dd89430d-3976-93d2-bd88-00522c2f6334")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,625809,(e,t,i)=>{let a="/pdp/daily-synbiotic-refill";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(760219)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},627713,(e,t,i)=>{t.exports={page_name:"pdp-daily-synbiotic-refill",page_desc:"DS-01® Daily Synbiotic Refill",page_title:"DS-01® Daily Synbiotic Refill"}},798114,(e,t,i)=>{t.exports={page_name:"pdp-daily-synbiotic",page_desc:"The DS-01® Daily Synbiotic is the evolution of probiotics—formulated with 24 clinically studied probiotic strains and non-fermenting prebiotics to deliver systemic benefits including digestive health, skin health, and heart health.",page_title:"DS-01® Daily Synbiotic | Best Selling Probiotic | Best Price Available - Seed"}},760219,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(682128),o=e.i(309675),n=e.i(675466),l=e.i(30107),s=e.i(869436),r=e.i(342368),d=e.i(341949),c=e.i(760814),p=e.i(148225),m=e.i(849325);let h=c.U.section.withConfig({displayName:"benefits__SBenefits",componentId:"sc-79ce2a51-0"})`
  display: block;
  padding: var(--spacing-48) 0;
  overflow: hidden;

  @media ${d.g} {
    border-top: 1px solid var(--outline-neutral);
  }

  @media ${d.o} {
    margin: 0;
    padding: 80px 0 0;
    border-top: none;
  }

  > .container {
    ${p.P0}
    height: auto;
    position: relative;
    display: block;

    @media ${d.o} {
      height: 710px;
    }
  }

  * {
    color: var(--text-primary);
  }

  .title {
    margin-right: auto;
    margin-left: auto;
    ${p.hT}
    display: block;

    h3 {
      margin-top: 34px;
      font-size: 16px;
      font-weight: 500;
    }

    @media ${d.o} {
      justify-content: flex-start;
      display: flex;

      h3 {
        margin-top: 120px;
      }
    }
  }

  .title .container h2 {
    ${p.xT}
    letter-spacing: var(--flag-letter-spacing-1);
    @media ${d.I} {
      letter-spacing: var(--flag-letter-spacing-2);
    }
    font-size: 36px;
    width: 300px;
    max-width: 100%;
    text-align: left;
    display: block;

    @media ${d.I} {
      width: 100%;
    }

    @media ${d.o} {
      font-size: 50px;
      width: 400px;
    }
  }

  .list {
    display: block;
    margin-top: 30px;

    @media ${d.o} {
      display: none;
    }
  }

  .benefit-item-container {
    position: relative;
    display: none;
    @media ${d.o} {
      display: block;
    }
  }

  .benefit-item-container:not(:hover) .benefit-item:first-child {
    .benefit-media-container {
      display: flex;
      flex-direction: row;
      visibility: visible;
      opacity: 1;
    }
  }
`,g=c.U.div.withConfig({displayName:"benefits__BenefitItem",componentId:"sc-79ce2a51-1"})`
  h3 {
    opacity: 0.8;
    margin: 16px 0;
  }

  &:hover h3 {
    opacity: 1;
  }

  &:hover .benefit-media-container {
    display: flex;
    flex-direction: row;
    visibility: visible;
    opacity: 1;
  }

  .benefit-media-container {
    visibility: hidden;
    transition:
      opacity 0.4s ease,
      visibility 0.4s ease;
    opacity: 0;
    position: absolute;
    top: 50%;
    left: 50%;
    width: 500px;
    height: 500px;
    transform: translate(-50%, -50%);
  }

  .benefit-media-text {
    flex: 1;
    position: absolute;
    bottom: 0;
    left: 600px;
    width: 280px;
    padding: var(--spacing-24);
    background: rgba(255, 255, 255, 0.8);
    z-index: 20;

    :before {
      content: '';
      width: 115px;
      height: 1px;
      background: var(--fill-brand);
      right: 107%;
      position: absolute;
      top: 50%;
    }

    :after {
      content: '';
      width: 1px;
      height: 100%;
      top: 0;
      right: calc(100% + var(--spacing-24));
      background-color: var(--fill-brand);
      position: absolute;
    }

    &[data-alt='Digestive Health'] {
      bottom: 200px;
    }
    &[data-alt='Gut Barrier Integrity'] {
      bottom: 212px;
    }
    &[data-alt='Gut Immune Function'] {
      bottom: 224px;
    }
    &[data-alt='Cardiovascular Health'] {
      bottom: 248px;
    }
    &[data-alt='Dermatological Health'] {
      bottom: 296px;
    }
    &[data-alt='Micronutrient Synthesis'] {
      bottom: 248px;
    }
  }

  .benefit-media {
    flex: 1;
    position: absolute;
    height: 437px;
    top: 35%;
    left: 50%;
    transform: translate(-50%, -50%);

    display: flex;
    justify-content: center;
    align-items: center;

    &[data-alt='Digestive Health'] {
      top: 30%;
      width: 700px;
      height: 400px;
      > div {
        height: 100% !important;
      }
    }
    &[data-alt='Gut Barrier Integrity'] {
      width: 320px;
      height: 430px;
    }
    &[data-alt='Gut Immune Function'] {
      width: 332px;
      height: 360px;
      top: 40%;
    }
    &[data-alt='Cardiovascular Health'] {
      height: 470px;
      width: auto;
    }
    &[data-alt='Dermatological Health'] {
      width: 332px;
      height: auto;
      top: 30%;
    }
    &[data-alt='Micronutrient Synthesis'] {
    }
  }
`,u=(0,i.memo)(({data:e})=>{let i=(0,m.f)({data:e,type:"slider"}),a=(0,t.jsx)("div",{className:"title",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(l.f,{content:(0,m.f)({data:e,type:"heading"})}),(0,t.jsx)(l.f,{content:(0,m.f)({data:e,title:"subtitle"})})]})}),d=(0,t.jsx)("div",{className:"benefit-item-container",children:i?.slide?.map((e,i)=>{let{background:a,reference:l,title:s}=e.fields||{},r=a&&a[0],d=r?.resource_type==="image",c=r?.resource_type==="video",p=c?r.secure_url.replace("/upload/","/upload/c_fill,g_auto,w_400,h_400/"):r.secure_url;return(0,t.jsxs)(g,{className:"benefit-item",children:[(0,t.jsx)("h3",{children:s}),(0,t.jsxs)("div",{className:"benefit-media-container","data-alt":s,children:[(0,t.jsxs)("div",{className:"benefit-media","data-alt":s,children:[d&&(0,t.jsx)(o.default,{alt:s,src:p,layout:"responsive",width:5,height:4}),c&&(0,t.jsxs)("video",{height:"100%",playsInline:!0,autoPlay:!0,loop:!0,muted:!0,children:[(0,t.jsx)("source",{src:p,type:"video/mp4"}),(0,t.jsx)("track",{kind:"captions",src:"/locale/blank.vtt",srcLang:"en"})]})]}),(0,t.jsx)("div",{className:"benefit-media-text","data-alt":s,children:l&&(0,t.jsx)(n.G,{data:l[0]})})]})]},`slider2${i}`)})}),c=(0,t.jsx)("div",{className:"list",children:i?.slide?.map((e,a)=>{let o,{backgroundSmall:l,title:d,reference:c}=e.fields||{};l?.[0]?.url?.endsWith(".gif")&&(o=l[0].secure_url.replace("/q_auto/","/q_auto,f_gif/"));let p=o||l?.[0]?.secure_url;return"Micronutrient Synthesis"===d&&p&&(p=p.replace("/upload/","/upload/c_fill,w_70,h_80/")),(0,t.jsx)(r.f,{accordionGroupLength:i?.slide?.length,accordionGroupName:"benefits",index:a,title:d,titleFontSize:"16px",iconColor:"var(--text-primary)",iconMargin:"40px",borderColor:"var(--outline-neutral)",borderRight:!0,borderLeft:!0,borderBottomOpened:"1px dashed var(--outline-neutral)",titlePadding:"0",iconPaddingTop:"28px",containerPaddingTop:"20px",containerPaddingLeft:"20px",containerPaddingRight:"20px",maxOpenHeight:"285px",thumbnailSrc:p,onClick:()=>{(0,s.z)("Button Clicked",{buttonName:`${d}`,location:"Benefits Module"})},children:c&&(0,t.jsx)(n.G,{data:c[0]})})})});return(0,t.jsx)(h,{className:"s-benefits",children:(0,t.jsxs)("div",{className:"container",children:[a,d,c]})})});var f=e.i(80897),x=e.i(417532),y=e.i(19681),b=e.i(833874),j=e.i(816416),v=e.i(823330),w=e.i(74706),_=e.i(533954),k=e.i(114168);let S=c.U.div.withConfig({displayName:"page-hero-carousel__Carousel",componentId:"sc-1155b0d7-0"})`
  display: none;
  // display: flex; // change to flex with optimizely to show carousel
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin-right: -30px;
  margin-bottom: 116px;
  margin-left: -30px;

  @media ${d.I} {
    margin-bottom: 0px;
  }

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
`,N=c.U.div.withConfig({displayName:"page-hero-carousel__CarouselImage",componentId:"sc-1155b0d7-1"})`
  flex: 0 0 auto;
  width: 80%;
  scroll-snap-align: start;
  scroll-snap-stop: always;

  &:first-child {
    margin-left: 30px;
  }

  &:not(:first-child) {
    margin-left: 8px;
  }

  &:last-child {
    margin-right: 15px;
  }

  img {
    height: 280px;
    width: 100%;
    object-fit: cover;

    @media ${d.I} {
      height: 74vw;
    }
  }
`,I=[{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078835/daily-synbiotic/hero-carousel/jar-capsules.jpg",alt:"jar capsules"},{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078836/daily-synbiotic/hero-carousel/welcome-kit.jpg",alt:"welcome kit"},{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/inside.jpg",alt:"inside capsule"},{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/formulation.jpg",alt:"vegan, no preservatives, no binders, dairy-tested, gluten-tested, nut-tested"}],$=()=>{let[e,a]=(0,i.useState)(0),{ref:n,inView:l}=(0,k.E)({triggerOnce:!0});return(0,i.useEffect)(()=>{l&&(0,s.z)("Mobile Hero Image Viewed",{imageName:I[e].src.split("/").pop().split(".").shift()})},[l]),(0,i.useEffect)(()=>{l&&(0,s.z)("Mobile Hero Image Viewed",{imageName:I[e].src.split("/").pop().split(".").shift()})},[e]),(0,t.jsx)(S,{id:"hero-carousel",ref:n,onScroll:e=>{let{scrollLeft:t,scrollWidth:i}=e.target;a(Math.round(t/(i/I.length)))},children:I.map(e=>(0,t.jsx)(N,{children:(0,t.jsx)(o.default,{src:e.src,width:375,height:280,alt:e.alt})},e.alt))})},C=c.U.div.withConfig({displayName:"page-hero-carousel-with-dots__Carousel",componentId:"sc-c85df352-0"})`
  display: none;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  margin-right: -30px;
  margin-left: -30px;

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
`,z=c.U.div.withConfig({displayName:"page-hero-carousel-with-dots__CarouselImage",componentId:"sc-c85df352-1"})`
  flex: 0 0 auto;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  max-width: 100%;
`,D=c.U.div.withConfig({displayName:"page-hero-carousel-with-dots__Dots",componentId:"sc-c85df352-2"})`
  display: none;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 130px;
  margin-top: 8px;

  @media ${d.I} {
    margin-bottom: 0px;
  }
`,T=c.U.span.withConfig({displayName:"page-hero-carousel-with-dots__Dot",componentId:"sc-c85df352-3"})`
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--fill-neutral-light);

  &.active {
    background-color: var(--fill-brand);
  }
`,P=[{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078835/daily-synbiotic/hero-carousel/jar-capsules.jpg",alt:"jar capsules"},{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078836/daily-synbiotic/hero-carousel/welcome-kit.jpg",alt:"welcome kit"},{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/inside.jpg",alt:"inside capsule"},{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/formulation.jpg",alt:"vegan, no preservatives, no binders, dairy-tested, gluten-tested, nut-tested"}],F=()=>{let[e,a]=(0,i.useState)(0),{ref:n,inView:l}=(0,k.E)({triggerOnce:!0});return(0,i.useEffect)(()=>{l&&(0,s.z)("Mobile Hero Image Viewed",{imageName:P[e].src.split("/").pop().split(".").shift()})},[l]),(0,i.useEffect)(()=>{l&&(0,s.z)("Mobile Hero Image Viewed",{imageName:P[e].src.split("/").pop().split(".").shift()})},[e]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(C,{ref:n,id:"hero-carousel-with-dots",onScroll:e=>{let{scrollLeft:t,scrollWidth:i}=e.target;a(Math.round(t/(i/P.length)))},children:P.map(e=>(0,t.jsx)(z,{children:(0,t.jsx)(o.default,{src:e.src,width:375,height:280,alt:e.alt,layout:"responsive"})},e.alt))}),(0,t.jsx)(D,{id:"hero-carousel-dots",children:P.map((i,a)=>(0,t.jsx)(T,{className:a===e?"active":""},a))})]})};var U=e.i(872205),M=e.i(581056),q=e.i(845049),E=e.i(885639),H=e.i(964717),R=e.i(233267);let B=(0,c.U)(R.f).withConfig({displayName:"image-link-card__ImageLinkCardContainer",componentId:"sc-b2fad1b5-0"})`
  display: flex;
  padding: 12px;
  align-items: center;
  gap: 12px;
  border-radius: 8px;
  background: ${({$backgroundColor:e})=>e};
  margin-top: ${({$marginTop:e})=>e};
`,L=c.U.div.withConfig({displayName:"image-link-card__ImageContainer",componentId:"sc-b2fad1b5-1"})`
  display: flex;

  img {
    border-radius: 8px;
  }
`,O=c.U.div.withConfig({displayName:"image-link-card__TextContainer",componentId:"sc-b2fad1b5-2"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  flex: 1 0 0;
`,A=c.U.span.withConfig({displayName:"image-link-card__TitleText",componentId:"sc-b2fad1b5-3"})`
  ${p.n7}
  color: #162e0f;
`,G=c.U.span.withConfig({displayName:"image-link-card__LinkText",componentId:"sc-b2fad1b5-4"})`
  display: flex;
  align-items: center;
  ${p.T9}
  text-decoration: underline;
  gap: 4px;
`,V=({imageSrc:e,imageAltText:i,title:a,linkText:n,href:l,onClick:s,marginTop:r,backgroundColor:d})=>(0,t.jsxs)(B,{$marginTop:r,$backgroundColor:d,href:l,onClick:s,children:[(0,t.jsx)(L,{children:(0,t.jsx)(o.default,{src:e,width:60,height:60,alt:i})}),(0,t.jsxs)(O,{children:[(0,t.jsx)(A,{children:a}),(0,t.jsxs)(G,{children:[(0,t.jsx)(H.f,{name:"arrow-right",size:"lg"}),n]})]})]});var Y=e.i(312895);let W=c.U.div.withConfig({displayName:"page-hero__RatingContainer",componentId:"sc-65f9984f-0"})`
  @media (min-width: 1024px) {
    padding-top: 16px;
  }
  padding-bottom: 16px;
`,X=c.U.div.withConfig({displayName:"page-hero__WelcomeKitSubtextContainer",componentId:"sc-65f9984f-1"})`
  color: var(--text-secondary);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  padding-bottom: 16px;
`,K=c.U.section.withConfig({displayName:"page-hero__SHeroSection",componentId:"sc-65f9984f-2"})`
  @media ${d.o} {
    ${({$marginBottom:e})=>e&&`margin-bottom: ${e};`}
  }
`,Q=c.U.div.withConfig({displayName:"page-hero__SrpHero",componentId:"sc-65f9984f-3"})`
  @media ${d.o} {
    ${({$paddingBottom:e})=>e&&`padding-bottom: ${e};`}
  }
`,J=c.U.div.withConfig({displayName:"page-hero__Srp0Media",componentId:"sc-65f9984f-4"})`
  @media ${d.o} {
    padding-bottom: ${({$paddingBottom:e})=>e};
  }
`,Z=c.U.div.withConfig({displayName:"page-hero__Srp0Container",componentId:"sc-65f9984f-5"})`
  max-width: 100vw;
  align-items: center;
  display: block;
  padding: 0px 1rem;

  @media ${d.i} {
    max-width: 1440px;
  }
`,ee=c.U.div.withConfig({displayName:"page-hero__StickyContainer",componentId:"sc-65f9984f-6"})`
  position: sticky;
  top: 1rem;
`,et=({data:e,siteBuy:a,selectedSku:o})=>{let{getProduct:n}=(0,i.useContext)(b.R),r=(0,m.f)({data:e,type:"slider"}),d=r?.slide[0],c=d?.fields?.background&&d?.fields?.background[0]?.secure_url||null,p=d?.fields?.backgroundSmall&&d?.fields?.backgroundSmall[0]?.secure_url||null,h=n(o),g=a?.fields,u=(h?.button||g?.button)?.[0]??"Start Now",k=g?.list??[],{productId:S,cartHref:N,handleAddToCart:I}=(0,v.f)({product:h,buttonName:"DS start now"}),{audienceFlags:C}=(0,w.X)(),z=C.quizAudience;return(0,t.jsx)(K,{className:"s-hero",id:"ds01-pdp-hero",$marginBottom:z?"-15px !important":null,children:(0,t.jsx)(E._,{$adjustRight:!0,children:(0,t.jsx)(Z,{className:"container",id:"srp0-container",children:(0,t.jsxs)(Q,{className:"srpHero",$paddingBottom:z?"0 !important":null,children:[(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(U.f,{}),(0,t.jsxs)(J,{className:"srp0media",$paddingBottom:z?"115px":"0",children:[(0,t.jsx)("div",{className:"img lg",children:c&&(0,t.jsx)("div",{children:(0,t.jsx)(f.default,{src:c,height:1701,width:2880,alt:"DS-01® Daily Synbiotic",priority:!0,loader:M.default})})}),(0,t.jsx)(E.S,{className:"sm img",children:p&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("div",{id:"hero-image-sm",children:(0,t.jsx)(f.default,{src:p,height:900,width:1125,alt:"DS-01® Daily Synbiotic",priority:!0,loader:M.default})}),(0,t.jsx)($,{}),(0,t.jsx)(F,{})]})})]})]}),(0,t.jsx)(E.p,{className:"srp0text","data-testid":"ds01-srp0text",children:(0,t.jsx)(ee,{children:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(E.i,{className:"srp0title","data-testid":"ds01-srp0title",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsx)(l.f,{content:(0,m.f)({data:e,type:"heading"})})})}),(0,t.jsx)(W,{children:(0,t.jsx)(q.f,{productSku:Y.g.DAILY_SYNBIOTIC})}),(0,t.jsx)(X,{children:"Free Welcome Kit with order ($25 value)"}),(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("p",{children:"Probiotic and prebiotic formulated to provide benefits for gut immune function and whole-body health for adults ages 18+."}),(0,t.jsx)("h2",{children:"53.6 Billion AFU"}),(0,t.jsx)(_.f,{selectedSku:o,showDiscountPill:!0,showMonthlyDiscountPrice:!0}),g&&h&&(0,t.jsx)("div",{className:"site-buy",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(y.f,{productId:S,hidePromo:["syn-wk-3mo","syn-wk-6mo"].includes(o)}),(0,t.jsx)(x.f,{href:N,onClick:I,className:"cta-button",size:"md",children:(0,t.jsx)("span",{children:u})}),k.length>0&&(0,t.jsx)("ul",{className:"list",children:k.map((e,i)=>(0,t.jsx)("li",{dangerouslySetInnerHTML:(0,j.f)(e)},e+i))})]})})]}),z?(0,t.jsx)(V,{marginTop:"30px",href:"/is-ds01-right-for-you",backgroundColor:"var(--guidance-secondary)",imageSrc:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1721850033/quiz/quiz-dos-pills.png",imageAltText:"Two pills being held",title:"Is DS-01® Right for You?",linkText:"Find Out",onClick:()=>{(0,s.z)("Quiz Started",{location:"PDP Card",quizName:"Is DS-01 Right For You?"})}}):null]})})})]})})})})};var ei=e.i(395624),ea=e.i(399057),eo=e.i(798114),en=e.i(573099),el=e.i(958678),es=e.i(781971),er=e.i(800119);let ed={page_type:"pdp",page_class:"page-daily-synbiotic",page_name:eo.default.page_name,page_title:eo.default.page_title,page_description:eo.default.page_desc},ec=(0,i.memo)(({productPrice:e,faqSchema:i,yotpoAverageScore:a,yotpoTotalReviews:o}={})=>{let n=(0,er.f)(a,o),l={"@context":"https://schema.org/","@type":"Product",name:"DS-01 Daily Synbiotic (Probiotic + Prebiotic)",image:["https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078835/daily-synbiotic/hero-carousel/jar-capsules.jpg","https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078836/daily-synbiotic/hero-carousel/welcome-kit.jpg","https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/inside.jpg","https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1714078834/daily-synbiotic/hero-carousel/formulation.jpg"],description:"Seed’s DS-01® Daily Synbiotic is a broad-spectrum probiotic and prebiotic formulated with 24 probiotic strains for benefits beyond the gut, including digestive health, skin health, heart health, gut immune function, gut barrier integrity, and micronutrient synthesis. Its capsule-in-capsule design safeguards viability through digestion for delivery of our probiotic starting dose to your colon. The outer capsule also serves as a barrier to oxygen, moisture, and heat—no refrigeration necessary. DS-01® is tested for: Dairy, Gluten, Soy, GMOs, Nuts, Shellfish, Sesame, Glyphosate/AMPA, and 14 classes of allergens defined by European Food and Safety Authority (EFSA). It adheres to the following diets: Vegan, Vegetarian, Ketogenic, Gluten-Free, and Intermittent Fasting. Welcome kit includes: 60 DS-01® capsules (a 30-day supply) in a refillable glass jar, plus a free travel vial to keep up your routine no matter where you go.",sku:"SYN-WK",gtin:"860340001620",...n?{aggregateRating:n}:{},brand:{"@type":"Brand",name:"Seed"},offers:{"@type":"Offer",url:"/daily-synbiotic",itemCondition:"http://schema.org/NewCondition",availability:"http://schema.org/InStock",acceptedPaymentMethod:[{"@type":"PaymentMethod",name:"Credit Card"},{"@type":"PaymentMethod",name:"PayPal"},{"@type":"PaymentMethod",name:"Apple Pay"}],priceSpecification:{"@type":"UnitPriceSpecification",price:e,priceCurrency:"USD",priceType:"http://schema.org/MSRP"},shippingDetails:{"@type":"OfferShippingDetails",shippingRate:{"@type":"MonetaryAmount",value:"0",currency:"USD"},shippingDestination:{"@type":"DefinedRegion",addressCountry:"US"},deliveryTime:{"@type":"ShippingDeliveryTime",businessDays:{"@type":"OpeningHoursSpecification",dayOfWeek:["http://schema.org/Monday","http://schema.org/Tuesday","http://schema.org/Wednesday","http://schema.org/Thursday","http://schema.org/Friday"]},handlingTime:{"@type":"QuantitativeValue",minValue:"0",maxValue:"1",unitCode:"d"},transitTime:{"@type":"QuantitativeValue",minValue:"3",maxValue:"8",unitCode:"d"}}},hasMerchantReturnPolicy:{"@type":"MerchantReturnPolicy",merchantReturnLink:"https://help.seed.com",description:"30 Day Money-Back Guarantee on First Order without Product Return",merchantReturnDays:"30",returnFees:"0"}}},s=`${en.default.brand} • ${ed.page_title}`;return(0,t.jsxs)(el.default,{children:[(0,t.jsx)("title",{children:s}),(0,t.jsx)("meta",{name:"description",content:ed.page_description}),(0,t.jsx)("link",{rel:"canonical",href:"/daily-synbiotic"}),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"}),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"}),(0,t.jsx)("meta",{property:"og:title",content:s}),(0,t.jsx)("meta",{property:"og:description",content:ed.page_description}),(0,t.jsx)("meta",{property:"og:url",content:`https://seed.com${es.f.daily_synbiotic}`}),(0,t.jsx)("meta",{property:"og:type",content:"website"}),(0,t.jsx)("meta",{property:"og:image",content:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1605177102/daily-synbiotic/Hero_Image_ktl0o8.jpg"}),(0,t.jsx)("meta",{property:"og:image:type",content:"image/png"}),(0,t.jsx)("meta",{property:"og:image:width",content:"640"}),(0,t.jsx)("meta",{property:"og:image:height",content:"550"}),(0,t.jsx)("meta",{property:"og:image:alt",content:ed.page_title}),(0,t.jsx)("meta",{name:"twitter:title",content:s}),(0,t.jsx)("meta",{name:"twitter:description",content:ed.page_description}),(0,t.jsx)("meta",{name:"twitter:url",content:`https://seed.com${es.f.daily_synbiotic}`}),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"}),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"}),(0,t.jsx)("meta",{name:"twitter:image",content:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1605177102/daily-synbiotic/Hero_Image_ktl0o8.jpg"}),(0,t.jsx)("meta",{name:"twitter:image:alt",content:ed.page_title}),(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(l)}}),i&&(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(i)}})]})});var ep=e.i(70580),em=e.i(268268),eh=e.i(78381),eg=e.i(924848);let eu=c.U.section.withConfig({displayName:"new-standard__SNewStandard",componentId:"sc-8b6274ac-0"})`
  display: block;
  margin: 0 -30px;
  padding: var(--spacing-48) 0 24px 0;
  background-color: var(--fill-primary);

  @media ${d.o} {
    padding: 100px 0 0;
    margin: 0;
  }

  * {
    color: var(--text-primary);
  }

  > .container {
    ${p.P0};
    height: auto;
    position: relative;
    display: block;

    @media ${d.o} {
      height: 800px;
    }

    > .title {
      ${p.P0};
      justify-content: center;
      display: flex;

      @media ${d.o} {
        justify-content: flex-start;
        padding: 0;
        height: 0;
      }

      .container {
        @media ${d.o} {
          position: absolute;
          top: 0;
          left: 50px;
          z-index: 1;
          max-width: 100%;
        }

        h2 {
          ${p.xT};
          letter-spacing: var(--flag-letter-spacing-1);
          @media ${d.I} {
            letter-spacing: var(--flag-letter-spacing-2);
          }
          font-size: 26px;
          text-align: center;
          display: block;

          @media ${d.I} {
            font-size: 36px;
          }

          @media ${d.o} {
            font-size: 50px;
            text-align: left;
            max-width: 350px;
          }
        }

        p {
          margin: var(--spacing-24) auto;
          font-size: 16px;
          text-align: center;
          max-width: 300px;
          display: block;

          @media ${d.I} {
            max-width: 100%;
          }

          @media ${d.o} {
            max-width: calc(300px - var(--spacing-24));
            margin: var(--spacing-24) 0 0;
            text-align: left;
          }
        }
      }
    }
  }

  .blurb {
    display: none;
    @media ${d.o} {
      display: flex;
    }
    margin-right: auto;
    margin-left: auto;
    ${p.hT};
    justify-content: flex-start;
    height: 0;

    .container {
      transform: translateY(-50%);
      position: absolute;
      z-index: 1;
      left: 50px;
      max-width: calc(300px - var(--spacing-24));
      top: 50%;

      h3 {
        margin: 0 0 var(--spacing-8);
        display: block;
        font-weight: 500;
      }

      * {
        font-size: 16px;
        display: block;
        text-align: left;
      }

      &:after {
        content: '';
        width: 1px;
        height: 100%;
        top: 0;
        left: calc(100% + var(--spacing-24));
        background: var(--fill-brand);
        position: absolute;
      }

      &:before {
        content: '';
        left: calc(100% + var(--spacing-24));
        width: 115px;
        height: 1px;
        background: var(--fill-brand);
        position: absolute;
        top: 50%;
      }
    }
  }

  .legend {
    display: none;
    @media ${d.o} {
      display: flex;
    }
    ${p.hT};
    ${p.iq};
    transform: translate(-50%, -50%);
    justify-content: flex-end;
    position: absolute;
    z-index: 1;
    left: 50%;
    top: 50%;

    > .container {
      position: relative;
      width: calc(300px - var(--spacing-24));

      &:before {
        content: '';
        right: calc(100% + var(--spacing-24));
        width: 115px;
        height: 1px;
        background: var(--fill-brand);
        position: absolute;
        top: 50%;
      }

      &:after {
        content: '';
        width: 1px;
        height: 100%;
        top: 0;
        right: calc(100% + var(--spacing-24));
        background: var(--fill-brand);
        position: absolute;
      }

      h3 {
        margin: 0 0 var(--spacing-8);
        display: block;
        font-weight: 500;
      }

      * {
        font-size: 16px;
        text-align: left;
        display: block;

        b {
          display: inline;
        }
      }
    }
  }

  .l1 {
    padding-bottom: 26%;
  }

  .l2 {
    padding-top: 26%;
  }

  .poster {
    display: none !important;
    @media ${d.o} {
      display: flex !important;
    }
    transform: translateX(-50%);
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    margin: 2rem 0 0;
    width: calc(192px * 3);
    left: 50%;

    @media ${d.o} {
      transform: translateX(0);
      height: 100%;
      width: 100%;
      left: auto;
      margin: 0;
    }

    .img {
      @media ${d.o} {
        transition: all 1s ease;
        transform: translate(-50%, -50%);
        position: absolute;
        left: 50%;
        top: 50%;
      }

      width: 192px;

      &.top {
        @media ${d.o} {
          top: calc(50%);
        }
      }

      &.bottom {
        @media ${d.o} {
          top: calc(50%);
        }
      }
    }
  }

  .poster .img.top {
    @media ${d.o} {
      top: 26%;
    }
  }

  .poster .img.bottom {
    @media ${d.o} {
      top: 74%;
    }
  }

  .slider {
    margin: var(--spacing-48) 0 0;
    display: block;

    @media ${d.o} {
      display: none;
    }

    .swiper-slide {
      overflow: hidden;

      .media {
        transform: translateX(-50%);
        justify-content: center;
        align-items: center;
        display: flex;
        width: calc(50vw * 3);
        position: relative;
        overflow: hidden;
        margin: 0 0 2rem;
        left: 50%;

        @media ${d.I} {
          margin: 0 0 4rem;
        }

        img {
          width: 50vw;
        }
      }

      h3 {
        display: block;
        text-align: center;
        font-size: 16px;
        font-weight: 500;
      }

      p {
        width: 300px;
        display: block;
        text-align: center;
        font-size: 16px;
        margin: var(--spacing-24) auto 0;

        @media ${d.I} {
          max-width: 100%;
          width: 600px;
        }
      }
    }
  }
`,ef=(0,i.memo)(({data:e})=>{let i=(0,m.f)({data:e,title:"heading"}),a=(0,m.f)({data:e,title:"blurb"}),o=(0,m.f)({data:e,title:"legend1"}),n=(0,m.f)({data:e,title:"legend2"}),s=(0,m.f)({data:e,title:"inside"}),r=(0,m.f)({data:e,title:"bottom"}),d=(0,m.f)({data:e,title:"top"}),c=d?.image&&d?.image[0]?.secure_url,p=s?.image&&s?.image[0]?.secure_url,h=r?.image&&r?.image[0]?.secure_url,g=[{title:eh.default.survivability,paragraph:a},{title:eh.default.biofermentation,paragraph:o},{title:eh.default.testing,paragraph:n}],u=(0,t.jsx)("div",{className:"title",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsx)(l.f,{content:i})})}),x=(0,t.jsx)("div",{className:"blurb",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsx)(l.f,{content:a})})}),y=(0,t.jsx)("div",{className:"legend l1",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsx)(l.f,{content:o})})}),b=(0,t.jsx)("div",{className:"legend l2",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsx)(l.f,{content:n})})}),j=(0,t.jsx)("div",{className:"poster",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"img inside",children:s&&s?.image&&(0,t.jsx)(f.default,{src:p,width:418,height:418,loader:M.default,alt:s?.legend})}),(0,t.jsx)("div",{className:"img bottom",children:r&&r?.image&&(0,t.jsx)(f.default,{src:h,width:418,height:418,loader:M.default,alt:r?.legend})}),(0,t.jsx)("div",{className:"img top",children:d&&d?.image&&(0,t.jsx)(f.default,{src:c,width:418,height:418,loader:M.default,alt:d?.legend})})]})}),v=[()=>p&&c&&h&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(f.default,{src:c,width:418,height:418,loader:M.default,alt:d?.legend}),(0,t.jsx)(f.default,{src:p,width:418,height:418,loader:M.default,alt:s?.legend}),(0,t.jsx)(f.default,{src:h,width:418,height:418,loader:M.default,alt:r?.legend})]})||(0,t.jsx)("div",{}),()=>p&&c&&h&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(f.default,{src:p,width:418,height:418,alt:s?.legend||"",loader:M.default}),(0,t.jsx)(f.default,{src:c,width:418,height:418,alt:d?.legend||"",loader:M.default}),(0,t.jsx)(f.default,{src:h,width:418,height:418,alt:r?.legend||"",loader:M.default})]})||(0,t.jsx)("div",{}),()=>p&&c&&h&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(f.default,{src:p,width:418,height:418,alt:s?.legend||"",loader:M.default}),(0,t.jsx)(f.default,{src:h,width:418,height:418,alt:r?.legend||"",loader:M.default}),(0,t.jsx)(f.default,{src:c,width:418,height:418,alt:d?.legend||"",loader:M.default})]})],w=(0,t.jsx)("div",{className:"slider","data-hide":"sm",children:(0,t.jsx)(eg.f,{slideGap:"0",children:g.map((e,i)=>(0,t.jsx)("div",{className:"swiper-slide",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"media",children:v[i]()}),(0,t.jsx)("div",{className:"text",children:(0,t.jsx)(l.f,{content:e.paragraph})})]})},e.title))})});return(0,t.jsx)(eu,{className:"s-new-standard",children:(0,t.jsxs)("div",{className:"container",children:[u,x,y,b,j,w]})})});var ex=e.i(466878),ey=e.i(763574),eb=e.i(531549),ej=e.i(627713),ev=e.i(557735),ew=e.i(596639),e_=e.i(727717),ek=e.i(720291),eS=e.i(681174),eN=e.i(216586),eI=e.i(207203);let e$=c.Q`
  .site-content {
    @media ${d.o}{
      padding: 0;
    }
    #srp0-sticky {
      z-index: 100;
      transform: translateY(0);
    }
    #add-to-cart-new {
      display: none;
    }
  }
  .optly-hero-text {
    top: 20% !important;
    @media ${d.i} {
      top: 25% !important;
    }
  }

  ${ek.f}
`,eC={page_type:"pdp",page_class:"page-daily-synbiotic-refill",page_name:ej.default.page_name,page_title:ej.default.page_title,page_description:ej.default.page_desc};e.s(["__N_SSG",0,!0,"default",0,e=>{let{products:o,getProduct:n}=(0,i.useContext)(b.R),{userState:l}=(0,i.useContext)(ew.q),[r,d]=(0,i.useState)(Y.g.DAILY_SYNBIOTIC_REFILL);(0,i.useEffect)(()=>{if((0,eN.f)(eC),setTimeout(()=>{ev.default.init()}),o.length>0){let e=n(Y.g.DAILY_SYNBIOTIC_REFILL);(async()=>{let t=await (0,s.i)(l);(0,s.z)("Product Viewed",{...(0,s.$)(e),...t?{userData:t}:{}})})()}},[o]);let{refillPdp:c,siteBuy:p,curiousList:m,formulation:h,productPrice:g,faqSchema:f,yotpoAverageScore:x,yotpoTotalReviews:y}=e,j=(0,ea.f)(r,p),v=(0,eS.f)({data:c,include:"daily-synbiotic-refill--hero"})?.shift(),w=(0,eS.f)({data:c,include:"pdp--benefits"})?.shift(),_=(0,eS.f)({data:c,include:"pdp--engineered"})?.shift(),k=(0,eS.f)({data:c,include:"pdp--formulation"})?.shift(),S=(0,eS.f)({data:c,include:"pdp--standard"})?.shift(),N=(0,eS.f)({data:c,include:"daily-synbiotic--sustainability"})?.shift(),I=(0,eS.f)({data:c,include:"pdp--curious"})?.shift();return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e$,{}),(0,t.jsx)(ec,{productPrice:g,faqSchema:f,yotpoAverageScore:x,yotpoTotalReviews:y}),(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(et,{data:v,siteBuy:p,productSkus:[Y.g.DAILY_SYNBIOTIC_REFILL],selectedSku:r,setSelectedSku:d}),(0,t.jsx)(u,{data:w}),(0,t.jsx)(ep.f,{data:_}),(0,t.jsx)(e_.f,{}),(0,t.jsx)(em.f,{formulation:h,data:{sectionFormulation:k,sectionEngineered:_}}),(0,t.jsx)(ef,{data:S}),(0,t.jsx)(ex.f,{data:N}),(0,t.jsx)(ey.f,{data:I,curiousList:m})]}),(0,t.jsx)(ei.f,{...j,imageSrc:eI.I,buttonEventName:"DS start now"}),(0,t.jsx)(a.f,{id:"modal-sustainability",type:"drawer",children:(0,t.jsx)(eb.f,{})})]})}],760219)}]);

//# debugId=dd89430d-3976-93d2-bd88-00522c2f6334
//# sourceMappingURL=2v_7sd0zn8y3s.js.map