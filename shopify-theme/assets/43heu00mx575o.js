;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="f409cdad-aeeb-980c-ba74-ab19e753ae81")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[564908,e=>{var t=e.i(363131),i=e.i(760814),o=e.i(341949),r=e.i(297497);let a=i.Q`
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
`,n=i.U.div.withConfig({displayName:"shared-styles__PageContent",componentId:"sc-9ad2ee20-0"})`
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

  @media ${o.L} {
    padding: 0 20px;
  }
`,l=i.U.h1.withConfig({displayName:"shared-styles__StyledPageHeader",componentId:"sc-9ad2ee20-1"})`
  margin-top: 72px;
  font-family: var(--flag-font-family);
  color: var(--text-inverse-primary);
  font-weight: 350;
  font-size: 48px;
  font-size: 56px;

  @media ${o.L} {
    font-weight: 350;
    font-size: 32px;
    line-height: 40px;
  }
`,s=(0,i.U)(t.U).withConfig({displayName:"shared-styles__StyledText1",componentId:"sc-9ad2ee20-2"})`
  margin-top: 32px;
  padding: 0px;
  color: var(--text-inverse-primary);

  @media ${o.L} {
    text-align: center;
    padding: 0 20px;
  }
`,d=i.U.div.withConfig({displayName:"shared-styles__BackgroundImage",componentId:"sc-9ad2ee20-3"})`
  background-image: url(${"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1717685627/web-onboarding/Desktop/Backgrounds/1x/Textured_Background.png"});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 1000px;
  min-width: min-content;
  overflow: hidden;
  @media ${o.L} {
    background-image: url(${"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1/assets/Seed_textured_background_green_M"});
    width: 100%;
  }
`;e.s(["C",0,d,"g",0,n,"X",0,a,"d",0,l,"M",0,s])},950395,e=>{var t=e.i(391398),i=e.i(191788),o=e.i(760814);let r=()=>(0,t.jsx)("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,t.jsx)("path",{d:"M12 15.375L6 9.37505L7.075 8.30005L12 13.25L16.925 8.32505L18 9.40005L12 15.375Z",fill:"#1C3A13"})}),a=o.q`
  0% { transform: rotate(0deg) }
  100% { transform: rotate(-180deg) }
`,n=o.q`
  0% { transform: rotate(-180deg) }
  100% { transform: rotate(0deg) }
`,l=o.U.div.withConfig({displayName:"CaratContainer__Container",componentId:"sc-af34ddcb-0"})`
  position: relative;
  z-index: ${e=>e.zIndex};
  float: right;
  margin: ${e=>e.margin}px;
  cursor: pointer;
  height: ${e=>e.height}px;
  width: ${e=>e.width}px;
  pointer-events: none;
  animation: ${n} 0.2s linear;

  svg {
    cursor: pointer;
  }

  animation: ${e=>{let t=e.isInitialRender?"0s":"0.2s";return e.isOpen?o.m`
          ${a} 0.2s linear
        `:o.m`
          ${n} ${t} linear
        `}};

  transform: ${e=>e.isOpen?"rotate(-180deg)":"rotate(0deg)"};
`;e.s(["f",0,({isOpen:e,margin:o=12,height:a=24,width:n=24,zIndex:s=100})=>{let[d,p]=(0,i.useState)(!0);return(0,i.useEffect)(()=>{e&&d&&p(!1)},[e]),(0,t.jsx)(l,{isOpen:e,margin:o,height:a,width:n,zIndex:s,isInitialRender:d,children:(0,t.jsx)(r,{})})}],950395)},682237,135336,e=>{var t=e.i(391398),i=e.i(191788),o=e.i(760814),r=e.i(148225);let a=o.U.div.withConfig({displayName:"styles__InputContainer",componentId:"sc-5650025d-0"})`
  position: relative;
  flex: ${e=>e.style?.flex||"1"};
  margin: ${({style:e})=>e?.margin||"0 0 0 0"};
  width: ${e=>e.style?.width||"100%"};

  label {
    ${r.Ex}
    position: absolute;
    top: ${e=>e.isFocused||e.hasValue?"10px":"18px"};
    left: ${e=>e.hasLeftIcon?"32px":"8px"};
    transform: ${e=>e.isFocused||e.hasValue?"translateY(-100%)":"none"};
    transition:
      top 0.3s ease-in-out,
      transform 0.3s ease-in-out,
      font-size 0.3s ease-in-out;
    background-color: ${e=>e.style?.backgroundColor||"var(--fill-bright)"};
    color: ${e=>{let{hasError:t,isFocused:i,hasValue:o,isDisabled:r}=e;return r?"var(--text-disabled)":t?"var(--text-error)":i||o?"var(--text-primary)":"var(--text-secondary)"}};
    padding: 0 5px;
    z-index: 1;
    font-size: ${e=>e.isFocused||e.hasValue?"12px":"16px"};
    pointer-events: ${e=>e.isDisabled?"none":"auto"};
  }

  input {
    -webkit-border-radius: 0;
    position: relative;
    margin-bottom: 4px;
    padding-left: ${e=>e.hasLeftIcon?"32px":"12px"};
    padding-right: ${e=>e.hasRightIcon?"32px":"12px"};
    box-sizing: border-box;
    z-index: 0;
    cursor: ${e=>e.isDisabled?"not-allowed":"text"};
    height: ${e=>e.style?.height||"48px"};
    width: ${e=>e.style?.width||"100%"};
    max-width: ${e=>e.style?.maxWidth||"none"};
    color: ${e=>e.style?.color||"var(--text-primary)"};
    border: 1px solid
      ${e=>e.hasError?"var(--outline-error)":"var(--outline-neutral)"};
    &:focus {
      outline: ${e=>e.hasError?"red solid 1px":`${e.style?.borderColor||"var(--outline-primary)"} solid 1px`};
      border: none;
    }
    disabled,
    &:disabled {
      color: ${e=>e.color||"var(--text-disabled)"};
      cursor: not-allowed;
      background-color: var(--fill-primary);
    }
  }

  .error-message {
    color: var(--text-error);
  }

  .help-text {
    color: var(--text-secondary);
  }
`;e.s(["f",0,a],135336);var n=e.i(363131);let l=o.U.div.withConfig({displayName:"text-input__IconWrapper",componentId:"sc-5c62bd5f-0"})`
  position: absolute;
  border: none;
  background: none;
  top: 50%;
  transform: translateY(-50%);
  ${e=>"left"===e.position?"left: 8px;":"right: 8px;"}

  svg > path {
    fill: ${e=>e.hasError?"red":"var(--text-secondary)"};
  }
  z-index: 1;
`;e.s(["f",0,e=>{let{id:o,children:r,dataTestid:s,name:d,label:p,value:c,type:m,placeholder:h,onChange:u,onFocus:g,onBlur:x,onKeyUp:f,isDisabled:v,hasError:y,errorMessage:w,helpText:b,maxLength:C,style:_,leftIcon:j,rightIcon:S,dataRecurly:$,innerStyle:k}=e,I=(0,i.useRef)(null),[N,z]=(0,i.useState)(!1),[U,L]=(0,i.useState)(!!c);return(0,i.useEffect)(()=>{c&&!U?L(!0):!c&&U&&L(!1)},[c]),(0,t.jsxs)(a,{id:`${o}-container`,isFocused:N,hasValue:U,isDisabled:v,hasError:y,style:_,hasLeftIcon:!!j,hasRightIcon:!!S,children:[p&&(0,t.jsx)("label",{onClick:()=>{z(!0),I.current&&I.current.focus()},htmlFor:d,children:p}),j&&(0,t.jsx)(l,{position:"left",children:j}),(0,t.jsx)("input",{ref:I,type:m,id:o,name:d,"data-testid":s,value:c,onChange:e=>{u&&u(e)},onFocus:e=>{z(!0),g&&g(e)},onBlur:e=>{z(!1),x&&x(e)},onKeyUp:f,placeholder:h,disabled:v,maxLength:C,style:{paddingLeft:j?"32px":"12px",paddingRight:S?"32px":"12px",...k},"data-recurly":$}),S&&(0,t.jsx)(l,{hasError:y,position:"right",children:S}),r,y&&(0,t.jsx)(n.Y,{className:"error-message",children:w}),b&&!y&&(0,t.jsx)(n.Y,{className:"help-text",children:b})]})}],682237)},297497,e=>{var t=e.i(760814),i=e.i(902037),o=e.i(813878),r=e.i(545838),a=e.i(188777);let n=t.m`
  body.ready,
  body.ready html {
    overflow-x: unset;
  }

  img {
    max-width: 100%;
  }
`,l=t.m`
  body {
    opacity: 1 !important;
  }
`,s=t.m`
  .site-content > .container {
    max-width: 100%;
    padding: 0;
  }

  .tableel th {
    font-weight: inherit;
  }
`;e.s(["f",0,({disabled:e=!1,includeLayout:d=!1,includeForms:p=!1,includePdpModule:c=!1})=>t.m`
  ${n}
  ${i.f}
  ${p?a.f:""}
  ${d?r.f:""}
  ${o.f}

  ${!e?l:""}
  ${c?s:""}
`])},484246,e=>{var t=e.i(391398),i=e.i(191788),o=e.i(760814),r=e.i(297497),a=e.i(958678),n=e.i(720549),l=e.i(363131),s=e.i(41158),d=e.i(564908),p=e.i(869436);let c=(0,o.U)(l.Y).withConfig({displayName:"amazon-thank-you-page__StyledText2",componentId:"sc-ae1df7c2-0"})`
  margin-top: 8px;
  color: var(--text-inverse-primary);
`,m=o.U.div.withConfig({displayName:"amazon-thank-you-page__StyledThankYouPage",componentId:"sc-ae1df7c2-1"})`
  button {
    color: var(--text-primary) !important;
    background-color: white;
    margin-top: 32px;
  }
`,h=o.U.div.withConfig({displayName:"amazon-thank-you-page__PromoCodeBox",componentId:"sc-ae1df7c2-2"})`
  border: 1px dashed var(--outline-neutral);
  padding: 0.5rem;
  margin-top: 32px;
  height: 48px;
  align-items: center;

  color: var(--guidance-primary) !important;
`,u=(0,o.U)(n.f).withConfig({displayName:"amazon-thank-you-page__StyledLinkButton",componentId:"sc-ae1df7c2-3"})`
  margin-top: 32px;
  color: var(--text-primary) !important;
  background-color: var(--fill-primary) !important;
`,g=()=>{let e="A20M24Z0214";return(0,t.jsxs)(m,{children:[(0,t.jsx)(d.d,{children:"Thank you"}),(0,t.jsx)(d.M,{children:"Use this code to enjoy 20% off your next order on Amazon."}),(0,t.jsx)(h,{onClick:()=>{navigator.clipboard.writeText(e).then(()=>{console.log("Text copied to clipboard")}).catch(e=>{console.error("Failed to copy text: ",e)})},children:e}),(0,t.jsx)(c,{children:"Copy and paste this code into Amazon checkout."}),(0,t.jsx)(s.default,{prefetch:!1,href:"https://www.amazon.com/stores/page/5820FCF2-1126-43EB-875E-8CF231DA3F6D?maas=maas_ad[…]6FC908EB2E9F33CE4234F16669A7BF_afap_abs&ref_=aa_maas&tag=maas",children:(0,t.jsx)(u,{onClick:()=>{(0,p.t)("Shop Now on Amazon"," Amazon LP",{})},children:"Shop Now on Amazon"})})]})};var x=e.i(682237);let f=o.U.div.withConfig({displayName:"flex-column__FlexColumn",componentId:"sc-49e1656e-0"})`
  display: flex;
  flex-direction: column;
  margin: 0;
  gap: ${({gap:e})=>e||"0px"};
  padding-left: ${({paddingLeft:e})=>e||"0px"};
`;var v=e.i(950395);let y=o.U.div.withConfig({displayName:"SelectDropdown__SeedSelect",componentId:"sc-156359ca-0"})`
  width: ${({width:e})=>e||"100%"};
  padding: 12px 8px 12px 16px;
  height: 48px;
  font-size: 16px;
  border: 1px solid var(--outline-neutral);
  cursor: pointer;
  user-select: none;

  p {
    pointer-events: none;
  }

  color: ${({isPlaceholder:e})=>e?"var(--outline-neutral)":"var(--fill-bright)"};
`,w=o.U.div.withConfig({displayName:"SelectDropdown__SeedOptionContainer",componentId:"sc-156359ca-1"})`
  width: ${({width:e})=>e||"100%"};
  border: 1px solid var(--outline-neutral);
  width: inherit;
  cursor: pointer;
`,b=o.U.div.withConfig({displayName:"SelectDropdown__SeedOption",componentId:"sc-156359ca-2"})`
  z-index: 1;
  position: relative;
  background-color: var(--fill-neutral-light);
  height: 48px;
  padding: 12px 8px 12px 16px;
  user-select: none;
  color: var(--text-inverse-primary);
  &:hover {
    background-color: var(--fill-secondary);
  }

  p {
    pointer-events: none;
  }
`,C=o.U.div.withConfig({displayName:"SelectDropdown__SeedSelectedOption",componentId:"sc-156359ca-3"})`
  z-index: 100;
  position: relative;
  background-color: var(--fill-neutral-light);
  height: 48px;
  padding: 12px 8px 12px 16px;
  user-select: none;
  p {
    pointer-events: none;
  }
`,_=!1,j=({options:e,setterFunction:o,id:r,styles:a,placeholder:n,dataTestId:l})=>{let s="seed-select",[d,p]=(0,i.useState)(!1),c=n?{display:n,value:"",isPlaceholder:!0}:e[0],[m,h]=(0,i.useState)(c),u=(0,i.useRef)(null),g=(0,i.useRef)(null);(0,i.useEffect)(()=>{let e=u.current,t=g.current;e&&t&&(t.style.width=`${e.offsetWidth}px`)},[d]);let x=({target:e})=>{e.id!==(r||s)&&p(!1)},f=t=>{let i=t.target.innerHTML,r=e.find(e=>e.display===i.toString());r&&(o(r),h(r),p(!d))};return(0,i.useEffect)(()=>(_||(_=!0,document.addEventListener("click",x)),()=>{_=!1,document.removeEventListener("click",x)}),[d]),(0,t.jsxs)("div",{"data-testid":l,className:"pointer-events-none",children:[(0,t.jsx)(v.f,{isOpen:d}),(0,t.jsx)(y,{onClick:()=>p(!d),id:r||s,"data-testid":"seed-select",isPlaceholder:m.isPlaceholder,ref:u,width:a?.width,children:m.display}),d&&(0,t.jsx)(w,{className:"pointer-events-none",ref:g,children:e.map(e=>e.value===m.value?(0,t.jsx)(C,{"data-testid":`dropdown-select-${e.value.toString()}`,onClick:f,id:e.value,children:(0,t.jsx)("p",{children:e.display})},e.value):(0,t.jsx)(b,{"data-testid":`dropdown-select-${e.value.toString()}`,onClick:f,id:e.value,children:e.display},e.value))})]})};var S=e.i(68468),$=e.i(728576);let k=(0,o.U)(n.f).withConfig({displayName:"landing-page__StyledButton",componentId:"sc-c998f332-0"})`
  margin-top: 32px;
  color: #1c3a13 !important;
  background-color: var(--fill-primary);

  &:hover {
    color: #1c3a13 !important;
    background-color: var(--fill-primary);
  }
`,I=o.U.div.withConfig({displayName:"landing-page__StyledTerms",componentId:"sc-c998f332-1"})`
  margin-top: 20px;
  p {
    color: var(--text-inverse-primary) !important;
  }
`,N=(0,o.U)(f).withConfig({displayName:"landing-page__ProductSelectionSection",componentId:"sc-c998f332-2"})`
  margin: 32px 0 0 0;
  width: 100%;
  text-align: left;

  svg {
    path {
      fill: var(--fill-primary);
    }
  }

  p {
    margin-bottom: 12px;
    color: var(--text-inverse-primary) !important;
  }

  color: var(--text-inverse-primary) !important;
`,z=o.U.div.withConfig({displayName:"landing-page__StyledEmailBlock",componentId:"sc-c998f332-3"})`
  margin-top: 32px;
  width: 100%;
  text-align: left;

  p {
    margin-bottom: 12px;
    color: var(--text-inverse-primary);
  }

  #user-email-container > p {
    margin: 8px 0 0 0;
  }

  #user-email {
    background-color: transparent;
    border: white solid 1px;
    outline: none;
    color: var(--text-inverse-primary) !important;

    &:focus {
      outline: var(--outline-neutral) solid 1px;
      border: none;
    }

    &::placeholder {
      color: var(--text-secondary) !important;
    }
  }
`,U=(0,o.U)(x.f).withConfig({displayName:"landing-page__StyledEmailInput",componentId:"sc-c998f332-4"})`
  padding: 10px;

  #user-email-label > p {
    margin: 12px 0 0 0;
  }

  .error-message {
    margin: 8px 0 0 0;
  }
