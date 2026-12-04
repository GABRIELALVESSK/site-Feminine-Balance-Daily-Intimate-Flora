;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="694ca453-5e53-17cb-3f80-1ab734bb51e7")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[605981,859050,e=>{var t=e.i(391398),n=e.i(760814),a=e.i(401856);let i=n.U.div.withConfig({displayName:"styles__Row",componentId:"sc-5454dd65-0"})`
  display: flex;
  flex-direction: column;
  padding: var(--spacing-8, 8px) var(--spacing-16, 16px);
  border-radius: var(--radius-md, 16px);
  opacity: ${({$disabled:e})=>e?"var(--disabled)":"1"};

  &:not(:has(input:disabled)):hover {
    background: var(--state-layer-dark-hovered);
  }
  &:has(input:focus-visible) {
    background: var(--state-layer-dark-focused);
  }
  &:not(:has(input:disabled)):active {
    background: var(--state-layer-dark-pressed);
  }
`,o=n.U.div.withConfig({displayName:"styles__TopRow",componentId:"sc-5454dd65-1"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: ${({$leadingCheckbox:e})=>e?"flex-start":"space-between"};
  gap: var(--spacing-16);
  padding: var(--spacing-4, 4px) 0;
`,r=n.U.div.withConfig({displayName:"styles__TextBlock",componentId:"sc-5454dd65-2"})`
  display: flex;
  flex-direction: column;
`,l=n.U.label.withConfig({displayName:"styles__HeadingLabel",componentId:"sc-5454dd65-3"})``,s=n.U.span.withConfig({displayName:"styles__Heading",componentId:"sc-5454dd65-4"})`
  ${a.w}
`,c=n.U.span.withConfig({displayName:"styles__Subcopy",componentId:"sc-5454dd65-5"})`
  ${a._}
  color: var(--text-secondary);
  padding: var(--spacing-4, 4px) 0;
  ${({$leadingCheckbox:e})=>e?n.m`
          padding-top: 0;
          padding-left: calc(20px + var(--spacing-16));
        `:n.m`
          padding-right: calc(20px + var(--spacing-16));
        `}
`,d=n.U.div.withConfig({displayName:"styles__RadioInputWrapper",componentId:"sc-5454dd65-6"})`
  position: relative;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--fill-primary);
  border: 1px solid ${({$error:e})=>e?"var(--text-error)":"var(--outline-neutral)"};

  &:has(input:checked) {
    border-color: var(--outline-primary);
    ${({$type:e})=>"checkbox"===e?n.m`
            background-color: var(--text-primary);

            &::after {
              content: '';
              display: block;
              width: 5px;
              height: 9px;
              border: 1.5px solid var(--fill-bright);
              border-top: none;
              border-left: none;
              transform: rotate(45deg) translateY(-1px);
            }
          `:n.m`
            &::after {
              content: '';
              display: block;
              width: 12px;
              height: 12px;
              border-radius: 50%;
              background-color: var(--fill-brand);
            }
          `}
  }

  &:has(input:focus-visible) {
    outline: 3px solid var(--focus-color, currentColor);
    outline-offset: var(--focus-offset, 0.3ch);
  }
`,u=n.U.input.withConfig({displayName:"styles__StyledRadioInput",componentId:"sc-5454dd65-7"})`
  appearance: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  cursor: pointer;
  border-radius: 50%;

  &:disabled {
    cursor: not-allowed;
  }
`;e.s(["D",0,s,"h",0,l,"H",0,d,"z",0,i,"Z",0,u,"k",0,c,"Y",0,r,"e",0,o],859050),e.s(["f",0,({value:e="",checked:n,onChange:a,heading:p,secondaryText:f,disabled:h=!1,error:m=!1,id:g,leadingCheckbox:b=!0,type:x="radio"})=>{let y=`radio-${g??e}`,v=(0,t.jsx)(d,{$error:m,$type:x,children:(0,t.jsx)(u,{type:x,value:e,checked:n,onChange:a??(()=>{}),id:y,disabled:h})}),_=p?(0,t.jsx)(l,{htmlFor:y,children:(0,t.jsx)(s,{children:p})}):null;return b?(0,t.jsxs)(i,{$disabled:h,children:[(0,t.jsxs)(o,{$leadingCheckbox:!0,children:[v,_]}),f&&(0,t.jsx)(c,{$leadingCheckbox:!0,children:f})]}):(0,t.jsxs)(i,{$disabled:h,children:[(0,t.jsxs)(o,{$leadingCheckbox:!1,children:[(0,t.jsx)(r,{children:_}),v]}),f&&(0,t.jsx)(c,{$leadingCheckbox:!1,children:f})]})}],605981)},75070,e=>{var t=e.i(391398),n=e.i(80897),a=e.i(760814),i=e.i(148225),o=e.i(341949);let r=a.U.div.withConfig({displayName:"confirmation-modal-styles__ConfirmationModalContainer",componentId:"sc-fc1cfe9a-0"})`
  z-index: 1000;
  position: fixed;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur($blur);
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  animation: fadeIn 0.5s;
`,l=a.U.div.withConfig({displayName:"confirmation-modal-styles__ConfirmationModalWrapper",componentId:"sc-fc1cfe9a-1"})`
  background-color: rgb(255, 255, 255);
  margin: 0;
  max-width: 85%;
  position: absolute;
  top: 50%;
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
  text-align: center;
  padding: 24px;
  animation: popup 0.5s;

  @media ${o.o} {
    max-width: 645px;
    padding: 50px 40px;
  }
`,s=a.U.h1.withConfig({displayName:"confirmation-modal-styles__ModalHeader",componentId:"sc-fc1cfe9a-2"})`
  ${i.xj}
  margin: 0 0 24px;
`,c=a.U.p.withConfig({displayName:"confirmation-modal-styles__ModalSubtext",componentId:"sc-fc1cfe9a-3"})`
  ${i.n7}
  margin: 0 0 36px;
`,d=a.U.div.withConfig({displayName:"confirmation-modal-styles__ButtonWrapper",componentId:"sc-fc1cfe9a-4"})`
  display: flex;
  justify-content: center;
  padding: 0px 20px;
`;var u=e.i(720549),p=e.i(581056);e.s(["f",0,({isActive:e,imageURL:a,imageHeight:i,imageWidth:o,header:f,subtext:h,buttonText:m,onButtonClick:g})=>e&&(0,t.jsx)(r,{children:(0,t.jsxs)(l,{children:[(0,t.jsx)("div",{children:(0,t.jsx)(n.default,{src:a,width:i,height:o,loader:p.default,alt:""})}),(0,t.jsx)(s,{children:f}),h&&(0,t.jsx)(c,{children:h}),(0,t.jsx)(d,{children:(0,t.jsx)(u.f,{onClick:g,children:m})})]})})],75070)},517577,e=>{var t=e.i(391398),n=e.i(760814),a=e.i(148225),i=e.i(816416);let o=n.U.div.withConfig({displayName:"SiteAlert__SiteAlertContainer",componentId:"sc-f12c001e-0"})`
  background: var(--fill-primary);
  ${a.n7}
  padding: 10px;
  margin-top: 20px;
  ${e=>e.theme.height?`height: ${e.theme.height}`:null};

  ::first-letter {
    text-transform: capitalize;
  }
  &.info {
    border-top: 2px solid var(--text-warning);
    color: var(--text-error);
  }
  &.error {
    border-top: 2px solid var(--outline-error);
    color: var(--text-error);
  }
  &.success {
    border-top: 2px solid #19a974;
    color: #19a974;
  }
`;e.s(["f",0,({type:e,msg:n,show:a,id:r})=>a&&(0,t.jsx)(o,{id:r,className:`site-alert ${e||"info"}`,dangerouslySetInnerHTML:(0,i.f)(n)})])},604785,e=>{var t=e.i(391398),n=e.i(760814);let a=n.U.div.withConfig({displayName:"loading-spinner__LoadingSpinnerBackground",componentId:"sc-6d4c24ce-0"})`
  z-index: 1001;
  position: fixed;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur($blur);
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
`,i=n.U.div.withConfig({displayName:"loading-spinner__Spinner",componentId:"sc-6d4c24ce-1"})`
  animation: spin 1s infinite linear;
  border: 0.25rem solid #a3b0a0;
  border-left: 0.25rem solid #1c3a13;
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  position: fixed;
  top: 50%;
  z-index: 10002;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;e.s(["f",0,()=>(0,t.jsx)(a,{children:(0,t.jsx)(i,{})})])},200638,e=>{var t=e.i(191788),n=e.i(855938),a=e.i(833874),i=e.i(596639),o=e.i(565290),r=e.i(36004),l=e.i(908178);let s="Unable to add subscription to cart. Please try again.";e.s(["o",0,s,"s",0,()=>{let{reactivateSubscriptionToCart:e}=(0,t.useContext)(n.$),{refillProducts:c,getProduct:d}=(0,t.useContext)(a.R),{userState:u}=(0,t.useContext)(i.q),{effectiveCountryCode:p}=(0,t.useContext)(l.U),[f,h]=(0,t.useState)(!1),[m,g]=(0,t.useState)(null);return{reactivate:async t=>{if(f)return!0;g(null);let n=(0,o.f)(t.productSku),a=c?.[n];if(!a?.id)return!1;let i=(0,r.k)(t.productSku,p,d(t.productSku).maxReactivationQuantity);if(i<=0)return g(`Error—The maximum quantity allowed is ${i}.`),!1;h(!0);try{let n=await e({subscriptionId:t.id,quantity:t.quantity<i?t.quantity:i,refillVariant:a,buyerEmail:u?.email});return n||g(s),n}finally{h(!1)}},isReactivating:f,error:m}}])},565290,e=>{var t=e.i(312895);t.g.DAILY_SYNBIOTIC_REFILL,t.g.DAILY_SYNBIOTIC_REFILL_2MO,t.g.DAILY_SYNBIOTIC_REFILL_3MO,t.g.DAILY_SYNBIOTIC_REFILL_6MO,t.g.DAILY_MULTIVITAMIN_REFILL,t.g.ENERGY_FOCUS_REFILL,t.g.SLEEP_RESTORE_REFILL,t.g.PDS08_DAILY_KIDS_PROBIOTIC_REFILL,t.g.VAGINAL_SYNBIOTIC_SUSTAIN,e.s(["f",0,e=>(e.includes("-wk")&&(e=e.replace("-wk","-rf")),"vs-rf-3mo"===e)?t.g.VAGINAL_SYNBIOTIC_SUSTAIN:e])},910432,(e,t,n)=>{var a=e.r(317176);function i(){}function o(){}o.resetWarningCache=i,t.exports=function(){function e(e,t,n,i,o,r){if(r!==a){var l=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw l.name="Invariant Violation",l}}function t(){return e}e.isRequired=e;var n={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:o,resetWarningCache:i};return n.PropTypes=n,n}},317176,(e,t,n)=>{t.exports="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"},61572,e=>{var t=e.i(760814),n=e.i(341949),a=e.i(148225);let i=t.Q`
  ${e=>e.$adjustMainPadding&&`
    main {
      padding-top: var(--flag-site-content-padding-top-2) !important;
    }
  `}

  .site-content > .container {
    display: block;
    padding-top: 0;

    .title {
      ${a.xT}
      font-size: var(--font-size-1000);
    }
  }
  .site-header {
    border-bottom: 1px solid var(--outline-neutral);
  }

  .react-datepicker__day--selected {
    border-radius: 0.3rem;
    background-color: var(--fill-brand);
    color: #fff;
  }

  .tab-list {
    position: relative;
    background: var(--fill-primary);
    border-bottom: 1px solid var(--outline-neutral);
    display: flex;
    align-items: center;
    justify-content: flex-start;
    @media ${n.L} {
      justify-content: space-between;
    }
    height: 62px;

    &:after,
    &:before {
      background: var(--fill-primary);
      border-bottom: 1px solid var(--outline-neutral);
      position: absolute;
      height: 100%;
      width: 100%;
      content: '';
    }

    &:after {
      left: 100%;
    }

    &:before {
      right: 100%;
    }
  }
  .tab-list-item {
    a {
      padding: var(--spacing-24) 0;
      padding-right: var(--spacing-48);
      font-weight: 500;
      color: var(--text-primary);
      font-size: var(--font-size-350);
      text-decoration: none;
     @media ${n.L} {
        padding: var(--spacing-24) 0;
        font-size: 13px;
      }
    }
  }

  .tab-list-item:last-child {
    a {
      padding-right: 0;
    }
  }

  .tab-list-active {
    a {
      text-decoration: underline;
    }
  }

  .table {
    flex-direction: column;
    display: flex;
    border: 1px solid var(--outline-neutral);
    margin-top: var(--spacing-24);
    border-bottom: 0;
  }
  .table * {
    font-size: var(--font-size-350);
  }
  .table a {
    font-size: var(--font-size-350);
  }
  .table .th {
    border-right: 1px solid var(--outline-neutral);
    border-bottom: 1px solid var(--outline-neutral);
    padding: var(--spacing-8);
    color: var(--text-primary);
    font-weight: 500;
    &:last-child {
      border-right: 0;
    }
  }
  .table .td {
    border-right: 1px solid var(--outline-neutral);
    border-bottom: 1px solid var(--outline-neutral);
    padding: var(--spacing-48) var(--spacing-24);
    &:last-child {
      border-right: 0;
    }
  }
  .table .row {
    display: flex;
  }
  .visible-large {
   @media ${n.L} {
      display: none;
    }
  }
  .visible-small {
    display: none;
   @media ${n.L} {
      display: block;
      &.table .th,
      &.table .td,
      &.form .th,
      &.form .td {
        width: 100%;
      }
    }
  }

  .form-account-cancel option {
    /* IE10+ */
    @media screen and (-ms-high-contrast: active), (-ms-high-contrast: none) {
      color: $black !important;
    }
    /* IE EDGE */
	    @supports (not (-webkit-hyphens: none)) and (not (-moz-appearance: none)) {
	      color: $black !important;
	    }
	  }

	.bold {
	  font-weight: 1000;
	}

.bottom-spaced {
  margin-bottom: 10px;
}
`;e.s(["default",0,i])},587267,e=>{var t,n=e.i(391398),a=e.i(191788),i=e.i(470071),o=e.i(604785),r=e.i(760814),l=e.i(341949);let s=r.U.div.withConfig({displayName:"free-text-input__InputContainer",componentId:"sc-32334aa5-0"})`
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box;

  &:focus-within {
    border-color: var(--outline-primary);
  }
  textarea::placeholder {
    color: #778971;
  }

  @media ${l.o} {
    max-height: 52px;
  }
`,c=r.U.label.withConfig({displayName:"free-text-input__Label",componentId:"sc-32334aa5-1"})`
  position: absolute;
  top: -10px;
  left: 0; // Align with the parent container
  background: var(--fill-primary);
  padding: 0 5px;
  color: var(--text-primary);
  font-size: 14px;
`,d=r.U.textarea.withConfig({displayName:"free-text-input__StyledTextArea",componentId:"sc-32334aa5-2"})`
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  resize: none;
  background-color: var(--fill-primary) !important;
  color: var(--text-primary);

  font-size: 16px;
  line-height: 1.5;
  border: ${({selected:e})=>e?"1px solid #1c3a13":"1px solid #D2D8D0"};

  // turn scrollbar off
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }

  @media ${l.o} {
    max-height: 52px;
  }
`,u=({title:e="Additional Feedback",cancellationText:t,className:a,setCancellationText:i,showLabel:o=!0,rows:r=8,selected:l=!1,onFocus:u})=>(0,n.jsxs)(s,{children:[o&&(0,n.jsx)(c,{children:e}),(0,n.jsx)(d,{rows:r,onChange:e=>{i(e.target.value)},value:t,placeholder:"Share additional information.",className:a,selected:l,onFocus:u})]});var p=e.i(605981);let f=e=>{let{user:t,cancellationReasons:a,checkedReason:r,setCheckedReason:l,setCancellationText:s,cancellationText:c,handleSkip:d}=e,f=e=>{l(a.find(t=>t.id.toString()===e.toString()))};return a.length?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h2",{className:"cancellationSeeYouGo",children:`${t.firstName}, ${i.default.see_you_go}`}),(0,n.jsx)("div",{className:"cancellationKindlyLetUsKnow",children:(0,n.jsxs)("span",{children:["Please tell us a little more so that we can improve your experience.",(0,n.jsx)("button",{className:"skipCancel",onClick:d,type:"button",children:"Skip to Cancel"})]})}),(0,n.jsx)("div",{className:"cancellationRadioContainer",children:a.filter(e=>!e.is_secondary_reason).map(e=>(0,n.jsxs)("div",{className:Number(r?.id)===Number(e.id)?"radioButtonHighlighted":"radioButton",children:[(0,n.jsxs)("label",{className:"radioLabelContainer",onClick:()=>f(e.id),children:[(0,n.jsx)(p.f,{checked:Number(r?.id)===Number(e.id)}),(0,n.jsx)("div",{className:"cancellationUnclickableText",children:e.reason})]}),"Other"===e.reason&&(0,n.jsx)("div",{className:"textareaContainer",onClick:e=>e.stopPropagation(),children:(0,n.jsx)(u,{setCancellationText:s,cancellationText:c,className:"cancellationTextArea",title:"Share additional information.",rows:1,showLabel:!1,selected:Number(r?.id)===Number(e.id),onFocus:()=>f(e.id)})})]},`reason${e.id}`))})]}):(0,n.jsx)(o.f,{})},h=e=>{let{user:t,secondaryReasons:a,checkedSecondaryReason:o,setCheckedSecondaryReason:r}=e,l=e=>{r(a.find(t=>t.id.toString()===e.toString()))};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h2",{className:"cancellationSeeYouGo",children:`${t.firstName}, ${i.default.see_you_go}`}),(0,n.jsx)("div",{className:"cancellationKindlyLetUsKnow",children:(0,n.jsx)("span",{children:"Please tell us a little more so that we can improve your experience."})}),(0,n.jsx)("div",{className:"cancellationRadioContainer",children:a.map(e=>(0,n.jsx)("div",{className:Number(o?.id)===Number(e.id)?"radioButtonHighlighted":"radioButton",id:e.id,onClick:()=>l(e.id),onKeyDown:()=>l(e.id),children:(0,n.jsxs)("label",{className:"radioLabelContainer",children:[(0,n.jsx)(p.f,{checked:Number(o?.id)===Number(e.id),name:"secondaryReason"}),(0,n.jsx)("div",{className:"cancellationUnclickableText",children:e.reason})]})},`reason${e.id}`))})]})};var m=e.i(964717),g=e.i(816416);let b={success:{backgroundColor:"#F4F6F3",borderColor:"var(--outline-neutral)",textColor:"var(--text-primary)"},error:{backgroundColor:"#FFF6F5",borderColor:"var(--outline-error)",textColor:"var(--text-primary)"},warning:{backgroundColor:"#EBB05714",borderColor:"var(--text-warning)",textColor:"var(--text-primary)"},notice:{backgroundColor:"var(--fill-neutral-light)",borderColor:"var(--outline-neutral)",textColor:"var(--text-primary)"},default:{backgroundColor:"var(--fill-primary)",borderColor:"var(--outline-neutral)",textColor:"var(--text-primary)"}},x=r.U.div.withConfig({displayName:"alert-box__Message",componentId:"sc-544f1fe7-0"})`
  width: 100%;
  max-width: ${e=>e.maxWidth||"100%"};
  height: auto;
  max-height: 104px;
  padding: 16px;
  border-radius: 8px;
  background-color: ${e=>e.theme?.backgroundColor||"var(--fill-primary)"};
  border: 1px solid ${e=>e.theme?.borderColor||"var(--outline-neutral)"};
  color: ${e=>e.theme?.textColor||"var(--text-primary)"};
  display: flex;
  justify-content: space-between;
  align-items: center;
`,y=r.U.button.withConfig({displayName:"alert-box__CloseButton",componentId:"sc-544f1fe7-1"})`
  background: none;
  border: none;
  color: ${e=>e.theme[e.messageType]?.textColor};
  font-size: 1.2rem;
  cursor: pointer;
`,v=r.U.span.withConfig({displayName:"alert-box__MessageText",componentId:"sc-544f1fe7-2"})`
  color: ${e=>e.theme.textColor};

  a {
    color: inherit;
  }
`,_=e=>{let{message:t,messageType:a,closeAction:i,styles:o={},displayCloseButton:l,hasIcon:s,icon:c}=e,{maxWidth:d}=o,u=b[a]||b.default;return(0,n.jsx)(r.J,{theme:u,children:(0,n.jsxs)(x,{maxWidth:d,messageType:a,children:[s?c:null,(0,n.jsx)(v,{messageType:a,dangerouslySetInnerHTML:(0,g.f)(t)}),l?(0,n.jsx)(y,{messageType:a,onClick:()=>i(),children:(0,n.jsx)(m.f,{name:"close",size:"lg"})}):null]})})},w=e=>{let{rescheduleSuccess:t,rescheduleDate:o,activeSubsCount:r}=e,[l,s]=(0,a.useState)("");return((0,a.useEffect)(()=>{if(o){let e=o.toDateString();s(`${e.slice(0,3)}, ${e.slice(3,-5)}, ${e.slice(-4)}`)}},[o]),t)?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h2",{className:"cancellationSeeYouGo",children:"Success! Your next delivery date has been changed."}),(0,n.jsx)("div",{children:(0,n.jsx)("p",{className:"cancellationKindlyLetUsKnow",children:`We've updated your next delivery to ship on ${l}.`})})]}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h2",{className:"cancellationSeeYouGo",children:`${i.default.success_subscription_cancelled}`}),(0,n.jsx)("div",{className:"cancellationKindlyLetUsKnow",children:i.default.cancellation_email_alert}),1===r?(0,n.jsx)(_,{message:i.default.points_expiration,messageType:"notice"}):null]})};var C=e.i(203828),S=e.i(749653),k=e.i(435187);let j=e=>{let{setRescheduleDate:t,isMobile:o}=e,{data:r}=(0,k.X)();if(!r)return null;let l=r.filter(e=>e.id.toString()===C.default.query.subscription_id?.toString())[0],s=l?new Date(l.currentPeriodEndsAt):new Date,[c,d]=(0,a.useState)({delayType:null,currentDate:s,newDate:null});(0,a.useEffect)(()=>{t(c.newDate)},[t,c.newDate]);let u=e=>{let t=new Date(c.currentDate),n=new Date;switch(e){case"twoWeeks":n=new Date(t.setDate(t.getDate()+14));break;case"oneMonth":n=new Date(t.setMonth(t.getMonth()+1));break;case"twoMonths":n=new Date(t.setMonth(t.getMonth()+2));break;default:n=new Date(t)}return n},p=e=>{let{value:t}=e.target;d({...c,delayType:t,newDate:u(t)})},f=new Date(u(c.delayType)).toDateString(),h=`${f.slice(0,3)}, ${f.slice(3,-5)}, ${f.slice(-4)}`;return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h2",{className:"cancellationRescheduleHeader",children:i.default.cancel_blurb_5}),(0,n.jsx)("div",{className:"cancellationRescheduleSubHeader",children:i.default.cancel_blurb_6}),(0,n.jsx)("div",{className:"cancellationChangeDateBody",children:i.default.cancel_blurb_7}),(0,n.jsxs)("div",{className:o?"cancellationDateButtonContainerMobile":"cancellationDateButtonContainer",children:[(0,n.jsx)("button",{className:"button button-outline-accent",value:"oneMonth",type:"button",onClick:p,children:i.default.delay_1}),(0,n.jsx)("button",{className:"button button-outline-accent",value:"twoMonths",type:"button",onClick:p,children:i.default.delay_2}),(0,n.jsx)("button",{className:"button button-outline-accent",value:"custom",type:"button",onClick:p,children:i.default.delay_3})]}),"custom"===c.delayType&&(0,n.jsx)("div",{className:"date cancellationDatePicker",children:(0,n.jsx)(S.f,{onChange:e=>{d({...c,newDate:e})},selected:c.newDate,minDate:s,onFocus:e=>{e.target.readOnly=!0}})}),(0,n.jsx)("div",{className:"cancellationBelowText",dangerouslySetInnerHTML:(0,g.f)(`Your next shipment will be billed on <nobr>${h}</nobr>`)})]})},I=e=>{let{selectedReason:t}=e;return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("h2",{className:"cancellationDiscountHeader",children:t.discount_headline_copy||i.default.discount_blurb_1})," ",(0,n.jsx)("h3",{className:"cancellationDiscountHeader",children:t.discount_copy||i.default.discount_blurb_2}),(0,n.jsx)("div",{className:"cancellationDiscountOfferActual",children:t.discount_description_copy||i.default.discount_blurb_5})]})};var N=e.i(75070),R=e.i(517577),T=e.i(897289),B=e.i(869436),D=e.i(596639),$=e.i(61572);let L=r.Q`
.cancellationMainContainer {
  width: 100%;
  text-align: center;
}
.cancellationProgressBar {
  border: 3px solid var(--fill-brand);
  transition: width 0.75s ease-in-out;
}
.cancellationProgressBarInactive {
  @extend .cancellationProgressBar;
  border: 3px solid #1c3a1333;
}
.cancellationProgressBarContainer {
  display: flex;
  justify-content: flex-start;
  width: 100%;
}
.cancellationMainContent {
  width: 50%;
  min-width: 400px;
  margin: auto;
  margin-top: 20px;
  text-align: left;
  min-height: 600px;
  max-width: 888px;

  @media ${l.o} {
    width: 80%;
  }
}
.cancellationMainContentMobile {
  margin: 20px 30px auto;
  text-align: left;
}
.cancellationButtonContainer,
.cancellationButtonContainerSingle,
.cancellationButtonContainerReschedule,
.cancellationButtonContainerDiscount,
.cancellationButtonContainerMobile {
  margin-top: 30px;
  margin-bottom: 30px;
  display: flex;
  gap: var(--spacing-16);
}
.cancellationButtonContainerSingle {
  justify-content: center;
}
.cancellationButtonContainerMobile {
  flex-direction: column-reverse;
}
.cancellationButtonContainerMobile.intervention {
  flex-direction: column;
}
.cancellationButtonContainerReschedule{
  flex-direction: row-reverse;
  display: flex;
  justify-content: center;

  > .cancellationContinueButton {
    width: 296px !important;
  }
  > .cancellationButton {
    width: 296px !important;
  }
}
.cancellationButtonContainerDiscount {
  display: flex;
  flex-direction: row-reverse;
  justify-content: flex-end;
}
.cancellationDateButtonContainer,
.cancellationDateButtonContainerMobile {
  margin-top: 30px;
  margin-bottom: 30px;
  display: flex;
  justify-content: center;
  gap: var(--spacing-8);
}
.cancellationDateButtonContainerMobile {
  flex-direction: column;
}
.cancellationButton,
.cancellationContinueButton {
  color: var(--text-inverse-primary);
  min-width: 253px;
  padding: 12px;
  border: 1px solid var(--outline-primary);
  font-weight: 500;
  font-size: var(--font-size-400);
  text-align: center;
  cursor: pointer;
}
.btn-green {
  background-color: var(--fill-brand);
  color: white;
}

.btn-transparent {
  background-color: transparent;
  color: var(--text-primary);
}

.cancellationContinueButton {
  cursor: pointer;
  text-align: center;
}
.cancellationSeeYouGo {
  font-weight: 100;
  color: var(--text-primary) !important;
}
.cancellationKindlyLetUsKnow {
  color: var(--text-primary) !important;
  margin-top: 15px;
  margin-bottom: 15px;
  font-weight: 100;

  @media ${l.o} {
    display: flex;
    justify-content: space-between;
  }
}

.cancellationUnclickableText {
  pointer-events: none;
  text-align: left;
  margin-left: var(--spacing-8);
  color: var(--text-primary);
}
.cancellationChangeDateBody {
  font-weight: 200;
  margin: var(--spacing-24) 0;
  text-align: left;
}
.cancellationDiscountBody {
  font-weight: 200;
  margin: var(--spacing-24) 0;
  text-align: left;
}
.cancellationDiscountOfferActual {
  font-weight: 400;
  margin: var(--spacing-24) 0;
  text-align: left;
}
.cancellationDiscountHeader {
  font-weight: 100;
  text-align: left;
  color: var(--text-primary);
}
.cancellationBelowText {
  text-align: center;
}
.cancellationDatePicker {
  width: 200px;
  margin: auto;
  margin-bottom: var(--spacing-24);
  padding-top: -10px;
  z-index: 1000 !important;
  vertical-align: middle;
}
.radioButton,
.radioButtonHighlighted {
  border-top: 1px solid var(--outline-primary);
  border-bottom: 1px solid var(--outline-primary);
  padding: 12px var(--spacing-16);
  margin-top: -1px;
  width: 100%;
  cursor: pointer;
  display: flex;
  flex-direction: column;

  @media ${l.o} {
    padding: var(--spacing-16);
  }
}

.radioButtonHighlighted {
  background: #1c3a1333;
}

.radioLabelContainer {
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  cursor: pointer;
}

.radioLabelContainer input[type='radio'] {
  accent-color: var(--text-primary);
  cursor: pointer;
  margin-right: 0;
  transform: none;
}

.textareaContainer {
  width: 100%;
  padding: var(--spacing-8) 0 0 0;

  @media ${l.o} {
    padding-left: var(--spacing-24);
    padding-top: 12px;
  }
}

.cancellationTextArea {
  width: 100%;
}

.cancellationRescheduleHeader {
  font-weight: 100;
  text-align: left;
  color: var(--text-primary) !important;
}
.cancellationRescheduleSubHeader {
  margin-top: 15px;
  margin-bottom: 15px;
  font-weight: 100;
  text-align: left;
  color: var(--text-primary);
}
.cancellationBulletPoint {
  list-style-type: disc;
}
.cancellationBulletPointContainer {
  margin-top: 40px;
}
.cancellationTextArea {
  background-color: #1c3a1340;
  padding: var(--spacing-16);
  height: 124px;

  @media ${l.o} {
    height: 52px;
  }
}
.skipCancel {
  all: unset;
  color: var(--text-primary);
  &:hover, &:focus {
      color: var(--text-primary);
    }
  text-decoration: underline;
  cursor: pointer;
  font-weight: 400;
  text-align: right;
  margin-left: 4px;
}
`;var E=e.i(200638);let M=e=>e.map(e=>({value:e,sort:Math.random()})).sort((e,t)=>e.sort-t.sort).map(({value:e})=>e),U=(t=()=>{let{userState:e,setUserState:t}=(0,a.useContext)(D.q),[r,l]=(0,a.useState)(!0),{data:s,isPending:c}=(0,k.X)(),{reactivate:d}=(0,E.s)(),u=async()=>{let e=s?.find(e=>String(e.id)===C.default.query.subscription_id);e&&await d(e)||C.default.push(`/account/subscriptions/${C.default.query.subscription_id}/reactivate`)},[p,m]=(0,a.useState)(!1),[g,b]=(0,a.useState)(!1),[x,y]=(0,a.useState)([]),[v,_]=(0,a.useState)(null),[S,U]=(0,a.useState)(null),[A,P]=(0,a.useState)(1),[O,Y]=(0,a.useState)(),[q,F]=(0,a.useState)(!1),[z,H]=(0,a.useState)(""),[K,W]=(0,a.useState)(!1),[G,Q]=(0,a.useState)(""),[V,X]=(0,a.useState)(!1),[J,Z]=(0,a.useState)(!1),[ee,et]=(0,a.useState)(!1),[en,ea]=(0,a.useState)(!1),[ei,eo]=(0,a.useState)(""),er=(e.account?.coupon_redemptions??[]).some(({coupon_code:e})=>e?.coupon_code.includes("canceldiscount")),el=(0,a.useCallback)(()=>{let e=S?.nevermind_action.toLowerCase().trim(),t=v?.nevermind_action.toLowerCase().trim();return e&&"continue"!==e?e:t},[S,v]),es=e=>{let t=e.findIndex(({reason:e})=>"other"===e.trim().toLowerCase());if(t>-1){let n=e.splice(t,1);return[...M(e),...n]}return M(e)},ec=async e=>{try{l(!0);let t=await (0,T.r)(e);if(200===t.status){let e=t.data,n=es(e);n.forEach(e=>{let{secondary_reasons:t}=e;t?.length&&(e.secondary_reasons=es(t.filter(({active:e})=>!0===e)))}),y(n)}}finally{l(!1)}};(0,a.useEffect)(()=>{m(window.innerWidth<480),(!x||0===x.length)&&C.default.isReady&&C.default.query.subscription_id&&ec(C.default.query.subscription_id)},[C.default.query.subscription_id]),(0,a.useEffect)(()=>{2===A&&v&&(!v?.secondary_reasons||v?.secondary_reasons.length===0)&&ep()},[A,v]),(0,a.useEffect)(()=>{let e=el();3===A&&"continue"===e&&ep()},[A,el]),(0,a.useEffect)(()=>{q&&3===A&&P(4)},[q,A]),(0,a.useEffect)(()=>{let e=el();if(3===A&&"discount"===e){let e=s.find(e=>e.id.toString()===C.default.query.subscription_id);if(e){let{couponCode:t,hasAppliedCancellationDiscount:n}=e;(t&&t.length||n||er)&&ep()}}},[A,el,e,C.default.query.subscription_id]),(0,a.useEffect)(()=>{if(!c&&C.default.query.subscription_id){let e=s.find(e=>e.id.toString()===C.default.query.subscription_id);e&&eo(e.planCode)}},[c,C.default.query.subscription_id]);let ed=async()=>{l(!0);let{subscription_id:e}=C.default.query,n=await (0,T.E)(e,v?.id??null,S?.id??null,z),a=v?.id??null,o=v?.reason??"skip",r=S?.id??null,s=v?.secondary_reasons.length?S?.reason??"skip":"";if(200===n.status)Q(""),W(!0),(0,B.z)("Subscription Canceled",{sku:ei,subscriptionId:e,cancellationReasonId:a,cancellationReason:o,secondaryReasonId:r,secondaryReason:s,cancellationText:z});else if(401===n.status)t(null),window.scrollTo(0,0);else{let t=n.data?.code;Q("GATEWAY_CONFLICT_ERROR"===t?i.default.cancellation_payment_processing_error:n.data?.msg??"Something went wrong. Please try again"),(0,B.z)("Subscription Cancel Failed",{sku:ei,subscriptionId:e,status:n.status,code:t,cancellationReasonId:a,cancellationReason:o,secondaryReasonId:r,secondaryReason:s})}return l(!1),200===n.status},eu=async()=>{if(!en){(0,B.t)("Subscription Canceled Skip","Cancellation",{subscriptionId:C.default.query.subscription_id,cancellationReasonId:v?.id,cancellationReason:v?.reason,secondaryReasonId:S?.id,secondaryReason:S?.reason,pageNum:A}),ea(!0);try{await ed()&&(b(!0),P(4))}finally{ea(!1)}}},ep=async()=>{if(!en){(0,B.t)("Subscription Canceled Next","Cancellation",{subscriptionId:C.default.query.subscription_id,cancellationReasonId:v?.id,cancellationReason:v?.reason,secondaryReasonId:S?.id,secondaryReason:S?.reason,pageNum:A}),ea(!0);try{if(!v&&!g||2===A&&v?.secondary_reasons.length&&!S&&!g)return void et(!0);if(et(!1),K){window.location.href="/account/subscriptions";return}if(3===A&&!q&&!await ed())return;A<4&&P(A+1)}finally{ea(!1)}}},ef=async()=>{let t,{subscription_id:n}=C.default.query;if(!v||"discount"!==el())return;let a={subscription_id:n,coupon_code:t=S&&"discount"===S.nevermind_action?S.hidden_coupon:v.hidden_coupon,user_id:e.account?.user_id};try{let e=await (0,T.v)(a);(0,B.z)("Discount Applied",{sku:ei,coupon_id:e.coupon_code_id,coupon_name:t,discount:"percent"===e.coupon_code.type?`${e.coupon_code.value}%`:`$${e.coupon_code.value}`,subscriptionId:n,cancellationReasonId:v?.id,cancellationReason:v?.reason,secondaryReasonId:S?.id,secondaryReason:S?.reason}),X(!0)}catch{Z(!0)}},eh=async()=>{if(!O)return;let e=s.findIndex(e=>e.id.toString()===C.default.query.subscription_id),n=s[e],a=await (0,T.q)({id:n.id,nextBillDate:O,source:"Cancel Flow",primaryReason:v?.reason,secondaryReason:S?.reason});200===a.status?F(!0):401===a.status&&t(null)},em=async()=>{switch((0,B.t)("Subscription Canceled Positive Button","Cancellation",{subscriptionId:C.default.query.subscription_id,cancellationReasonId:v?.id,cancellationReason:v?.reason,secondaryReasonId:S?.id,secondaryReason:S?.reason,pageNum:A}),A){case 3:switch(el()){case"reschedule":return eh();case"discount":return ef();default:return null}case 4:q?C.default.push("/account/subscriptions"):u();break;default:(0,B.z)("Subscription saved",{sku:ei,subscriptionId:C.default.query.subscription_id,cancellationReasonId:v?.id,cancellationReason:v?.reason,secondaryReasonId:S?.id,secondaryReason:S?.reason,cancellationText:z,pageNum:A}),C.default.push("/account/subscriptions")}return null};return!C.default.isReady||r||!e||c?(0,n.jsx)(o.f,{}):(0,n.jsxs)("div",{className:"cancellationMainContainer",children:[(0,n.jsx)($.default,{}),(0,n.jsx)(L,{}),(0,n.jsxs)("div",{className:p?"cancellationMainContentMobile":"cancellationMainContent",children:[(()=>{switch(A){case 1:return(0,n.jsx)(f,{user:e,cancellationReasons:x,checkedReason:v,setCheckedReason:_,setPageNum:P,setIsSkipped:b,cancellationText:z,setCancellationText:H,handleSkip:eu});case 2:{let t=v?.secondary_reasons||[];if(!t.length)return null;return(0,n.jsx)(h,{user:e,secondaryReasons:t,checkedSecondaryReason:S,setCheckedSecondaryReason:U})}case 3:{let t=el();if("reschedule"===t)return(0,n.jsx)(j,{user:e,setRescheduleDate:Y,isMobile:p});if("discount"===t){let{couponCode:e,hasAppliedCancellationDiscount:t}=s.find(e=>e.id.toString()===C.default.query.subscription_id);if(e&&e.length||t||er)return null;return(0,n.jsx)(I,{selectedReason:S||v})}return null}case 4:return(0,n.jsx)(w,{rescheduleDate:O,rescheduleSuccess:q,activeSubsCount:s.filter(e=>"AC"===e.subscriptionState).length});default:return P(1),(0,n.jsx)(f,{user:e,cancellationReasons:x,checkedReason:v,setCheckedReason:_,cancellationText:z,setCancellationText:H,handleSkip:eu})}})(),(0,n.jsx)(R.f,{msg:"Please select an option.",type:"error",show:ee}),(0,n.jsx)(R.f,{msg:G,type:"error",show:!!G}),(0,n.jsxs)("div",{className:(()=>{let e=el();if(p)return 3===A?"cancellationButtonContainerMobile intervention":"cancellationButtonContainerMobile";if(q)return"cancellationButtonContainerSingle";if(e&&3===A)switch(e){case"reschedule":return"cancellationButtonContainerReschedule";case"discount":return"cancellationButtonContainerDiscount"}return"cancellationButtonContainer"})(),children:[(0,n.jsx)("button",{"data-testid":"cancellation-button",className:(()=>{switch(A){case 1:case 2:return"cancellationButton btn-transparent";case 3:return"cancellationButton btn-green";case 4:return K?"cancellationButton btn-transparent":"cancellationButton btn-green";default:return"cancellationButton"}})(),onClick:em,type:"button",children:(()=>{switch(A){case 1:case 2:default:return"Keep Subscription";case 3:switch(el()){case"discount":return"Apply Discount & Keep Subscription";case"reschedule":return"Reschedule My Shipment";default:return"Keep Subscription"}case 4:if(K)return"Reactivate Now";if(q)return"Return to Dashboard";return"Keep Subscription"}})()}),!q&&(0,n.jsx)("div",{className:(()=>{switch(A){case 1:case 2:case 4:return"cancellationContinueButton btn-green";case 3:return"cancellationContinueButton btn-transparent";default:return"cancellationContinueButton"}})(),onClick:ep,onKeyDown:ep,children:(()=>{switch(A){case 1:case 2:default:return"Continue";case 3:switch(el()){case"discount":case"reschedule":return"Continue to Cancel Subscription";default:return"Continue"}case 4:return"Back to Account"}})()})]})]}),(0,n.jsx)(N.f,{isActive:V,imageURL:"https://res.cloudinary.com/dljz0lko8/image/upload/v1658435172/assets/circled-check.svg",imageHeight:100,imageWidth:100,header:"Your discount has been applied!",buttonText:"OK",onButtonClick:()=>{window.location.href="/account/subscriptions"}}),(0,n.jsx)(R.f,{msg:"Something went wrong. Please try again",type:"error",show:J})]})},e=>{let[i,r]=(0,a.useState)(!1),[l,s]=(0,a.useState)(!1),{userState:c,setUserState:d}=(0,a.useContext)(D.q),u=(0,C.useRouter)();return((0,a.useEffect)(()=>{u.isReady&&(async()=>{if(c)r(!0);else if(u.query.tok)try{s(!0);let e=await (0,T.x)(u.query.tok);if(200===e.status){let e=await (0,T.U)();if(200===e.status){d(e.data),r(!0);return}}}catch{}finally{s(!1)}else{let e=encodeURIComponent(window.location.pathname+window.location.search);u.push(`/login?redirect=${e}`)}})()},[u.isReady,c]),l)?(0,n.jsx)(o.f,{}):i&&(0,n.jsx)(t,{...e,user:c})});e.s(["default",0,U],587267)}],948521,(e,t,n)=>{let a="/account/subscriptions/[subscription_id]/cancel";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(587267)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},470071,(e,t,n)=>{t.exports={account:"Settings",amount:"AMOUNT",banner_title:"Enroll in our Sustainable Refill Program",banner_title_ds:"Save up to $90 per year with 3 or 6 month refills.",banner_subtext_ds:"Receive DS-01® refills 3 or 6 months at a time with a <b>Sustainable Refill Program</b>—that's fewer shipments to track, fewer emissions created, and extra savings for you.",drawer_banner_button:"Switch Plans and Save",cancel_blurb_3:"If you can, please provide any additional feedback below, to help us and our collective community to learn, improve, and make a greater impact (optional):",cancel_blurb_4:"We know a lot about our bodies from centuries of research, but we also know that your experience is uniquely yours. In science, we call this N-of-1.",cancel_blurb_5:"It's easy to skip a delivery.",cancel_blurb_6:"We understand—sometimes, your refill comes too soon.",cancel_blurb_7:"Choose to skip a delivery below, or select a new next delivery date. You can reschedule at any time in your account, and you'll get a reminder 3 days before each new shipment so you can make future changes.",discount_blurb_1:"We value your membership in our ecosystem",discount_blurb_2:"We'd like to extend an offer of 20% off your next shipment.",discount_blurb_5:"To apply this discount and continue your subscription, click the button below.",discount_button_1:"Apply Discount & Keep Subscription",reschedule_button_1:"Reschedule My Shipment",delay_1:"Delay One Month",delay_2:"Delay Two Months",delay_3:"Select Next Date",charge:"CHARGE",date:"DATE",have_more:"Have more questions? Visit our <a href='https://help.seed.com'>FAQ</a>.",home:"Home",invalid_phone:"Please enter a valid phone number",invoice:"Invoice",see_you_go:"we don't want to see you go.",need_help:"Need Help?",next_shipment:"NEXT SHIPMENT",next_shipment2:"Next Shipment",no_active_subscriptions:"You do not have any active subscriptions.",no_subscription_title:"You don't have any active subscriptions.",order:"ORDER",order_history:"Order History",page_desc:"My Seed Account",products:"PRODUCTS",quantity:"QUANTITY",subscription:"ACTIVE SUBSCRIPTIONS",refer:"Refer",referral_fraud:"You are unable to participate in the Referral program. If you believe you are seeing this by mistake, please contact care@seed.com",referral_nosub:"After placing your first order, you'll unlock access to Seed's referral program. This is part of InnerCircle, our Loyalty Program open to all Seed members. Questions? Please contact care@seed.com",srp_enroll_cta:"Enroll Now",srp_enroll_cta2:"Save with Sustainable Refills",srp_unenroll_cta:"Unenroll from Savings",subscriptions:"Subscriptions",success_settings:"Success",success_subscription_cancelled:"Your subscription has been canceled.",cancellation_email_alert:"You'll receive an email confirming your cancellation in a few minutes.",cancellation_payment_processing_error:"Your payment is processing. Please try again in a few minutes to cancel future renewals. Your current order cannot be canceled or refunded.",success_subscription_ship_saved:"Success—your subscription details were updated and will take effect on your next billing cycle.",last_thoughts:"Thank you for letting us know.",teaser_message:"Something new is coming soon. Collect points now to save on what's next.",teaser_message_mobile:"Something new is coming soon.",tracking_number:"TRACKING",tracking_unavailable:"_",update_error:"We were unable to update your account information.  Please verify your information and try again.",points_expiration:"Your InnerCircle points will expire in 90 days. Reactivate your subscription within that time to keep your points.",update_payment_contact:"We are making some updates right now. To update your payment method, please contact our Care team."}},272043,(e,t,n)=>{!function(){"use strict";var n={}.hasOwnProperty;function a(){for(var e="",t=0;t<arguments.length;t++){var o=arguments[t];o&&(e=i(e,function(e){if("string"==typeof e||"number"==typeof e)return e;if("object"!=typeof e)return"";if(Array.isArray(e))return a.apply(null,e);if(e.toString!==Object.prototype.toString&&!e.toString.toString().includes("[native code]"))return e.toString();var t="";for(var o in e)n.call(e,o)&&e[o]&&(t=i(t,o));return t}(o)))}return e}function i(e,t){return t?e?e+" "+t:e+t:e}if(t.exports)a.default=a,t.exports=a;else if("function"==typeof define&&"object"==typeof define.amd&&define.amd)void 0!==a&&e.v(a);else window.classNames=a}()},691567,(e,t,n)=>{t.exports=e.r(910432)()}]);

//# debugId=694ca453-5e53-17cb-3f80-1ab734bb51e7
//# sourceMappingURL=0iv7q8citwzac.js.map