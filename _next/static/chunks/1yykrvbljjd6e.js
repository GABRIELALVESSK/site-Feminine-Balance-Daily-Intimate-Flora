;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="f0a3495b-4637-a8b5-2f18-68aed67a2261")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,816179,920155,673335,983177,444578,137864,e=>{"use strict";var t,i=e.i(391398),a=e.i(191788),n=e.i(168489),r=e.i(760814);let o=r.m`
  /* Box sizing rules */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  /* Prevent font size inflation */
  html {
    -moz-text-size-adjust: none;
    -webkit-text-size-adjust: none;
    text-size-adjust: none;
  }

  /* Remove default margin */
  body,
  h1,
  h2,
  h3,
  h4,
  p,
  figure,
  blockquote,
  dl,
  dd {
    margin: 0;
  }

  /* Remove list styles on ul, ol elements with a list role, which suggests default styling will be removed */
  ul[role='list'],
  ol[role='list'] {
    list-style: none;
  }

  /* Set core root defaults */
  html:focus-within {
    scroll-behavior: smooth;
  }

  /* Set core body defaults */
  body {
    min-height: 100vh;
    line-height: 1.5;
  }

  /* Set shorter line heights on headings and interactive elements */
  h1,
  h2,
  h3,
  h4,
  button,
  input,
  label {
    line-height: 1.1;
  }

  /* Balance text wrapping on headings */
  h1,
  h2,
  h3,
  h4 {
    text-wrap: balance;
  }

  /* A elements that don't have a class get default styles */
  a:not([class]) {
    text-decoration-skip-ink: auto;
  }

  /* Make images easier to work with */
  img,
  picture {
    max-width: 100%;
  }

  /* Inherit fonts for inputs and buttons */
  input,
  button,
  textarea,
  select {
    font: inherit;
  }

  /* Make sure textareas without a rows attribute are not tiny */
  textarea:not([rows]) {
    min-height: 10em;
  }

  /* Anything that has been anchored to should have extra scroll margin */
  :target {
    scroll-margin-block: 5ex;
  }

  /* Remove smooth scroll for people with reduced motion on */
  @media (prefers-reduced-motion: reduce) {
    html:focus-within {
      scroll-behavior: auto;
    }
  }

  /* Override app.scss */
  html,
  body {
    overflow-x: unset;
  }

  body {
    opacity: 1 !important;
  }
`;e.s(["f",0,o],920155);var l=e.i(341949);let s=r.m`
  html {
    background: var(--fill-primary);
    font-size: var(--font-size-400);
    min-height: 100%;
  }

  body {
    color: var(--text-primary);
    font-family: var(--ff-sans);
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    line-height: 1.4;
    margin: 0;
    min-height: 100%;
    -ms-overflow-style: -ms-autohiding-scrollbar;
  }

  .has-menu,
  .has-annotation,
  .has-loader {
    overflow: hidden;
  }

  main {
    transition: transform 0.25s cubic-bezier(0.75, 0, 0.25, 1);
    position: relative;
    z-index: 1;
  }

  .has-annotation main {
    transform: translate3d(-600px, 0, 0);

    @media ${l.j} {
      transform: translate3d(-95%, 0, 0);
    }
  }
`,d=[["Light","300"],["Regular","350 400"],["Medium","500"]].flatMap(([e,t])=>["normal","italic"].map(i=>`
  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-${e}${"italic"===i?"Italic":""}.woff2')
      format('woff2');
    font-weight: ${t};
    font-style: ${i};
    font-display: swap;
    unicode-range: U+0394, U+2206; 
  }
`)).join(""),c=r.m`
  @font-face {
    font-family: 'Seed Sans Mono';
    src: url('/fonts/SeedSansMono-RegularItalic.woff2') format('woff2');
    font-style: italic;
    font-weight: 400;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans Mono';
    src: url('/fonts/SeedSansMono-Regular-subset.woff2') format('woff2');
    font-style: normal;
    font-weight: 400;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-Light-subset.woff2') format('woff2');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-LightItalic-subset.woff2') format('woff2');
    font-weight: 300;
    font-style: italic;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-Regular-subset.woff2') format('woff2');
    font-weight: 350;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-RegularItalic-subset.woff2') format('woff2');
    font-weight: 350;
    font-style: italic;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-Regular-subset.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-RegularItalic-subset.woff2') format('woff2');
    font-weight: 400;
    font-style: italic;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-Medium-subset.woff2') format('woff2');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Seed Sans';
    src: url('/fonts/SeedSans-MediumItalic-subset.woff2') format('woff2');
    font-weight: 500;
    font-style: italic;
    font-display: swap;
  }

  ${d}
`;var p=e.i(902037),m=e.i(813878),u=e.i(545838),h=e.i(188777);let f=r.m`
  .with-tooltip {
    position: relative;
    &.active {
      opacity: 1 !important;
    }
  }
  .with-tooltip-active {
    > * {
      opacity: 0.25;
      @media ${l.o} {
        opacity: 1;
      }
    }
  }
`,g=r.m`
  @media (prefers-reduced-motion) {
    // https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
    * {
      transition: none !important;
    }
  }

  :focus {
    outline: none;
  }

  :focus-visible {
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
    outline-style: solid;
  }

  .screenreader-only {
    position: absolute;
    display: inline-block;
    width: 1px;
    height: 1px;
    overflow: hidden;
    color: transparent;
    opacity: 0;
  }

  .screenreader-only-table-header {
    font-size: 1px;
    color: transparent;
    opacity: 0;
  }
`,v=r.m`
  .aspect-ratio--object {
    z-index: auto;
  }

  /* OneTrust injects this floating cookie button via third-party script */
  #ot-sdk-btn-floating {
    display: none !important;
  }
`,y=r.m`
  @media print {
    [data-no-print] {
      display: none !important;
    }
    * {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .site-content {
      .container {
        filter: blur(0) !important;
      }
    }
  }

  @page {
    margin: 0;
  }
`,x=r.m`
  :root {
    --space-columns: 4; // number of columns in a grid

    --grid-width: calc(100vw - (2 * var(--spacing-16)));
    --total-gutter: 3;
    --grid-col-width: calc(
      (var(--grid-width) - var(--total-gutter) * 20px) / var(--space-columns)
    );

    @media ${l.t} {
      --space-columns: 8;
      --total-gutter: 7;
      --grid-width: calc(100vw - (2 * var(--spacing-24)));
    }

    @media ${l.o} {
      --space-columns: 12;
      --total-gutter: 11;
      --grid-width: calc(100vw - (2 * var(--spacing-32)));
    }

    @media ${l.i} {
      --grid-width: 1440px;
    }
  }
`,b=r.m`
  :root {
    --flag-font-family: 'Seed Sans', Helvetica, sans-serif;
    --flag-border-radius: 99px;
    --flag-border-radius-points-badge: 99px;
    --flag-letter-spacing-1: -1%;
    --flag-letter-spacing-2: -2%;
    --flag-margin: calc((var(--spacing-48) + var(--spacing-8)) * -1);
    --flag-vaginal-margin: -30px;
    --flag-vaginal-padding: 0px;
    --flag-hero-padding: 0px;
    --flag-site-content-padding-top: 0;
    --flag-site-content-padding-top-2: 14px;
  }
`,w=r.Q`
  ${o}
  ${c}
  ${s}
  ${x}
  ${b}

  ${p.f}
  ${m.f}
  ${u.f}
  ${h.f}
  ${f}
  ${g}
  ${v}
  ${y}

  ${({$omitHydrationErrors:e})=>e?`
    nextjs-portal {
      display: none;
    }
    body {
      overflow: unset !important;
    }
  `:null}
`,C=r.Q`
  ${c}
  ${p.f}
  ${m.f}
  ${h.f}
  ${g}
  ${v}
  :root {
    --flag-font-family: 'Seed Sans', Helvetica, sans-serif;
    --flag-border-radius: 99px;
    --flag-border-radius-points-badge: 99px;
    --flag-letter-spacing-1: -1%;
    --flag-letter-spacing-2: -2%;
    --flag-margin: calc((var(--spacing-48) + var(--spacing-8)) * -1);
    --flag-vaginal-margin: -30px;
    --flag-vaginal-padding: 0px;
    --flag-vaginal-padding-mobile: 0px;
    --flag-hero-padding: 0px;
    --flag-site-content-padding-top: 0;
    --flag-site-content-padding-top-2: 14px;
  }
`,j=(0,n.default)(()=>e.A(101899),{loadableGenerated:{modules:[526127]},ssr:!1}),k=({children:e})=>((0,a.useEffect)(()=>{let e=document.querySelector("body");e?.classList.add("ready")}),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(C,{}),(0,i.jsx)("main",{children:e}),(0,i.jsx)(j,{})]}));var _=e.i(350461);let L=({children:e})=>(0,i.jsx)("footer",{role:"contentinfo",children:e});e.s(["f",0,L],673335);var S=e.i(114168),N=e.i(97984);let $=r.U.nav.withConfig({displayName:"navigation.styled__FooterNavWrapper",componentId:"sc-d56efc96-0"})`
  grid-column: 1 / -1;

  @media ${l.o} {
    grid-column: 8 / span 5;
    margin-top: 0;
  }
`,z=r.U.ul.withConfig({displayName:"navigation.styled__FooterGridList",componentId:"sc-d56efc96-1"})`
  display: flex;
  flex-wrap: wrap;
  row-gap: var(--spacing-24);
  height: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
`,I=r.U.li.withConfig({displayName:"navigation.styled__FooterHeading",componentId:"sc-d56efc96-2"})`
  flex-grow: 1;
  width: 50%;

  span {
    opacity: 0.5;
  }

  @media ${l.o} {
    width: 33%;
  }
`,M=r.U.ul.withConfig({displayName:"navigation.styled__FooterList",componentId:"sc-d56efc96-3"})`
  margin-inline: 0;
  margin-block-start: var(--spacing-16);
  padding: 0;
  list-style: none;

  li + li {
    /* start-only: a block-end margin here escapes the list box and pushes
       the country selector below its 32px design gap */
    margin-block-start: var(--spacing-8);
  }
`,U=(0,r.U)(N.R).withConfig({displayName:"navigation.styled__FooterLink",componentId:"sc-d56efc96-4"})`
  color: var(--fill-primary);
  text-decoration: none;
  font-size: var(--font-size-350);

  &:hover {
    color: var(--fill-primary);
    opacity: 0.5;
  }
`,F=(0,r.U)(N.U).withConfig({displayName:"navigation.styled__FooterEyebrow",componentId:"sc-d56efc96-5"})`
  color: var(--fill-primary);
  opacity: 0.5;
`,E=({footerNavigation:e})=>(0,i.jsx)($,{"aria-label":"Footer",children:(0,i.jsx)(z,{children:e.map((e,t)=>(0,i.jsxs)(I,{children:[(0,i.jsx)(F,{children:e.label}),(0,i.jsx)(M,{children:e.subNavLists.map((e,t)=>(0,i.jsx)(N.R,{as:"li",children:(0,i.jsx)(U,{as:"a",href:e.url,...e.action?{onClick:t=>{t.preventDefault(),e.action&&e.action()}}:{},children:e.label})},t))})]},t))})});var D=e.i(672191),R=e.i(577138);let T=[{id:"products",label:"Products",subNavLists:[{label:"Shop Routine",url:"/products"},{label:"Feminine Balance®",url:"/daily-synbiotic"}]},{id:"about",label:"About",subNavLists:[{label:"Science",url:"/science"},{label:"Clinical Standards",url:"/standards"}]},{id:"help",label:"Help",subNavLists:[{label:"FAQ",url:"/faq"},{label:"Contact Support",url:"/contact"},{label:"Track Order",url:"/track"}]},{id:"legal",label:"Legal",subNavLists:[{label:"Terms of Service",url:"/terms"},{label:"Privacy Policy",url:"/privacy"},{label:"Accessibility",url:"/accessibility"}]}];var P=e.i(935703),H=e.i(869436),A=e.i(309675);let Z=({color:e="#FFFFFF"})=>(0,i.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"31",height:"18",fill:"none",style:{scale:"1.3"},children:[(0,i.jsx)("path",{fill:e,d:"M22.248 16.003v1.5H8.75195v-1.5H22.248ZM29.5 8.75201c0-4.00493-3.247-7.252-7.252-7.252H8.75195c-4.0049 0-7.25195 3.24707-7.25195 7.252.00023 4.00469 3.24719 7.25099 7.25195 7.25099v1.5l-.45117-.0117C3.82619 17.2643.238684 13.6768.011719 9.20221L0 8.75201C0 4.06983 3.67693.246317 8.30078.011719L8.75195 0H22.248l.4512.011719C27.3231.246318 31 4.06983 31 8.75201l-.0117.4502c-.227 4.47459-3.8145 8.06209-8.2891 8.28909l-.4512.0117v-1.5c4.0048 0 7.2518-3.2463 7.252-7.25099Z"}),(0,i.jsx)("path",{fill:e,d:"M30.7207 8.00127v1.5H0v-1.5h30.7207Z"}),(0,i.jsx)("path",{fill:e,d:"M19.082 12.5468V5.04574c0-1.93348-1.5675-3.50097-3.501-3.50101-1.9334 0-3.5009 1.5675-3.5009 3.50101v7.50106c0 1.9335 1.5675 3.501 3.5009 3.501v1.5l-.2578-.0058c-2.5568-.1298-4.6065-2.1805-4.7362-4.7374l-.0069-.2578V5.04574c0-2.76195 2.2391-5.00103 5.0009-5.00103l.2569.006835c2.6424.133737 4.744 2.318425 4.744 4.994195v7.50106l-.0068.2578c-.134 2.6422-2.3186 4.7432-4.9941 4.7432v-1.5c1.9335 0 3.501-1.5675 3.501-3.501Z"}),(0,i.jsx)("path",{fill:e,d:"M17.7799 16.0029v1.5h-4.5595v-1.5h4.5595Zm7.252-7.25095c0-4.0049-3.2471-7.25195-7.252-7.25195h-4.5595c-4.00494 0-7.25198 3.24705-7.25198 7.25195.00023 4.00475 3.24718 7.25095 7.25198 7.25095v1.5l-.4512-.0117c-4.47459-.227-8.0621-3.8144-8.28907-8.28905l-.01171-.4502c0-4.68215 3.67693-8.505634 8.30078-8.740231L13.2204 0h4.5595l.4502.011719c4.6241.234318 8.3018 4.057891 8.3018 8.740231l-.0117.4502c-.227 4.47485-3.8152 8.06235-8.2901 8.28905l-.4502.0117v-1.5c4.0048 0 7.2518-3.2462 7.252-7.25095Z"}),(0,i.jsx)("path",{fill:e,d:"M14.4192.000723h1.5V17.5037h-1.5V.000723Z"})]}),B=({color:e="#FFFFFF"})=>(0,i.jsxs)("svg",{width:"31",height:"33",viewBox:"0 0 31 33",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,i.jsx)("path",{d:"M12.0785 22.1018L6.86646 16.8897L8.95126 14.8049L14.1633 20.017L12.0785 22.1018Z",stroke:e,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"}),(0,i.jsx)("path",{d:"M1.65428 16.8905L12.0783 27.2098",stroke:e,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"}),(0,i.jsx)("path",{d:"M5.82434 21.0594C5.82434 26.8164 10.4913 31.4834 16.2484 31.4834C22.0054 31.4834 26.6724 26.8164 26.6724 21.0594C26.6724 18.7123 25.8967 16.5463 24.5876 14.804",stroke:e,"stroke-width":"1.7"}),(0,i.jsx)("circle",{cx:"22.5029",cy:"13.2413",r:"2.60601",stroke:e,"stroke-width":"1.7"}),(0,i.jsx)("circle",{cx:"22.5029",cy:"13.2413",r:"2.60601",stroke:e,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"}),(0,i.jsx)("path",{d:"M24.5875 11.6779L25.6299 10.6355L18.3331 3.33862L7.90906 13.7627L15.2059 21.0595L20.9391 15.3263",stroke:e,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"}),(0,i.jsx)("path",{d:"M23.0241 1.7749L19.8969 4.90212L24.0665 9.07173L27.1937 5.94452L23.0241 1.7749Z",stroke:e,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"})]}),q=({color:e="#FFFFFF"})=>(0,i.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"35",height:"33",viewBox:"0 0 35 33",fill:"none",children:[(0,i.jsx)("mask",{id:"path-1-inside-1_8140_3689",fill:e,children:(0,i.jsx)("path",{d:"M17.498 0.0214844C21.5396 0.021607 24.8164 3.29823 24.8164 7.33984C24.8164 8.86583 24.3468 10.2811 23.5473 11.4533C23.3551 11.735 23.3039 12.095 23.4414 12.4071C23.6651 12.9151 24.2851 13.1044 24.7951 12.8852C25.6807 12.5047 26.6566 12.2939 27.6816 12.2939C31.7232 12.2941 35 15.5707 35 19.6123C34.9999 23.6538 31.7232 26.9305 27.6816 26.9307C24.7514 26.9307 22.2238 25.2076 21.055 22.7201C21.0522 22.714 21.0448 22.7114 21.0387 22.7143C21.0325 22.7173 21.025 22.7145 21.0223 22.7082L20.054 20.5078C19.3329 18.8692 17.1143 18.6131 16.0388 20.0444L15.2125 21.144C14.5689 22.0006 14.4556 23.1218 14.5839 24.1856C14.6187 24.4747 14.6367 24.7689 14.6367 25.0674C14.6366 29.1089 11.3599 32.3856 7.31836 32.3857C3.27674 32.3857 0.000122666 29.109 0 25.0674C0 21.0257 3.27667 17.749 7.31836 17.749C8.26379 17.7491 9.22097 17.4284 9.78897 16.6726L10.4141 15.8408C11.6874 14.1465 11.2915 11.7598 10.5899 9.75986C10.3242 9.00248 10.1797 8.18812 10.1797 7.33984C10.1797 3.29815 13.4564 0.0214844 17.498 0.0214844Z"})}),(0,i.jsx)("path",{d:"M17.498 0.0214844L17.4981 -1.75119H17.498V0.0214844ZM24.8164 7.33984L26.5891 7.3399V7.33984H24.8164ZM27.6816 12.2939L27.6817 10.5213H27.6816V12.2939ZM35 19.6123L36.7727 19.6124V19.6123H35ZM27.6816 26.9307V28.7033H27.6817L27.6816 26.9307ZM14.6367 25.0674L16.4094 25.0674V25.0674H14.6367ZM7.31836 32.3857V34.1584H7.31841L7.31836 32.3857ZM0 25.0674H-1.77268V25.0674L0 25.0674ZM10.1797 7.33984H8.40701L8.40701 7.3399L10.1797 7.33984ZM10.4141 15.8408L8.99702 14.7758L10.4141 15.8408ZM10.5899 9.75986L8.91718 10.3466L10.5899 9.75986ZM9.78897 16.6726L8.37188 15.6076L9.78897 16.6726ZM20.054 20.5078L21.6765 19.7938L20.054 20.5078ZM16.0388 20.0444L17.456 21.1093L16.0388 20.0444ZM21.0223 22.7082L19.3998 23.4222L21.0223 22.7082ZM24.7951 12.8852L25.4949 14.5139L24.7951 12.8852ZM21.055 22.7201L19.4506 23.474L21.055 22.7201ZM23.5473 11.4533L25.0117 12.4522L23.5473 11.4533ZM17.498 0.0214844L17.498 1.79416C20.5607 1.79426 23.0437 4.2773 23.0437 7.33984H24.8164H26.5891C26.5891 2.31915 22.5186 -1.75104 17.4981 -1.75119L17.498 0.0214844ZM24.8164 7.33984L23.0437 7.33979C23.0437 8.49624 22.6891 9.5655 22.0828 10.4544L23.5473 11.4533L25.0117 12.4522C26.0045 10.9966 26.589 9.23541 26.5891 7.3399L24.8164 7.33984ZM24.7951 12.8852L25.4949 14.5139C26.1636 14.2266 26.9017 14.0666 27.6816 14.0666V12.2939V10.5213C26.4116 10.5213 25.1979 10.7828 24.0953 11.2565L24.7951 12.8852ZM27.6816 12.2939L27.6816 14.0666C30.7442 14.0667 33.2273 16.5498 33.2273 19.6123H35H36.7727C36.7727 14.5916 32.7022 10.5214 27.6817 10.5213L27.6816 12.2939ZM35 19.6123L33.2273 19.6123C33.2272 22.6748 30.7441 25.1579 27.6816 25.158L27.6816 26.9307L27.6817 28.7033C32.7022 28.7032 36.7725 24.6329 36.7727 19.6124L35 19.6123ZM27.6816 26.9307V25.158C25.4643 25.158 23.5472 23.8557 22.6594 21.9663L21.055 22.7201L19.4506 23.474C20.9004 26.5595 24.0384 28.7033 27.6816 28.7033V26.9307ZM21.0223 22.7082L22.6448 21.9942L21.6765 19.7938L20.054 20.5078L18.4315 21.2219L19.3998 23.4222L21.0223 22.7082ZM16.0388 20.0444L14.6217 18.9795L13.7954 20.0791L15.2125 21.144L16.6297 22.2089L17.456 21.1093L16.0388 20.0444ZM14.5839 24.1856L12.824 24.3978C12.8504 24.6168 12.864 24.8402 12.864 25.0674H14.6367H16.4094C16.4094 24.6977 16.3871 24.3326 16.3438 23.9734L14.5839 24.1856ZM14.6367 25.0674L12.864 25.0673C12.8639 28.1299 10.3808 30.613 7.31831 30.6131L7.31836 32.3857L7.31841 34.1584C12.3389 34.1583 16.4092 30.0879 16.4094 25.0674L14.6367 25.0674ZM7.31836 32.3857V30.6131C4.25582 30.6131 1.77277 28.13 1.77268 25.0673L0 25.0674L-1.77268 25.0674C-1.77253 30.088 2.29767 34.1584 7.31836 34.1584V32.3857ZM0 25.0674H1.77268C1.77268 22.0047 4.25569 19.5217 7.31836 19.5217V17.749V15.9763C2.29764 15.9763 -1.77268 20.0467 -1.77268 25.0674H0ZM9.78897 16.6726L11.2061 17.7376L11.8312 16.9058L10.4141 15.8408L8.99702 14.7758L8.37188 15.6076L9.78897 16.6726ZM10.5899 9.75986L12.2627 9.17309C12.0622 8.6016 11.9524 7.98547 11.9524 7.33979L10.1797 7.33984L8.40701 7.3399C8.40704 8.39077 8.58629 9.40336 8.91718 10.3466L10.5899 9.75986ZM10.1797 7.33984H11.9524C11.9524 4.27717 14.4354 1.79416 17.498 1.79416V0.0214844V-1.75119C12.4773 -1.75119 8.40701 2.31913 8.40701 7.33984H10.1797ZM10.4141 15.8408L11.8312 16.9058C13.6994 14.42 12.9751 11.2041 12.2627 9.17309L10.5899 9.75986L8.91718 10.3466C9.60784 12.3155 9.67546 13.873 8.99702 14.7758L10.4141 15.8408ZM7.31836 17.749L7.31831 19.5217C8.6049 19.5217 10.1917 19.0873 11.2061 17.7376L9.78897 16.6726L8.37188 15.6076C8.25023 15.7695 7.92268 15.9764 7.31841 15.9763L7.31836 17.749ZM15.2125 21.144L13.7954 20.0791C12.7598 21.4572 12.6699 23.12 12.824 24.3978L14.5839 24.1856L16.3438 23.9734C16.2414 23.1236 16.3779 22.544 16.6297 22.2089L15.2125 21.144ZM20.054 20.5078L21.6765 19.7938C20.4095 16.9147 16.5113 16.4647 14.6217 18.9795L16.0388 20.0444L17.456 21.1093C17.7173 20.7616 18.2563 20.8238 18.4315 21.2219L20.054 20.5078ZM21.0387 22.7143L20.2739 21.1151C21.1706 20.6862 22.2444 21.0843 22.6448 21.9942L21.0223 22.7082L19.3998 23.4222C19.8057 24.3447 20.8943 24.7483 21.8035 24.3135L21.0387 22.7143ZM23.4414 12.4071L21.8191 13.1216C22.499 14.6652 24.2444 15.0512 25.4949 14.5139L24.7951 12.8852L24.0953 11.2565C24.2453 11.1921 24.4144 11.184 24.5787 11.2396C24.7536 11.2987 24.9548 11.4454 25.0637 11.6925L23.4414 12.4071ZM21.055 22.7201L22.6594 21.9663C22.2402 21.0741 21.1718 20.6857 20.2739 21.1151L21.0387 22.7143L21.8035 24.3135C20.9178 24.7371 19.8641 24.3539 19.4506 23.474L21.055 22.7201ZM23.5473 11.4533L22.0828 10.4544C21.5881 11.1797 21.4061 12.1839 21.8191 13.1216L23.4414 12.4071L25.0637 11.6925C25.2017 12.006 25.1221 12.2904 25.0117 12.4522L23.5473 11.4533Z",fill:"#FCFCF7",mask:"url(#path-1-inside-1_8140_3689)"})]});var O=e.i(366998),V=e.i(926405),W=e.i(487478);let G=r.U.div.withConfig({displayName:"footer.styled__FooterImageWrapper",componentId:"sc-a27a28ac-0"})`
  position: absolute;
  width: 100%;
  height: 80px;

  @media ${l.o} {
    margin-top: -60px !important;
    height: 192px;
  }
`,Y=r.U.div.withConfig({displayName:"footer.styled__FooterWrapper",componentId:"sc-a27a28ac-1"})`
  position: relative;
  width: 100%;
  margin-bottom: 316px;
`;r.U.div.withConfig({displayName:"footer.styled__FooterClip",componentId:"sc-a27a28ac-2"})`
  clip-path: inset(1px 0 0 0);
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;let K=(0,r.U)(V.f).withConfig({displayName:"footer.styled__FooterInner",componentId:"sc-a27a28ac-3"})`
  background-color: var(--fill-brand);
  color: var(--fill-primary);
  padding-top: var(--spacing-32);
  padding-left: var(--spacing-16);
  padding-right: var(--spacing-16);
  padding-bottom: var(--spacing-32);
  position: relative;
  z-index: 3;
  row-gap: var(--spacing-32);

  @media ${l.o} {
    padding: var(--spacing-64);
  }
`,X=r.U.div.withConfig({displayName:"footer.styled__FooterContent",componentId:"sc-a27a28ac-4"})`
  & > * + * {
    margin-top: var(--spacing-32);
  }
  grid-column: 1 / -1;
  display: grid;
  flex-direction: column;
  justify-content: space-between;

  > a {
    text-align: center;

    @media ${l.o} {
      text-align: left;
    }

    @media ${l.j} {
      margin-block: var(--spacing-40);
    }
  }

  @media ${l.o} {
    grid-column: auto / span 6;
    margin-bottom: 83px;
  }
`,J=r.U.div.withConfig({displayName:"footer.styled__FooterHeading",componentId:"sc-a27a28ac-5"})`
  & > * + * {
    margin-top: var(--spacing-32);
  }
`,Q=(0,r.U)(N.S).withConfig({displayName:"footer.styled__FooterSubhead",componentId:"sc-a27a28ac-6"})`
  color: var(--fill-primary);
  font-feature-settings: 'ss05' on;
  font-family: var(--ff, 'Seed Sans'); !important;
  letter-spacing: 0 !important; // Necessary for font glyphs to work

  @media ${l.j} {
    font-size: var(--font-size-600);
    font-weight: 350;
    line-height: 120%;
  }

  svg {
    margin-bottom: -6px;
  }

  svg:nth-of-type(3) {
    margin-bottom: 0px;
    padding: 0px 6px;
    width: 48px;
  }
`,ee=(0,r.U)(N.R).withConfig({displayName:"footer.styled__FooterCaption",componentId:"sc-a27a28ac-7"})`
  color: var(--fill-primary);
  opacity: 0.5;
  font-size: var(--font-size-350);
`,et=r.U.form.withConfig({displayName:"footer.styled__FooterForm",componentId:"sc-a27a28ac-8"})`
  display: flex;
  flex-direction: column;

  & label {
    color: var(--fill-primary);
  }
`,ei=r.U.input.withConfig({displayName:"footer.styled__Input",componentId:"sc-a27a28ac-9"})`
  &[type='email'] {
    background: transparent;
    appearance: none;
    color: var(--fill-primary);
    border: 2px solid var(--fill-primary);
    border-radius: var(--radius-sm);
    padding: 14px 20px;
    width: 100%;
    height: 52px;
  }

  &:focus-visible {
    outline: 1px solid var(--guidance-primary);
  }

  &::placeholder {
    opacity: 0.5;
    color: var(--fill-primary);
    font-size: var(--font-size-350);

    @media (${l.o}) {
      opacity: 1;
    }
  }

  &:focus::placeholder {
    opacity: 0;
  }
`,ea=r.U.div.withConfig({displayName:"footer.styled__FooterNewsletter",componentId:"sc-a27a28ac-10"})`
  position: relative;
  max-width: 425px;
  width: 100%;
  margin-top: var(--spacing-16);
`,en=r.U.button.withConfig({displayName:"footer.styled__Submit",componentId:"sc-a27a28ac-11"})`
  appearance: none;
  background: transparent;
  border: none;
  color: var(--fill-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-inline: var(--spacing-16);
  position: absolute;
  top: 50%;
  right: 0;
  transform: translate3d(0, -50%, 0);
  height: 100%;
  z-index: 2;
  width: 43px;
`,er=r.U.div.withConfig({displayName:"footer.styled__FooterFixedBottom",componentId:"sc-a27a28ac-12"})`
  position: fixed;
  bottom: 0;
  background-size: cover;
  background-position: center;
  width: 100%;
  min-height: 800px;
  z-index: -1;

  &:before {
    content: '';
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    background-blend-mode: multiply;
    background: rgba(59, 82, 40, 0.48);
  }
`,eo=r.U.div.withConfig({displayName:"footer.styled__FixedHeadlineWrapper",componentId:"sc-a27a28ac-13"})`
  padding-block: 350px 142px;
  margin-top: 242px;
  position: relative;
  /* filter: url(#threshold) blur(0.6px); */

  & svg {
    width: 0;
    height: 0;
  }
`;(0,r.U)(W.f.div).withConfig({displayName:"footer.styled__FixedHeadline",componentId:"sc-a27a28ac-14"})`
  color: var(--fill-primary);
  font-family: var(--ff, ${O.f.sansMedium});
  font-size: var(--font-size-1200);
  font-weight: 500;
  position: absolute;
  width: 100%;
  display: inline-block;
  user-select: none;
  text-align: center;
  will-change: filter, opacity;

  @media ${l.o} {
    font-size: var(--font-size-1600);
  }
`;let el=(0,r.U)(N.Q).withConfig({displayName:"footer.styled__Copyright",componentId:"sc-a27a28ac-15"})`
  text-align: center;
  color: var(--fill-primary);
`,es=r.U.div.withConfig({displayName:"footer.styled__FormAlert",componentId:"sc-a27a28ac-16"})`
  background-color: ${({$backgroundColor:e})=>e||"var(--fill-brand)"};
  color: var(--fill-primary);
  border-radius: var(--bdrs-s);
  font-size: var(--font-size-350);
  font-weight: 350;
  line-height: 140%;
  padding: 1em 1.45em;
  margin-top: var(--spacing-16);
  max-width: 425px;
`,ed=r.U.div.withConfig({displayName:"footer.styled__FooterNavColumn",componentId:"sc-a27a28ac-17"})`
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);

  @media ${l.o} {
    grid-column: 8 / span 5;
  }
`,ec=r.U.div.withConfig({displayName:"footer.styled__FooterCountrySelectorArea",componentId:"sc-a27a28ac-18"})`
  /* The Menu panel centers on the mobile viewport; tell it how far the
     trigger is inset (FooterInner's 16px horizontal padding). */
  --menu-viewport-inset: var(--spacing-16);
  /* Snow-white menu button (icons + chevron) on the dark footer. */
  --menu-color: var(--text-inverse-primary);

  /* CountrySelector renders nothing while markets load (or with <2 markets);
     collapse so the column gap doesn't leave a blank band. */
  &:empty {
    display: none;
  }
`,ep=r.U.div.withConfig({displayName:"footer.styled__FooterMobileDisclaimer",componentId:"sc-a27a28ac-19"})`
  display: block;
  padding: var(--spacing-8);
  align-self: stretch;
  border-radius: var(--radius-md);
  border: var(--stroke-default) solid var(--outline-light-20);

  flex: 1 0 0;
  font-size: var(--font-size-300);
  font-weight: var(--font-weight-500);
  line-height: 1.4;
  color: var(--text-inverse-primary);

  sup {
    /* Relative to parent disclaimer text — scales if body copy size changes */
    font-size: 0.8em;
    line-height: 1;
    vertical-align: middle;
    color: var(--text-inverse-primary);
    top: 0;
  }
`,em=r.U.div.withConfig({displayName:"footer.styled__FooterDesktopDisclaimer",componentId:"sc-a27a28ac-20"})`
  /* block (not flex): innerHTML mixes <sup>, text, <br>; flex items + line-height:0 on sup hid † and * */
  display: block;
  padding: var(--spacing-8);
  border-radius: var(--radius-sm);
  border: var(--stroke-default) solid var(--outline-light-20);
  width: 400px;

  flex: 1 0 0;
  font-size: var(--font-size-300);
  font-weight: var(--font-weight-500);
  line-height: 1.4;
  color: var(--text-inverse-primary);

  sup {
    /* Relative to parent disclaimer text — scales if body copy size changes */
    font-size: 0.8em;
    line-height: 1;
    vertical-align: middle;
    color: var(--text-inverse-primary);
    top: 0;
  }
`,eu=(0,r.U)(em).withConfig({displayName:"footer.styled__FooterTopDisclaimer",componentId:"sc-a27a28ac-21"})`
  width: 100%;
  border-radius: var(--radius-xs);

  @media ${l.j} {
    padding: var(--size-300);
    border-radius: var(--radius-sm);
  }
`,eh=r.U.div.withConfig({displayName:"footer.styled__SecondaryDisclaimerWrapper",componentId:"sc-a27a28ac-22"})`
  color: var(--fill-primary);
  font-size: var(--font-size-250);
  font-weight: 350;
  line-height: 1.4;
  letter-spacing: -0.05px;
  padding-left: 0;
  margin-top: var(--spacing-16);

  & + ${em}, & + ${ep} {
    margin-top: var(--spacing-8);
  }

  p {
    margin: 0;
    font-size: inherit;
    line-height: inherit;
    letter-spacing: inherit;
    font-weight: inherit;
    color: inherit;
  }

  p sup {
    /* Relative to inherited disclaimer font-size */
    font-size: 0.8em;
    color: inherit;
    line-height: 1;
    vertical-align: middle;
  }
`;var ef=e.i(839956),eg=e.i(728576),ev=e.i(528865),ey=e.i(573099),ex=e.i(164927),eb=e.i(68468);let ew=/^([*†‡§¶°Δ]+)/,eC={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ej=e=>e.replace(/[&<>"']/g,e=>eC[e]).replace(ew,e=>`<sup>${e}</sup>`);var ek=e.i(498776),e_=e.i(401856),eL=e.i(964717);let eS=r.U.div.withConfig({displayName:"styles__Panel",componentId:"sc-aa09d8a7-0"})`
  /* 343px is the Figma-spec fixed width; no spacing token maps to this value */
  width: 343px;
  padding: var(--spacing-8);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  border-radius: var(--radius-md);
  box-shadow: ${e_.y.offsetX} ${e_.y.offsetY}
    ${e_.y.blur} ${e_.y.spread} ${e_.y.color};
`,eN=r.U.div.withConfig({displayName:"styles__PanelOverlay",componentId:"sc-aa09d8a7-1"})`
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--fill-primary);
  mix-blend-mode: luminosity;
  pointer-events: none;
  border-radius: var(--radius-md);
`,e$=r.U.div.withConfig({displayName:"styles__ItemRow",componentId:"sc-aa09d8a7-2"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: var(--spacing-40);
  padding: var(--spacing-8);
  gap: var(--spacing-8);
  border-radius: var(--radius-sm);
  background: ${({$selected:e})=>e?"var(--fill-secondary)":"var(--fill-primary)"};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: var(--fill-secondary);
  }

  &:active {
    opacity: var(--active);
  }

  &:focus-visible {
    outline: var(--stroke-default) solid var(--text-primary);
    outline-offset: -2px;
  }
`,ez=r.U.span.withConfig({displayName:"styles__ItemLabel",componentId:"sc-aa09d8a7-3"})`
  ${e_.N}
  color: var(--text-primary);
  flex: 1 0 0;
  min-width: 1px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,eI=r.U.div.withConfig({displayName:"styles__ItemTrailing",componentId:"sc-aa09d8a7-4"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  flex-shrink: 0;
`,eM=r.U.div.withConfig({displayName:"styles__DealBadge",componentId:"sc-aa09d8a7-5"})`
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  background: var(--guidance-primary);
  color: var(--text-primary);

  svg {
    fill: currentColor;
    color: currentColor;
  }
`,eU=r.U.span.withConfig({displayName:"styles__DealText",componentId:"sc-aa09d8a7-6"})`
  ${e_.u}
  display: block;
  text-align: right;
  color: var(--text-primary);
`,eF=r.U.span.withConfig({displayName:"styles__CheckmarkSlot",componentId:"sc-aa09d8a7-7"})`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  visibility: ${({$visible:e})=>e?"visible":"hidden"};
`,eE=({options:e,value:t,onChange:a,onKeyDown:n,...r})=>(0,i.jsxs)(eS,{role:"listbox",onKeyDown:e=>{n?.(e);let t=Array.from(e.currentTarget.querySelectorAll('[role="option"]'));if(0===t.length)return;let i=t.indexOf(document.activeElement);if("Enter"===e.key||" "===e.key){let n=-1===i?void 0:t[i].dataset.value;if(null==n)return;e.preventDefault(),a?.(n);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;e.preventDefault();let r=0;"End"===e.key&&(r=t.length-1),"ArrowDown"===e.key&&(r=Math.min(i+1,t.length-1)),"ArrowUp"===e.key&&(r=Math.max(i-1,0)),t[r].focus()},...r,children:[(0,i.jsx)(eN,{"aria-hidden":!0}),e.map(e=>{let n=e.value===t;return(0,i.jsxs)(e$,{role:"option","aria-selected":n,tabIndex:n?0:-1,"data-value":e.value,$selected:n,onClick:()=>a?.(e.value),children:[(0,i.jsx)(ez,{children:e.label}),(0,i.jsxs)(eI,{children:[null!=e.deal&&(0,i.jsxs)(eM,{children:[(0,i.jsx)(eL.f,{name:"recurring",size:"md"}),(0,i.jsx)(eU,{children:e.deal})]}),(0,i.jsx)(eF,{$visible:n,children:(0,i.jsx)(eL.f,{name:"checkmark",size:"md"})})]})]},e.value)})]});var eD=e.i(908178),eR=e.i(893930),eT=e.i(897289),eP=e.i(38685);let eH=r.U.div.withConfig({displayName:"CountrySelector__Wrapper",componentId:"sc-e7cc61e7-0"})`
  position: relative;
  display: inline-flex;
`,eA=r.U.button.withConfig({displayName:"CountrySelector__TriggerButton",componentId:"sc-e7cc61e7-1"})`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  padding: 0;
  border: none;
  background: transparent;
  /* The global "*" reset assigns every element an explicit color, so
     "inherit" never reaches this button. The footer sets --menu-color for
     its dark surface (defaults to the standard text color). */
  color: var(--menu-color, var(--text-primary));
  cursor: pointer;

  &:hover {
    opacity: var(--hover);
  }
  &:active {
    opacity: var(--active);
  }
  &:focus-visible {
    opacity: var(--focused);
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }
`,eZ=r.U.span.withConfig({displayName:"CountrySelector__SelectedLabel",componentId:"sc-e7cc61e7-2"})`
  ${e_.N}
  /* Own declaration required — the global "p, span" reset hardcodes black,
     which beats the color inherited from the trigger button. */
  color: var(--text-inverse-primary);
`,eB=r.U.div.withConfig({displayName:"CountrySelector__PanelContainer",componentId:"sc-e7cc61e7-3"})`
  position: absolute;
  top: calc(100% + var(--spacing-8));
  /* Mobile: center the panel on the viewport. The footer sets
     --menu-viewport-inset to the trigger's inset from the viewport's left
     edge so the centering can account for it (defaults to 0). */
  left: calc(50vw - var(--menu-viewport-inset, 0px));
  transform: translateX(-50%);

  @media ${l.o} {
    left: 0;
    transform: none;
  }
`,eq=()=>{let{effectiveCountryCode:e,setCountryOverride:t}=(0,a.useContext)(eD.U),n=(()=>{let{data:e}=(0,eR.f)({queryKey:["available-markets"],queryFn:async()=>{let e=await (0,eT.m)();return 200===e.status&&e.data?.availableCountries?e.data.availableCountries.filter(e=>eP.C.includes(e.isoCode)&&("US"===e.isoCode||"USD"!==e.currency.isoCode)):[]},staleTime:36e5});return e??[]})(),[r,o]=(0,a.useState)(!1),l=(0,a.useRef)(null),s=(0,a.useRef)(null);if((0,a.useEffect)(()=>{if(!r)return;let e=e=>{l.current?.contains(e.target)||o(!1)},t=e=>{"Escape"===e.key&&(o(!1),s.current?.focus())};return document.addEventListener("click",e),document.addEventListener("keydown",t),()=>{document.removeEventListener("click",e),document.removeEventListener("keydown",t)}},[r]),n.length<2)return null;let d=n.find(t=>t.isoCode===e)??n.find(e=>"US"===e.isoCode)??n[0];return(0,i.jsxs)(eH,{ref:l,onBlur:e=>{l.current?.contains(e.relatedTarget)||o(!1)},onKeyDown:e=>{if("ArrowDown"!==e.key&&"ArrowUp"!==e.key)return;e.preventDefault();let t=Array.from(l.current?.querySelectorAll('[role="option"]')??[]);if(0===t.length)return;let i=t.indexOf(document.activeElement),a=-1===i?"ArrowDown"===e.key?0:t.length-1:Math.min(Math.max(i+("ArrowDown"===e.key?1:-1),0),t.length-1);t[a].focus()},children:[(0,i.jsxs)(eA,{ref:s,type:"button","aria-label":"Country and currency","aria-haspopup":"listbox","aria-expanded":r,onClick:()=>o(e=>!e),children:[(0,i.jsx)(eL.f,{name:"globe",size:"md"}),(0,i.jsx)(eZ,{children:`${d.currency.isoCode} / ${d.name}`}),(0,i.jsx)(eL.f,{name:r?"chevron-up":"chevron-down",size:"md"})]}),r?(0,i.jsx)(eB,{children:(0,i.jsx)(eE,{"aria-label":"Country and currency",options:n.map(({isoCode:e,name:t,currency:i})=>({value:e,label:`${i.isoCode} / ${t}`})),value:d.isoCode,onChange:e=>{t(e),o(!1),s.current?.focus()}})}):null]})};var eO=e.i(74706);let eV=({backgroundImage:e,footerDisclaimerConfig:t})=>{var n;let r=(0,P.f)(960),{featureFlags:o}=(0,eO.X)(),{hashedAccountInfo:l,isAccountInfoEmpty:s}=(0,ef.f)(),[d,c]=(0,a.useState)({msg:"",type:""}),[p,m]=(0,a.useState)(!1),u=()=>{setTimeout(()=>{m(!1),c({msg:"",type:""})},4e3)},h=async e=>{if(e.preventDefault(),p)return;m(!0);let t=e.currentTarget.newsletter.value;if(!(0,eg.f)(t))return c({msg:ey.default.error_email_invalid,type:"error"}),u(),ev.default.error_email;let{hashedEmail:i}=await (0,eb.f)({email:t});(0,H.U)(null,{email:t},"Email Submitted",{email:t,hashedEmail:i,hashedAccountInfo:s?null:l,path:window.location.pathname}),c({msg:ey.default.success_email_subscribed,type:"success"}),u()},{ref:f,inView:g}=(0,S.E)({triggerOnce:!0,rootMargin:"0px 0px -100px 0px"}),v=t?(n=t).renderLinesAsPrimary?{disclaimer:n.lines.filter(e=>e.trim().length>0).map(e=>ej(e)).join("<br>"),secondaryDisclaimer:""}:{disclaimer:ej(n.primaryStatementOverride??ex.default.these_statements),secondaryDisclaimer:n.lines.filter(e=>e.trim().length>0).map(e=>`<p>${ej(e)}</p>`).join("")}:null,y=v?.disclaimer??ej(ex.default.these_statements),x=v?.secondaryDisclaimer,b=t?.placement==="top";return(0,i.jsxs)(Y,{children:[(0,i.jsxs)(K,{id:"footer-content",children:[(0,i.jsxs)(X,{children:[b&&(0,i.jsxs)("div",{children:[x&&(0,i.jsx)(eh,{dangerouslySetInnerHTML:{__html:x}}),(0,i.jsx)(eu,{dangerouslySetInnerHTML:{__html:y}})]}),(0,i.jsx)(ek.f,{light:!0,size:"natural",fontSize:"2.25rem"}),(0,i.jsxs)(J,{children:[(0,i.jsxs)(Q,{as:"p",color:"inverse-primary",children:["Pioneering ",(0,i.jsx)(B,{})," microbiome science [R+D] ",(0,i.jsx)(q,{})," ","for women’s daily flora and intimate harmony ",(0,i.jsx)(Z,{}),"since 2024."]}),(0,i.jsxs)(et,{onSubmit:h,children:[(0,i.jsx)("label",{htmlFor:"newsletter",children:"The Intimate Flora Journal—weekly science & wellness in your inbox."}),(0,i.jsx)(ee,{children:"By signing up you consent to receive Auravie emails."}),(0,i.jsxs)(ea,{children:[(0,i.jsx)(ei,{type:"email",id:"newsletter",placeholder:r?"Email":"Sign up for our Newsletter",disabled:p}),(0,i.jsx)(en,{type:"submit","aria-label":"Subscribe",children:(0,i.jsx)(D.f,{color:"#FCFCF7"})})]}),""!==d.msg?(0,i.jsx)(es,{$backgroundColor:"error"===d.type?"var(--text-error)":"#334e2b",children:d.msg}):null]})]}),r||b?null:(0,i.jsxs)(i.Fragment,{children:[x&&(0,i.jsx)(eh,{dangerouslySetInnerHTML:{__html:x}}),(0,i.jsx)(em,{dangerouslySetInnerHTML:{__html:y}})]})]}),(0,i.jsxs)(ed,{children:[(0,i.jsx)(E,{footerNavigation:T}),o.internationalPricing?(0,i.jsx)(ec,{children:(0,i.jsx)(eq,{})}):null]}),r&&!b?(0,i.jsxs)(X,{children:[x&&(0,i.jsx)(eh,{dangerouslySetInnerHTML:{__html:x}}),(0,i.jsx)(ep,{dangerouslySetInnerHTML:{__html:y}})]}):null]}),(0,i.jsxs)(er,{id:"footer-fixed-bg",style:{backgroundImage:`url(${e})`},children:[(0,i.jsx)(eo,{children:(0,i.jsx)(G,{children:g&&(0,i.jsx)(A.default,{src:r?"https://res.cloudinary.com/dljz0lko8/image/upload/v1759319354/library/footer/awaken_optimized.gif":"https://res.cloudinary.com/dljz0lko8/image/upload/v1759319354/library/footer/awaken_large_optimized.gif",alt:"Awaken Within",fill:!0,style:{objectFit:"contain"}})})}),(0,i.jsxs)(el,{as:"p",children:["© ",new Date().getFullYear()," Auravie (Auravie Health, Inc.)"]})]}),(0,i.jsx)("div",{ref:f})]})};e.s(["f",0,eV],983177);var eW=e.i(849850),eG=e.i(852345),eY=e.i(41158);let eK=r.m`
  fill: currentColor;
  stroke: currentColor;
  color: currentColor;
  * { color: currentColor; }
`,eX=r.m`
  color: var(--actions-primary);
  &:disabled {
    color: var(--text-disabled);
  }
`,eJ=r.m`
  color: var(--actions-inverse);
  &:disabled {
    color: var(--text-inverse-disabled);
  }
`,eQ={sm:r.m`
    ${e_._}
    height: 36px;
    gap: var(--spacing-4);
  `,md:r.m`
    ${e_.w}
    height: 48px;
    gap: var(--spacing-4);
  `},e0=r.m`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  padding: var(--spacing-16);
  cursor: pointer;
  text-decoration: none;
  border-radius: var(--radius-xs);

  svg {
    ${eK}
  }

  ${({$light:e})=>e?eJ:eX}

  ${({$sizeBase:e})=>eQ[e]}

  ${({$sizeTablet:e})=>e&&r.m`
    @media ${l.t} {
      ${eQ[e]}
    }
  `}

  ${({$sizeDesktop:e})=>e&&r.m`
    @media ${l.o} {
      ${eQ[e]}
    }
  `}

  &:hover {
    opacity: var(--hover);
  }
  &:active {
    opacity: var(--active);
  }
  &:focus-visible {
    opacity: var(--focused);
    outline: var(--stroke-default) solid currentColor;
    outline-offset: 2px;
  }
  &:disabled {
    cursor: not-allowed;
    pointer-events: none;
  }

  ${({$animate:e})=>e&&r.m`
    gap: 0;
  `}
`,e1=(0,r.U)(W.f.button).withConfig({displayName:"styles__ButtonRoot",componentId:"sc-451c208f-0"})`
  ${e0}
`,e2=(0,r.U)((0,W.f)(eY.default)).withConfig({displayName:"styles__LinkRoot",componentId:"sc-451c208f-1"})`
  ${e0}
`,e4=r.U.span.withConfig({displayName:"styles__Content",componentId:"sc-451c208f-2"})`
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-style: inherit;
  font-family: inherit;
  border-bottom: var(--stroke-default) solid currentColor;
`,e7=(0,r.U)(W.f.span).withConfig({displayName:"styles__AnimatedIconSlot",componentId:"sc-451c208f-3"})`
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  color: inherit;

  svg {
    ${eK}
  }
`,e5=r.U.span.withConfig({displayName:"styles__IconSlot",componentId:"sc-451c208f-4"})`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  color: inherit;

  svg {
    ${eK}
    width: 100%;
    height: 100%;
  }
`,e3={ease:eG.J,duration:eG.m},e8={width:0,opacity:0,marginLeft:0,marginRight:0,transition:e3},e9={width:"auto",opacity:1,transition:e3},e6=e=>({hidden:e8,visible:{...e9,[e]:"var(--spacing-4)",transition:e3}}),te=e6("marginLeft"),tt=e6("marginRight"),ti={initial:"hidden",whileHover:"visible",whileFocus:"visible",whileTap:"visible"},ta=e=>(0,a.isValidElement)(e)&&"string"!=typeof e.type,tn=({light:e,size:t={base:"sm",desktop:"md"},href:n,newWindow:r,disabled:o,onClick:l,children:s,animate:d,leadingIcon:c,trailingIcon:p,className:m,type:u="button","aria-label":h,"aria-describedby":f,"aria-expanded":g,"aria-pressed":v,"aria-controls":y,"aria-haspopup":x})=>{let b,w=(0,eW.f)(),C={$light:e,$sizeBase:"string"==typeof t?t:t.base,$sizeTablet:"string"==typeof t?void 0:t.tablet,$sizeDesktop:"string"==typeof t?void 0:t.desktop,$animate:d},j={"aria-label":h,"aria-describedby":f,"aria-expanded":g,"aria-pressed":v,"aria-controls":y,"aria-haspopup":x},k=d&&!w?ti:{};if(d){let{leading:e,trailing:t,text:n}=(e=>{let t=a.Children.toArray(e),i=null,n=null,r=[];for(let[e,a]of t.entries())ta(a)?0===e?i=a:n=a:r.push(a);return{leading:i,trailing:n,text:r}})(s);b=w?(0,i.jsxs)(i.Fragment,{children:[e,(0,i.jsx)(e4,{children:n}),t]}):(0,i.jsxs)(i.Fragment,{children:[e&&(0,i.jsx)(e7,{variants:tt,"aria-hidden":!0,children:e}),(0,i.jsx)(e4,{children:n}),t&&(0,i.jsx)(e7,{variants:te,"aria-hidden":!0,children:t})]})}else b=(0,i.jsxs)(i.Fragment,{children:[c&&(0,i.jsx)(e5,{"aria-hidden":!0,children:c}),(0,i.jsx)(e4,{children:s}),p&&(0,i.jsx)(e5,{"aria-hidden":!0,children:p})]});return n?(0,i.jsxs)(e2,{...C,...k,...j,href:n,target:r?"_blank":void 0,rel:r?"noopener noreferrer":void 0,className:m,onClick:l,children:[b,r&&!h&&(0,i.jsx)("span",{className:"screenreader-only",children:"(opens in new tab)"})]}):(0,i.jsx)(e1,{...C,...k,...j,type:u,disabled:o,onClick:l,className:m,children:b})};e.s(["f",0,tn],444578);let tr=r.m`
  width: 100%;
  min-height: 40px;
  // Phones give up side padding so promo copy and its action stay on one line.
  padding: var(--spacing-8) var(--spacing-16);
  gap: var(--spacing-4);
  text-align: center;
  background-color: ${({$dark:e})=>e?"var(--fill-brand)":"var(--guidance-primary)"};
  color: ${({$dark:e})=>e?"var(--text-inverse-primary)":"var(--text-primary)"};

  @media ${l.I} {
    padding: var(--spacing-8) var(--spacing-56);
  }
`,to=r.m`
  && * {
    color: inherit;
  }

  &&:hover {
    opacity: 1;
  }

  && > span:first-child {
    border-top: var(--stroke-active) solid transparent;
    border-bottom-color: transparent;
  }

  &&:hover > span:first-child {
    border-bottom-color: currentColor;
  }
`,tl=r.U.span.withConfig({displayName:"styles__Message",componentId:"sc-c82a4ac2-0"})`
  ${e_.N}
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-4);
  color: inherit;

  svg {
    flex-shrink: 0;
    fill: currentColor;
    stroke: currentColor;
    color: currentColor;
  }
`,ts=r.U.div.withConfig({displayName:"styles__BannerContainer",componentId:"sc-c82a4ac2-1"})`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  ${tr}
`,td=(0,r.U)(tn).withConfig({displayName:"styles__Action",componentId:"sc-c82a4ac2-2"})`
  && {
    height: auto;
    padding: 0;
    color: inherit;
  }

  ${to}

  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }
`,tc=(0,r.U)(tn).withConfig({displayName:"styles__BannerButton",componentId:"sc-c82a4ac2-3"})`
  && {
    ${tr}
    ${e_.N}
    height: auto;
  }

  ${to}
`,tp=({message:e,actionText:t,showIcon:a=!0,dark:n,href:r,onClick:o,className:l,"aria-label":s})=>{let d=!!(r||o);return d&&t?(0,i.jsxs)(ts,{$dark:n,className:l,children:[(0,i.jsx)(tl,{children:e}),(0,i.jsx)(td,{size:"sm",light:n,href:r,onClick:o,"aria-label":s,trailingIcon:a?(0,i.jsx)(eL.f,{name:"arrow-right",size:"sm"}):void 0,children:t})]}):d?(0,i.jsx)(tc,{$dark:n,size:"sm",light:n,href:r,onClick:o,className:l,"aria-label":s,children:e}):(0,i.jsx)(ts,{$dark:n,className:l,children:(0,i.jsx)(tl,{children:e})})},tm=r.U.header.withConfig({displayName:"site-header__Header",componentId:"sc-a3c75cb6-0"})`
  padding-inline: var(--spacing-8);
  position: sticky;
  top: var(--spacing-8);
  z-index: 10;

  @media ${l.o} {
    padding-inline-start: var(--spacing-16);
  }
`,tu=({children:e})=>(0,i.jsx)(tm,{role:"banner",children:e});var th=e.i(813108),tf=e.i(908033),tg=e.i(203828),tv=e.i(285003),ty=e.i(114307);let tx=r.m`
  transition:
    background-color 0.3s ease-in-out,
    color 0.3s ease-in-out,
    backdrop-filter 0.3s ease-in-out,
    -webkit-backdrop-filter 0.3s ease-in-out;
`,tb=r.m`
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${e_.W};
  -webkit-backdrop-filter: ${e_.W};
`,tw=r.m`
  background: var(--actions-inverse);
  color: var(--actions-primary);
`,tC=r.z.div.withConfig({displayName:"top-navigation.styled__GlassPillContainer",componentId:"sc-5e9dea1-0"})`
  ${tx};
  border-radius: var(--radius-full);

  html.with-little-scrolled & {
    ${tb}
  }
`,tj=r.z.div.withConfig({displayName:"top-navigation.styled__NavContainer",componentId:"sc-5e9dea1-1"})`
  align-items: center;
  border-radius: var(--radius-full);
  display: inline-flex;
  gap: 1em;
  min-height: 48px;
  overflow: hidden;
  padding-inline: var(--spacing-16);
  position: relative;
  width: 100%;

  &.is-open {
    padding-inline-end: 0;
  }

  @media ${l.o} {
    padding-inline: 2em;
  }

  html.with-little-scrolled & a {
    color: var(--fill-primary);
  }

  html:not(.with-little-scrolled) &.theme-green:not(.is-open) .seed-logo {
    color: var(--nav-logo, var(--fill-brand));
  }
`,tk=(0,r.z)(W.f.div).withConfig({displayName:"top-navigation.styled__GlassContainer",componentId:"sc-5e9dea1-2"})`
  ${tx};
  border-radius: inherit;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  @media ${l.j} {
    inset: 0;
  }

  html.with-little-scrolled & {
    ${tb}
  }

  &.is-open {
    ${tb}
  }
`,t_=r.z.div.withConfig({displayName:"top-navigation.styled__GlassContainerMask",componentId:"sc-5e9dea1-3"})`
  border-radius: var(--radius-full);
  overflow: hidden;
  position: absolute;
  inset: 0 var(--spacing-8);
  z-index: 1;
  display: flex;
  height: 100%;
`,tL=(0,r.z)(tC).withConfig({displayName:"top-navigation.styled__SiteHeaderCtas",componentId:"sc-5e9dea1-4"})`
  align-items: center;
  display: inline-flex;
  padding: 6px;
`,tS=(0,r.z)(tv.f).withConfig({displayName:"top-navigation.styled__CartButton",componentId:"sc-5e9dea1-5"})`
  height: ${36}px;
  margin-inline-end: var(--spacing-8);
  gap: 0;

  box-sizing: border-box;
  border: 3px solid transparent;

  html:not(.with-little-scrolled) &.theme-green:not(:active) {
    background: var(--nav-cta-background, var(--fill-brand));
    color: var(--nav-cta-ink, var(--fill-primary));
  }

  html.with-little-scrolled &:not(.theme-white) {
    ${tb}
    color: var(--actions-inverse);
  }

  /* A white-nav route puts this pill over dark art, where it already rests light.
     Scrolling keeps it light rather than inverting it to glass — the same state
     the large nav shows. */
  html.with-little-scrolled &.theme-white {
    ${tw}
  }

  html.with-little-scrolled & svg {
    opacity: 0;
    display: none;
  }

  &.with-label {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
  }

  /* Light ink on hover would vanish against the light pill, so the white-nav
     variant keeps the ink its fill already sets. */
  &&:not(.theme-white):hover,
  &&:not(.theme-white):focus,
  &&:not(.theme-white) *:hover,
  &&:not(.theme-white) *:focus {
    color: var(--actions-inverse);
  }
`,tN=r.z.sup.withConfig({displayName:"top-navigation.styled__CartCount",componentId:"sc-5e9dea1-6"})`
  color: inherit;
`,t$=(0,r.z)(W.f.div).withConfig({displayName:"top-navigation.styled__TabButtonGroup",componentId:"sc-5e9dea1-7"})`
  display: flex;
  justify-content: space-between;
  position: relative;
  padding-right: var(--spacing-8);
  width: 100%;
  z-index: 5;
`,tz=r.z.button.withConfig({displayName:"top-navigation.styled__TabButton",componentId:"sc-5e9dea1-8"})`
  background: none;
  border: none;
  color: var(--fill-primary);
  cursor: pointer;
  font-size: var(--font-size-350);
  padding: 0.5em 0.75em;
  position: relative;
  line-height: 1;

  html:not(.with-little-scrolled) &.theme-green {
    color: var(--nav-ink, var(--fill-brand));
  }

  &.with-label {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
  }
`,tI=(0,r.z)(ty.f).withConfig({displayName:"top-navigation.styled__Referral25Label",componentId:"sc-5e9dea1-9"})`
  padding: 3px 5px;
  --lh: 1.4;
`,tM=(0,r.z)(W.f.div).withConfig({displayName:"top-navigation.styled__TabPill",componentId:"sc-5e9dea1-10"})`
  background: var(--scrim-glass-light-10);
  border-radius: var(--radius-full);
  height: 100%;
  position: absolute;
  bottom: 0;
  left: -0.25em;
  right: -0.25em;
`,tU=(0,r.z)(W.f.button).withConfig({displayName:"top-navigation.styled__NavButton",componentId:"sc-5e9dea1-11"})`
  ${tx};
  background: transparent;
  border: none;
  border-radius: 99em;
  color: var(--fill-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${36}px;
  padding-inline: 12px;
  position: relative;

  html.with-little-scrolled &:not(.is-open) {
    ${tb}
  }

  .bar {
    stroke: var(--fill-primary);
    transform-origin: 50% 50%;
    transition: transform 0.15s cubic-bezier(0.75, 0, 0.25, 1);
  }

  html:not(.with-little-scrolled) &.theme-green:not(.is-open) .bar {
    stroke: var(--nav-ink, var(--fill-brand));
  }

  &.is-open {
    .bar1 {
      transform: rotate(45deg) translateY(3px);
      stroke-width: 2.5px;
    }

    .bar2 {
      transform: rotate(-45deg) translateY(-3px);
      stroke-width: 2.5px;
    }
  }
`,tF=(0,r.z)(W.f.div).withConfig({displayName:"top-navigation.styled__NavDropdown",componentId:"sc-5e9dea1-12"})`
  border-radius: var(--radius-xl);
  ${tb}
  display: flex;
  flex-direction: column;
  left: ${({alignment:e})=>"right"===e?"auto":"var(--spacing-8)"};
  padding: var(--spacing-16);
  position: absolute;
  right: 0;
  top: calc(100% + var(--spacing-8));
  width: min(calc(100vw - calc(var(--spacing-8) * 2)), 375px);
  max-height: calc(100vh - 144px);
  z-index: 90;

  @media ${l.j} {
    width: calc(100vw - calc(var(--spacing-8) * 2));
    max-height: calc(100vh - 192px);
  }

  @media ${l.o} {
    left: ${({alignment:e})=>"right"===e?"auto":"0"};
  }
`;tF.defaultProps={alignment:"full"};let tE=r.z.div.withConfig({displayName:"top-navigation.styled__NavDropdownScrollArea",componentId:"sc-5e9dea1-13"})`
  flex: 1;
  overflow-y: ${({$scrollable:e})=>e?"auto":"hidden"};
  overscroll-behavior: contain;
`,tD=(0,r.z)(W.f.div).withConfig({displayName:"top-navigation.styled__NavDropdownStickyLink",componentId:"sc-5e9dea1-14"})`
  display: flex;
  flex-shrink: 0;
  justify-content: flex-end;
  /* No horizontal padding — the link right-aligns to the content edge per the design. */
  padding: var(--spacing-16) 0 var(--spacing-8);
`,tR=(0,r.z)(tF).withConfig({displayName:"top-navigation.styled__NavDropdownContent",componentId:"sc-5e9dea1-15"})`
  width: 375px;
`,tT=r.z.p.withConfig({displayName:"top-navigation.styled__NavListHeading",componentId:"sc-5e9dea1-16"})`
  align-items: center;
  display: flex;
  gap: var(--spacing-8);
  text-transform: uppercase;

  ${({$account:e})=>e?r.m`
          ${e_.O}
          color: var(--text-inverse-secondary);
          padding: var(--spacing-8);
        `:r.m`
          color: var(--text-inverse-primary);
          opacity: var(--state-layer-dark-disabled);
          font-size: var(--font-size-300);
          font-weight: 500;
          letter-spacing: 0.02em;
          margin-block-end: var(--spacing-16);
        `}
`,tP=r.z.nav.withConfig({displayName:"top-navigation.styled__TopNav",componentId:"sc-5e9dea1-17"})`
  display: flex;
  font-family: var(--ff, ${O.f.sansMedium});
  justify-content: space-between;
  min-height: 48px;
  @media ${l.o} {
    min-height: 56px;
  }
`,tH=r.z.div.withConfig({displayName:"top-navigation.styled__SiteHeader",componentId:"sc-5e9dea1-18"})`
  display: flex;
  align-items: center;
  position: relative;
  z-index: 10;
`,tA=r.z.div.withConfig({displayName:"top-navigation.styled__SiteHeaderNav",componentId:"sc-5e9dea1-19"})`
  display: flex;
  position: relative;
  max-width: 375px;
  width: 100%;
`,tZ=(0,r.z)(W.f.div).withConfig({displayName:"top-navigation.styled__NavSection",componentId:"sc-5e9dea1-20"})`
  & + & {
    margin-top: 1em;
  }

  + * {
    margin-block-start: var(--spacing-16);
  }
`,tB=r.z.ul.withConfig({displayName:"top-navigation.styled__NavList",componentId:"sc-5e9dea1-21"})`
  display: flex;
  flex-direction: column;
  padding-inline-start: 0;
  width: 100%;
`,tq=r.z.li.withConfig({displayName:"top-navigation.styled__NavListItem",componentId:"sc-5e9dea1-22"})`
  border-radius: 24px;
  padding: var(--spacing-8);
  transition: background-color 0.2s ease-in-out;

  @media (hover: hover) {
    &:hover {
      background-color: var(--scrim-glass-light-10);
    }
  }
`,tO=(0,r.z)(eY.default).withConfig({displayName:"top-navigation.styled__NavLink",componentId:"sc-5e9dea1-23"})`
  align-items: center;
  color: var(--fill-primary);
  display: grid;
  gap: var(--spacing-16);
  grid-template-columns: auto 1fr;
  text-decoration: none;

  && {
    color: var(--fill-primary);
  }

  && p:hover,
  && sup:hover {
    color: var(--fill-primary);
  }
`,tV=r.z.div.withConfig({displayName:"top-navigation.styled__NavMediaTile",componentId:"sc-5e9dea1-24"})`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 75px;
  height: 75px;
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
  background-color: var(--scrim-glass-light-10);

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`,tW=r.z.div.withConfig({displayName:"top-navigation.styled__NavLinkCopy",componentId:"sc-5e9dea1-25"})`
  ${({$stacked:e})=>e&&r.m`
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--spacing-8);
    `}
`,tG=r.z.ul.withConfig({displayName:"top-navigation.styled__ExtraLinkList",componentId:"sc-5e9dea1-26"})`
  ${({$account:e})=>e&&r.m`
      a {
        ${e_.w}
      }
    `}
`,tY=r.z.p.withConfig({displayName:"top-navigation.styled__NavLinkTitle",componentId:"sc-5e9dea1-27"})`
  margin-block-start: 0;

  ${({$account:e})=>e?r.m`
          ${e_.w}
          color: var(--text-inverse-primary);
        `:r.m`
          color: var(--fill-primary);
          font-size: var(--font-size-400);
          font-weight: 500;
        `}
`,tK=r.z.p.withConfig({displayName:"top-navigation.styled__LabsTitle",componentId:"sc-5e9dea1-28"})`
  margin-left: -6px;
  color: var(--fill-primary);
  font-size: var(--font-size-400);
  font-weight: 500;
  margin-block-start: 0;

  &:before {
    content: '【';
    left: -44px;
  }

  &:after {
    content: '】';
    right: 60px;
    transition: all 0.5s linear;
  }
`,tX=r.z.p.withConfig({displayName:"top-navigation.styled__NavLinkText",componentId:"sc-5e9dea1-29"})`
  sup {
    top: -3px;
  }

  ${({$account:e})=>e?r.m`
          ${e_.N}
          color: var(--text-inverse-secondary);
        `:r.m`
          color: var(--fill-primary);
          font-size: var(--font-size-350);
          font-weight: 350;
          opacity: 0.6;
        `}
`,tJ={hidden:{opacity:0},visible:{opacity:1}},tQ={hidden:{opacity:0,transition:{duration:.1,ease:"easeOut"}},visible:{delay:.2,opacity:1,position:"relative",transition:{duration:.3,ease:"easeOut"}}},t0={initial:{opacity:0,y:-8},exit:{opacity:0,y:8},visible:{opacity:1,y:0}};var t1=e.i(596639),t2=e.i(630051),t4=e.i(440884),t7=e.i(290801);let t5=({currentTab:e,firstNavSubItemRef:t})=>{let{userState:n}=(0,a.useContext)(t1.q),r=(0,t7.f)(),[o,l]=(0,a.useState)(!1),s=e=>{"visible"===e&&l(!0)},d="account"===e.id;return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(tE,{$scrollable:o,children:[e.subNavLists?.map((a,o)=>{let l=`nav-section-${e.id}-${o}`;return(0,i.jsxs)(tZ,{variants:t0,initial:"initial",animate:"visible",exit:"exit",onAnimationComplete:0===o?s:void 0,children:[a.heading&&(0,i.jsxs)(tT,{id:l,$account:d,children:[a.heading,a.headingLabel&&(0,i.jsx)(ty.f,{size:"small",children:a.headingLabel})]}),(0,i.jsx)(tB,{"aria-labelledby":l,children:a.list.map((e,a)=>(0,i.jsx)(tq,{children:(0,i.jsxs)(tO,{onClick:()=>{var t;return t=e.href||"/",void(0,H.z)("Nav Submenu Click",{link:t})},href:e.href||"/",ref:0===a&&t?t:void 0,children:[e.media&&e.mediaTile&&(0,i.jsx)(tV,{children:(0,i.jsx)(A.default,{width:67,height:67,src:e.media.src,alt:e.media.alt})}),e.media&&!e.mediaTile&&(0,i.jsx)(A.default,{width:75,height:75,src:e.media.src,alt:e.media.alt,style:{borderRadius:"16px"}}),(0,i.jsx)(tW,{$stacked:d&&e.textInPill,children:e.textBeforeTitle?(0,i.jsxs)(i.Fragment,{children:[e.miniSalePill&&r?(0,i.jsx)(ty.f,{size:"small",children:r.saleBadgeText}):e.textInPill?(0,i.jsx)(ty.f,{size:"small",children:e.text}):(0,i.jsx)(tX,{$account:d,children:(0,t4.D)(e.text??"")}),(0,i.jsx)(tY,{$account:d,children:"Seed【 Labs 】"===e.title?(0,i.jsxs)(i.Fragment,{children:["Seed",(0,i.jsx)(tK,{as:"span",children:"Labs"})]}):e.title})]}):(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(tY,{$account:d,children:"Seed【 Labs 】"===e.title?(0,i.jsxs)(i.Fragment,{children:["Seed",(0,i.jsx)(tK,{as:"span",children:"Labs"})]}):"Refer"===e.title&&n?.experiments?.referral_nav?(0,i.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"4px",color:"var(--fill-primary)"},children:[e.title,(0,i.jsx)(tI,{size:"small",children:"$25"})]}):e.title}),e.textInPill?(0,i.jsx)(ty.f,{size:"small",children:e.text}):(0,i.jsx)(tX,{$account:d,children:(0,t4.D)(e.text??"")})]})})]})},a))})]},o)}),e.extraLinks&&(0,i.jsxs)(W.f.div,{variants:t0,initial:"initial",animate:"visible",exit:"exit",children:[(0,i.jsx)(tT,{$account:d,children:e.extraLinks.heading}),(0,i.jsx)(tG,{$account:d,children:e.extraLinks.list.map((e,t)=>(0,i.jsx)(tq,{children:(0,i.jsx)(tO,{href:e.url||"/",children:e.text})},t))})]},e.extraLinks.heading),e.extraLink&&(0,i.jsx)(W.f.div,{variants:t0,initial:"initial",animate:"visible",exit:"exit",children:(0,i.jsx)(t2.f,{color:"snowwhite",align:"left",label:e.extraLink.text,url:e.extraLink.url})},e.extraLink.text)]}),e.extraLinkRight&&(0,i.jsx)(tD,{variants:t0,initial:"initial",animate:"visible",exit:"exit",children:(0,i.jsx)(t2.f,{color:"snowwhite",align:"left",label:e.extraLinkRight.text,onClick:e.extraLinkRight.action,url:e.extraLinkRight.url,transform:e.extraLinkRight.transform,underline:e.extraLinkRight.underline,small:e.extraLinkRight.small})},e.extraLinkRight.text)]})};var t3=e.i(271568),t8=e.i(795650);let t9=[{title:"InnerCircle",text:"Manage your membership and earn rewards.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752272149/library/nav/account/innercircle.png",alt:"InnerCircle"},href:"/account/inner-circle"},{title:"Refer",text:"Give $25 or Get $25 for every referral.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752272148/library/nav/account/refer.png",alt:"Refer"},href:"/account/refer?traffic_source=nav_earn_secondary"}],t6={title:"Subscribe to DS-01®",text:"Save 25%",textInPill:!0,textBeforeTitle:!0,media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755883106/cart/DS-01_80x80.png",alt:"DS-01® Daily Synbiotic jar"},mediaTile:!0,href:t8.$},ie={text:"Subscriptions",url:"/account/subscriptions"},it=[ie,{text:"Order History",url:"/account/orders"},{text:"Settings",url:"/account"}],ii=it.filter(e=>e!==ie),ia={id:"account",label:"Account",subNavLists:[{heading:"",list:t9}],extraLinks:{heading:"Account",list:it},extraLinkRight:{text:"Sign Out",underline:!0,small:!0,transform:"capitalize",action:()=>{window.dispatchEvent(new Event(t3.H.LOGOUT))}}},ir=({showJourney:e,journeyHref:t,isOneTimePurchaser:i=!1})=>i?{...ia,subNavLists:[{heading:"",list:[t6]}],extraLinks:{heading:"Account",list:ii}}:e?{...ia,subNavLists:[{heading:"",list:[{title:"Your Journey",text:"Track your progress and understand the science behind DS-01®.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1785202964/member-experience/table_of_contents/53ef1d9488145ddc711574a2ccf7ec1b6c94e080.png",alt:"Your Journey"},href:t},...t9]}]}:ia;var io=e.i(509278),il=e.i(855938),is=e.i(715367),id=((t={}).LoggedOutEmptyCart="loggedOutEmptyCart",t.LoggedOutNonEmptyCart="loggedOutNonEmptyCart",t.LoggedInEmptyCart="loggedInEmptyCart",t.LoggedInNonEmptyCart="loggedInNonEmptyCart",t);let ic=(e,t)=>{let i="/"===t.split(/[?#]/)[0];return{showCart:"loggedOutNonEmptyCart"===e||"loggedInNonEmptyCart"===e||"loggedOutEmptyCart"===e&&!i}},ip=(e,t)=>{let i=!!e?.email,a=t.isEmpty();return!i&&a?"loggedOutEmptyCart":i||a?i&&a?"loggedInEmptyCart":"loggedInNonEmptyCart":"loggedOutNonEmptyCart"};var im=e.i(61976);let iu=r.U.div.withConfig({displayName:"login-dropdown-percent-rollout__LoginWrapper",componentId:"sc-699acc94-0"})`
  padding: var(--spacing-8);
`,ih=r.U.div.withConfig({displayName:"login-dropdown-percent-rollout__LoginContainer",componentId:"sc-699acc94-1"})`
  --color-text: var(--fill-bright);
  margin-bottom: var(--spacing-16);

  > * + * {
    margin-top: var(--spacing-4);
  }
`,ig=(0,r.U)(N.K).withConfig({displayName:"login-dropdown-percent-rollout__LoginTitle",componentId:"sc-699acc94-2"})`
  && {
    font-weight: 500;
  }
`,iv=r.U.p.withConfig({displayName:"login-dropdown-percent-rollout__LoginSubtitle",componentId:"sc-699acc94-3"})`
  color: var(--fill-primary);
  font-size: var(--font-size-350);
  font-weight: 350;
  line-height: 1.4;
  letter-spacing: -0.01em;
`,iy=r.U.form.withConfig({displayName:"login-dropdown-percent-rollout__LoginForm",componentId:"sc-699acc94-4"})`
  & > * + * {
    margin-top: var(--spacing-16);
  }
`,ix=r.m`
  color: var(--fill-bright);
  font-size: var(--font-size-350);
  font-weight: 350;
`,ib=r.U.fieldset.withConfig({displayName:"login-dropdown-percent-rollout__LoginFormFieldset",componentId:"sc-699acc94-5"})`
  & > * + * {
    margin-top: var(--spacing-16);
  }
  border: 0;
  padding: 0;
`,iw=r.U.input.withConfig({displayName:"login-dropdown-percent-rollout__LoginFormInput",componentId:"sc-699acc94-6"})`
  && {
    ${ix}
    background-color: transparent;
    border: 1px solid var(--outline-light-20);
    border-radius: var(--radius-sm);
    outline: 0;
    padding: 14px 20px;
    height: 48px;

    &::placeholder {
      ${ix}
    }

    &:focus {
      border-color: var(--fill-primary);
    }
  }
`,iC=r.U.div.withConfig({displayName:"login-dropdown-percent-rollout__LoginFormError",componentId:"sc-699acc94-7"})`
  color: var(--fill-primary);
  background: var(--text-error);
  border-radius: var(--bdrs-s);
  font-size: var(--font-size-350);
  font-weight: 350;
  line-height: 140%;
  padding: 1em 1.45em;
`,ij=r.U.div.withConfig({displayName:"login-dropdown-percent-rollout__LoginFormSubmitRow",componentId:"sc-699acc94-8"})`
  display: flex;
  justify-content: flex-end;
`,ik=r.U.div.withConfig({displayName:"login-dropdown-percent-rollout__LoginButton",componentId:"sc-699acc94-9"})`
  place-self: center end;
`,i_=({id:e,variants:t})=>{let{authenticationFormErrors:n,setAuthenticationFormErrors:r,clearAuthFormErrors:o}=(0,a.useContext)(t1.q),l=(0,tg.useRouter)(),[s,d]=(0,a.useState)(!1),[c,p]=(0,a.useState)(""),m=async e=>{try{let t=await (0,eT.l)(e);if(200!==t.status){r({emailError:ev.default.error_generic}),d(!1);return}let{gateway:i}=t.data;if("shopify"===i){let e="string"==typeof l.query.redirect?l.query.redirect:void 0,t=await (0,eT.u)(e);200===t.status&&t.data?.authorizationUrl?((0,im.f)("pending_shopify_login","true"),window.location.href=t.data.authorizationUrl):(r({emailError:ev.default.error_generic}),d(!1))}else tg.default.push("/login?email="+encodeURIComponent(e)+"&gateway=recurly");d(!1)}catch(e){console.error("Error determining login gateway:",e),r({emailError:ev.default.error_generic}),d(!1)}};async function u(e){e.preventDefault(),d(!0);let t=!c||!(0,eg.f)(c);if(t){let e={emailError:""};t&&(e.emailError=ev.default.error_email),r(e),d(!1)}else o(),await m(c)}return(0,i.jsx)(W.f.div,{variants:t,initial:"initial",animate:"visible",exit:"exit",children:(0,i.jsxs)(iu,{children:[(0,i.jsxs)(ih,{children:[(0,i.jsx)(ig,{as:"h3",color:"inverse-primary",children:"Welcome back"}),(0,i.jsx)(iv,{children:"Enter your email to access your account."})]}),(0,i.jsxs)(iy,{onSubmit:u,children:[(0,i.jsx)(ib,{children:(0,i.jsx)(iw,{type:"email",placeholder:"Email address",value:c,onChange:e=>{o(),p(e.target.value)}})}),n?.emailError&&(0,i.jsx)(iC,{children:n.emailError}),(0,i.jsx)(ij,{children:(0,i.jsx)(ik,{children:(0,i.jsx)(tv.f,{color:"snowwhite",size:"medium",type:"submit",label:"Continue",disabled:s})})})]})]})},e)};var iL=e.i(16196);let iS=(0,n.default)(()=>e.A(673781),{loadableGenerated:{modules:[500702]}}),iN=r.U.button.withConfig({displayName:"right-nav__LoginButton",componentId:"sc-be46162d-0"})`
  background: none;
  border: none;
  color: var(--fill-primary);
  font-size: var(--font-size-350);
  cursor: pointer;
  padding: 0.5em 1em;

  html:not(.with-little-scrolled) &.theme-green {
    color: var(--nav-ink, var(--fill-brand));
  }
`,i$=(0,r.U)(tv.f).withConfig({displayName:"right-nav__CartButton",componentId:"sc-be46162d-1"})`
  font-size: var(--font-size-350);
  gap: 0;

  box-sizing: border-box;
  border: 3px solid transparent;

  html:not(.with-little-scrolled) &.theme-green:not(:active) {
    background: var(--nav-cta-background, var(--fill-brand));
    color: var(--nav-cta-ink, var(--fill-primary));
  }

  html.with-little-scrolled & {
    ${tw}
  }

  html.with-little-scrolled & svg {
    opacity: 0;
    display: none;
  }
`,iz=({theme:e})=>{let{userState:t}=(0,a.useContext)(t1.q),{userCart:n,openCart:r}=(0,a.useContext)(il.$),o=(0,iL.Z)(),l=(0,iL.F)(o),{isOneTimePurchaser:s}=(0,io.f)(),d=ir({showJourney:o,journeyHref:l,isOneTimePurchaser:s}),{featureFlags:c}=(0,eO.X)(),[p,m]=(0,a.useState)(),[u,h]=(0,a.useState)(""),f=(0,tg.useRouter)(),[g,v]=(0,a.useState)(!1),{showCart:y}=ic(ip(t,n),f.asPath),x=(0,a.useRef)(null),b=c.isRolloutLoginEnabled;(0,a.useEffect)(()=>(v(!0),()=>{x.current&&clearTimeout(x.current)}),[]),(0,a.useEffect)(()=>{let e=()=>{h(""),m("")};return f.events.on("routeChangeComplete",e),()=>{f.events.off("routeChangeComplete",e)}},[f.events]);let w=e=>{if(e===p){m(void 0),h("");return}x.current&&clearTimeout(x.current),m(e),h(e),(0,is.f)(e,"Right Nav")},C=()=>{x.current&&clearTimeout(x.current),x.current=setTimeout(()=>{m(""),h("")},300)};if(g)return(0,i.jsxs)(tH,{children:[(0,i.jsxs)(tL,{children:[t?.email?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(tz,{className:`theme-${e} ${"account"===u?"is-active":""}`,type:"button",onClick:()=>w("account"),onMouseEnter:()=>{var e;return e="account",void(x.current&&clearTimeout(x.current),h(e),m(e),(0,H.z)("Nav Menu Hover (desktop)",{menu:e}))},onMouseLeave:C,children:["Account","account"===u?(0,i.jsx)(tM,{layoutId:"tabPill",id:"tabPill",transition:{type:"spring",visualDuration:.2,bounce:.2}}):null]},"account"),(0,i.jsxs)(tz,{className:`theme-${e} ${t?.experiments?.referral_nav?"with-label":""}`,onClick:()=>f.push("/account/refer?traffic_source=nav_earn"),children:["Refer",t?.experiments?.referral_nav?(0,i.jsx)(tI,{size:"small",children:"$25"}):null]})]}):(0,i.jsx)(iN,{className:`theme-${e}`,type:"button",onClick:()=>w("login"),children:"Sign in"}),y?(0,i.jsxs)(i$,{className:`theme-${e}`,color:"white"===e?"snowwhite":"seedgreen",size:"medium",onClick:()=>{r(),(0,H.z)("Button Clicked",{buttonName:"Cart",location:"Right Nav"})},children:["Cart",n.isEmpty()?null:(0,i.jsxs)(tN,{children:[" ",n.count()]})]}):null]}),(0,i.jsxs)(th.f,{mode:"wait",children:["login"===p&&(0,i.jsx)(tR,{variants:tJ,initial:"hidden",animate:"visible",exit:"hidden",alignment:"right",children:b?(0,i.jsx)(i_,{id:"login",variants:t0}):(0,i.jsx)(iS,{id:"login",variants:t0})}),"account"===p&&(0,i.jsx)(tR,{variants:tJ,initial:"hidden",animate:"visible",exit:"hidden",alignment:"right",onMouseEnter:()=>void(x.current&&clearTimeout(x.current)),onMouseLeave:()=>C(),children:(0,i.jsx)(t5,{currentTab:d})})]},p)]})},iI=({mainNavigation:e,theme:t="white"})=>{let n=(0,tg.useRouter)(),[r,o]=(0,a.useState)(),[l,s]=(0,a.useState)(""),d=(0,a.useRef)({}),c=(0,a.useRef)(null),p=(0,a.useRef)(null),m=(0,a.useRef)(null);(0,a.useEffect)(()=>{let e=()=>{s(""),o(void 0)};return n.events.on("routeChangeComplete",e),()=>{m.current&&clearTimeout(m.current),n.events.off("routeChangeComplete",e)}},[n.events]);let u=t=>e.find(e=>e.id===t),h=()=>{m.current=setTimeout(()=>{o(void 0),s("")},300)},f=()=>{s(""),o(void 0),requestAnimationFrame(()=>{c.current?.focus()})};return(0,i.jsx)(tf.f,{id:"site-header-nav",children:(0,i.jsxs)(tP,{"aria-label":"Main",children:[(0,i.jsxs)(tA,{children:[(0,i.jsxs)(tj,{className:`theme-${t}`,children:[(0,i.jsx)(ek.f,{light:"white"===t,size:"natural",fontSize:"20px"}),"/checkout"!==n.pathname&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(th.f,{mode:"wait",children:(0,i.jsx)(t$,{children:e.map(e=>(0,i.jsxs)(tz,{ref:t=>{d.current[e.id]=t},id:`tab-${e.id}`,"aria-controls":`panel-${e.id}`,"aria-expanded":l===e.id,className:`theme-${t} ${l===e.id?"is-active":""}`,type:"button",onMouseEnter:()=>{var t;let i;return t=e.id,m.current&&clearTimeout(m.current),s(t),void(o(i=u(t)),(0,H.z)("Nav Menu Hover (desktop)",{menu:i?.label}))},onMouseLeave:()=>h(),onKeyDown:t=>((e,t)=>{if("Enter"===e.key||" "===e.key){e.preventDefault();if(l===t)f();else{let e=u(t);s(t),o(e),setTimeout(()=>p.current?.focus(),0)}}else"Escape"===e.key&&f()})(t,e.id),onFocus:()=>{c.current=d.current[e.id]||null},children:[e.label,l===e.id?(0,i.jsx)(tM,{layoutId:"tabPill",id:"tabPill",transition:{type:"spring",visualDuration:.2,bounce:.2}}):null]},e.id))})},"items"),(0,i.jsx)(tk,{})]})]}),"/checkout"!==n.pathname&&(0,i.jsx)(th.f,{mode:"wait",children:r&&(0,i.jsx)(tF,{id:`panel-${r.id}`,"aria-labelledby":`tab-${r.id}`,tabIndex:-1,variants:t0,initial:"initial",animate:"visible",exit:"exit",onMouseEnter:()=>void(m.current&&clearTimeout(m.current)),onMouseLeave:()=>h(),onKeyDown:e=>{"Escape"===e.key&&f()},children:(0,i.jsx)(th.f,{mode:"wait",children:(0,i.jsx)(t5,{currentTab:r,firstNavSubItemRef:p})},r.id)},r.id)},"tablist")]}),"/checkout"!==n.pathname&&(0,i.jsx)(iz,{theme:t})]})})},iM=(0,n.default)(()=>e.A(673781),{loadableGenerated:{modules:[500702]}}),iU={open:{display:"block",x:0,transition:{duration:.15,type:"linear"}},closed:{x:"-100%",transition:{duration:.15,type:"linear"},transitionEnd:{display:"none"}}},iF=({mainNavigation:e,theme:t="white"})=>{let n=(0,tg.useRouter)(),[r,o]=(0,a.useState)(!1),[l,s]=(0,a.useState)(),[d,c]=(0,a.useState)(!0),p=(0,a.useRef)(null),{userState:m}=(0,a.useContext)(t1.q),{userCart:u,openCart:h}=(0,a.useContext)(il.$),{featureFlags:f}=(0,eO.X)(),g=(0,iL.Z)(),v=(0,iL.F)(g),{isOneTimePurchaser:y}=(0,io.f)(),x=ir({showJourney:g,journeyHref:v,isOneTimePurchaser:y}),[b,w]=(0,a.useState)(""),C=f.isRolloutLoginEnabled,j=ip(m,u),{showCart:k}=ic(j,n.asPath),_=()=>{w(""),s(void 0)};(0,a.useEffect)(()=>{let e=()=>{_()};return n.events.on("routeChangeComplete",e),()=>{n.events.off("routeChangeComplete",e)}},[n.events]),(0,a.useEffect)(()=>{if(!r||!l)return;let e=e=>{"Escape"===e.key&&_()},t=e=>{p.current&&!p.current.contains(e.target)&&_()};return document.addEventListener("keydown",e),document.addEventListener("mousedown",t),document.addEventListener("touchstart",t),document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",e),document.removeEventListener("mousedown",t),document.removeEventListener("touchstart",t),document.body.style.overflow=""}},[r,l]);let L=t=>{let i=e.find(e=>e.id===t);return i||{id:t}},S=e=>{if(e===l?.id){s(void 0),w("");return}w(e);let t=L(e);s(t),(0,H.z)("Nav Menu Click",{menu:t?.label})};(0,a.useRef)(null),(0,a.useRef)(!1);let{setIsFeaturePanelVisible:N,isFeaturePanelVisible:$}=(0,eO.X)();return(0,i.jsxs)(tP,{"aria-label":"Main",children:[(0,i.jsx)(tH,{style:r?{flex:1}:{},children:(0,i.jsxs)(tj,{className:`theme-${t} ${r?"is-open":""}`,children:[(0,i.jsx)(ek.f,{light:r||"white"===t,size:"natural",expanded:!r,fontSize:"1.25rem"}),"/checkout"!==n.pathname&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(th.f,{mode:"wait",children:r&&(0,i.jsx)("div",{style:{position:"relative",width:"100%"},children:(0,i.jsxs)(t$,{variants:tQ,initial:"hidden",animate:r?"visible":"hidden",exit:"hidden",children:[e.map(e=>(0,i.jsxs)(tz,{id:`tab-${e.id}`,"aria-controls":`panel-${e.id}`,"aria-expanded":b===e.id,className:b===e.id?"is-active":"",type:"button",onClick:()=>S(e.id),children:[e.label,b===e.id?(0,i.jsx)(tM,{layoutId:"tabPill",id:"tabPill",transition:{type:"spring",visualDuration:.2,bounce:.2}}):null]},e.id)),m?.email?(0,i.jsxs)(tz,{className:"account"===b?"is-active":"",type:"button",onClick:()=>S("account"),children:["Account","account"===b?(0,i.jsx)(tM,{layoutId:"tabPill",id:"tabPill",transition:{type:"spring",visualDuration:.2,bounce:.2}}):null]},"account"):(0,i.jsxs)(tz,{className:"login"===b?"is-active":"",type:"button",onClick:()=>S("login"),children:["Sign in","login"===b?(0,i.jsx)(tM,{layoutId:"tabPill",id:"tabPill",transition:{type:"spring",visualDuration:.2,bounce:.2}}):null]},"login")]})})},"items"),!r&&(0,i.jsx)(tk,{})]})]})}),"/checkout"!==n.pathname&&(0,i.jsxs)(tH,{children:[d&&(0,i.jsxs)(W.f.div,{variants:tJ,initial:"hidden",animate:"visible",exit:"hidden",children:[k?(0,i.jsxs)(tS,{className:`theme-${t}`,color:"white"===t?"snowwhite":"seedgreen",size:"medium",onClick:()=>{h(),(0,H.z)("Button Clicked",{buttonName:"Cart",location:"Right Nav"})},children:["Cart",u.isEmpty()?null:(0,i.jsxs)(tN,{children:[" ",u.count()]})]}):null,j===id.LoggedInEmptyCart?(0,i.jsxs)(tS,{url:"/account/refer?traffic_source=nav_earn",color:"white"===t?"snowwhite":"seedgreen",size:"medium",className:`theme-${t} ${m?.experiments?.referral_nav?"with-label":""}`,children:["Refer"," ",m?.experiments?.referral_nav?(0,i.jsx)(tI,{size:"small",children:"$25"}):null]}):null]}),(0,i.jsx)(tU,{className:`theme-${t} ${r?"is-open":""}`,"aria-label":r?"Close menu":"Open menu","aria-expanded":r,animate:r?"open":"closed",onClick:()=>void(o(!r),m?.email&&(w("account"),s(x)),!m?.email&&(w("shop"),s(L("shop"))),!r&&c(!1)),...{},children:(0,i.jsxs)("svg",{className:"svg",viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[(0,i.jsx)("polyline",{className:"bar bar1",stroke:"currentColor",strokeWidth:"2",points:"3.5,9 20.5,9"}),(0,i.jsx)("polyline",{className:"bar bar2",stroke:"currentColor",strokeWidth:"2",points:"3.5,15 20.5,15"})]})})]}),"/checkout"!==n.pathname&&(0,i.jsx)(t_,{children:(0,i.jsx)(tk,{initial:"closed",className:r?"is-open":"",animate:r?"open":"closed",variants:iU,onAnimationComplete:()=>{r||setTimeout(()=>{c(!0)},200)}},"small-navigation")}),"/checkout"!==n.pathname&&(0,i.jsx)(th.f,{mode:"wait",children:r&&l&&(0,i.jsx)(tF,{ref:p,id:`panel-${l.id}`,"aria-labelledby":`tab-${l.id}`,variants:tJ,initial:"hidden",animate:"visible",exit:"hidden",children:(0,i.jsx)(th.f,{mode:"wait",children:"login"===l.id?C?(0,i.jsx)(i_,{id:"login",variants:t0}):(0,i.jsx)(iM,{id:"login",variants:t0}):"account"===l.id?(0,i.jsx)(t5,{currentTab:x}):(0,i.jsx)(t5,{currentTab:l})},l.id)})},"tablist")]})};var iE=e.i(207203);let iD=[{id:"shop",label:"Shop",subNavLists:[{list:[{text:"DS-01®",title:"Daily Synbiotic",media:{src:"/lineup_product_1.png",alt:"Daily Synbiotic"},href:"/daily-synbiotic",textBeforeTitle:!0},{text:"Coming Soon",title:"Daily Multivitamin",media:{src:"/lineup_product_2.png",alt:"Daily Multivitamin"},href:"/#",textBeforeTitle:!0,textInPill:!0},{text:"Coming Soon",title:"Energy + Focus",media:{src:"/lineup_product_3.png",alt:"Energy + Focus"},href:"/#",textBeforeTitle:!0,textInPill:!0},{text:"Coming Soon",title:"Sleep + Restore",media:{src:"/lineup_product_4.png",alt:"Sleep + Restore"},href:"/#",textBeforeTitle:!0,textInPill:!0}]}],extraLinkRight:{text:"Shop All Products",url:"/products",transform:"capitalize",underline:!0,small:!0}},{id:"science",label:"Science",subNavLists:[{list:[{title:"Approach",text:"Microbiome science for human health.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487791/library/nav/science/approach.png",alt:"Approach"},href:"/approach"},{title:"Seed【 Labs 】",text:"Frontier microbial science.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487782/library/nav/science/seedlabs.png",alt:"Seed Labs"},href:"/seedlabs"},{title:"Scientists",text:"Leading microbiome experts.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487801/library/nav/science/scientists.png",alt:"Scientists"},href:"/approach#our-scientists"},{title:"Sustainability",text:"Human impact on planetary health.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487761/library/nav/science/sustainability.png",alt:"Sustainability"},href:"/sustainability"}]}],extraLinks:{heading:"Reference",list:[{text:"DS-01® Daily Synbiotic",url:"/reference/syn-wk"},{text:"DM-02® Daily Multivitamin",url:"/reference/dm-wk"},{text:"AM-02® Energy + Focus ",url:"/reference/am-wk"},{text:"PM-02® Sleep + Restore",url:"/reference/pm-wk"},{text:"PDS-08® Pediatric Synbiotic",url:"/reference/pds-wk"},{text:"VS-01™ Vaginal Synbiotic",url:"/reference/vs-wk"}]}},{id:"learn",label:"Learn",subNavLists:[{heading:"",list:[{title:"Microbiome 101",text:"The hidden ecosystem powering your health.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487912/library/nav/learn/microbiome.png",alt:"Microbiome 101"},href:"/cultured/microbiome-101"},{title:"Probiotics 101",text:"How these mighty bacteria shape your health.",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487978/library/nav/learn/probiotics.png",alt:"Probiotics 101"},href:"/cultured/probiotics-101"}]},{heading:"Featured Articles",list:[{title:"How Seed Is Setting A New Standard For Probiotic Health",text:"7 min read",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487945/library/nav/learn/climate.png",alt:"How Seed Is Setting A New Standard"},href:"/cultured/how-seed-is-fixing-probiotic-research/"},{title:"Seeking Carbon-Capturing Bacteria off a Remote Japanese Island",text:"8 min read",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755488005/library/nav/learn/science.png",alt:"Mapping Microbes"},href:"/cultured/carbon-four-expedition/"},{title:"Exploring the Microbiomes of Your Body",text:"12 min read",media:{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1755487966/library/nav/learn/rainbow.png",alt:"Exploring Microbiomes"},href:"/cultured/microbiomes-of-the-body/"}]}],extraLink:{text:"All Cultured Articles",url:"/cultured"}}],iR=()=>{let e=(0,P.f)(960),t=(0,tg.useRouter)(),a=["/entire-world","/holiday-2025","/join-us","/pdp/products"].includes(t.pathname)||t.pathname.startsWith("/account/journey/")?"white":"green";return null===e?(0,i.jsx)(i.Fragment,{}):(0,i.jsx)(i.Fragment,{children:e?(0,i.jsx)(iF,{mainNavigation:iD,theme:a}):(0,i.jsx)(iI,{mainNavigation:iD,theme:a})})};var iT=e.i(444762),iP=e.i(782050),iH=e.i(329081),iA=e.i(833874),iZ=e.i(115669),iB=e.i(531530),iq=e.i(333592);let iO="seed_referralBannerWindow",iV=e=>!!e&&e.trim().toLowerCase().startsWith("symbiosis"),iW=()=>{let e=(0,iB.k)(iO);return"string"!=typeof e?.code||"number"!=typeof e?.expiresAt?null:e};var iG=e.i(435187),iY=e.i(690622),iK=e.i(245252);let iX=(0,n.default)(()=>e.A(101899),{loadableGenerated:{modules:[526127]},ssr:!1}),iJ=["/checkout","/join-us"],iQ=["/account/journey/"],i0=["/pdp/daily-synbiotic","/pdp/energy-focus","/pdp/daily-essentials-duo","/pdp/daily-multivitamin","/pdp/vaginal-synbiotic","/pdp/pds08-daily-kids-probiotic","/pdp/sleep-restore"],i1=["/checkout"],i2=["/account/journey/"],i4=r.U.a.withConfig({displayName:"home-layout__SkipLink",componentId:"sc-2a9a3361-0"})`
  position: absolute;
  left: -9999px;
  top: var(--space-fixed-1, 8px);
  z-index: 100000;
  padding: 12px 20px;
  background: var(--fill-brand);
  color: var(--text-inverse-primary);
  border-radius: 8px;
  font-size: 14px;
  text-decoration: none;

  &:focus,
  &:focus-visible {
    left: var(--space-fixed-1, 8px);
    color: var(--text-inverse-primary);
    outline: 2px solid var(--fill-primary);
    outline-offset: 2px;
  }
`,i7=r.m`
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
`,i5=r.U.span.withConfig({displayName:"home-layout__DesktopOnly",componentId:"sc-2a9a3361-1"})`
  ${i7}

  @media ${l.j} {
    display: none;
  }
`,i3=r.U.span.withConfig({displayName:"home-layout__MobileOnly",componentId:"sc-2a9a3361-2"})`
  ${i7}

  @media ${l.o} {
    display: none;
  }
`,i8=({children:e,footerDisclaimerConfig:t})=>{let{userState:n}=(0,a.useContext)(t1.q),r=!!n?.email,o=(0,tg.useRouter)(),{showReferralBanner:l,referralSavingsLabel:s}=(()=>{let{promoCode:e}=(0,a.useContext)(il.$),{currencyCode:t}=(0,a.useContext)(iA.R),i=(0,tg.useRouter)(),[n,r]=(0,a.useState)(!1);(0,a.useEffect)(()=>{let e,t,i=[(0,iH.c)(),(0,iH.o)()].find(iV);i?((e=iW())&&e.code.toUpperCase()===i.trim().toUpperCase()||(0,iq.f)(iO,JSON.stringify({code:i.trim(),expiresAt:Date.now()+6048e5})),r(!!(t=iW())&&t.code.toUpperCase()===i.trim().toUpperCase()&&Date.now()<t.expiresAt)):r(!1)},[e,i.asPath]);let o=(0,iZ.o)(25,"USD");return{showReferralBanner:n,referralSavingsLabel:"USD"!==t?`USD ${o}`:o}})(),{showSrpUpgradeBanner:d,srpSavingsLabel:c,isEligibilityPending:p}=(()=>{let{userState:e}=(0,a.useContext)(t1.q),{currencyCode:t}=(0,a.useContext)(iA.R),{data:i,isPending:n}=(0,iG.X)(),r=!!e?.email&&n,o=!r&&!!i?.some(e=>(0,iY.J)(e)),l=(0,iZ.o)(iY.c,iY.f);return{showSrpUpgradeBanner:o,srpSavingsLabel:t!==iY.f?`${iY.f} ${l}`:l,isEligibilityPending:r}})(),[m,u]=(0,a.useState)(!1),h=(0,iK.g)(),[f,g]=(0,a.useState)(!1),v=(0,iT.f)();(0,a.useEffect)(()=>{let e=document.cookie.includes("hpb_suppress_banner=1"),t=new URLSearchParams(window.location.search).has("hpb");if((e||t)&&g(!0),t&&!e){let e=new Date;e.setDate(e.getDate()+3),document.cookie=`hpb_suppress_banner=1; expires=${e.toUTCString()}; path=/`}u(!0);let i=document.querySelector("body");i&&i.classList.add("ready")},[]);let y=o.asPath.split(/[?#]/)[0],x="/"===y&&"variant_1"===h?iK.h:t,b=i1.includes(y)||i2.some(e=>y.startsWith(e));return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(w,{$omitHydrationErrors:"true"===_.default.env.NEXT_PUBLIC_SUPPRESS_HYDRATION_ERRORS}),(0,i.jsx)(i4,{href:"#main",children:"Skip to main content"}),((e,t)=>{if(!m||iJ.includes(t)||iQ.some(e=>t.startsWith(e))||!o.isReady)return null;if(e)return p?null:d?(0,i.jsx)(tp,{className:"srp-promo-banner",message:`Save up to ${c}/year.`,actionText:"Learn more",href:`${iY.Y}?plan=${iY.K}`,onClick:()=>(0,H.z)("Banner Clicked",{navLink:iY.Y})}):(0,i.jsx)(tp,{message:"Members Only • 25% Off New Products",href:"/new-products",onClick:()=>(0,H.z)("Banner Clicked",{navLink:"/new-products"})});if(!e&&f)return null;if(!e&&l)return(0,i.jsx)(tp,{message:(0,i.jsxs)(i.Fragment,{children:["Save ",s,": Your Referral Code Is Applied"," ",(0,i.jsx)(eL.f,{name:"arrow-right",size:"sm"})]}),href:"/daily-synbiotic",onClick:()=>(0,H.z)("Banner Clicked",{navLink:"/daily-synbiotic"})});if(!e&&"/pdp/new-products"===t)return(0,i.jsx)(tp,{message:"Members Only • 25% Off New Products",href:"/new-products",onClick:()=>(0,H.z)("Banner Clicked",{navLink:"/new-products"})});let a=(0,iP.$)();if(!e&&a&&(0,iP.S)(a,o.asPath))return null;let n=a?.bannerUrl?.split(/[?#]/)[0],r=o.asPath.split(/[?#]/)[0];return!e&&a&&n===r&&(0,iH.c)()?null:!e&&a?(0,i.jsx)(tp,{message:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(eL.f,{name:"discount",size:"sm"}),a.bannerCopy]}),actionText:"Shop Now",href:a.bannerUrl,onClick:()=>(0,H.z)("Banner Clicked",{navLink:a.bannerUrl})}):!e&&v&&("/"!==r||"variant_1"!==h)?(0,i.jsx)(tp,{message:(0,i.jsxs)(i.Fragment,{children:["Free shipping, duties & taxes on your first order"," ",(0,i.jsx)(eL.f,{name:"arrow-right",size:"sm"})]}),href:"/daily-synbiotic",onClick:()=>(0,H.z)("Banner Clicked",{navLink:"/daily-synbiotic"})}):e||"/"!==o.asPath.split(/[?#]/)[0]?e||i0.includes(t)?null:(0,i.jsx)(tp,{message:(0,i.jsxs)(i.Fragment,{children:["25% off: Find the right products for you"," ",(0,i.jsx)(eL.f,{name:"arrow-right",size:"sm"})]}),href:"/find-your-routine",onClick:()=>(0,H.z)("Banner Clicked",{navLink:"/find-your-routine"})}):"variant_1"===h?null:(0,i.jsx)(tp,{message:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(i5,{children:"25% off DS-01®: Find out if it’s right for you"}),(0,i.jsx)(i3,{children:"25% off DS-01®: Take our quiz"})," ",(0,i.jsx)(eL.f,{name:"arrow-right",size:"sm"})]}),href:"/is-ds01-right-for-you",onClick:()=>(0,H.z)("Banner Clicked",{navLink:"/is-ds01-right-for-you"})})})(r,o.pathname),(0,i.jsx)(tu,{children:(0,i.jsx)(iR,{})}),(0,i.jsx)("main",{id:"main",className:"site-content",children:e}),b?null:(0,i.jsx)(L,{children:(0,i.jsx)(eV,{footerDisclaimerConfig:x,backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752265586/library/footer/footer-fpo.jpg"})}),(0,i.jsx)(iX,{})]})};i8.defaultProps={footerDisclaimerConfig:void 0},e.s(["f",0,i8],137864);let i9=({children:e,pageProps:t})=>t?.pageLayout==="blank"?(0,i.jsx)(k,{children:e}):(0,i.jsx)(i8,{footerDisclaimerConfig:t?.footerDisclaimerConfig,children:e});e.s(["f",0,(e,t)=>(0,i.jsx)(i9,{pageProps:t,children:e})],816179)}]);

//# debugId=f0a3495b-4637-a8b5-2f18-68aed67a2261
//# sourceMappingURL=1avqjq1f_avgm.js.map