`,L=({productOptions:e,setIsEmailSubmitted:o})=>{let[r,a]=(0,i.useState)(""),[n,s]=(0,i.useState)(""),[c,m]=(0,i.useState)(null),h=async()=>{if(!c)return void s("Please select a product");if(!(0,$.f)(r))return void s("Please enter a valid email address");let{hashedEmail:e}=await (0,S.f)({email:r});(0,p.U)(null,{email:r},"Email Submitted",{email:r,hashedEmail:e,source:"/continue",productSelected:c,path:window.location.pathname}),o(!0)};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(d.d,{children:["Get 20% Off Your",(0,t.jsx)("br",{}),"Next Seed Order",(0,t.jsx)("br",{}),"on Amazon"]}),(0,t.jsx)(d.M,{children:"Receive an instant discount code by filling out the form below."}),(0,t.jsxs)(N,{children:[(0,t.jsx)(l.I,{children:"What product did you previously purchase?"}),(0,t.jsx)(j,{placeholder:"Select a Product",options:e,setterFunction:m,id:"product-select",styles:{backgroundColor:"transparent",border:"1px solid var(--outline-primary)"}})]}),(0,t.jsxs)(z,{children:[(0,t.jsx)("label",{htmlFor:"user-email",id:"user-email-label",children:(0,t.jsx)(l.I,{children:"Enter your email"})}),(0,t.jsx)(U,{id:"user-email",type:"email",placeholder:"Email",value:r,onChange:e=>{a(e.target.value)},hasError:!!r,errorMessage:n,"aria-labelledby":"user-email-label"})]}),(0,t.jsx)(k,{id:"submit-email",type:"submit","data-testid":"",onClick:h,children:"Submit"}),(0,t.jsx)(I,{children:(0,t.jsx)(l.Y,{children:"* Terms: By submitting your email, you're agreeing to receive educational and marketing emails from Seed to your email inbox biome. Our offer is for use on Amazon.com, not Seed.com. One discount per household. Our offer is not in any way dependent on feedback that you provide, whether that be positive or negative. Our offer is not in any way intended to be compensation in exchange for leaving a review on Amazon. Leaving a review on Amazon is optional and at your will. Offer only valid for U.S. addresses. View our terms of service and privacy policy."})})]})},E=e=>(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"78",height:"24",viewBox:"0 0 78 24",fill:"none",children:[(0,t.jsx)("g",{"clip-path":"url(#clip0_63_1109)",children:(0,t.jsx)("path",{d:"M49.2598 18.816C48.3599 20.124 47.4721 20.676 46.728 21.0599C45.984 21.4558 45.132 21.6479 44.1242 21.6479C40.8839 21.6479 39.1321 19.272 38.9638 16.032H50.9761C51.0119 15.6361 51.0365 15.2161 51.0365 14.796C51.0365 10.032 48.384 7.1039 43.8364 7.1039C39.2888 7.1039 36.2163 10.6439 36.2163 15.6361C36.2163 20.6282 39.2638 23.9881 44.1001 23.9881C46.8242 23.9881 48.7682 23.1001 51.0723 20.676L49.26 18.816H49.2598ZM43.8001 9.34786C46.5364 9.34786 48.1561 11.136 48.2885 13.9558H39.0722C39.4922 11.0038 41.208 9.34786 43.8001 9.34786ZM32.537 18.816C31.6371 20.124 30.7493 20.676 30.0052 21.0599C29.2611 21.4558 28.4092 21.6479 27.4014 21.6479C24.1611 21.6479 22.4092 19.272 22.241 16.032H34.2533C34.2891 15.6361 34.3137 15.2161 34.3137 14.796C34.3137 10.032 31.6612 7.1039 27.1136 7.1039C22.566 7.1039 19.4935 10.6439 19.4935 15.6361C19.4935 20.6282 22.541 23.9881 27.3773 23.9881C30.1014 23.9881 32.0454 23.1001 34.3495 20.676L32.5372 18.816H32.537ZM27.0773 9.34786C29.8136 9.34786 31.4333 11.136 31.5657 13.9558H22.3493C22.7694 11.0038 24.4852 9.34786 27.0773 9.34786ZM65.7721 0.492077V9.70796C64.6078 7.97996 62.7364 7.13994 60.4318 7.13994C56.3403 7.13994 52.9559 10.548 52.9559 15.5399C52.9559 20.5318 56.2682 23.952 60.3598 23.952C62.8319 23.952 64.7637 22.98 65.9402 21.0241V23.532H68.6881V0.492077H65.7719H65.7721ZM60.78 21.5761C57.96 21.5761 55.8117 19.1761 55.8117 15.5401C55.8117 11.9042 58.0318 9.54019 60.78 9.54019C63.732 9.54019 65.8683 11.8082 65.8683 15.5401C65.8683 19.272 63.732 21.5761 60.78 21.5761ZM10.1998 10.2955C15.1777 11.2184 17.5385 13.5493 17.5385 17.1102C17.5385 19.0551 16.7802 20.7035 15.2305 22.0221C13.6813 23.3406 11.6703 24 9.19798 24C6.72566 24 4.61552 23.3078 3.0002 21.9557C1.38466 20.6043 0.362631 18.9232 0 16.8463L2.66167 15.4118C3.28778 19.3677 5.53885 21.4967 9.19798 21.4967C12.6262 21.4967 14.7692 19.6812 14.7692 17.3076C14.7692 14.7033 12.6946 13.3673 8.57348 12.6092C3.52992 11.7192 1.08789 9.52779 1.08789 6.00017C1.08789 4.25289 1.81362 2.80259 3.26391 1.68165C4.71421 0.560701 6.56042 0 8.80207 0C12.8573 0 15.9562 2.14297 17.1428 5.53862L14.797 6.96115C13.841 4.09291 11.7364 2.45465 8.80207 2.45465C5.86774 2.45465 3.79133 3.72523 3.79133 6.00017C3.79133 8.27511 5.88105 9.50416 10.1996 10.2955M78.0002 3.29581C78.0002 5.11609 76.5246 6.59163 74.7044 6.59163C72.8841 6.59163 71.4088 5.11609 71.4088 3.29581C71.4088 1.47554 72.8841 0 74.7044 0C76.5246 0 78.0002 1.47554 78.0002 3.29581Z",fill:"white"})}),(0,t.jsx)("defs",{children:(0,t.jsx)("clipPath",{id:"clip0_63_1109",children:(0,t.jsx)("rect",{width:"78.0002",height:"24",fill:"white"})})})]});var P=e.i(312895);let O=o.Q`
  ${(0,r.f)({})}
