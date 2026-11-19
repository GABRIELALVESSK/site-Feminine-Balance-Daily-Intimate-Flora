;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="bb029269-289f-dd4b-f1ce-19aaecec15e3")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[605981,859050,e=>{var i=e.i(391398),t=e.i(760814),r=e.i(401856);let n=t.U.div.withConfig({displayName:"styles__Row",componentId:"sc-5454dd65-0"})`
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
`,a=t.U.div.withConfig({displayName:"styles__TopRow",componentId:"sc-5454dd65-1"})`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: ${({$leadingCheckbox:e})=>e?"flex-start":"space-between"};
  gap: var(--spacing-16);
  padding: var(--spacing-4, 4px) 0;
`,o=t.U.div.withConfig({displayName:"styles__TextBlock",componentId:"sc-5454dd65-2"})`
  display: flex;
  flex-direction: column;
`,s=t.U.label.withConfig({displayName:"styles__HeadingLabel",componentId:"sc-5454dd65-3"})``,l=t.U.span.withConfig({displayName:"styles__Heading",componentId:"sc-5454dd65-4"})`
  ${r.w}
`,d=t.U.span.withConfig({displayName:"styles__Subcopy",componentId:"sc-5454dd65-5"})`
  ${r._}
  color: var(--text-secondary);
  padding: var(--spacing-4, 4px) 0;
  ${({$leadingCheckbox:e})=>e?t.m`
          padding-top: 0;
          padding-left: calc(20px + var(--spacing-16));
        `:t.m`
          padding-right: calc(20px + var(--spacing-16));
        `}
`,c=t.U.div.withConfig({displayName:"styles__RadioInputWrapper",componentId:"sc-5454dd65-6"})`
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
    ${({$type:e})=>"checkbox"===e?t.m`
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
          `:t.m`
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
`,p=t.U.input.withConfig({displayName:"styles__StyledRadioInput",componentId:"sc-5454dd65-7"})`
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
`;e.s(["D",0,l,"h",0,s,"H",0,c,"z",0,n,"Z",0,p,"k",0,d,"Y",0,o,"e",0,a],859050),e.s(["f",0,({value:e="",checked:t,onChange:r,heading:m,secondaryText:h,disabled:g=!1,error:u=!1,id:x,leadingCheckbox:f=!0,type:y="radio"})=>{let b=`radio-${x??e}`,v=(0,i.jsx)(c,{$error:u,$type:y,children:(0,i.jsx)(p,{type:y,value:e,checked:t,onChange:r??(()=>{}),id:b,disabled:g})}),w=m?(0,i.jsx)(s,{htmlFor:b,children:(0,i.jsx)(l,{children:m})}):null;return f?(0,i.jsxs)(n,{$disabled:g,children:[(0,i.jsxs)(a,{$leadingCheckbox:!0,children:[v,w]}),h&&(0,i.jsx)(d,{$leadingCheckbox:!0,children:h})]}):(0,i.jsxs)(n,{$disabled:g,children:[(0,i.jsxs)(a,{$leadingCheckbox:!1,children:[(0,i.jsx)(o,{children:w}),v]}),h&&(0,i.jsx)(d,{$leadingCheckbox:!1,children:h})]})}],605981)},847160,478215,46586,920243,465186,e=>{var i=e.i(391398),t=e.i(720549),r=e.i(760814),n=e.i(341949);let a=r.U.div.withConfig({displayName:"Checkbox__CheckboxContainer",componentId:"sc-60ae1cb9-0"})`
  input {
    display: none;
  }
  cursor: pointer;
`,o=r.U.div.withConfig({displayName:"Checkbox__StyledCheckbox",componentId:"sc-60ae1cb9-1"})`
  width: 16px;
  height: 16px;
  border-radius: 0px;
  margin: 2px 0 0;
  background: #ffffff;
  border: 1px solid #1c3a13;
  overflow: auto;
  background-color: ${e=>e.checked?"#FFFFFF":""};

  ${({$error:e})=>e&&`
      @media ${n.v} {
        border-color: var(--text-error);
      }
    `}

  &.email-opt-in {
    margin: 0 8px 0 0;

    @media ${n.o} {
      margin-top: -8px;
    }
    @media (${n.P}) {
      margin-top: 8px;
    }
  }
`,s=r.U.div.withConfig({displayName:"Checkbox__CheckMark",componentId:"sc-60ae1cb9-2"})`
  margin-left: 4px;
  margin-top: 0.5px;
  transform: rotate(45deg);
  height: 10.5px;
  width: 6px;
  border-bottom: 3px solid #1c3a13;
  border-right: 3px solid #1c3a13;
`,l=({onChange:e,checked:t,id:r,className:n,testId:l,error:d})=>(0,i.jsxs)(a,{children:[(0,i.jsx)(o,{className:n||"",$error:!!d,checked:t,children:t&&(0,i.jsx)(s,{})}),(0,i.jsx)("input",{type:"checkbox","data-testid":l,name:r,id:r,onChange:e,checked:t})]});var d=e.i(905729),c=e.i(605981),p=e.i(991687),m=e.i(888542),h=e.i(191788),g=e.i(964717),u=e.i(949694);let x=r.U.div.withConfig({displayName:"counter-styles__CounterWrapper",componentId:"sc-3da3d473-0"})`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 120px;
  cursor: auto;
  margin: 1px 5px;
  color: var(--fill-brand);

  div {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .quantity {
    flex-basis: 20%;
  }

  .plus {
    flex-basis: 40%;
    cursor: pointer;
    justify-content: end;
  }

  .minus {
    flex-basis: 40%;
    cursor: pointer;
    justify-content: start;
  }
`,f=({changeQuantity:e,quantity:t})=>(0,i.jsx)(u.f,{theme:{width:"8rem",padding:"1px 0px 1px 0px",justify:"center"},children:(0,i.jsxs)(x,{children:[(0,i.jsx)("div",{className:"minus","data-role":"more","aria-hidden":"true",onClick:()=>e(!1),onKeyDown:()=>e(!1),children:(0,i.jsx)(g.f,{name:"minus",size:"md"})}),(0,i.jsx)("div",{className:"quantity",children:t}),(0,i.jsx)("div",{className:"plus","data-role":"less","aria-hidden":"true",onClick:()=>e(!0),onKeyDown:()=>e(!0),children:(0,i.jsx)(g.f,{name:"plus",size:"md"})})]})});var y=e.i(855938),b=e.i(517577),v=e.i(329452),w=e.i(869436);let j=r.U.div.withConfig({displayName:"promo-code-form-account__ClearPromoCodeButton",componentId:"sc-a4a9fed-0"})`
  padding-top: 6px;
`,_=e=>{let{promoCode:r,applyPromoCode:n,showPromoCodeBox:a,deletePromoCode:o,promoCodeError:s}=e,[l,d]=(0,h.useState)(r||""),{userCart:c}=(0,h.useContext)(y.$);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(v.f,{className:"promo-code-box",theme:{justify:"space-between"},children:(0,i.jsxs)(u.f,{theme:{padding:"none",alignItems:"center",height:"2.5rem;"},children:[(0,i.jsx)("input",{id:"promo-code-input",type:"text",value:l,onChange:({target:{value:e}})=>{e.length||o(),d(e)},placeholder:"Enter Promo Code"}),(0,i.jsx)(j,{onClick:()=>{d(""),a(),o(),(0,w.z)("Coupon Removed",{cart_id:c.cartId(),code_id:l,code_name:l})},children:(0,i.jsx)(g.f,{name:"close",size:"sm"})}),(0,i.jsx)(t.f,{onClick:()=>{n(l.trim())},disabled:!l,children:"Apply"})]})}),(0,i.jsx)(v.f,{children:(0,i.jsx)("div",{className:"promo-code-error",children:s?.msg?.length?(0,i.jsx)(b.f,{msg:s.msg,type:s.type,show:s.show}):null})})]})};var C=e.i(426134),$=e.i(363131),k=e.i(148225);let I=r.U.div.withConfig({displayName:"order-summary-styles__Container",componentId:"sc-eb805f2b-0"})`
  width: 100%;

  margin: ${e=>e.theme.margin||"0"};
  @media ${n.o} {
    width: 48%;
  }

  .promo-code-box {
    input {
      border: none;
    }

    svg {
      margin-right: 1rem;
    }

    button {
      border: none;
      height: 2.5rem;
    }
  }

  .promo-code-error {
    width: 100%;
  }
`,S=r.U.div.withConfig({displayName:"order-summary-styles__ButtonWrapper",componentId:"sc-eb805f2b-1"})`
  display: flex;
  flex-direction: row-reverse;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;

  Button {
    width: 298px;
    height: 48px;
    @media ${n.g} {
      width: 100%;
    }
  }
`;r.U.div.withConfig({displayName:"order-summary-styles__PromoCodeDiv",componentId:"sc-eb805f2b-2"})`
  background: #e9f0ca;
  border-radius: 24px;
`;let U=r.U.p.withConfig({displayName:"order-summary-styles__TotalTextWrapper",componentId:"sc-eb805f2b-3"})`
  ${k.mJ}

  @media ${n.I} {
    ${k.bg}
  }
`,N=r.U.div.withConfig({displayName:"order-summary-styles__RadioButtonsWrapper",componentId:"sc-eb805f2b-4"})`
  min-width: 343px;
`,L=r.U.label.withConfig({displayName:"order-summary-styles__LabelWrapper",componentId:"sc-eb805f2b-5"})`
  display: flex;
  gap: 0.75rem;

  .consent-label {
    cursor: pointer;
  }
`;e.s(["P",0,S,"t",0,I,"I",0,L,"u",0,N,"U",0,U],478215);var P=e.i(816416),T=e.i(115669);e.s(["f",0,e=>{let{selectedPlanPreviewInfo:r,confirmEnrollment:n,isDomestic:a,selectedPlanPageData:o,buttons:s,selectedButton:g,onChange:u,canChooseShippingDate:x,changeQuantity:y,promoCode:w,applyNewPromoCode:j,deletePromoCode:k,subscriptionQuantity:R,promoCodeError:D,submissionError:E,isSrpPlan:F=!1}=e,{creditApplied:M=0,discount:A,discount_percentage:z,unitAmount:O,orderTotal:B,tax:Y,shippingCost:W=0,currency:q}=r,H=q||"USD",[K,Z]=(0,h.useState)(!1),[V,G]=(0,h.useState)(!!w),J="";window.location.href.includes("srp")&&(J=m.default.confirm_enrollment_cta),window.location.href.includes("reactivate")&&(J=p.default.submission_cta);let Q="";return window.location.href.includes("srp")&&(Q=m.default.terms),window.location.href.includes("reactivate")&&(Q=p.default.terms),(0,i.jsxs)(I,{children:[(0,i.jsx)(v.f,{children:(0,i.jsx)($.I,{children:m.default.order_summary})}),(0,i.jsx)(v.f,{children:(0,i.jsx)($.U,{children:m.default.please_review})}),(0,i.jsx)(C.f,{}),(0,i.jsxs)(v.f,{theme:{justify:"space-between"},children:[(0,i.jsxs)($.v,{children:[o.description," ",R?`x ${R}`:null]}),(0,i.jsx)($.v,{children:(0,T.i)(O*R,H)})]}),window.location.pathname.includes("reactivate")||window.location.pathname.includes("srp")?(0,i.jsx)(v.f,{children:(0,i.jsx)(f,{quantity:R,changeQuantity:y})}):null,x?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(C.f,{theme:{margin:"1.5rem 0rem .9rem 0rem"}}),(0,i.jsx)(v.f,{children:(0,i.jsx)($.I,{children:m.default.receive_order})})]}):null,(0,i.jsx)(v.f,{children:(0,i.jsx)(N,{children:(s??[]).map(e=>(0,i.jsx)(c.f,{value:e.value,checked:g===e.value,onChange:u,heading:e.heading,secondaryText:e.secondaryText},e.value))})}),(0,i.jsx)(C.f,{theme:{margin:".9rem 0rem 1.5rem 0rem"}}),!V&&window.location.pathname.includes("reactivate")&&!F?(0,i.jsx)(v.f,{children:(0,i.jsx)("u",{onClick:()=>G(!0),onKeyDown:()=>G(!0),children:(0,i.jsx)($.v,{children:m.default.have_promo_code})})}):null,V&&window.location.pathname.includes("reactivate")&&!F?(0,i.jsx)(_,{showPromoCodeBox:()=>G(!1),applyPromoCode:j,promoCode:w,deletePromoCode:k,promoCodeError:D}):null,(0,i.jsxs)(v.f,{theme:{justify:"space-between"},children:[(0,i.jsx)($.v,{children:a?"Shipping":"International Shipping + Duties"}),(0,i.jsx)($.v,{"data-testid":"srp-order-summary-shipping",children:a?"Free":(0,T.i)(W,H)})]}),z?(0,i.jsx)(i.Fragment,{children:(0,i.jsxs)(v.f,{theme:{justify:"space-between"},children:[(0,i.jsx)($.v,{id:"subscription-discount",children:"Discount"}),(0,i.jsxs)($.v,{children:["-",(0,T.i)(A,H)]})]})}):null,M?(0,i.jsx)(v.f,{theme:{justify:"space-between"},children:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)($.v,{children:"Credit"}),(0,i.jsxs)($.v,{children:["-",(0,T.i)(M,H)]})]})}):null,z||M?(0,i.jsx)(v.f,{children:(0,i.jsx)(d.f,{text:`Your discount of ${(0,T.i)(A+M,H)} off has been automatically\xa0applied.`,theme:{display:"block",padding:"6px 8px;",margin:"0 0;",width:"100%"}})}):null,(0,i.jsx)(v.f,{theme:{justify:"space-between"},children:a?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)($.v,{children:"Taxes"}),(0,i.jsx)($.v,{children:(0,T.i)(Y,H)})]}):null}),(0,i.jsx)(C.f,{theme:{margin:"1.5rem 0 .5rem 0"}}),(0,i.jsxs)(v.f,{theme:{justify:"space-between",align:"center",margin:"0 0 -12px 0"},children:[(0,i.jsx)(U,{children:"Total"}),(0,i.jsx)($.z,{id:"order-total",children:(0,T.i)(B,H)})]}),"srpNow"===g?(0,i.jsx)(v.f,{children:(0,i.jsx)($.Y,{children:m.default.will_be_billed_immediately})}):null,(0,i.jsx)(C.f,{}),(0,i.jsx)(v.f,{children:(0,i.jsxs)(L,{children:[(0,i.jsx)(l,{id:"consent",testId:"consent-checkbox",checked:K,onChange:()=>{Z(!K)}}),(0,i.jsx)("span",{className:"consent-label",dangerouslySetInnerHTML:(0,P.f)(Q)})]})}),(0,i.jsx)(S,{children:(0,i.jsx)(t.f,{disabled:!K,onClick:n,children:J})}),E?(0,i.jsx)(b.f,{msg:E.msg,type:E.type,show:E.show}):null]})}],847160);let R=r.U.div.withConfig({displayName:"tile-card-styles__TileCardWrapper",componentId:"sc-d1a83ae0-0"})`
  cursor: pointer;
  border: 1px solid rgba(28, 58, 19, 0.2);
  display: flex;
  justify-content: space-between;
  padding: 8px;
  max-height: 82px;
  margin-bottom: 16px;
  align-items: center;

  @media ${n.g} {
    padding: 20px 16px 20px 16px;
  }

  @media ${n.I} {
    padding: 20px 16px 20px 16px;
  }

  @media ${n.o} {
    padding: 24px;
    max-height: 112px;
  }

  &.active {
    background-color: var(--fill-brand);

    p,
    span {
      color: var(--text-inverse-primary);
    }
  }
`,D=r.U.div.withConfig({displayName:"tile-card-styles__ProductPriceWrapper",componentId:"sc-d1a83ae0-1"})`
  display: flex;
  justify-content: end;
`,E=r.U.p.withConfig({displayName:"tile-card-styles__ProductTitle",componentId:"sc-d1a83ae0-2"})`
  margin: 0;
  ${k.n7}
  @media ${n.o} {
    ${k.k7}
  }
`,F=r.U.p.withConfig({displayName:"tile-card-styles__OriginalPrice",componentId:"sc-d1a83ae0-3"})`
  text-decoration-line: line-through;
  color: var(--text-secondary) !important;
  margin: 0 8px 0 0;
  ${k.n7}
  text-decoration-thickness: 2px;

  /* A selected card fills with --fill-brand, the same green --text-secondary is 70%
     of, so the struck price needs the inverse token to stay legible. */
  .active & {
    color: var(--text-inverse-secondary) !important;
  }

  @media ${n.o} {
    ${k.k7}
  }
`,M=r.U.p.withConfig({displayName:"tile-card-styles__CurrentPrice",componentId:"sc-d1a83ae0-4"})`
  ${k.n7}
  margin: 0;
  span {
    ${k.Ex}
  }

  @media ${n.o} {
    ${k.k7}
  }
`,A=r.U.p.withConfig({displayName:"tile-card-styles__BillingDetail",componentId:"sc-d1a83ae0-5"})`
  ${k.Ex}
  text-align: end;
  margin: 12px 0 0;

  @media ${n.o} {
    margin: 8px 0 0;
  }
`;var z=e.i(312895);let O=e=>{let{product:t,active:r,isDomestic:n,pricing:a,onClick:o}=e,s=e=>(0,T.o)(e,a.currencyCode),l=n?t.domesticAttributes:t.internationalAttributes,c=a.discountAmount>0;return(0,i.jsxs)(R,{className:r?"active":"",onClick:e=>o(e,t),children:[(0,i.jsxs)("div",{children:[(0,i.jsx)(E,{children:(({productSku:e,name:i})=>{switch(e){case z.g.DAILY_SYNBIOTIC_REFILL:return"Monthly";case z.g.DAILY_SYNBIOTIC_REFILL_3MO:case z.g.ENERGY_FOCUS_REFILL_3MO:case z.g.DAILY_MULTIVITAMIN_REFILL_3MO:case z.g.SLEEP_RESTORE_REFILL_3MO:return"3 Months";case z.g.DAILY_SYNBIOTIC_REFILL_6MO:return"6 Months";case z.g.DAILY_SYNBIOTIC_REFILL_12MO:return"12 Months";default:return i}})(t)}),c?(0,i.jsx)(d.f,{text:"fixed"===l.autoCouponType?`Save ${s(a.discountAmount)}`:`Save ${a.discountPercent}%`,theme:{padding:"2px 8px",margin:"8px 0 0;"}}):null]}),(0,i.jsxs)("div",{children:[(0,i.jsxs)(D,{children:[c?(0,i.jsx)(F,{children:s(a.monthlyUnitPrice)}):null,(0,i.jsxs)(M,{children:[s(a.monthlyDiscountUnitPrice),(0,i.jsx)("span",{children:" / month"})]})]}),(0,i.jsx)(A,{children:`${s(a.discountUnitPrice)} billed every ${l.billingPeriodLength} days.`})]})]})};var B=e.i(690622);let Y=r.U.div.withConfig({displayName:"srp-product-plan-styles__SrpProductPlanWrapper",componentId:"sc-aa4ea896-0"})`
  width: 100%;
  margin-bottom: 40px;

  @media ${n.o} {
    width: 48%;
  }
`,W=r.U.div.withConfig({displayName:"srp-product-plan-styles__SrpProductsWrapper",componentId:"sc-aa4ea896-1"})`
  display: flex;
  flex-direction: column;
  margin-top: 24px;
`;e.s(["I",0,Y,"r",0,W],46586),e.s(["f",0,e=>{let{isDomestic:t,products:r,previews:n,onClick:a,selectedPlanCode:o}=e,s=t?m.default.receive_fewer.US:m.default.receive_fewer.international,l=o.includes("vs")?m.default.vs01_recommendation:s.srp,d=r.map(e=>{let i=t?e.domesticAttributes:e.internationalAttributes;return{product:e,pricing:(0,B.C)(n?.find(i=>i.plan?.code===e.code),i)}});return(0,i.jsxs)(i.Fragment,{children:[r.length>1?(0,i.jsx)(v.f,{children:(0,i.jsx)($.I,{children:m.default.select_plan})}):null,(o.includes("vs")||o.includes("syn"))&&(0,i.jsx)(v.f,{children:(0,i.jsx)($.U,{children:l})}),(0,i.jsx)(W,{children:d.map(({product:e,pricing:r})=>(0,i.jsx)(O,{product:e,active:o===e.code,isDomestic:t,pricing:r,onClick:()=>a(e.code)},e.id))})]})}],920243);let q=r.U.h1.withConfig({displayName:"page-styles__PageHeader",componentId:"sc-8ac76464-0"})`
  ${k.xj}
  margin-bottom: 3rem;
  margin-top: 32px;

  @media ${n.o} {
    ${k.Vq}
    margin-bottom: 4rem;
    margin-top: 64px;
  }
`;e.s(["f",0,q],465186)},949694,e=>{var i=e.i(760814);let t=i.U.div.withConfig({displayName:"Frame",componentId:"sc-7b34978f-0"})`
  display: flex;
  gap: ${({theme:e})=>e.gap||"0px"};
  flex-direction: ${e=>e.theme.flexDirection||"row"};
  width: ${e=>e.theme.width||"100%"};
  ${e=>e.theme.height&&`height: ${e.theme.height}`};
  font-size: 14px;
  background-color: ${e=>e.theme.backgroundColor||"white"};
  color: var(--text-primary);
  font-weight: 500;
  cursor: pointer;
  border-radius: ${({theme:{borderRadius:e}})=>e||null};
  border-top: 1px solid var(--outline-neutral);
  border-left: ${e=>e.noSides?"none":"1px solid var(--outline-neutral)"};
  border-right: ${e=>e.noSides?"none":"1px solid var(--outline-neutral)"};
  border-bottom: ${e=>e.list&&!e.last?"none":"1px solid var(--outline-neutral)"};
  ${({theme:{border:e}})=>`border: ${e}`||"1px solid #e5e5e5"};
  padding: ${e=>e.theme.padding||"20px"};
  justify-content: ${e=>e.theme.justify||"flex-start"};
  align-items: ${e=>e.theme.alignItems||"center"};
  margin-top: ${e=>e.theme.first?"2rem":"0px"};
  ${e=>e.theme.last?"margin-top: -1px":null};

  margin-bottom: ${e=>e.theme.first?"-1px":null};
  ${e=>e.theme.first?"margin-bottom: -1px":null};

  ${({theme:{margin:e}})=>e?`margin: ${e}`:null};
  .icon {
    font-style: normal;
    font-weight: normal;
    font-feature-settings: normal;
    font-variant: normal;
    text-transform: none;
    line-height: 1;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    margin: 0 10px 0 0;
    color: var(--text-primary);
  }
`;e.s(["f",0,t])},426134,e=>{var i=e.i(760814);let t=i.U.hr.withConfig({displayName:"",componentId:"sc-b53a925b-0"})`
  margin: ${e=>e.theme.margin||"1.5rem 0rem"};
  border: none;
  height: ${e=>e.theme.height||"1px"};
  background-color: ${e=>e.theme.color||"var(--fill-neutral-light)"};
`;e.s(["f",0,t])},517577,e=>{var i=e.i(391398),t=e.i(760814),r=e.i(148225),n=e.i(816416);let a=t.U.div.withConfig({displayName:"SiteAlert__SiteAlertContainer",componentId:"sc-f12c001e-0"})`
  background: var(--fill-primary);
  ${r.n7}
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
`;e.s(["f",0,({type:e,msg:t,show:r,id:o})=>r&&(0,i.jsx)(a,{id:o,className:`site-alert ${e||"info"}`,dangerouslySetInnerHTML:(0,n.f)(t)})])},216154,e=>{var i=e.i(391398);e.s(["f",0,()=>(0,i.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,i.jsx)("mask",{id:"mask0_1030_29614",style:{maskType:"alpha"},maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"16",height:"16",children:(0,i.jsx)("rect",{width:"16",height:"16",fill:"#D9D9D9"})}),(0,i.jsx)("g",{mask:"url(#mask0_1030_29614)",children:(0,i.jsx)("path",{d:"M9.03847 13.8051C8.91037 13.9325 8.75163 13.9962 8.56225 13.9962C8.37288 13.9962 8.21453 13.9325 8.08718 13.8051L2.22052 7.93847C2.14957 7.86752 2.09508 7.78963 2.05705 7.7048C2.01902 7.61997 2 7.52948 2 7.43333V2.66667C2 2.48803 2.06645 2.33226 2.19935 2.19935C2.33226 2.06645 2.48803 2 2.66667 2H7.43333C7.51966 2 7.6055 2.01759 7.69087 2.05277C7.77623 2.08796 7.85022 2.13532 7.91282 2.19487L13.7795 8.06538C13.9154 8.20128 13.9855 8.3656 13.9898 8.55833C13.994 8.75107 13.9325 8.91111 13.8051 9.03847L9.03847 13.8051ZM8.55708 13.3333L13.3295 8.56667L7.43907 2.66667H2.66667V7.43333L8.55708 13.3333ZM4.33183 5C4.5166 5 4.67415 4.93533 4.80448 4.806C4.93483 4.67666 5 4.51961 5 4.33485C5 4.15007 4.93533 3.99252 4.806 3.86218C4.67667 3.73184 4.51961 3.66667 4.33483 3.66667C4.15007 3.66667 3.99252 3.73133 3.86218 3.86067C3.73184 3.99001 3.66667 4.14706 3.66667 4.33182C3.66667 4.51659 3.73133 4.67415 3.86067 4.80448C3.99 4.93483 4.14706 5 4.33183 5Z",fill:"#778971"})})]})])},905729,e=>{var i=e.i(391398),t=e.i(760814),r=e.i(148225),n=e.i(341949),a=e.i(216154),o=e.i(326957);let s=t.U.div.withConfig({displayName:"PromoCode__PromoCodeWrapper",componentId:"sc-2ec94c17-0"})`
  background-color: ${e=>e.theme.color||"var(--guidance-secondary)"};
  border-radius: 24px;
  display: ${e=>e.theme.display||"flex"};
  margin: ${e=>e.theme.margin||"0"};
  width: ${e=>e.theme.width||"fit-content"};
  padding: ${e=>e.theme.padding};
  text-align: center;
  height: ${e=>e.theme.height||"auto"};
  max-width: ${e=>e.theme.maxWidth||"auto"};

  align-items: center;
  justify-content: center;

  svg {
    margin: auto 4px auto 0;
  }

  p {
    ${r.Ex}
    color: var(--text-primary) !important;
    margin: auto 0;
  }

  &.credit-pill {
    p {
      ${r.n7}
    }
  }

  @media ${n.o} {
    width: ${e=>e.theme.width||"fit-content"};

    &.credit-pill {
      padding: var(--spacing-8) var(--spacing-40);
    }
  }
`;e.s(["f",0,({theme:e,text:t,showCouponIcon:r=!1,showCheckMark:n=!1,className:l=""})=>{let{padding:d,margin:c,height:p,maxWidth:m,width:h,display:g,color:u}=e;return(0,i.jsxs)(s,{theme:{padding:d,margin:c,height:p,maxWidth:m,width:h,display:g,color:u},className:l,children:[r&&(0,i.jsx)(a.f,{}),n&&o.f,(0,i.jsx)("p",{children:t})]})}])},604785,e=>{var i=e.i(391398),t=e.i(760814);let r=t.U.div.withConfig({displayName:"loading-spinner__LoadingSpinnerBackground",componentId:"sc-6d4c24ce-0"})`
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
`,n=t.U.div.withConfig({displayName:"loading-spinner__Spinner",componentId:"sc-6d4c24ce-1"})`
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
`;e.s(["f",0,()=>(0,i.jsx)(r,{children:(0,i.jsx)(n,{})})])},295378,e=>{var i=e.i(760814);let t=i.q`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,r=i.U.div.withConfig({displayName:"spinner__SiteSpinner",componentId:"sc-a620cbf1-0"})`
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  animation: ${t} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,r])},125296,e=>{var i=e.i(391398),t=e.i(191788),r=e.i(203828),n=e.i(596639),a=e.i(295378);e.s(["f",0,function(e,{loading:o}={}){return s=>{let{userState:l,isLoadingUser:d}=(0,t.useContext)(n.q),c=!!l?.email;return((0,t.useEffect)(()=>{if(!d&&!c){let e=encodeURIComponent(window.location.pathname+window.location.search+window.location.hash);r.default.push(`/login?redirect=${e}`)}},[d,c]),d||!c)?o?(0,i.jsx)(i.Fragment,{children:o}):(0,i.jsx)("div",{className:"container",style:{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,i.jsx)(a.f,{})}):(0,i.jsx)(e,{...s,user:l})}}])},326957,e=>{var i=e.i(391398);let t=(0,i.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"10",viewBox:"0 0 11 10",fill:"inherit",children:[(0,i.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M1.58301 5.00016C1.58301 3.11319 3.1127 1.5835 4.99967 1.5835C5.68471 1.5835 6.32265 1.5835 6.85742 2.13221L7.93451 1.05512C7.11539 0.444762 6.09972 0.0834961 4.99967 0.0834961C2.28427 0.0834961 0.0830078 2.28476 0.0830078 5.00016C0.0830078 7.71556 2.28427 9.91683 4.99967 9.91683C7.71507 9.91683 9.91634 7.71556 9.91634 5.00016C9.91634 4.49071 9.83886 3.99936 9.69503 3.53724L8.4117 4.82057C8.41478 4.88004 8.41634 4.93992 8.41634 5.00016C8.41634 6.88714 6.88665 8.41683 4.99967 8.41683C3.1127 8.41683 1.58301 6.88714 1.58301 5.00016Z",fill:"inherit"}),(0,i.jsx)("path",{d:"M3.05566 4.16645L5.00011 6.11089L9.72233 1.38867",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]});e.s(["f",0,t])},216586,e=>{e.s(["f",0,(e,i=!1)=>{i||window.scrollTo(0,0);let t=document.querySelector("header"),r=t&&t.querySelector(".item.active");t&&t.classList.remove("active"),r&&r.classList.remove("active");let n=document.querySelector("html"),a=n&&[...n.classList];if(a&&a.length){let e=a.find(e=>e.includes("page"));n.classList.remove(e)}n.removeAttribute("page-type"),e.page_type&&n.setAttribute("page-type",e.page_type),e.page_class&&n.classList.add(...e.page_class.split(" "));let o=new CustomEvent("drawer_close");window.dispatchEvent(o)}])},61572,e=>{var i=e.i(760814),t=e.i(341949),r=e.i(148225);let n=i.Q`
  ${e=>e.$adjustMainPadding&&`
    main {
      padding-top: var(--flag-site-content-padding-top-2) !important;
    }
  `}

  .site-content > .container {
    display: block;
    padding-top: 0;

    .title {
      ${r.xT}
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
    @media ${t.L} {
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
     @media ${t.L} {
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
   @media ${t.L} {
      display: none;
    }
  }
  .visible-small {
    display: none;
   @media ${t.L} {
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
`;e.s(["default",0,n])}],888542,(e,i,t)=>{i.exports={page_name:"SRP",page_title:"Sustainable Refill Program",page_desc:"Enroll in our Sustainable Refill Program",will_be_billed_immediately:"You will be charged today. Please allow 24 hours for your order to ship.",confirm_enrollment_cta:"Confirm Enrollment",select_plan:"SELECT YOUR PLAN",receive_fewer:{US:{DS:"Receive fewer shipments and save on your DS-01® refills. Cancel any time.",PDS:"Receive fewer shipments and save on your PDS-08® refills. Cancel any time.",srp:"Receive fewer shipments with 3 month or 6 month plans. Cancel any time."},international:{DS:"Free shipping, fewer shipments, and save on your DS-01® refills. Cancel any time.",PDS:"Free shipping, fewer shipments, and save on your PDS-08® refills. Cancel any time.",srp:"Receive fewer shipments with 3 month or 6 month plans. Cancel any time."}},vs01_recommendation:"Receive fewer shipments and extra savings. Cancel any time.",order_summary:"ORDER SUMMARY",have_promo_code:"Have a promo code?",please_review:"Please review your order and confirm enrollment.",terms:"I understand that I'm agreeing to these <a href='/subscription-terms' target='_blank'>Subscription Terms</a>. The subscription will renew at the price and frequency listed until it ends or is canceled. By clicking “Complete Order” and submitting this order, I agree to Seed’s <a href='/terms-conditions' target='_blank'>Terms of Use</a> and <a href='/privacy-policy' target='_blank'>Privacy Policy</a>.",receive_order:"When would you like to receive your order?",srp_enrollment_error:"Apologies—there was an error processing your enrollment. Try again or reach out to care@seed.com for assistance."}},991687,(e,i,t)=>{i.exports={confirm_info_message:"Confirm your shipping and billing information.",submission_cta:"Reactivate My Subscription",terms:"I understand that I'm agreeing to these <a href='/subscription-terms' target='_blank'>Subscription Terms</a>. The subscription will renew at the price and frequency listed until it ends or is canceled. By clicking “Reactivate My Subscription” and submitting this order, I agree to Seed’s <a href='/terms-conditions' target='_blank'>Terms of Use</a> and <a href='/privacy-policy' target='_blank'>Privacy Policy</a>.",new_address_cta:"Ship To This Address",refill_only_copy:"*Please note—you will be receiving a product refill to reactivate. Just in case you didn’t keep your recyclable green jar, simply email <a href='mailto:care@seed.com'>care@seed.com</a>."}}]);

//# debugId=bb029269-289f-dd4b-f1ce-19aaecec15e3
//# sourceMappingURL=3ff_5e0nhv0pq.js.map