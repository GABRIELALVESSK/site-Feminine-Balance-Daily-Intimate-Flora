;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="ff596934-fa7e-c892-5cf4-7f0ee5387a3f")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,847746,(e,t,i)=>{let a="/pdp/daily-synbiotic";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(654736)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},387406,e=>{"use strict";var t=e.i(391398);e.s(["f",0,()=>(0,t.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,t.jsx)("path",{d:"M9 11.7885L12.7885 8L12.075 7.31152L9 10.3865L5.925 7.31152L5.21152 8L9 11.7885ZM9.00335 18C7.7588 18 6.58872 17.7638 5.4931 17.2915C4.39748 16.8192 3.44444 16.1782 2.63397 15.3685C1.82352 14.5588 1.18192 13.6066 0.70915 12.512C0.236383 11.4174 0 10.2479 0 9.00335C0 7.7588 0.236158 6.58872 0.708475 5.4931C1.18081 4.39748 1.82183 3.44444 2.63153 2.63398C3.44123 1.82353 4.39337 1.18192 5.48795 0.709151C6.58255 0.236384 7.75212 0 8.99665 0C10.2412 0 11.4113 0.236158 12.5069 0.708475C13.6025 1.18081 14.5556 1.82182 15.366 2.63152C16.1765 3.44122 16.8181 4.39337 17.2908 5.48795C17.7636 6.58255 18 7.75212 18 8.99665C18 10.2412 17.7638 11.4113 17.2915 12.5069C16.8192 13.6025 16.1782 14.5556 15.3685 15.366C14.5588 16.1765 13.6066 16.8181 12.512 17.2909C11.4174 17.7636 10.2479 18 9.00335 18ZM9 17C11.2333 17 13.125 16.225 14.675 14.675C16.225 13.125 17 11.2333 17 9C17 6.76667 16.225 4.875 14.675 3.325C13.125 1.775 11.2333 1 9 1C6.76667 1 4.875 1.775 3.325 3.325C1.775 4.875 1 6.76667 1 9C1 11.2333 1.775 13.125 3.325 14.675C4.875 16.225 6.76667 17 9 17Z",fill:"#778971"})})])},489507,(e,t,i)=>{t.exports={page_name:"pdp-daily-synbiotic",page_desc:"The DS-01® Daily Synbiotic is the evolution of probiotics—formulated with 24 clinically studied probiotic strains and non-fermenting prebiotics to deliver systemic benefits including digestive health, skin health, and heart health.",page_title:"DS-01® Daily Synbiotic | Best Selling Probiotic | Best Price Available - Seed"}},654736,e=>{"use strict";var t=e.i(391398),i=e.i(489507),a=e.i(341949),n=e.i(760814),r=e.i(720291),o=e.i(104656),s=e.i(395624),l=e.i(399057),d=e.i(433540),c=e.i(3527),p=e.i(824789),m=e.i(910654),f=e.i(714863),u=e.i(860267),g=e.i(728858),h=e.i(628085),x=e.i(661050),y=e.i(85466),b=e.i(207203),w=e.i(312895),v=e.i(191788),_=e.i(546421),C=e.i(387406),j=e.i(633819);let I=n.U.div.withConfig({displayName:"ds-01-faqs__FAQWrapper",componentId:"sc-80d0d191-0"})`
  margin: auto;
  max-width: 1440px;
  padding: 4rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;

  @media ${a.o} {
    padding: 6rem 3rem;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
`,N=n.U.h2.withConfig({displayName:"ds-01-faqs__Title",componentId:"sc-80d0d191-1"})`
  font-size: 32px;
  font-weight: 350;
  line-height: 40px;
  color: var(--fill-brand);

  @media ${a.o} {
    font-size: 48px;
    line-height: 56px;
    letter-spacing: -0.48px;
  }
`,k=n.U.div.withConfig({displayName:"ds-01-faqs__AccordionWrapper",componentId:"sc-80d0d191-2"})`
  max-width: 41.25rem;
  width: 100%;
`,S=n.U.button.withConfig({displayName:"ds-01-faqs__DisplayAllButton",componentId:"sc-80d0d191-3"})`
  display: inline-flex;
  margin-top: 1rem;
  border: 0;
  align-items: center;
  gap: 0.5rem;
  background-color: transparent;
  appearance: none;

  path {
    fill: currentColor;
  }
`,T=({faqModule:e})=>{if(!e?.items?.length)return null;let[i,a]=(0,v.useState)(!1),n=i?e.items.length:3,r=e.items.map(e=>({title:e.question,content:(0,j._)(e.answer,{newLineToBreak:!0}),accordionEvent:{buttonName:"FAQ",question:e.question,location:"PDP"}})).slice(0,n);return(0,t.jsxs)(I,{children:[(0,t.jsxs)(N,{children:["Questions?",(0,t.jsx)("br",{}),"We're here to help."]}),(0,t.jsxs)(k,{children:[(0,t.jsx)(_.f,{items:r,displayContentAsHTML:!0}),!i&&e.items.length>3&&(0,t.jsxs)(S,{onClick:()=>a(!0),children:[(0,t.jsx)(C.f,{}),"View All"]})]})]})};var M=e.i(309675),U=e.i(964717),$=e.i(976045),z=e.i(453211);let A=n.U.div.withConfig({displayName:"product-transformative__TransformWrapper",componentId:"sc-2d3f2aad-0"})`
  padding: 3.5rem 1rem;
  background-color: var(--fill-secondary);

  @media ${a.o} {
    padding: 6rem 3.5rem;
  }

  * {
    color: var(--fill-brand);
  }
`,L=n.U.div.withConfig({displayName:"product-transformative__TransformContentsWrapper",componentId:"sc-2d3f2aad-1"})`
  margin: auto;
  max-width: 1440px;
`,B=n.U.div.withConfig({displayName:"product-transformative__TitleWrapper",componentId:"sc-2d3f2aad-2"})`
  margin-bottom: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;

  @media ${a.o} {
    margin-bottom: 5rem;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`,P=n.U.h2.withConfig({displayName:"product-transformative__Title",componentId:"sc-2d3f2aad-3"})`
  max-width: 39rem;
  text-wrap: auto;
  font-size: 32px;
  font-weight: 400;
  letter-spacing: -0.96px;
  line-height: 35.2px;

  @media ${a.o} {
    font-size: 48px;
    line-height: 56px;
  }
`,q=n.U.div.withConfig({displayName:"product-transformative__TransformContents",componentId:"sc-2d3f2aad-4"})`
  @media ${a.o} {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .accordion-title {
    padding-right: 1rem;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-4);
    font-weight: 500;
    font-size: 18px;

    @media ${a.o} {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 0;
    }
  }

  .accordion-title .afu-count {
    font-family: 'Source Code Pro', 'Fira Code', monospace;
    font-size: 14px;
    text-transform: uppercase;
  }

  .title-full-width,
  .title-full-width p {
    width: 100%;
  }

  .transform-contents-inner {
    .accordion-p:first-of-type {
      margin-top: 1rem;
      margin-bottom: 1rem;
    }

    .accordion-p:not(:first-of-type) {
      margin-bottom: 8px;
      font-size: 14px;
    }

    .accordion-p em,
    .accordion-p strong {
      font-size: inherit;
    }

    em {
      font-style: italic;
    }
  }
`,D=n.U.div.withConfig({displayName:"product-transformative__IconGrid",componentId:"sc-2d3f2aad-5"})`
  margin-top: 3rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  column-gap: 0.75rem;
  row-gap: 1rem;

  @media ${a.o} {
    grid-template-columns: repeat(3, 1fr);
  }
`,F=n.U.div.withConfig({displayName:"product-transformative__BenefitIconImageFrame",componentId:"sc-2d3f2aad-6"})`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
`,E=n.U.div.withConfig({displayName:"product-transformative__IconWrapper",componentId:"sc-2d3f2aad-7"})`
  display: flex;
  align-items: center;
  gap: 10px;
  max-height: 40px;
`,W=n.U.div.withConfig({displayName:"product-transformative__TransformativeIllustrationFrame",componentId:"sc-2d3f2aad-8"})`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  align-self: start;
`,O=n.U.button.withConfig({displayName:"product-transformative__OpenTrialsButton",componentId:"sc-2d3f2aad-9"})`
  appearance: none;
  display: inline-flex;
  margin-top: 1rem;
  border: 0;
  align-items: center;
  gap: 0.5rem;
  text-decoration: underline;
  font-weight: 500;
  color: var(--fill-brand);
  background-color: transparent;
  cursor: pointer;
`,Y=({transformativeModule:e,strainsModule:i,productInfo:a})=>{var n;let[r,o]=(0,v.useState)(!1);if(!e?.benefitFaqs?.length||!e?.icons?.length||!a)return null;let{benefitFaqs:s,icons:l}=e,d=(n=e.image,{src:n?.url?.trim()||"/transformative_gummy_circle.jpg",alt:n?.alt?.trim()||(a.shortTitle||a.title?`Illustration — ${a.shortTitle||a.title}`:"Strains and supplement illustration")}),c=s.map(e=>({title:`<span class="accordion-title">${e.title??""} <span class="afu-count">${e.subtitle??""}</span></span>`,content:(0,j._)(e.content,{newLineToBreak:!0,classes:{p:"accordion-p"}}),accordionEvent:{buttonName:"FAQ",question:e.title,location:"PDP"}}));return(0,t.jsx)(A,{children:(0,t.jsxs)(L,{children:[(0,t.jsxs)(B,{children:[(0,t.jsx)(P,{children:e.title?.trim()||"24 strain formula for transformative gut benefits*"}),(0,t.jsxs)(O,{onClick:()=>o(!0),children:["View Strains + Ingredients",(0,t.jsx)(U.f,{name:"arrow-right",size:"md"})]}),(0,t.jsx)($.f,{productInfo:a,isOpen:r,setIsOpen:o,contents:"",children:(0,t.jsx)(z.f,{strainsModule:i,icons:l})})]}),(0,t.jsxs)(q,{children:[(0,t.jsx)(W,{children:(0,t.jsx)(M.default,{src:d.src,alt:d.alt,fill:!0,sizes:"(max-width: 1023px) 100vw, 50vw",style:{objectFit:"contain"},priority:!0})}),(0,t.jsxs)("div",{className:"transform-contents-inner",children:[(0,t.jsx)(_.f,{items:c,displayContentAsHTML:!0,displayTitleAsHTML:!0,initialItem:-1,titleInnerExtraClasses:"title-full-width"}),(0,t.jsx)(D,{children:l.map(e=>{let i=(0,j.L)(e.icon,"thumbnail");return i?(0,t.jsxs)(E,{children:[(0,t.jsx)(F,{children:(0,t.jsx)(M.default,{src:i,alt:e.icon?.alt??"",fill:!0,sizes:"40px",style:{objectFit:"contain"}})}),e.title]},e._key):null})})]})]})]})})};var G=e.i(401856);let Q=n.U.div.withConfig({displayName:"sustainable-delivery__SustainWrapper",componentId:"sc-291a9a2e-0"})`
  margin: auto;
  padding: 5rem 1rem;
  max-width: 1440px;

  @media ${a.o} {
    padding: 5rem;
  }

  * {
    color: var(--color-primar-seed-green);
  }
`,R=n.U.h2.withConfig({displayName:"sustainable-delivery__Title",componentId:"sc-291a9a2e-1"})`
  margin-bottom: 3rem;
  font-size: 32px;
  font-weight: 400;
  letter-spacing: -0.64px;
  line-height: 35.2px;
  text-wrap: auto;

  @media ${a.o} {
    font-size: 48px;
    letter-spacing: -0.96px;
    line-height: 52.8px;
  }
`,V=n.U.div.withConfig({displayName:"sustainable-delivery__CardGrid",componentId:"sc-291a9a2e-2"})`
  display: grid;
  gap: 1rem;
  letter-spacing: -0.16px;

  @media ${a.I} {
    grid-template-columns: repeat(2, 1fr);
  }
`,H=n.U.div.withConfig({displayName:"sustainable-delivery__CardItem",componentId:"sc-291a9a2e-3"})`
  position: relative;
  margin-bottom: 0.5rem;
  border-radius: 2rem;

  @media ${a.I} {
    padding: 1rem;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    background-color: var(--fill-secondary);
  }
`,X=n.U.div.withConfig({displayName:"sustainable-delivery__CardContents",componentId:"sc-291a9a2e-4"})`
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  right: 1rem;
  border-radius: 16px;
  padding: 1rem;
  letter-spacing: -0.16px;
  background-color: var(--color-neutral-frosted-glass-t35);
  backdrop-filter: ${G.Y};
  -webkit-backdrop-filter: ${G.Y};

  * {
    color: var(--fill-bright);
  }

  @media ${a.I} {
    position: static;
    border-radius: 0px;
    background-color: transparent;
    backdrop-filter: blur(0px);
    -webkit-backdrop-filter: blur(0px);

    * {
      color: var(--fill-brand);
    }
  }
`,Z=n.U.picture.withConfig({displayName:"sustainable-delivery__MainImage",componentId:"sc-291a9a2e-5"})`
  border-radius: 1rem;
  width: 100%;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
  }
`,K=n.U.p.withConfig({displayName:"sustainable-delivery__CardTitle",componentId:"sc-291a9a2e-6"})`
  font-size: 1.5rem;
  font-weight: 400;
  letter-spacing: -0.16px;
`,J=n.U.p.withConfig({displayName:"sustainable-delivery__CardDescription",componentId:"sc-291a9a2e-7"})`
  letter-spacing: -0.16px;
`,ee=n.U.div.withConfig({displayName:"sustainable-delivery__CardCallout",componentId:"sc-291a9a2e-8"})`
  padding: 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:first-of-type {
    margin-top: 1rem;
  }

  &:not(:first-of-type) {
    border-top: 1px solid var(--color-neutral-faded-green-20);
  }

  img {
    display: none;
    max-width: 37px;
  }

  p:first-of-type {
    font-weight: 500;
    line-height: 1.5rem;
    letter-spacing: -0.16px;
  }

  p:last-child {
    font-size: 14px;
    line-height: 20px;
    font-weight: 400;
    opacity: 0.6;
    letter-spacing: -0.16px;
  }

  @media ${a.I} {
    img {
      display: block;
    }
  }
`,et=({sustainabilityModule:e})=>{if(!e?.cards?.length)return null;try{return(0,t.jsxs)(Q,{children:[(0,t.jsx)(R,{children:"One order. The complete ritual."}),(0,t.jsx)(V,{children:e.cards.map(e=>(0,t.jsxs)(H,{children:[(0,t.jsxs)(Z,{children:[(0,t.jsx)("source",{srcset:(0,j.L)(e.image,"medium"),media:"(width >= 30em)"}),(0,t.jsx)("img",{src:(0,j.L)(e.mobileImage,"medium"),alt:e.mobileImage.alt??""})]}),(0,t.jsxs)(X,{children:[(0,t.jsx)(K,{children:e.title}),(0,t.jsx)(J,{children:e.content}),e.callouts.map((i,a)=>(0,t.jsxs)(ee,{children:[(0,t.jsx)("img",{src:(0,j.L)(i.icon,"thumbnail"),alt:i.icon.alt??""}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{children:i.title}),(0,t.jsx)("p",{children:i.description})]})]},`sustain-icon-${e._key}-${a}`))]})]},e._key))})]})}catch{return null}},ei=n.Q`
  .site-content {
    background-color: var(--fill-primary);

    @media ${a.o}{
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
    @media ${a.i} {
      top: 25% !important;
    }
  }

  #add-to-cart-cta:focus {
    background-color: var(--fill-brand) !important;
  }

  ${r.f}
`,ea={page_type:"pdp",page_class:"page-daily-synbiotic-em",page_name:i.default.page_name,page_title:i.default.page_title,page_description:i.default.page_desc};e.s(["__N_SSG",0,!0,"default",0,({yotpoAverageScore:e,yotpoTotalReviews:i,yotpoLlmSchemaHtml:a,siteBuy:n,productInfo:r,modules:v,products:_,faqSchema:C,ds01SalePrice:j,salePriceValidUntil:I})=>{let{selectedSku:N,setSelectedSku:k,product:S}=(0,d.f)({products:_,sku:w.g.DAILY_SYNBIOTIC}),M=(0,l.f)(N),U=[];return r?.media?.nodes?.forEach(e=>{"IMAGE"===e.mediaContentType&&U.push(e.previewImage.url)}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(ei,{}),(0,t.jsx)(o.f,{}),(0,t.jsx)(h.default,{productName:r.name,productImages:U,productDescription:r.description,productSku:w.g.DAILY_SYNBIOTIC,productGtin:"",canonicalUrl:"/daily-synbiotic",productPrice:r?.priceRange?.minVariantPrice?.amount,salePrice:j,priceValidUntil:I,pageTitle:`Seed • ${ea.page_title}`,ogImageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1759517363/structured-data/og-ds.png",ogImageAlt:ea.page_title,faqSchema:C,yotpoAverageScore:e,yotpoTotalReviews:i}),(0,t.jsxs)("div",{className:"container ds01-content",children:[(0,t.jsx)(c.f,{location:ea.page_title}),S&&r&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(p.f,{siteBuy:n,useCartContext:!0,selectedSku:N,setSelectedSku:k,productInfo:r,yotpoAverageScore:e,yotpoTotalReviews:i,buyBox:v.buyBox,benefitIcons:v.transformativeModule?.icons,strainsModule:v.strainsModule,ds01SalePrice:j}),v.essentialsModule&&(0,t.jsx)(m.f,{productInfo:r,essentials:v.essentialsModule,selectedSku:N}),v.benefitsModule&&(0,t.jsx)(f.f,{benefits:v.benefitsModule,productInfo:r,isDS:!0,clinicalTrials:v.buyBox?.clinicalTrials}),(0,t.jsx)(Y,{transformativeModule:v.transformativeModule,strainsModule:v.strainsModule,productInfo:r}),v.compareChartModule&&(0,t.jsx)(u.f,{productSku:N,compare:v.compareChartModule,productInfo:r}),v.sustainabilityModule&&(0,t.jsx)(et,{sustainabilityModule:v.sustainabilityModule}),v.testingStandardsModule&&(0,t.jsx)(g.f,{testingModule:v.testingStandardsModule,productInfo:r}),v.faqModule&&(0,t.jsx)(T,{faqModule:v.faqModule}),(0,t.jsx)(s.f,{...M,imageSrc:b.I,buttonEventName:"DS start now"}),(0,t.jsx)(x.f,{imageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1759517363/structured-data/og-ds.png",product:S,url:"/daily-synbiotic"}),(0,t.jsx)(y.f,{html:a})]})]})]})}],654736)}]);

//# debugId=ff596934-fa7e-c892-5cf4-7f0ee5387a3f
//# sourceMappingURL=3ag1g73pxt364.js.map