`,D=[{display:"DS-01® Daily Synbiotic",value:P.g.DAILY_SYNBIOTIC},{display:"PDS-01® Pediatric Synbiotic",value:P.g.PDS08_DAILY_KIDS_PROBIOTIC},{display:"VS-01® Vaginal Synbiotic",value:P.g.VAGINAL_SYNBIOTIC},{display:"DS-01® 14 Day Gut Reset",value:"ds-14-day"}],T=o.U.div.withConfig({displayName:"amazon__PageDesign",componentId:"sc-5c20614e-0"})`
  color: var(--text-inverse-primary);
  margin-top: -2px;
`;e.s(["PageDesign",0,T,"__N_SSG",0,!0,"default",0,()=>{let[e,o]=(0,i.useState)(!1);return(0,t.jsxs)(T,{children:[(0,t.jsx)(O,{}),(0,t.jsx)(a.default,{children:(0,t.jsx)("title",{children:"Seed • Amazon"})}),(0,t.jsx)(d.C,{children:(0,t.jsxs)(d.g,{children:[(0,t.jsx)("div",{id:"seed-header-svg",children:(0,t.jsx)(E,{})}),e?(0,t.jsx)(g,{}):(0,t.jsx)(L,{productOptions:D,setIsEmailSubmitted:o})]})})]})}],484246)}],172252,(e,t,i)=>{let o="/amazon";(window.__NEXT_P=window.__NEXT_P||[]).push([o,()=>e.r(484246)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([o])})}]);

//# debugId=f409cdad-aeeb-980c-ba74-ab19e753ae81
//# sourceMappingURL=0fgy1i1mmzq6z.js.map