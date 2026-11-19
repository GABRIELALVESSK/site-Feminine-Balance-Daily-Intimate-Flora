;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="ce8e86f9-cd78-9892-c843-9aadcdfa2b91")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[282295,e=>{var t=e.i(893930),r=e.i(501257);async function i(){return await (await (0,r.j)("/api/external/invoice/")).json()}e.s(["f",0,()=>(0,t.f)({queryKey:["invoices"],queryFn:async()=>(()=>{let e=localStorage.getItem("userState");if(!e)return!1;try{let t=JSON.parse(e);return t?.isShopifyUser&&!t?.account}catch{return!1}})()?[]:i(),initialData:void 0,refetchOnWindowFocus:!1,refetchOnMount:!1,refetchOnReconnect:!1})],282295)},298227,e=>{var t=e.i(391398),r=e.i(295378);e.s(["f",0,({minHeight:e="60vh",withContainer:i=!0})=>{let a=(0,t.jsx)("div",{style:{minHeight:e,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(r.f,{})});return i?(0,t.jsx)("div",{className:"container",children:a}):a}])},766033,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(958678),a=e.i(573099),n=e.i(576965),o=e.i(61572),s=e.i(216586);e.s(["f",0,({pageData:e,questions:l,adjustMainPadding:c,withContainer:d=!0,headExtra:u,children:p})=>((0,r.useEffect)(()=>{(0,s.f)(e)},[]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o.default,{$adjustMainPadding:c}),(0,t.jsxs)(i.default,{children:[(0,t.jsx)("title",{children:`${a.default.brand} • ${e.page_title}`}),(0,t.jsx)("meta",{name:"description",content:e.page_description}),u]}),d?(0,t.jsx)("div",{className:"container",children:p}):p,l&&(0,t.jsx)(n.f,{questions:l})]}))])},576965,e=>{var t=e.i(391398),r=e.i(816416),i=e.i(605990),a=e.i(470071),n=e.i(760814),o=e.i(341949),s=e.i(148225);let l=n.Q`
.s-account-help {
  display: block;
  background: var(--fill-secondary);
  padding: 15px 0;
  margin: 2rem 0 0;
  @media ${o.o} {
    padding: 200px 0;
    background: transparent;
    margin: 0;
  }

  > .container {
    ${s.P0}
    align-items: flex-start;
    flex-wrap: wrap;
    display: flex;
  }
  > .container > .col:first-child {
    width: 100%;
    @media ${o.o} {
      width: 40%;
    }
  }
  > .container > .col:last-child {
    width: 100%;
    margin-top: 50px;
    @media (min-width: 30em)) {
      margin-top: 0;
    }
    @media ${o.o} {
      width: 60%;
    }
  }
  > .container > .col > .title {
    font-size: var(--font-size-1000);
    font-weight: 300;
    text-align: left;
    display: block;
    @media ${o.o} {
      font-size: var(--font-size-1200);
      margin: -#{var(--spacing-8)} 0 var(--spacing-8);
    }
  }
  > .container > .col > .blurb {
    font-size: var(--font-size-400);
    text-align: left;
    display: block;
    max-width: 100%;
    width: 400px;
  }

  .site-accordion {
    border-left: 0;
    border-right: 0;
  }
  .site-accordion .head {
    padding: var(--spacing-24) 0;
  }
  .site-accordion .head .title {
    font-size: var(--font-size-400);
    font-weight: 500;
  }
  .site-accordion .container {
    padding: var(--spacing-24) 0;
    background: transparent;
    margin-top: -1px;
  }
  .site-accordion ul {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    margin: 0 auto;
    padding: 0 0 var(--spacing-8);
  }
  .site-accordion li {
    padding: 0 var(--spacing-24);
    font-size: var(--font-size-350);
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    width: 100%;
    @media ${o.o} {
      width: calc(100% / 3);
    }
  }
  .site-accordion .container * {
    font-size: var(--font-size-400);
    padding: 0;
    width: 100%;
  }
}
`;e.s(["f",0,({questions:e,testId:n=""})=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l,{}),(0,t.jsx)("section",{className:"s-account-help","data-testid":n,children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsxs)("div",{className:"col",children:[(0,t.jsx)("p",{className:"title",children:a.default.need_help}),(0,t.jsx)("p",{className:"blurb",dangerouslySetInnerHTML:(0,r.f)(a.default.have_more)})]}),(0,t.jsx)("div",{className:"col",children:e&&e.map((e,r)=>{let a=e.fields;return a&&(0,t.jsx)(i.f,{index:r,title:a.question,content:a.response},a.question)})})]})})]})],576965)},473322,e=>{var t=e.i(391398),r=e.i(760814),i=e.i(148225);let a=r.U.button.withConfig({displayName:"ButtonLink__ButtonLinkWrapper",componentId:"sc-bf434bc5-0"})`
  ${i.n7};
  all: unset;
  color: var(--text-primary);
  text-decoration: underline;
  cursor: pointer;
  margin-top: 24px;
  border-radius: var(--flag-border-radius);
`;e.s(["f",0,({text:e,onClick:r,className:i=""})=>(0,t.jsx)(a,{className:i,type:"button",onClick:r,children:e})])},295378,e=>{var t=e.i(760814);let r=t.q`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,i=t.U.div.withConfig({displayName:"spinner__SiteSpinner",componentId:"sc-a620cbf1-0"})`
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  animation: ${r} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,i])},125296,e=>{var t=e.i(391398),r=e.i(191788),i=e.i(203828),a=e.i(596639),n=e.i(295378);e.s(["f",0,function(e,{loading:o}={}){return s=>{let{userState:l,isLoadingUser:c}=(0,r.useContext)(a.q),d=!!l?.email;return((0,r.useEffect)(()=>{if(!c&&!d){let e=encodeURIComponent(window.location.pathname+window.location.search+window.location.hash);i.default.push(`/login?redirect=${e}`)}},[c,d]),c||!d)?o?(0,t.jsx)(t.Fragment,{children:o}):(0,t.jsx)("div",{className:"container",style:{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(n.f,{})}):(0,t.jsx)(e,{...s,user:l})}}])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let r=document.querySelector("header"),i=r&&r.querySelector(".item.active");r&&r.classList.remove("active"),i&&i.classList.remove("active");let a=document.querySelector("html"),n=a&&[...a.classList];if(n&&n.length){let e=n.find(e=>e.includes("page"));a.classList.remove(e)}a.removeAttribute("page-type"),e.page_type&&a.setAttribute("page-type",e.page_type),e.page_class&&a.classList.add(...e.page_class.split(" "));let o=new CustomEvent("drawer_close");window.dispatchEvent(o)}])},61572,e=>{var t=e.i(760814),r=e.i(341949),i=e.i(148225);let a=t.Q`
  ${e=>e.$adjustMainPadding&&`
    main {
      padding-top: var(--flag-site-content-padding-top-2) !important;
    }
  `}

  .site-content > .container {
    display: block;
    padding-top: 0;

    .title {
      ${i.xT}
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
    @media ${r.L} {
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
     @media ${r.L} {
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
   @media ${r.L} {
      display: none;
    }
  }
  .visible-small {
    display: none;
   @media ${r.L} {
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
`;e.s(["default",0,a])}],470071,(e,t,r)=>{t.exports={account:"Settings",amount:"AMOUNT",banner_title:"Enroll in our Sustainable Refill Program",banner_title_ds:"Save up to $90 per year with 3 or 6 month refills.",banner_subtext_ds:"Receive DS-01® refills 3 or 6 months at a time with a <b>Sustainable Refill Program</b>—that's fewer shipments to track, fewer emissions created, and extra savings for you.",drawer_banner_button:"Switch Plans and Save",cancel_blurb_3:"If you can, please provide any additional feedback below, to help us and our collective community to learn, improve, and make a greater impact (optional):",cancel_blurb_4:"We know a lot about our bodies from centuries of research, but we also know that your experience is uniquely yours. In science, we call this N-of-1.",cancel_blurb_5:"It's easy to skip a delivery.",cancel_blurb_6:"We understand—sometimes, your refill comes too soon.",cancel_blurb_7:"Choose to skip a delivery below, or select a new next delivery date. You can reschedule at any time in your account, and you'll get a reminder 3 days before each new shipment so you can make future changes.",discount_blurb_1:"We value your membership in our ecosystem",discount_blurb_2:"We'd like to extend an offer of 20% off your next shipment.",discount_blurb_5:"To apply this discount and continue your subscription, click the button below.",discount_button_1:"Apply Discount & Keep Subscription",reschedule_button_1:"Reschedule My Shipment",delay_1:"Delay One Month",delay_2:"Delay Two Months",delay_3:"Select Next Date",charge:"CHARGE",date:"DATE",have_more:"Have more questions? Visit our <a href='https://help.seed.com'>FAQ</a>.",home:"Home",invalid_phone:"Please enter a valid phone number",invoice:"Invoice",see_you_go:"we don't want to see you go.",need_help:"Need Help?",next_shipment:"NEXT SHIPMENT",next_shipment2:"Next Shipment",no_active_subscriptions:"You do not have any active subscriptions.",no_subscription_title:"You don't have any active subscriptions.",order:"ORDER",order_history:"Order History",page_desc:"My Seed Account",products:"PRODUCTS",quantity:"QUANTITY",subscription:"ACTIVE SUBSCRIPTIONS",refer:"Refer",referral_fraud:"You are unable to participate in the Referral program. If you believe you are seeing this by mistake, please contact care@seed.com",referral_nosub:"After placing your first order, you'll unlock access to Seed's referral program. This is part of InnerCircle, our Loyalty Program open to all Seed members. Questions? Please contact care@seed.com",srp_enroll_cta:"Enroll Now",srp_enroll_cta2:"Save with Sustainable Refills",srp_unenroll_cta:"Unenroll from Savings",subscriptions:"Subscriptions",success_settings:"Success",success_subscription_cancelled:"Your subscription has been canceled.",cancellation_email_alert:"You'll receive an email confirming your cancellation in a few minutes.",cancellation_payment_processing_error:"Your payment is processing. Please try again in a few minutes to cancel future renewals. Your current order cannot be canceled or refunded.",success_subscription_ship_saved:"Success—your subscription details were updated and will take effect on your next billing cycle.",last_thoughts:"Thank you for letting us know.",teaser_message:"Something new is coming soon. Collect points now to save on what's next.",teaser_message_mobile:"Something new is coming soon.",tracking_number:"TRACKING",tracking_unavailable:"_",update_error:"We were unable to update your account information.  Please verify your information and try again.",points_expiration:"Your InnerCircle points will expire in 90 days. Reactivate your subscription within that time to keep your points.",update_payment_contact:"We are making some updates right now. To update your payment method, please contact our Care team."}},922613,(e,t,r)=>{t.exports={cart_summary:"Cart Summary",complete_order:"Complete Order",create:"CREATE YOUR ACCOUNT",create_account:"Want to create a new account?",credits:"Credits",discount:"Discount",edit:"Edit",email_opt_in:"I'd like free knowledge in my inbox.",email_opt_in_disclaimer_us:"I understand that by creating an account, I agree to receive updates, Seed news, and member-only offers. I understand that I can unsubscribe from emails at any time.",error_bill_address:"Enter your billing address.",error_bill_city:"Enter your billing city.",error_bill_first_name:"Enter your billing first name.",error_bill_last_name:"Enter your billing last name.",error_bill_postalCode:"Enter your billing zip code.",error_bill_region:"Enter your billing state.",error_bill_country:"Enter your billing country.",error_cc_cvv:"Enter a valid CVV.",error_cc_expiration:"Enter a valid expiration",error_cc_month:"Enter a valid expiration month.",error_cc_number:"Enter a valid payment method.",error_cc_year:"Enter a valid expiration year.",error_phone_number:"Enter your phone number",error_phone_number_invalid:"Enter a valid phone number.",error_paypal_token:"Enter valid PayPal details.",error_ship_address:"Enter your shipping address.",error_ship_city:"Enter your shipping city.",error_ship_country:"Enter your shipping country.",error_ship_first_name:"Enter your shipping first name.",error_ship_last_name:"Enter your shipping last name.",error_ship_postalCode:"Enter your shipping zip code.",error_ship_region:"Enter your shipping state.",error_terms:"Please agree to the terms.",first_responder:"First Responder",forgot_password:"Forgot password?",have_account:"Have an account?",have_promo_code:"Have a promo code?",body_bacteria:"Your body is home to 38 trillion bacteria. 95% of these (36 trillion) live in your gut.",guide_me:"Guide me along the way with tips, information, and nerdy reads. Unsubscribe anytime.",learn_as_you_seed:"Learn as you Seed",subscribed_to_emails:"Subscribed to emails",military:"Military",military_etc:"Military + first responder, student, or teacher?",nurse:"Nurse + Doctor",page_name:"checkout",page_desc:"Checkout",page_title:"Checkout",paypal_ok:"Success—your PayPal details were saved.",promo_code:"Promo Code",receive_etc:"Receive 15% off your subscription for orders shipping to the US.",section_title:"Checkout",seed_sub:"Seed Subscription",select_etc:"SELECT YOUR STATUS",shipping_etc:"Shipping + Duties",shipping_etc_vat:"Shipping, Duties, VAT",signin:"Sign in",create_your_account:"CREATE YOUR ACCOUNT",create_your_account_title_case:"Create Your Account",student:"Student",subtotal:"Subtotal",taxes:"Taxes",taxes_and_duties:"Taxes + Duties",teacher:"Teacher",terms:"I understand that I'm agreeing to these <a href='/subscription-terms' target='_blank'>Subscription Terms</a>. The subscription will renew at the price and frequency listed until it ends or is canceled. By clicking “Complete Order” and submitting this order, I agree to Seed’s <a href='/terms-conditions' target='_blank'>Terms of Use</a> and <a href='/privacy-policy' target='_blank'>Privacy Policy</a>.",total:"Total",use_def_shipping_address:"Use default shipping address",add_new_shipping_address:"Add new shipping address",verify:"Verify your status"}}]);

//# debugId=ce8e86f9-cd78-9892-c843-9aadcdfa2b91
//# sourceMappingURL=0xxao-2kricbj.js.map