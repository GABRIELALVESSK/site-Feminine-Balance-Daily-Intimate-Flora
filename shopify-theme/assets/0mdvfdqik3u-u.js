;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="7e8ae0bc-66af-25fc-32a1-7aaa1f6509be")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[211771,e=>{var t=e.i(391398),a=e.i(191788),i=e.i(203828),n=e.i(760814),r=e.i(470071),o=e.i(295378),s=e.i(34837),l=e.i(596639),c=e.i(687653),d=e.i(341949),p=e.i(435187),u=e.i(766033);let m=n.U.div.withConfig({displayName:"TalkablePage__ReferralContainer",componentId:"sc-e50b3632-0"})`
  margin-top: 32px;
  @media ${d.o} {
    margin-top: 64px;
  }

  > .title {
    margin-bottom: var(--spacing-32);
  }
  > .spinner {
    margin: auto;
  }
`;e.s(["f",0,({pageData:e,questions:n})=>{let d=(0,i.useRouter)(),{userState:f}=(0,a.useContext)(l.q),[g,h]=(0,a.useState)(!1),[b,v]=(0,a.useState)(!1),[x,y]=(0,a.useState)(!1),[_,w]=(0,a.useState)(!1),[C,k]=(0,a.useState)(0),j=(0,a.useRef)(C),{data:S,isPending:N}=(0,p.X)();return(0,a.useEffect)(()=>{if(f&&!N){let e=f.fraudulentStatus&&f.fraudulentStatus.toLowerCase().includes("fraud"),t=!S||S.length<1;y(e),w(e||t)}},[f,S,N]),(0,a.useEffect)(()=>{j.current=C},[C]),(0,a.useEffect)(()=>{let e,t;if((e=document.createElement("script")).src="https://d2jjzw81hqbuqv.cloudfront.net/integration/clients/seed.min.js",e.async=!0,e.id="talkable-script",(t=document.getElementById("talkable-script"))&&document.body.removeChild(t),document.body.appendChild(e),_&&h(!0),d.isReady&&!N&&!_){let e,t=window;t._talkableq=t._talkableq||[],t._talkableq.push(["authenticate_customer",{email:f.email,first_name:f.firstName,last_name:f.lastName,traffic_source:d.query.utm_source}]),g||(e=setInterval(()=>{let t=document.querySelector(".container #talkable-offer iframe");return j.current>=20?(v(!0),h(!0),clearInterval(e)):t?(h(!0),clearInterval(e)):void k(e=>e+1)},500))}},[d.isReady,N,_]),(0,t.jsx)(u.f,{pageData:e,questions:n,children:(0,t.jsxs)(m,{children:[(0,t.jsx)("h1",{className:"title",children:r.default.refer}),_?(0,t.jsx)(c.f,{message:x?r.default.referral_fraud:r.default.referral_nosub,maxWidth:"100%"}):(0,t.jsx)("div",{id:"talkable-offer"}),!g&&(0,t.jsx)(o.f,{className:"spinner"}),b&&(0,t.jsx)(s.f,{})]})})}])},766033,e=>{var t=e.i(391398),a=e.i(191788),i=e.i(958678),n=e.i(573099),r=e.i(576965),o=e.i(61572),s=e.i(216586);e.s(["f",0,({pageData:e,questions:l,adjustMainPadding:c,withContainer:d=!0,headExtra:p,children:u})=>((0,a.useEffect)(()=>{(0,s.f)(e)},[]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o.default,{$adjustMainPadding:c}),(0,t.jsxs)(i.default,{children:[(0,t.jsx)("title",{children:`${n.default.brand} • ${e.page_title}`}),(0,t.jsx)("meta",{name:"description",content:e.page_description}),p]}),d?(0,t.jsx)("div",{className:"container",children:u}):u,l&&(0,t.jsx)(r.f,{questions:l})]}))])},576965,e=>{var t=e.i(391398),a=e.i(816416),i=e.i(605990),n=e.i(470071),r=e.i(760814),o=e.i(341949),s=e.i(148225);let l=r.Q`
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
`;e.s(["f",0,({questions:e,testId:r=""})=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l,{}),(0,t.jsx)("section",{className:"s-account-help","data-testid":r,children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsxs)("div",{className:"col",children:[(0,t.jsx)("p",{className:"title",children:n.default.need_help}),(0,t.jsx)("p",{className:"blurb",dangerouslySetInnerHTML:(0,a.f)(n.default.have_more)})]}),(0,t.jsx)("div",{className:"col",children:e&&e.map((e,a)=>{let n=e.fields;return n&&(0,t.jsx)(i.f,{index:a,title:n.question,content:n.response},n.question)})})]})})]})],576965)},687653,e=>{var t=e.i(391398),a=e.i(760814),i=e.i(148225);let n=({width:e="20",height:a="20",fill:i="black"})=>(0,t.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",width:e,height:a,viewBox:"0 0 20 20",fill:"none",children:(0,t.jsx)("g",{id:"info_FILL0_wght400_GRAD0_opsz48 1",children:(0,t.jsx)("path",{id:"Vector",d:"M9.43783 14.1667H10.6878V9.16675H9.43783V14.1667ZM9.99995 7.62508C10.1946 7.62508 10.358 7.56119 10.4899 7.43341C10.6219 7.30564 10.6878 7.1473 10.6878 6.95841C10.6878 6.75772 10.622 6.58949 10.4903 6.45373C10.3586 6.31796 10.1954 6.25008 10.0007 6.25008C9.80601 6.25008 9.64269 6.31796 9.51074 6.45373C9.3788 6.58949 9.31283 6.75772 9.31283 6.95841C9.31283 7.1473 9.37867 7.30564 9.51037 7.43341C9.64208 7.56119 9.80527 7.62508 9.99995 7.62508ZM10.0059 18.3334C8.85678 18.3334 7.77692 18.1147 6.76628 17.6772C5.75564 17.2397 4.87185 16.6424 4.11491 15.8855C3.35796 15.1286 2.76074 14.2442 2.32324 13.2326C1.88574 12.2209 1.66699 11.1399 1.66699 9.98966C1.66699 8.8394 1.88574 7.75844 2.32324 6.74677C2.76074 5.73509 3.35796 4.85425 4.11491 4.10425C4.87185 3.35425 5.75617 2.7605 6.76785 2.323C7.77951 1.8855 8.86048 1.66675 10.0107 1.66675C11.161 1.66675 12.242 1.8855 13.2536 2.323C14.2653 2.7605 15.1462 3.35425 15.8962 4.10425C16.6462 4.85425 17.2399 5.73619 17.6774 6.75008C18.1149 7.76397 18.3337 8.84546 18.3337 9.99454C18.3337 11.1436 18.1149 12.2235 17.6774 13.2341C17.2399 14.2448 16.6462 15.1273 15.8962 15.8817C15.1462 16.6361 14.2642 17.2333 13.2503 17.6733C12.2364 18.1134 11.155 18.3334 10.0059 18.3334ZM10.0107 17.0834C11.976 17.0834 13.6462 16.3924 15.0212 15.0105C16.3962 13.6286 17.0837 11.9549 17.0837 9.98966C17.0837 8.02439 16.3975 6.35425 15.0251 4.97925C13.6527 3.60425 11.9778 2.91675 10.0003 2.91675C8.04199 2.91675 6.37185 3.60294 4.98991 4.97533C3.60796 6.34773 2.91699 8.02265 2.91699 10.0001C2.91699 11.9584 3.60796 13.6286 4.98991 15.0105C6.37185 16.3924 8.04546 17.0834 10.0107 17.0834Z",fill:i})})});var r=e.i(869436),o=e.i(341949);let s=a.U.div.withConfig({displayName:"WarningMessage",componentId:"sc-d516fa28-0"})`
  width: 100%;
  height: auto;
  padding: 16px;
  border: 1px solid var(--outline-neutral);
  background-color: var(--fill-primary);
  border-radius: 8px;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  margin-top: 32px;
  margin-bottom: 32px;
  max-width: ${e=>e.maxWidth?e.maxWidth:"100%"};
  flex-direction: column;
  gap: var(--spacing-16);

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    align-self: flex-start;
  }

  @media ${o.I} {
    flex-direction: row;
    gap: var(--spacing-24);
    max-height: 104px;

    svg {
      align-self: center;
    }
  }
`,l=a.U.div.withConfig({displayName:"WarningMessage__TextBlock",componentId:"sc-d516fa28-1"})`
  display: flex;
  align-items: center;
`,c=a.U.span.withConfig({displayName:"WarningMessage__StyledMessage",componentId:"sc-d516fa28-2"})`
  ${i.bg}
  text-align: left;
  margin-left: 16px;
`,d=a.U.a.withConfig({displayName:"WarningMessage__PortalButton",componentId:"sc-d516fa28-3"})`
  ${i.Jr}
  margin-top: 0;
  height: 36px;
  min-height: 36px;
  align-self: flex-start;
  margin-left: 36px;
  width: auto;

  @media ${o.I} {
    width: fit-content;
    margin-left: 0;
  }

  &:hover {
    ${i.nL}
  }
`;e.s(["f",0,({message:e,maxWidth:a,onClick:i,updatePayment:o})=>(0,t.jsxs)(s,{maxWidth:a,onClick:i,style:{cursor:i?"pointer":"default"},children:[(0,t.jsxs)(l,{children:[(0,t.jsx)(n,{}),(0,t.jsx)(c,{children:e})]}),o&&(0,t.jsx)(d,{href:o,target:"_blank",rel:"noopener noreferrer",onClick:()=>{(0,r.t)("Update Payment Method","Member Account Homepage",{})},children:"Update Payment Method"})]})],687653)},34837,e=>{var t=e.i(391398),a=e.i(760814),i=e.i(148225);let n=a.U.div.withConfig({displayName:"component-error__Container",componentId:"sc-5b613c14-0"})`
  align-items: center;
  background-color: var(--fill-secondary);
  border-radius: var(--spacing-8);
  display: flex;
  flex-direction: column;
  gap: 4px;
  justify-content: center;
  padding: var(--spacing-24);
`,r=a.U.p.withConfig({displayName:"component-error__Text",componentId:"sc-5b613c14-1"})`
  ${i.n7}
  color: var(--text-secondary);
  margin: 0;
`;e.s(["f",0,()=>(0,t.jsxs)(n,{children:[(0,t.jsx)(r,{children:"Something went wrong—let’s try that again."}),(0,t.jsx)(r,{children:"Contact care@seed.com for further help."})]})])},295378,e=>{var t=e.i(760814);let a=t.q`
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
  animation: ${a} 1s infinite linear;
  border: 0.25rem solid var(--outline-neutral);
  border-left: 0.25rem solid var(--outline-primary);
  z-index: 1000;
`;e.s(["f",0,i])},125296,e=>{var t=e.i(391398),a=e.i(191788),i=e.i(203828),n=e.i(596639),r=e.i(295378);e.s(["f",0,function(e,{loading:o}={}){return s=>{let{userState:l,isLoadingUser:c}=(0,a.useContext)(n.q),d=!!l?.email;return((0,a.useEffect)(()=>{if(!c&&!d){let e=encodeURIComponent(window.location.pathname+window.location.search+window.location.hash);i.default.push(`/login?redirect=${e}`)}},[c,d]),c||!d)?o?(0,t.jsx)(t.Fragment,{children:o}):(0,t.jsx)("div",{className:"container",style:{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(r.f,{})}):(0,t.jsx)(e,{...s,user:l})}}])},216586,e=>{e.s(["f",0,(e,t=!1)=>{t||window.scrollTo(0,0);let a=document.querySelector("header"),i=a&&a.querySelector(".item.active");a&&a.classList.remove("active"),i&&i.classList.remove("active");let n=document.querySelector("html"),r=n&&[...n.classList];if(r&&r.length){let e=r.find(e=>e.includes("page"));n.classList.remove(e)}n.removeAttribute("page-type"),e.page_type&&n.setAttribute("page-type",e.page_type),e.page_class&&n.classList.add(...e.page_class.split(" "));let o=new CustomEvent("drawer_close");window.dispatchEvent(o)}])},466505,e=>{var t=e.i(391398),a=e.i(125296),i=e.i(211771);let n={page_type:"account",page_class:"page-account",page_name:"Referral Giveaway",page_title:"Refer",page_description:"Referral Giveaway Page."},r=(0,a.f)(({questions:e})=>(0,t.jsx)(i.f,{pageData:n,questions:e}));e.s(["__N_SSG",0,!0,"default",0,r])},61572,e=>{var t=e.i(760814),a=e.i(341949),i=e.i(148225);let n=t.Q`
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
    @media ${a.L} {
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
     @media ${a.L} {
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
   @media ${a.L} {
      display: none;
    }
  }
  .visible-small {
    display: none;
   @media ${a.L} {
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
`;e.s(["default",0,n])}],925303,(e,t,a)=>{let i="/account/referral-giveaway";(window.__NEXT_P=window.__NEXT_P||[]).push([i,()=>e.r(466505)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([i])})},470071,(e,t,a)=>{t.exports={account:"Settings",amount:"AMOUNT",banner_title:"Enroll in our Sustainable Refill Program",banner_title_ds:"Save up to $90 per year with 3 or 6 month refills.",banner_subtext_ds:"Receive DS-01® refills 3 or 6 months at a time with a <b>Sustainable Refill Program</b>—that's fewer shipments to track, fewer emissions created, and extra savings for you.",drawer_banner_button:"Switch Plans and Save",cancel_blurb_3:"If you can, please provide any additional feedback below, to help us and our collective community to learn, improve, and make a greater impact (optional):",cancel_blurb_4:"We know a lot about our bodies from centuries of research, but we also know that your experience is uniquely yours. In science, we call this N-of-1.",cancel_blurb_5:"It's easy to skip a delivery.",cancel_blurb_6:"We understand—sometimes, your refill comes too soon.",cancel_blurb_7:"Choose to skip a delivery below, or select a new next delivery date. You can reschedule at any time in your account, and you'll get a reminder 3 days before each new shipment so you can make future changes.",discount_blurb_1:"We value your membership in our ecosystem",discount_blurb_2:"We'd like to extend an offer of 20% off your next shipment.",discount_blurb_5:"To apply this discount and continue your subscription, click the button below.",discount_button_1:"Apply Discount & Keep Subscription",reschedule_button_1:"Reschedule My Shipment",delay_1:"Delay One Month",delay_2:"Delay Two Months",delay_3:"Select Next Date",charge:"CHARGE",date:"DATE",have_more:"Have more questions? Visit our <a href='https://help.seed.com'>FAQ</a>.",home:"Home",invalid_phone:"Please enter a valid phone number",invoice:"Invoice",see_you_go:"we don't want to see you go.",need_help:"Need Help?",next_shipment:"NEXT SHIPMENT",next_shipment2:"Next Shipment",no_active_subscriptions:"You do not have any active subscriptions.",no_subscription_title:"You don't have any active subscriptions.",order:"ORDER",order_history:"Order History",page_desc:"My Seed Account",products:"PRODUCTS",quantity:"QUANTITY",subscription:"ACTIVE SUBSCRIPTIONS",refer:"Refer",referral_fraud:"You are unable to participate in the Referral program. If you believe you are seeing this by mistake, please contact care@seed.com",referral_nosub:"After placing your first order, you'll unlock access to Seed's referral program. This is part of InnerCircle, our Loyalty Program open to all Seed members. Questions? Please contact care@seed.com",srp_enroll_cta:"Enroll Now",srp_enroll_cta2:"Save with Sustainable Refills",srp_unenroll_cta:"Unenroll from Savings",subscriptions:"Subscriptions",success_settings:"Success",success_subscription_cancelled:"Your subscription has been canceled.",cancellation_email_alert:"You'll receive an email confirming your cancellation in a few minutes.",cancellation_payment_processing_error:"Your payment is processing. Please try again in a few minutes to cancel future renewals. Your current order cannot be canceled or refunded.",success_subscription_ship_saved:"Success—your subscription details were updated and will take effect on your next billing cycle.",last_thoughts:"Thank you for letting us know.",teaser_message:"Something new is coming soon. Collect points now to save on what's next.",teaser_message_mobile:"Something new is coming soon.",tracking_number:"TRACKING",tracking_unavailable:"_",update_error:"We were unable to update your account information.  Please verify your information and try again.",points_expiration:"Your InnerCircle points will expire in 90 days. Reactivate your subscription within that time to keep your points.",update_payment_contact:"We are making some updates right now. To update your payment method, please contact our Care team."}}]);

//# debugId=7e8ae0bc-66af-25fc-32a1-7aaa1f6509be
//# sourceMappingURL=1oq0w2wefwr14.js.map