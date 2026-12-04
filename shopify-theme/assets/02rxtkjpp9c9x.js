;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="242368dc-6dae-177e-21a8-72b2eaeaa383")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[974909,e=>{let t;e.i(27363),e.i(528865);var i=e.i(46480),r=e.i(869436);e.i(728576);var n=e.i(677755);let o="u">typeof crypto&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),a=new Uint8Array(16),s=[];for(let e=0;e<256;++e)s.push((e+256).toString(16).slice(1));let l=function(e,i,r){if(o&&!i&&!e)return o();let n=(e=e||{}).random||(e.rng||function(){if(!t&&!(t="u">typeof crypto&&crypto.getRandomValues&&crypto.getRandomValues.bind(crypto)))throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");return t(a)})();if(n[6]=15&n[6]|64,n[8]=63&n[8]|128,i){r=r||0;for(let e=0;e<16;++e)i[r+e]=n[e];return i}return function(e,t=0){return s[e[t+0]]+s[e[t+1]]+s[e[t+2]]+s[e[t+3]]+"-"+s[e[t+4]]+s[e[t+5]]+"-"+s[e[t+6]]+s[e[t+7]]+"-"+s[e[t+8]]+s[e[t+9]]+"-"+s[e[t+10]]+s[e[t+11]]+s[e[t+12]]+s[e[t+13]]+s[e[t+14]]+s[e[t+15]]}(n)},d="seed_checkout_id",u=()=>{let e=(0,n.parseCookies)()[d];return void 0===e&&(e=l(),(0,n.setCookie)(null,d,e)),e},p=(e,t)=>Object.keys(e).map(i=>{let n=t.find(e=>e.code===i);return n?(0,r.$)(n,e[i]):null}).filter(Boolean),c=async({userCart:e,products:t,promoCode:i,total:n,discount:o,currency:a,userState:s,method:l,location:d})=>{let c={checkout_id:u(),affiliation:"Seed",value:n,revenue:n,shipping:0,tax:0,discount:o,coupon:i,currency:a,products:p(e.cart,t)};l&&(c.method=l),d&&(c.location=d);let m=await (0,r.i)(s);return m&&(c.userData=m),c};e.s(["l",0,c,"G",0,u,"u",0,e=>(e?.account?.details?.shipping_addresses||[]).slice().sort((e,t)=>{let i=new Date(e.updated_at).getTime();return new Date(t.updated_at).getTime()-i})[0]||null,"e",0,(e,t,r,n,o)=>{let a=[];return Object.keys(e).forEach(s=>{let l=t.find(({code:e})=>e===s);if(l){let t={planCode:s,quantity:e[s]};n&&(t.unitAmount=parseFloat(l.price)),o?t.shipping={method_code:o}:r&&(t.shipping={method_code:(0,i.K)(r)}),a.push(t)}}),a},"S",0,p,"o",0,e=>{let t={street1:e.street1||e.street_1||"",street2:e.street2||e.street_2||"",company:e.company||"",city:e.city||"",region:e.region||"",postalCode:e.postalCode||e.postal_code||"",country:e.country||""};return e.phone&&(t.phone=e.phone||""),(e.firstName||e.first_name)&&(t.firstName=e.firstName||e.first_name||""),(e.lastName||e.last_name)&&(t.lastName=e.lastName||e.last_name||""),t}],974909)},516440,e=>{var t=e.i(391398),i=e.i(191788),r=e.i(114168);e.s(["f",0,e=>{let{children:n,height:o,id:a=null,fallback:s=null,style:l={}}=e,[d,u]=(0,i.useState)(!1),{ref:p,inView:c}=(0,r.E)({triggerOnce:!0});return(0,i.useEffect)(()=>{c&&u(!0)},[c]),(0,t.jsx)("div",{id:a,ref:p,style:{minHeight:d?o:"100vh",...l},children:d?n:s})}])},967589,e=>{var t=e.i(391398),i=e.i(191788),r=e.i(897289),n=e.i(869436),o=e.i(974909),a=e.i(203828),s=e.i(326829),l=e.i(855938),d=e.i(596639),u=e.i(329081);let p={firstName:"",lastName:"",street1:"",street2:"",city:"",region:"",postalCode:"",country:"US"},c={...p,company:"",phone:"",address_id:""},m={previewTotalPrice:0,previewSubTotalPrice:0,previewCreditsApplied:0,previewDiscountPrice:0,shippingCosts:0,taxes:0},h=(0,i.createContext)({checkoutStep:0,setCheckoutStep:e=>null,shippingAddress:c,setShippingAddress:e=>null,clearShippingAddress:()=>null,isUsingNewShippingAddress:!0,setIsUsingNewShippingAddress:e=>null,isEditingShippingAddress:!1,setIsEditingShippingAddress:e=>null,expeditedShippingCost:0,setExpeditedShippingCost:e=>null,billingAddress:p,setBillingAddress:e=>null,useShippingAsBillingAddress:!0,setUseShippingAsBillingAddress:e=>null,paymentType:"cc",setPaymentType:e=>null,paymentToken:"",setPaymentToken:e=>null,isUsingExistingPaymentMethod:!1,setisUsingExistingPaymentMethod:e=>null,hasAcceptedTerms:!1,setHasAcceptedTerms:e=>null,hasOptedInToEmail:!0,setHasOptedInToEmail:e=>null,isSmsOptedIn:!1,setIsSmsOptedIn:e=>null,purchasePreviewInfo:{previewTotalPrice:0,previewSubTotalPrice:0,previewCreditsApplied:0,previewDiscountPrice:0,shippingRates:0,currency:"USD"},setPurchasePreviewInfo:e=>null,getAndStorePurchasePreviewInfo:async e=>({}),trackCouponApplied:(e,t,i,r)=>null,trackCouponDenied:(e,t)=>null,trackCouponFraud:(e,t)=>null,trackCouponRemoved:e=>null,userIsVerified:!1,setUserIsVerified:e=>null,shippingAddressErrors:[],setShippingAddressErrors:e=>null,billingAddressErrors:[],setBillingAddressErrors:e=>null,paymentErrors:[],setPaymentErrors:e=>null,termsError:[],setTermsError:e=>null,purchasePreviewErrors:[],setPurchasePreviewErrors:e=>null,submitErrors:[],setSubmitErrors:e=>null,applePayErrors:[],setApplePayErrors:e=>null,turnstileErrors:[],setTurnstileErrors:e=>null,clearAllErrors:()=>null,shippingAddressFormErrors:{},setShippingAddressFormErrors:e=>null,billingAddressFormErrors:{},setBillingAddressFormErrors:({})=>null,paymentFormErrors:{},setPaymentFormErrors:e=>null});e.s(["i",0,h,"g",0,({children:e})=>{let g=(0,a.useRouter)(),{userCart:y,promoCode:f}=(0,i.useContext)(l.$),{userState:x}=(0,i.useContext)(d.q),[_,b]=(0,i.useState)(0),[S,v]=(0,i.useState)(!0),[w,C]=(0,i.useState)(!1),[I,j]=(0,i.useState)(!1),[M,P]=(0,i.useState)({}),[A,T]=(0,i.useState)({}),[k,D]=(0,i.useState)({}),[E,N]=(0,i.useState)([]),[O,U]=(0,i.useState)([]),[L,R]=(0,i.useState)([]),[B,F]=(0,i.useState)([]),[V,z]=(0,i.useState)([]),[Y,$]=(0,i.useState)([]),[q,G]=(0,i.useState)([]),[H,W]=(0,i.useState)([]),K=()=>{W([]),U([]),R([]),F([]),$([]),G([]),P({}),D({})};(0,i.useEffect)(()=>{g.isReady&&("/checkout"===g.pathname?eP(JSON.parse(localStorage.getItem("purchasePreviewInfo")||"{}")||m):eM(m))},[g.isReady,g.pathname]),(0,i.useEffect)(()=>{let e=(0,o.u)(x);e&&!Z&&(Q((0,o.o)(e)),et(!1))},[x]);let[J,Q]=(0,i.useState)(c),[Z,X]=(0,i.useState)(!x?.account?.details?.shipping_addresses?.[0]),[ee,et]=(0,i.useState)(!0);(0,i.useEffect)(()=>{let e=p,t=x?.account?.details?.billing_info?.address;t?.postal_code||t?.postalCode?e=t:(J?.postalCode||J?.postal_code)&&(e=J),e&&el(e)},[x]);let ei=e=>{let t=(0,o.o)(e);Q((0,o.o)(t))},er=()=>{Q(c)},[en,eo]=(0,i.useState)(p),[ea,es]=(0,i.useState)(!0),el=e=>{eo((0,o.o)(e))},[ed,eu]=(0,i.useState)(0),ep=e=>{es(e)},[ec,em]=(0,i.useState)(""),[eh,eg]=(0,i.useState)("cc"),[ey,ef]=(0,i.useState)(!1),ex=e=>{W([]),D({}),eg(e)},[e_,eb]=(0,i.useState)(!1),eS=e=>{eb(e),e&&U([])},ev=(e,t,i,r)=>{(0,n.z)("Coupon Applied",{cart_id:y.cartId(),coupon_id:e,coupon_name:e,discount:Number(t),coupon_type:r,coupon_entry_method:i||"manual"})},ew=(e,t,i)=>{(0,n.z)("Coupon Denied",{cart_id:y.cartId(),coupon_id:e,coupon_name:e,reason:t,coupon_entry_method:i||"manual"})},eC=(e,t,i)=>{(0,n.z)("Coupon Fraud",{cart_id:y.cartId(),coupon_id:e,coupon_name:e,reason:t,coupon_entry_method:i||"manual"})},eI=e=>{(0,n.z)("Coupon Removed",{cart_id:y.cartId(),code_id:e,code_name:e})},[ej,eM]=(0,i.useState)(m),eP=e=>{eM(e),localStorage.setItem("purchasePreviewInfo",JSON.stringify(e))},eA=async e=>{let{currentCartItems:t,products:i,shippingAddress:a,inputPromoCode:l}=e;N([]);let d=!!(a?.postalCode&&a?.street1),p={subscriptions:(0,o.e)(t,i,d?a.country:null,!1,ed>0?"expedited":void 0),lineItems:[],currency:"USD",includeShippingCosts:!0,shipping:{}},c=a?.country?.toLowerCase()==="us";if(a.address_id?p.shipping={address_id:a.address_id}:a.postalCode&&(p.shipping={address:a}),ed>0&&(p.shipping={...p.shipping,shipping_method:"expedited"}),p.couponCodes=[],l?.length)p.couponCodes.push(l);else{let e=(0,u.o)();e&&p.couponCodes.push(e)}let m=await (0,r.T)(p);if(200===m.status){let{chargeInvoice:e,shipping_costs:t}=m.data,i=c?e.tax:t.tax_duty_amount||0,r=c?t.total:t.shipping_only_amount||0;return eP({invoiceLineItems:e.lineItems.data,previewTotalPrice:e.balance,previewSubTotalPrice:e.subtotal-r-i,previewCreditsApplied:e.paid,previewDiscountPrice:e.discount,previewPdpPrice:e.subtotal-r-i-e.discount,taxes:i,shippingCosts:r,requestHash:JSON.stringify(p),currency:p.currency}),{data:m.data,status:m.status}}let h=m.data,g=h.errorCode||"UNKNOWN";if("ITEM_NOT_AVAILABLE"===g&&localStorage?.removeItem("seed_cart_items"),"INVALID_COUPON"===g){let e=(0,u.o)();p.couponCodes.includes(e)&&(0,u.T)()}return N([(0,s.Z)(g)||h.msg]),(0,n.z)("Checkout Step Failed",{checkoutStep:1,checkout_id:(0,o.G)(),coupon_id:f,failedAddressValidation:"BILLING_VALIDATION_ERROR"===g,action:"Purchase Preview",status_code:m.status,error_code:g,message:h.msg}),{data:m.data,status:m.status}};(0,i.useEffect)(()=>{J.country?.toLowerCase()!=="us"&&ed>0&&eu(0)},[J.country]);let eT=(0,i.useMemo)(()=>({purchasePreviewInfo:ej,setPurchasePreviewInfo:eP,getAndStorePurchasePreviewInfo:eA,checkoutStep:_,setCheckoutStep:b,shippingAddress:J,setShippingAddress:ei,isUsingNewShippingAddress:ee,setIsUsingNewShippingAddress:et,shippingAddressErrors:Y,setShippingAddressErrors:$,shippingAddressFormErrors:M,setShippingAddressFormErrors:P,clearShippingAddress:er,isEditingShippingAddress:Z,setIsEditingShippingAddress:X,expeditedShippingCost:ed,setExpeditedShippingCost:eu,billingAddress:en,setBillingAddress:el,useShippingAsBillingAddress:ea,setUseShippingAsBillingAddress:ep,hasAcceptedTerms:e_,setHasAcceptedTerms:eS,hasOptedInToEmail:S,setHasOptedInToEmail:v,isSmsOptedIn:w,setIsSmsOptedIn:C,paymentType:eh,setPaymentType:ex,paymentToken:ec,setPaymentToken:em,isUsingExistingPaymentMethod:ey,setisUsingExistingPaymentMethod:ef,userIsVerified:I,setUserIsVerified:j,termsError:O,setTermsError:U,billingAddressFormErrors:A,setBillingAddressFormErrors:T,billingAddressErrors:q,setBillingAddressErrors:G,paymentErrors:H,setPaymentErrors:W,paymentFormErrors:k,setPaymentFormErrors:D,submitErrors:B,setSubmitErrors:F,turnstileErrors:V,setTurnstileErrors:z,applePayErrors:L,setApplePayErrors:R,purchasePreviewErrors:E,setPurchasePreviewErrors:N,clearAllErrors:K,trackCouponApplied:ev,trackCouponDenied:ew,trackCouponFraud:eC,trackCouponRemoved:eI}),[ej,_,ec,eh,J,ee,Z,ed,eu,en,ea,e_,S,w,Y,M,q,H,O,B,V,E,L,R]);return(0,t.jsx)(h.Provider,{value:eT,children:e})}])},948591,e=>{var t=e.i(391398),i=e.i(191788),r=e.i(833874),n=e.i(104656),o=e.i(661050),a=e.i(85466),s=e.i(312895),l=e.i(963738),d=e.i(68939),u=e.i(760814),p=e.i(341949),c=e.i(720291),m=e.i(958678),h=e.i(573099),g=e.i(800119);let y="Daily Essentials Duo",f="The Daily Essentials Duo pairs Seed’s DS-01® Daily Synbiotic—a broad-spectrum 24-strain probiotic and prebiotic—with the DM-02® Daily Multivitamin’s 20 essential vitamins and minerals for comprehensive daily gut and whole-body support.",x="/daily-essentials-duo",_="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1757943559/npd/Daily%20Essentials%20Duo.png",b={name:"DS-01 Daily Synbiotic (Probiotic + Prebiotic)",sku:"SYN-WK",gtin:"860340001620",url:"/daily-synbiotic",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1759517363/structured-data/og-ds.png"},S={name:"DM-02 Daily Multivitamin",sku:"DM-WK",gtin:"850058995168",url:"/daily-multivitamin",image:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1759517366/structured-data/og-dm.png"},v=e=>({"@type":"Product",name:e.name,sku:e.sku,gtin:e.gtin,image:e.image,url:e.url,brand:{"@type":"Brand",name:"Seed"}}),w=(0,i.memo)(({bundlePrice:e,faqSchema:i,yotpoAverageScore:r,yotpoTotalReviews:n})=>{let o=(0,g.f)(r,n),a={"@context":"https://schema.org/","@type":"Product",name:y,image:[_,b.image,S.image],description:f,sku:"ds-duo",...o?{aggregateRating:o}:{},brand:{"@type":"Brand",name:"Seed"},isRelatedTo:[{"@type":"Product",name:b.name,url:b.url},{"@type":"Product",name:S.name,url:S.url}],offers:{"@type":"Offer",url:x,price:e,priceCurrency:"USD",itemCondition:"http://schema.org/NewCondition",availability:"http://schema.org/InStock",acceptedPaymentMethod:[{"@type":"PaymentMethod",name:"Credit Card"},{"@type":"PaymentMethod",name:"PayPal"},{"@type":"PaymentMethod",name:"Apple Pay"}],includesObject:[{"@type":"TypeAndQuantityNode",amountOfThisGood:1,unitCode:"EA",typeOfGood:v(b)},{"@type":"TypeAndQuantityNode",amountOfThisGood:1,unitCode:"EA",typeOfGood:v(S)}],priceSpecification:{"@type":"UnitPriceSpecification",price:e,priceCurrency:"USD",priceType:"http://schema.org/MSRP"},shippingDetails:{"@type":"OfferShippingDetails",shippingRate:{"@type":"MonetaryAmount",value:"0",currency:"USD"},shippingDestination:{"@type":"DefinedRegion",addressCountry:"US"},deliveryTime:{"@type":"ShippingDeliveryTime",businessDays:{"@type":"OpeningHoursSpecification",dayOfWeek:["http://schema.org/Monday","http://schema.org/Tuesday","http://schema.org/Wednesday","http://schema.org/Thursday","http://schema.org/Friday"]},handlingTime:{"@type":"QuantitativeValue",minValue:"0",maxValue:"1",unitCode:"d"},transitTime:{"@type":"QuantitativeValue",minValue:"3",maxValue:"8",unitCode:"d"}}},hasMerchantReturnPolicy:{"@type":"MerchantReturnPolicy",merchantReturnLink:"https://help.seed.com",description:"30 Day Money-Back Guarantee on First Order without Product Return",merchantReturnDays:"30",returnFees:"0"}}},s=`${h.default.brand} • ${y}`;return(0,t.jsxs)(m.default,{children:[(0,t.jsx)("title",{children:s}),(0,t.jsx)("meta",{name:"description",content:f}),(0,t.jsx)("link",{rel:"canonical",href:x}),(0,t.jsx)("meta",{property:"og:locale",content:"en_US"}),(0,t.jsx)("meta",{property:"og:site_name",content:"Seed"}),(0,t.jsx)("meta",{property:"og:title",content:s}),(0,t.jsx)("meta",{property:"og:description",content:f}),(0,t.jsx)("meta",{property:"og:url",content:x}),(0,t.jsx)("meta",{property:"og:type",content:"website"}),(0,t.jsx)("meta",{property:"og:image",content:_}),(0,t.jsx)("meta",{property:"og:image:alt",content:y}),(0,t.jsx)("meta",{name:"twitter:title",content:s}),(0,t.jsx)("meta",{name:"twitter:description",content:f}),(0,t.jsx)("meta",{name:"twitter:url",content:x}),(0,t.jsx)("meta",{name:"twitter:card",content:"summary_large_image"}),(0,t.jsx)("meta",{name:"twitter:site",content:"@seedhealth"}),(0,t.jsx)("meta",{name:"twitter:image",content:_}),(0,t.jsx)("meta",{name:"twitter:image:alt",content:y}),(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(a)}}),i&&(0,t.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(i)}})]})});var C=e.i(3527),I=e.i(967589),j=e.i(596639),M=e.i(869436),P=e.i(3702),A=e.i(820874),T=e.i(516440),k=e.i(824789),D=e.i(910654),E=e.i(714863),N=e.i(718690),O=e.i(728858);let U=u.U.div.withConfig({displayName:"product-bundle-items__BundleWrapper",componentId:"sc-fabca385-0"})`
  margin: 1rem auto;
  padding: 1rem;
  max-width: 82rem;
  width: 100%;
  display: flex;
  gap: 1rem;
  flex-direction: column;

  @media ${p.o} {
    flex-direction: row;
  }
`,L=u.U.div.withConfig({displayName:"product-bundle-items__BundleCard",componentId:"sc-fabca385-1"})`
  position: relative;
  flex: 1 0 0;
  border-radius: 1rem;
  padding: 1.5rem 1rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  align-items: center;
  background-color: var(--fill-secondary);

  * {
    color: var(--text-primary);
  }

  @media ${p.o} {
    border-radius: 2rem;
  }
`,R=u.U.img.withConfig({displayName:"product-bundle-items__BundleImage",componentId:"sc-fabca385-2"})`
  height: 100%;
  width: 100%;
  object-fit: cover;
`,B=u.U.p.withConfig({displayName:"product-bundle-items__BundleTitle",componentId:"sc-fabca385-3"})`
  margin-bottom: 0.5rem;
  font-size: 20px;
  font-weight: 350;
  line-height: 120%;
  letter-spacing: -0.36px;

  @media ${p.o} {
    margin: 0.5rem 0 1rem;
    font-size: 24px;
  }
`,F=u.U.p.withConfig({displayName:"product-bundle-items__CartContent",componentId:"sc-fabca385-4"})`
  font-size: 16px;
  font-weight: 350;
  line-height: 140%;
  letter-spacing: -0.16px;
`,V=u.U.span.withConfig({displayName:"product-bundle-items__Tag",componentId:"sc-fabca385-5"})`
  border: 1px solid var(--outline-primary);
  border-radius: 10rem;
  padding: 0.375rem;
  height: 1.25rem;
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  font-weight: 350;
  line-height: 100%;
  letter-spacing: -0.24px;
`,z=u.U.a.withConfig({displayName:"product-bundle-items__CardLink",componentId:"sc-fabca385-6"})`
  display: inline-block;
  margin-top: 1rem;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.04px;
  text-underline-offset: 0.5rem;

  @media ${p.o} {
    margin-top: 1.5rem;
  }
`,Y=u.U.span.withConfig({displayName:"product-bundle-items__MobileOnly",componentId:"sc-fabca385-7"})`
  @media ${p.o} {
    display: none;
  }
`,$=u.U.span.withConfig({displayName:"product-bundle-items__DesktopOnly",componentId:"sc-fabca385-8"})`
  display: none;

  @media ${p.o} {
    display: inline;
  }
`,q=u.U.div.withConfig({displayName:"product-bundle-items__Badge",componentId:"sc-fabca385-9"})`
  position: absolute;
  top: 1rem;
  left: 1rem;
  border-radius: 16px;
  padding: 6px;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 1;
  background-color: var(--guidance-primary);
  color: var(--text-primary);

  &.dm-wk {
    background-color: var(--products-dm-02-dark);
    color: var(--text-inverse-primary);
  }
`;function G({selectedSkus:e,bundleProducts:n}){let{getProduct:o}=(0,i.useContext)(r.R),a=o(e[0]),s=o(e[1]),l=e=>{let t=e.match(/(™|®)/)?.index||-1;return{tag:t>=0&&e.slice(0,t+1),title:t>=0?e.slice(t+1):e}},d=(0,i.useMemo)(()=>l(a.name),[e]),u=(0,i.useMemo)(()=>l(s.name),[e]),[p,c]=n.products,m=p.cardContent,h=p.cardMobileContent||m,g=c.cardContent,y=c.cardMobileContent||g;return(0,t.jsxs)(U,{children:[(0,t.jsxs)(L,{children:[a?.shopifyData?.tags&&(0,t.jsx)(q,{className:a.shopifyData.sku,children:a.shopifyData.tags[0]}),(0,t.jsx)(R,{src:p.image?.url,alt:p.image?.alt}),(0,t.jsxs)("div",{children:[d.tag&&(0,t.jsx)(V,{children:d.tag}),(0,t.jsx)(B,{children:d.title}),(0,t.jsxs)(F,{children:[(0,t.jsx)(Y,{children:h}),(0,t.jsx)($,{children:m})]}),p.cardLink&&(0,t.jsx)(z,{href:p.cardLink,children:"Learn More"})]})]}),(0,t.jsxs)(L,{children:[s?.shopifyData?.tags&&(0,t.jsx)(q,{className:s.shopifyData.sku,children:s.shopifyData.tags[0]}),(0,t.jsx)(R,{src:c.image?.url,alt:c.image?.alt}),(0,t.jsxs)("div",{children:[u.tag&&(0,t.jsx)(V,{children:u.tag}),(0,t.jsx)(B,{children:u.title}),(0,t.jsxs)(F,{children:[(0,t.jsx)(Y,{children:y}),(0,t.jsx)($,{children:g})]}),c.cardLink&&(0,t.jsx)(z,{href:c.cardLink,children:"Learn More"})]})]})]})}let H=u.Q`
  .site-content {
    background-color: var(--fill-primary);

    @media ${p.o}{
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
    @media ${p.i} {
      top: 25% !important;
    }
  }

  #add-to-cart-cta:focus {
    background-color: var(--fill-brand) !important;
  }

  ${c.f}
`,W=({yotpoAverageScore:e,yotpoTotalReviews:u,dsYotpoLlmSchemaHtml:p,dmYotpoLlmSchemaHtml:c,siteBuy:m,productInfo:h,modules:g})=>{let{getProduct:y}=(0,i.useContext)(r.R),{userState:f}=(0,i.useContext)(j.q),x=y(s.g.DAILY_SYNBIOTIC),_=y(s.g.DAILY_MULTIVITAMIN),b=(0,i.useRef)(!1);(0,i.useEffect)(()=>{if(b.current||!x?.productSku||!_?.productSku)return;b.current=!0;let e=Number((parseFloat((0,l.M)((0,A.f)(x),d.O)??"0")+parseFloat((0,l.M)((0,A.f)(_),d.O)??"0")).toFixed(2));(async()=>{let t=await (0,M.i)(f);(0,M.z)("Product Viewed",{sku:s.Z,name:"Daily Essentials Duo",category:"Probiotic",brand:"Seed",price:e,value:e,quantity:1,currency:(0,P.v)(),content_ids:[s.Z],content_type:"product",contents:[{id:s.Z,quantity:1,item_price:e}],num_items:1,...t?{userData:t}:{}},"Default",{integrations:{All:!1,"Google Tag Manager":!0}})})()},[x,_]);let S=(0,l.M)(x?.price,d.O),v=(0,l.M)(_?.price,d.O),I=S&&v?(parseFloat(S)+parseFloat(v)).toFixed(2):void 0;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(H,{}),I&&(0,t.jsx)(w,{bundlePrice:I,yotpoAverageScore:e,yotpoTotalReviews:u}),(0,t.jsx)(n.f,{}),(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)(C.f,{location:"Daily Synbiotic PDP"}),h&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(k.f,{siteBuy:m,useCartContext:!0,selectedSkus:[s.g.DAILY_SYNBIOTIC,s.g.DAILY_MULTIVITAMIN],productInfo:h,buyBox:g.buyBox,bundleProducts:g.bundleInfoModule,yotpoAverageScore:e,yotpoTotalReviews:u}),g.essentialsModule&&(0,t.jsx)(T.f,{height:"200px",children:(0,t.jsx)(D.f,{productInfo:h,essentials:g.essentialsModule,bundleItems:g.essentialsBundleItems})}),g.benefitsModule&&(0,t.jsx)(T.f,{height:"200px",children:(0,t.jsx)(E.f,{benefits:g.benefitsModule})}),g.nutrientsModule&&(0,t.jsx)(T.f,{height:"200px",children:(0,t.jsx)(N.f,{nutrients:g.nutrientsModule,productInfo:h})}),g.testingStandardsModule&&(0,t.jsx)(T.f,{height:"200px",children:(0,t.jsx)(O.f,{testingModule:g.testingStandardsModule,productInfo:h})}),g.bundleInfoModule&&(0,t.jsx)(T.f,{height:"200px",children:(0,t.jsx)(G,{bundleProducts:g.bundleInfoModule,selectedSkus:[s.g.DAILY_SYNBIOTIC,s.g.DAILY_MULTIVITAMIN]})})]})]}),x&&(0,t.jsx)(o.f,{imageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1722005137/Channel%20Catalogs/1_1_DM-02_2x.png",product:x,url:"/daily-synbiotic",price:x?.price}),(0,t.jsx)(a.f,{html:p}),_&&(0,t.jsx)(o.f,{imageUrl:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1722005137/Channel%20Catalogs/1_1_AM_2x.png",product:_,url:"/daily-multivitamin",price:_?.price}),(0,t.jsx)(a.f,{html:c})]})};e.s(["__N_SSG",0,!0,"default",0,({yotpoAverageScore:e,yotpoTotalReviews:i,dsYotpoLlmSchemaHtml:r,dmYotpoLlmSchemaHtml:n,siteBuy:o,productInfo:a,modules:s})=>(0,t.jsx)(I.g,{children:(0,t.jsx)(W,{yotpoAverageScore:e,yotpoTotalReviews:i,dsYotpoLlmSchemaHtml:r,dmYotpoLlmSchemaHtml:n,siteBuy:o,productInfo:a,modules:s})})],948591)}],563252,(e,t,i)=>{let r="/pdp/daily-essentials-duo";(window.__NEXT_P=window.__NEXT_P||[]).push([r,()=>e.r(948591)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([r])})},27363,(e,t,i)=>{var r=function(){function e(e,t){for(var i=0;i<t.length;i++){var r=t[i];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,i,r){return i&&e(t.prototype,i),r&&e(t,r),t}}(),n=e.r(17289),o={messenger:/\bFB[\w_]+\/(Messenger|MESSENGER)/,facebook:/\bFB[\w_]+\//,twitter:/\bTwitter/i,line:/\bLine\//i,wechat:/\bMicroMessenger\//i,puffin:/\bPuffin/i,miui:/\bMiuiBrowser\//i,instagram:/\bInstagram/i,chrome:/\bCrMo\b|CriOS|Android.*Chrome\/[.0-9]* (Mobile)?/,safari:/Version.*Mobile.*Safari|Safari.*Mobile|MobileSafari/,ie:/IEMobile|MSIEMobile/,firefox:/fennec|firefox.*maemo|(Mobile|Tablet).*Firefox|Firefox.*Mobile|FxiOS/};t.exports=function(){function e(t){if(!(this instanceof e))throw TypeError("Cannot call a class as a function");this.ua="",this.ua=t}return r(e,[{key:"browser",get:function(){var e=this;return n(o,function(t){return t.test(e.ua)})||"other"}},{key:"isMobile",get:function(){return/(iPad|iPhone|Android|Mobile)/i.test(this.ua)||!1}},{key:"isDesktop",get:function(){return!this.isMobile}},{key:"isInApp",get:function(){var e=RegExp("(WebView|(iPhone|iPod|iPad)(?!.*Safari/)|Android.*(wv|.0.0.0))","ig");return!!this.ua.match(e)}}]),e}()},11786,(e,t,i)=>{t.exports=function(e,t,i){var r;return i(e,function(e,i,n){if(t(e,i,n))return r=i,!1}),r}},17289,(e,t,i)=>{var r=e.r(11786),n=e.r(733991),o=e.r(305792);t.exports=function(e,t){return r(e,o(t,3),n)}}]);

//# debugId=242368dc-6dae-177e-21a8-72b2eaeaa383
//# sourceMappingURL=0d252dpucw0cn.js.map