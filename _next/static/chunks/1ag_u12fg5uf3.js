;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="a82c8786-c706-485a-d991-44e2d498abb7")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,430140,(e,i,t)=>{let n="/reviews";(window.__NEXT_P=window.__NEXT_P||[]).push([n,()=>e.r(821843)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([n])})},821843,e=>{"use strict";var i=e.i(391398),t=e.i(191788),n=e.i(760814),o=e.i(501257);async function a(e){let i=new URLSearchParams;Object.entries(e).forEach(([e,t])=>{null!=t&&i.set(e,String(t))});let t=`/ecommerce/product-reviews/search/?${i.toString()}`;return await (await (0,o.j)(t)).json()}async function r(e){let i=new URLSearchParams;e&&i.set("sku",e);let t=`/ecommerce/product-reviews/topics/?${i.toString()}`;return await (await (0,o.j)(t)).json()}var s=e.i(341949),l=e.i(142570),d=e.i(401856);let c=n.U.div.withConfig({displayName:"reviewer-section__Reviewer",componentId:"sc-3c6e2a3f-0"})`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  align-self: flex-start;
  cursor: default;
`,p=n.U.div.withConfig({displayName:"reviewer-section__ReviewerDetails",componentId:"sc-3c6e2a3f-1"})`
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  align-self: center;
`,m=n.U.div.withConfig({displayName:"reviewer-section__ReviewerDetailsVerified",componentId:"sc-3c6e2a3f-2"})`
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
`,x=n.U.span.withConfig({displayName:"reviewer-section__ReviewerName",componentId:"sc-3c6e2a3f-3"})`
  text-align: start;
  ${d.a};
  color: var(--fill-brand);
  align-self: flex-start;
  word-break: break-all;
  white-space: nowrap;
`,f=n.U.span.withConfig({displayName:"reviewer-section__VerifiedText",componentId:"sc-3c6e2a3f-4"})`
  ${d.N};
  color: var(--fill-brand);
  white-space: nowrap;
`,g=n.U.div.withConfig({displayName:"reviewer-section__VerifiedContainer",componentId:"sc-3c6e2a3f-5"})`
  display: flex;
  justify-content: center;
  align-items: center;
`,h=({user:e,verifiedBuyer:t})=>{let n="Verified Buyer";t||"User"!==e.userType||(n="Verified Reviewer");let o=t||"User"===e.userType;return(0,i.jsx)(c,{children:o?(0,i.jsxs)(m,{children:[(0,i.jsx)(x,{children:e.displayName}),(0,i.jsxs)(g,{children:[(0,i.jsx)(l.f,{}),(0,i.jsx)(f,{children:n})]})]}):(0,i.jsx)(p,{children:(0,i.jsx)(x,{children:e.displayName})})})};var u=e.i(468817);let w=n.U.div.withConfig({displayName:"star-rating-container__StarContainer",componentId:"sc-81594a6f-0"})`
  display: inline-block;
  margin-right: 2px;
`,v=n.U.div.withConfig({displayName:"star-rating-container__StarRating",componentId:"sc-81594a6f-1"})`
  align-items: center;
  display: flex;
  flex-direction: row;
  margin-bottom: 10px;
  order: 0;
  flex-basis: 10%;
`,y=({score:e})=>(0,i.jsxs)(v,{children:[[...Array(e)].map((e,t)=>(0,i.jsx)(w,{children:(0,i.jsx)(u.f,{fill:"full",width:22,height:22})},t)),[...Array(5-e)].map((e,t)=>(0,i.jsx)(w,{children:(0,i.jsx)(u.f,{fill:"empty",width:22,height:22})},`${t}-empty`))]}),_=n.U.div.withConfig({displayName:"content-section__ReviewContent",componentId:"sc-14d9d699-0"})`
  order: 5;
  text-align: start;
  flex-basis: 70%;
  margin-right: 20px;
  color: #162e0f;

  @media ${s.v} {
    margin-right: 0px;
  }
`,b=n.U.div.withConfig({displayName:"content-section__TextContainer",componentId:"sc-14d9d699-1"})`
  display: inline;
`,j=n.U.a.withConfig({displayName:"content-section__ReadMore",componentId:"sc-14d9d699-2"})`
  color: #162e0f;
  font-size: 14px;
  margin-left: 5px;
  display: inline-block;
`,I=n.U.div.withConfig({displayName:"content-section__Comment",componentId:"sc-14d9d699-3"})`
  border-left: 2px solid gray;
  order: 8;
  text-align: start;
  display: flex;
  margin-top: 10px;
  flex-basis: 68%;
`,C=n.U.div.withConfig({displayName:"content-section__CommentData",componentId:"sc-14d9d699-4"})`
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: start;
`,N=n.U.div.withConfig({displayName:"content-section__CommentTitle",componentId:"sc-14d9d699-5"})`
  font-weight: 400;
  font-size: 15px;
  font-style: normal;
  line-height: 22px;
  letter-spacing: 0;
  margin-left: 10px;
`,S=n.U.div.withConfig({displayName:"content-section__CommentContent",componentId:"sc-14d9d699-6"})`
  min-width: fit-content;
  font-size: 14px;
  font-style: normal;
  line-height: 22px;
  letter-spacing: 0;
  word-break: break-word;
  margin-left: 10px;
  white-space: pre-wrap;
`,k=({review:e})=>{let n=((e,i=389)=>e.length>i?e.substring(0,i)+"...":e)(e.content),[o,a]=(0,t.useState)(n),[r,s]=(0,t.useState)("Read More");return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(_,{children:(0,i.jsxs)(b,{children:[o,(0,i.jsx)(i.Fragment,{children:e.content.length>389?(0,i.jsx)(j,{role:"button",tabIndex:0,onClick:()=>{"Read More"===r?(s("Read Less"),a(e.content)):(a(n),s("Read More"))},children:r}):null})]})}),e.comment?(0,i.jsx)(I,{children:(0,i.jsxs)(C,{children:[(0,i.jsx)(N,{children:"Seed Team"}),(0,i.jsx)(S,{children:e.comment.content})]})}):null]})};var U=e.i(964717);async function T({reviewId:e,voteType:i,undoVote:t=!1}){let n=`/ecommerce/product-reviews/vote/${e}/`;return await (await (0,o.L)(n,{voteType:i,undoVote:t})).json()}var $=e.i(61976),R=e.i(524083),D=e.i(869436);let P=n.U.div.withConfig({displayName:"voting-section__ReviewVotesWrapper",componentId:"sc-47148048-0"})`
  flex-direction: row;
  display: flex;
  justify-content: flex-end;
`,B=n.U.div.withConfig({displayName:"voting-section__ReviewVotesText",componentId:"sc-47148048-1"})`
  color: var(--text-secondary);
  margin-right: 8px;
  align-self: self-end;
`,L=n.U.div.withConfig({displayName:"voting-section__ReviewVotesIconsWrapper",componentId:"sc-47148048-2"})`
  gap: 20px;
  display: flex;
  flex-direction: row;
  align-items: self-end;
  align-self: self-end;
  opacity: ${({isLoading:e})=>e?.5:1};
`,A=n.U.div.withConfig({displayName:"voting-section__ReviewVotesIconsContainer",componentId:"sc-47148048-3"})`
  display: flex;
  flex-direction: row;
  align-self: self-end;
`,z=n.U.div.withConfig({displayName:"voting-section__ReviewVotesIcons",componentId:"sc-47148048-4"})`
  display: flex;
  color: ${({$voted:e})=>e?"var(--fill-brand)":"var(--fill-brand-subtle)"};
  padding-top: ${({paddingTop:e})=>e||"0"};
  padding-right: 2px;
  flex-direction: row;
  gap: 10px;
  font-size: 12px;
  line-height: normal;
  cursor: ${({isLoading:e})=>e?"not-allowed":"pointer"};
  pointer-events: ${({isLoading:e})=>e?"none":"auto"};
`,O=n.U.div.withConfig({displayName:"voting-section__ReviewVotesNumber",componentId:"sc-47148048-5"})`
  user-select: none;
  color: var(--text-secondary);
`,Y=({review:e})=>{let[n,o]=(0,t.useState)(e.votesUp),[a,r]=(0,t.useState)(e.votesDown),[s,l]=(0,t.useState)((0,R.f)(`vote-on-review-${e.id}`)),[d,c]=(0,t.useState)(!1),p=async(i,t=!1)=>{try{let d=await T({reviewId:e.id,voteType:i,undoVote:t});d?.status?.code===200&&(t?(l(null),(0,$.f)(`vote-on-review-${e.id}`,null),"up"===i?o(n-1):r(a-1)):("up"===i?(o(n+1),"down"===s&&r(a-1)):(r(a+1),"up"===s&&o(n-1)),(0,$.f)(`vote-on-review-${e.id}`,i),l(i)),(0,D.z)("Vote on review",{reviewId:e.id,voteType:i,undoVote:t}))}catch(e){console.error("Failed to vote on review",e)}},m=async i=>{let t=(0,R.f)(`vote-on-review-${e.id}`),n=!1;i===t&&(n=!0),c(!0),null!==t&&t!==i&&await p(t,!0),await p(i,n),c(!1)};return(0,i.jsxs)(P,{children:[(0,i.jsx)(B,{children:"Was this review helpful?"}),(0,i.jsxs)(L,{isLoading:d,children:[(0,i.jsxs)(A,{children:[(0,i.jsx)(z,{role:"button",paddingTop:"2px",tabIndex:0,isLoading:d,id:`review-upvote-${e.id}`,$voted:"up"===s,onClick:()=>m("up"),children:(0,i.jsx)(U.f,{name:"thumbs-up",size:"md"})}),(0,i.jsx)(O,{children:n})]}),(0,i.jsxs)(A,{children:[(0,i.jsx)(z,{role:"button",paddingTop:"4px",tabIndex:0,isLoading:d,id:`review-downvote-${e.id}`,$voted:"down"===s,onClick:()=>m("down"),children:(0,i.jsx)(U.f,{name:"thumbs-down",size:"md"})}),(0,i.jsx)(O,{children:a})]})]})]})},V=n.U.div.withConfig({displayName:"single-review__ReviewContainer",componentId:"sc-a5cddb5b-0"})`
  margin: 40px 0 24px 0;
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;

  @media ${s.v} {
    flex-direction: column;
    gap: 8px;
  }
`,E=n.U.div.withConfig({displayName:"single-review__LeftPanel",componentId:"sc-a5cddb5b-1"})`
  min-width: 150px;
  order: 1;
`,M=n.U.div.withConfig({displayName:"single-review__CenterPanel",componentId:"sc-a5cddb5b-2"})`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  flex-basis: 50%;
  flex-grow: 1;
  order: 2;
  height: fit-content;
  padding-left: 15px;
  padding-right: 15px;
  @media ${s.v} {
    padding-right: 0px;
    padding-left: 0px;
    margin-top: 20px;
  }
`,F=n.U.div.withConfig({displayName:"single-review__RatingTitle",componentId:"sc-a5cddb5b-3"})`
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  margin-left: 0px;
  margin-bottom: 0px !important;
`,q=n.U.div.withConfig({displayName:"single-review__ReviewProduct",componentId:"sc-a5cddb5b-4"})`
  margin: 0;
  line-height: 24px;
  font-size: 16px;
`,K=n.U.div.withConfig({displayName:"single-review__RightPanel",componentId:"sc-a5cddb5b-5"})`
  order: 3;
  text-align: end;

  @media ${s.v} {
    order: -1;
    width: 100%;
  }
`,G=n.U.div.withConfig({displayName:"single-review__Details",componentId:"sc-a5cddb5b-6"})`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
`,H=n.U.div.withConfig({displayName:"single-review__DateDiv",componentId:"sc-a5cddb5b-7"})`
  color: var(--fill-brand-subtle);
`,Q=({review:e})=>{let t,n,o,a;return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(V,{children:[(0,i.jsx)(E,{children:(0,i.jsx)(h,{user:e.user,verifiedBuyer:e.verifiedBuyer})}),(0,i.jsxs)(M,{children:[(0,i.jsxs)(F,{children:[(0,i.jsx)(q,{children:e.productName}),(0,i.jsx)(y,{score:e.score})]}),(0,i.jsx)(k,{review:e})]}),(0,i.jsx)(K,{children:(0,i.jsx)(G,{children:(0,i.jsx)(H,{children:(n=((t=new Date(e.createdAt)).getMonth()+1).toString().padStart(2,"0"),o=t.getDate().toString().padStart(2,"0"),a=t.getFullYear().toString().slice(-2),`${n}/${o}/${a}`)})})})]}),(0,i.jsx)(Y,{review:e})]})};var W=e.i(426134);let X=n.U.nav.withConfig({displayName:"reviews-pagination__PaginationContainer",componentId:"sc-1bd7a51-0"})`
  display: flex;
  flex-direction: row;
  justify-content: end;
  align-self: center;
  margin-top: 40px;
  margin-bottom: 70px;
`,J=n.U.div.withConfig({displayName:"reviews-pagination__HorizontalPagination",componentId:"sc-1bd7a51-1"})`
  margin: 5px;
  display: flex;
`,Z=n.U.ul.withConfig({displayName:"reviews-pagination__HorizontalPaginationContainer",componentId:"sc-1bd7a51-2"})`
  margin: 5px;
  padding-left: 0;
  display: flex;
`,ee=n.U.a.withConfig({displayName:"reviews-pagination__PaginationItem",componentId:"sc-1bd7a51-3"})`
  cursor: ${e=>e.isDisabled?"not-allowed":"pointer"};
  padding: 5px 0px;
  min-width: 20px;
  color: ${e=>e.isDisabled?"var(--fill-neutral-light)":"#162e0f"};
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`,ei=(0,n.U)(ee).withConfig({displayName:"reviews-pagination__PaginationNumberItem",componentId:"sc-1bd7a51-4"})`
  margin-left: 5px;
  margin-right: 5px;
  padding: 5px 9px;

  &:hover {
    color: var(--text-inverse-primary);
    background-color: #162e0f;
    border-radius: 5px;
  }

  line-height: 22px;

  &[aria-current='true'] {
    font-weight: bold;
  }
`,et=({queryParams:e,maxPage:t,setQueryParams:n})=>{let{page:o}=e,a=Math.max(o-2,1),r=o<=1,s=o>=t,l=i=>{n({...e,page:"left"===i?o-1:o+1})};return(0,i.jsx)(X,{"aria-label":"Reviews pagination",children:(0,i.jsxs)(J,{children:[(0,i.jsx)(ee,{onClick:()=>!r&&l("left"),isDisabled:r,children:(0,i.jsx)(U.f,{name:"chevron-left",size:"lg"})}),(0,i.jsx)(Z,{children:Array.from({length:5},(e,i)=>a+i).filter(e=>e<=t).map(t=>(0,i.jsx)(ei,{onClick:()=>{n({...e,page:t})},"aria-label":`Page ${t}`,"aria-current":t===o?"true":"false",children:t},`${t}-page`))}),(0,i.jsx)(ee,{onClick:()=>!s&&l("right"),isDisabled:s,children:(0,i.jsx)(U.f,{name:"chevron-right",size:"lg"})})]})})};var en=e.i(604785);let eo=["full","full","full","full","half"],ea=n.U.div.withConfig({displayName:"seed-star-rating__StarRatingContainer",componentId:"sc-88e81428-0"})`
  margin-top: 20px;
  gap: 0px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 40px;

  @media ${s.o} {
    margin-bottom: 0px;
  }
`,er=n.U.div.withConfig({displayName:"seed-star-rating__Rating",componentId:"sc-88e81428-1"})`
  color: var(--text-primary);
  font-size: 22px;
  font-style: normal;
  font-weight: 500;
  line-height: 30px;
`,es=n.U.div.withConfig({displayName:"seed-star-rating__RatingsContainer",componentId:"sc-88e81428-2"})`
  display: flex;
  align-items: center;
  gap: 8px;
`,el=n.U.div.withConfig({displayName:"seed-star-rating__StarsContainer",componentId:"sc-88e81428-3"})`
  display: flex;
  align-items: flex-start;
  gap: 3px;
`,ed=n.U.div.withConfig({displayName:"seed-star-rating__ReviewsText",componentId:"sc-88e81428-4"})`
  color: var(--text-primary);
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
`,ec=({rating:e,reviews:t})=>(0,i.jsxs)(ea,{children:[(0,i.jsxs)(es,{children:[(0,i.jsx)(er,{children:e}),(0,i.jsx)(el,{children:eo.map((e,t)=>(0,i.jsx)(u.f,{fill:e,width:24,height:24},t))})]}),(0,i.jsxs)(ed,{children:["Based on ",t," reviews"]})]});e.i(939600);var ep=e.i(620018),em=e.i(312895);let ex=n.U.div.withConfig({displayName:"product-select__ProductSelectContainer",componentId:"sc-22003b35-0"})`
  width: 100%;

  @media ${s.o} {
    width: 294px;
  }
`,ef=n.U.label.withConfig({displayName:"product-select__Label",componentId:"sc-22003b35-1"})`
  color: var(--text-primary);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
`,eg=[{option:"All Products",id:"all-products"},{option:"DS-01® Daily Synbiotic",id:em.g.DAILY_SYNBIOTIC},{option:"DM-02® Daily Multivitamin",id:em.g.DAILY_MULTIVITAMIN},{option:"AM-02® Energy + Focus",id:em.g.ENERGY_FOCUS},{option:"PM-02® Sleep + Recover",id:em.g.SLEEP_RESTORE},{option:"PDS-08® Pediatric Daily Synbiotic",id:em.g.PDS08_DAILY_KIDS_PROBIOTIC},{option:"VS-01™ Vaginal Synbiotic",id:em.g.VAGINAL_SYNBIOTIC}],eh=({setQueryParams:e,queryParams:t})=>{let n="reviews-product-select";return(0,i.jsx)(ex,{children:(0,i.jsx)(ep.f,{id:n,CustomLabelElement:(0,i.jsx)(ef,{htmlFor:`dropdown-select-${n}`,children:"Reviews For"}),options:eg,selectedOption:{id:null!==t.sku?t.sku:"all-products"},onSelect:i=>{let n="all-products"===i.id?null:i.id;e({...t,sku:n,page:1,freeTextSearch:null,topicNames:[]})}})})};var eu=e.i(950395),ew=e.i(148225);let ev=n.U.div.withConfig({displayName:"sort-by__Container",componentId:"sc-93a957-0"})`
  @media ${s.o} {
    margin-left: unset;
  }
  margin-left: auto;

  margin-top: auto;
  justify-content: flex-end;
  display: flex;
`,ey=n.U.div.withConfig({displayName:"sort-by__Label",componentId:"sc-93a957-1"})`
  ${ew.l6};
  -webkit-user-select: none; /* Safari */
  -ms-user-select: none; /* IE 10 and IE 11 */
  user-select: none; /* Standard syntax */
`,e_=n.U.div.withConfig({displayName:"sort-by__DropdownButton",componentId:"sc-93a957-2"})`
  ${ew.l6};
  cursor: pointer;
  margin-left: 8px;
  -webkit-user-select: none; /* Safari */
  -ms-user-select: none; /* IE 10 and IE 11 */
  user-select: none; /* Standard syntax */
`,eb=n.U.div.withConfig({displayName:"sort-by__DropdownContainer",componentId:"sc-93a957-3"})`
  position: absolute;
  display: flex;
  flex-direction: column;
  padding: 8px;
  background-color: var(--fill-primary);
  border-radius: 4px;
  box-shadow: 0px 0px 10px var(--fill-neutral-medium);
  cursor: pointer;
  width: 200px;
  right: 50px;
`,ej=n.U.div.withConfig({displayName:"sort-by__DropdownItem",componentId:"sc-93a957-4"})`
  ${ew.l6};
  &:hover {
    background-color: var(--fill-neutral-light);
  }
  padding: 8px;
`,eI=({queryParams:e,setQueryParams:n})=>{let[o,a]=(0,t.useState)("Highest Rating"),[r,s]=(0,t.useState)(!1),l={"Highest Rating":{sortBy:"score",ascending:!1},"Lowest Rating":{sortBy:"score",ascending:!0},"Most Recent":{sortBy:"date",ascending:!1},"Most Helpful":{sortBy:"votes_up",ascending:!1},"Least Helpful":{sortBy:"votes_down",ascending:!1}},d=()=>{s(!r)},c=i=>{a(i),n({...e,page:1,...l[i]})};(0,t.useEffect)(()=>{a(Object.keys(l).find(i=>l[i].sortBy===e.sortBy&&l[i].ascending===e.ascending))},[e.sortBy,e.ascending]);let p=({target:e})=>{"sort-by"!==e.id&&s(!1)};return(0,t.useEffect)(()=>(window.addEventListener("click",p),()=>{window.removeEventListener("click",p)}),[]),(0,i.jsxs)(ev,{children:[(0,i.jsx)(ey,{children:"Sort by:"}),(0,i.jsxs)(e_,{id:"sort-by",role:"button",tabIndex:0,onKeyDown:e=>{("Enter"===e.key||" "===e.key)&&(e.preventDefault(),d())},onClick:d,children:[o,(0,i.jsx)(eu.f,{margin:0,isOpen:r,height:20,width:20,zIndex:0})]}),r&&(0,i.jsx)(eb,{children:Object.keys(l).map(e=>(0,i.jsx)(ej,{role:"button",tabIndex:0,onKeyDown:i=>{("Enter"===i.key||" "===i.key)&&(i.preventDefault(),c(e))},onClick:()=>c(e),children:e},e))})]})},eC=n.U.div.withConfig({displayName:"popular-topics__SmartTopicsPanel",componentId:"sc-6869db81-0"})`
  flex-direction: row;
  flex-basis: 80%;
  justify-content: flex-start;
  width: inherit;
`,eN=n.U.div.withConfig({displayName:"popular-topics__SmartTopicsContainer",componentId:"sc-6869db81-1"})`
  flex-basis: 80%;
  flex-grow: 0;
`,eS=n.U.div.withConfig({displayName:"popular-topics__SmartTopicsHeadline",componentId:"sc-6869db81-2"})`
  ${d.a};
  display: flex;
  flex-direction: row;
  flex-basis: 80%;
  justify-content: flex-start;
  margin-bottom: 1%;
`,ek=n.U.div.withConfig({displayName:"popular-topics__SmartTopicsCollection",componentId:"sc-6869db81-3"})`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: flex-start;
`,eU=n.U.div.withConfig({displayName:"popular-topics__SmartTopicFilter",componentId:"sc-6869db81-4"})`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
  ${d.N}
  height: 33px;
  background: ${e=>e["aria-checked"]?"var(--text-primary)":"transparent"};
  color: ${e=>e["aria-checked"]?"var(--text-inverse-primary)":"var(--text-primary)"};
  border: 1px solid #eaeaea;
  cursor: pointer;
  padding: 0 8px;
  &:hover {
    border: 1px solid var(--outline-primary);
  }
`,eT=n.U.div.withConfig({displayName:"popular-topics__SmartTopicsSeeMoreLabel",componentId:"sc-6869db81-5"})`
  color: var(--text-primary);
  width: fit-content;
  ${d.N};
  text-align: start;
  cursor: pointer;
  text-decoration-line: underline;
  white-space: nowrap;
  display: flex;
  align-items: center;
  margin-top: 10px;
`,e$="See more",eR=({topics:e,queryParams:n,setQueryParams:o})=>{let{topicNames:a}=n,[r,s]=(0,t.useState)(e$),[l,d]=(0,t.useState)(!0);return(0,i.jsx)(eC,{children:(0,i.jsxs)(eN,{children:[(0,i.jsx)(eS,{children:"Popular Topics"}),(0,i.jsxs)(ek,{children:[(l?e.slice(0,8):e).map(e=>{let t=a?.includes(e);return(0,i.jsx)(eU,{"aria-checked":t,role:"checkbox",tabIndex:0,onClick:()=>{let i;return i=a?.includes(e)?a.filter(i=>i!==e):[...a??[],e],void o({...n,topicNames:i})},children:e},e)}),e.length>8&&(0,i.jsx)(eT,{onClick:()=>{r===e$?(s("See less"),d(!1)):(s(e$),d(!0))},children:r})]})]})})};var eD=e.i(682237);let eP=n.U.div.withConfig({displayName:"text-search__SearchContainer",componentId:"sc-9d1b36b4-0"})`
  margin-top: 4px;
  color: var(--fill-brand);
`,eB=n.U.div.withConfig({displayName:"text-search__TextSearchContainer",componentId:"sc-9d1b36b4-1"})`
  width: 100%;

  @media ${s.o} {
    width: 327px;
  }
`,eL=()=>(0,i.jsx)(eP,{children:(0,i.jsx)(U.f,{name:"search",size:"lg"})}),eA=({queryParams:e,setQueryParams:n})=>{let[o,a]=(0,t.useState)("");return(0,t.useEffect)(()=>{null===e.freeTextSearch&&a("")},[e.freeTextSearch]),(0,i.jsx)(eB,{children:(0,i.jsx)(eD.f,{value:o,onBlur:()=>{n({...e,freeTextSearch:""===o?null:o})},onChange:e=>{let{value:i}=e.target;a(i)},onKeyUp:i=>{"Enter"===i.key&&n({...e,freeTextSearch:""===o?null:o})},placeholder:"Search Reviews",leftIcon:(0,i.jsx)(eL,{}),style:{alignItems:"center",display:"flex"},id:"reviews-search"})})};var ez=e.i(207203),eO=e.i(309675),eY=e.i(203828),eV=e.i(667758),eE=e.i(935703),eM=e.i(855938),eF=e.i(630051),eq=e.i(285003);let eK=n.U.div.withConfig({displayName:"product-cta__Container",componentId:"sc-6b235f5f-0"})`
  margin: 0px;
  background-color: var(--fill-secondary);
  border-radius: 16px;
  padding: var(--spacing-16);
  display: flex;
  flex-direction: row;
`,eG=n.U.div.withConfig({displayName:"product-cta__LeftContainer",componentId:"sc-6b235f5f-1"})`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: var(--spacing-16);
  @media ${s.o} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 0;
    padding: var(--spacing-8);
  }
`,eH=n.U.div.withConfig({displayName:"product-cta__ProductTitle",componentId:"sc-6b235f5f-2"})`
  ${d.q}
  display: flex;
  align-items: center;
  @media ${s.o} {
    min-width: 61px;
  }
`,eQ=n.U.div.withConfig({displayName:"product-cta__ProductBlurb",componentId:"sc-6b235f5f-3"})`
  ${d.q}
`,eW=n.U.div.withConfig({displayName:"product-cta__LearnMoreContainer",componentId:"sc-6b235f5f-4"})`
  display: block;
`,eX=(0,n.U)(eq.f).withConfig({displayName:"product-cta__StartNowButton",componentId:"sc-6b235f5f-5"})`
  ${d.a}
  min-width: 163px;
  height: 48px;
  @media ${s.o} {
    min-width: 148px;
  }
`,eJ=n.U.div.withConfig({displayName:"product-cta__BottomRow",componentId:"sc-6b235f5f-6"})`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  gap: var(--spacing-24);
  width: 272px;
  @media ${s.o} {
    min-width: 257px;
  }
`,eZ=n.U.div.withConfig({displayName:"product-cta__ImageContainer",componentId:"sc-6b235f5f-7"})`
  width: 64px;
  height: 64px;
  position: relative;
`,e0=n.U.div.withConfig({displayName:"product-cta__ProductInfo",componentId:"sc-6b235f5f-8"})`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);

  @media ${s.o} {
    flex-direction: row;
  }
`,e1={[em.g.DAILY_SYNBIOTIC]:"Daily Synbiotic—Your ultimate all-in-one probiotic.",[em.g.PDS08_DAILY_KIDS_PROBIOTIC]:"2-in-1 powdered synbiotic for kids.",[em.g.VAGINAL_SYNBIOTIC]:"For your vaginal microbiome."},e2=({product:e,blurb:n,pillContents:o,pillTrademark:a,pillRegistered:r})=>{let s=(0,eY.useRouter)(),{openCartFromUrl:l}=(0,t.useContext)(eM.$),d=(0,eE.f)(960);return(0,i.jsxs)(eK,{children:[(0,i.jsx)(eZ,{children:(0,i.jsx)(eO.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1769447134/reviews-page/Img.png",objectFit:"cover",fill:!0,alt:e.name,style:{borderRadius:"10px"}})}),(0,i.jsxs)(eG,{children:[(0,i.jsxs)(e0,{children:[(0,i.jsx)(eH,{children:(0,i.jsx)(eV.f,{trademark:a,registered:r,size:d?"sm":"md",lineHeight:"10px",padding:d?"4px 6px":"8px",children:o})}),(0,i.jsx)(eQ,{children:n||e1[e.productSku]})]}),(0,i.jsxs)(eJ,{children:[(0,i.jsx)(eX,{label:"Start Now",onClick:()=>{(0,D.t)("Start Now",`/reviews?sku=${e.productSku}`,{}),l(ez.U[e.productSku].buyUrl)}}),(0,i.jsx)(eW,{children:(0,i.jsx)(eF.f,{label:"Learn More",color:"seedgreen",transform:"capitalize",underline:!0,onClick:()=>{(0,D.t)("Learn More",`/reviews?sku=${e.productSku}`,{}),s.push(ez.U[e.productSku].pdpUrl)},hideArrow:!0})})]})]})]})};var e4=e.i(833874);let e8=n.U.div.withConfig({displayName:"clear-filters__ClearFiltersContainer",componentId:"sc-a1f37e19-0"})`
  font-size: 14px;
  text-align: left;
`,e5=n.U.span.withConfig({displayName:"clear-filters__MatchedReviews",componentId:"sc-a1f37e19-1"})`
  margin-right: 9px;
  color: var(--fill-brand);
`,e6=n.U.button.withConfig({displayName:"clear-filters__ClearFiltersButton",componentId:"sc-a1f37e19-2"})`
  text-decoration: underline;
  cursor: pointer;
  background: none;
  border: none;
  color: var(--fill-brand);
`,e3=({queryParams:e,setQueryParams:t,totalReviews:n})=>{let{topicNames:o,sku:a,freeTextSearch:r,perPage:s}=e;return null!==a||o&&o.length>0||null!==r?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(W.f,{theme:{margin:"12px 0px"}}),(0,i.jsx)(e8,{children:(0,i.jsxs)("div",{children:[(0,i.jsxs)(e5,{children:["Matched Reviews: ",n]}),(0,i.jsx)(e6,{onClick:()=>{t({sku:null,perPage:s,page:1,topicNames:[],freeTextSearch:null,sortBy:"score",ascending:!1})},children:"Clear filters"})]})}),(0,i.jsx)(W.f,{theme:{margin:"12px 0px"}})]}):null},e7=n.U.div.withConfig({displayName:"reviews-table__TopRow",componentId:"sc-c8b5e316-0"})`
  justify-content: space-between;
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  align-items: normal;

  & > *:nth-child(1) {
    order: 2; /* ProductSelect */
  }

  & > *:nth-child(2) {
    order: 1; /* SeedStarRating */
  }

  & > *:nth-child(3) {
    order: 3; /* TextSearch */
  }

  @media ${s.o} {
    & > *:nth-child(1) {
      order: unset;
    }

    & > *:nth-child(2) {
      order: unset;
    }

    & > *:nth-child(3) {
      order: unset;
    }
    align-items: flex-end;
    display: flex;
    flex-direction: row;
  }
`,e9=n.U.div.withConfig({displayName:"reviews-table__TopRowChild",componentId:"sc-c8b5e316-1"})`
  margin-bottom: 24px;

  @media ${s.o} {
    margin-bottom: 4px;
  }
`,ie=n.U.div.withConfig({displayName:"reviews-table__ReviewsTableContainer",componentId:"sc-c8b5e316-2"})`
  position: relative;
  z-index: 0;
  padding: 32px 24px;
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    height: 100%;
    width: 100vw;
    background-color: var(--fill-primary);
    z-index: -1;
  }

  @media ${s.o} {
    padding: 64px 56px 0px 56px;
  }
`,ii=n.U.div.withConfig({displayName:"reviews-table__ToolbarContainer",componentId:"sc-c8b5e316-3"})`
  display: flex;
  gap: 8px;
  flex-direction: column;
  justify-content: ${e=>e.$hasTopics?"space-between":"flex-end"};
  margin-top: 24px;

  @media ${s.o} {
    flex-direction: row;

    gap: unset;
  }
`,it=({perPage:e=5,setSku:n})=>{let{getProduct:o}=(0,t.useContext)(e4.R),[s,l]=(0,t.useState)([]),[d,c]=(0,t.useState)([]),[p,m]=(0,t.useState)(0),[x,f]=(0,t.useState)(1),[g,h]=(0,t.useState)(!0),[u,w]=(0,t.useState)({sku:null,perPage:e,page:1,topicNames:[],freeTextSearch:null,sortBy:"date",ascending:!1}),v=(0,t.useRef)(null);async function y(i){try{let t=await a(i);l(t.reviews),f(Math.ceil(t.pagination.total/e)),m(t.pagination.total)}catch(e){console.error("Failed to fetch reviews",e)}finally{h(!1)}}async function _(e){try{let i=await r(e);c(i.topics)}catch(e){console.error("Failed to fetch review topics",e)}}return(0,t.useEffect)(()=>{h(!0),y(u),_(u.sku||em.g.DAILY_SYNBIOTIC),v.current&&v.current.scrollIntoView({behavior:"smooth",block:"start"}),n&&n(u.sku||em.g.DAILY_SYNBIOTIC)},[u]),(0,t.useEffect)(()=>{window.scroll(0,0)},[]),(0,i.jsxs)(ie,{ref:v,children:[(0,i.jsxs)(e7,{children:[(0,i.jsx)(e9,{children:(0,i.jsx)(eh,{queryParams:u,setQueryParams:w})}),(0,i.jsx)(e9,{children:(0,i.jsx)(ec,{rating:4.6,reviews:"10,000+"})}),(0,i.jsx)(eA,{queryParams:u,setQueryParams:w})]}),(0,i.jsxs)(ii,{$hasTopics:d.length>0,children:[d.length>0?(0,i.jsx)(eR,{topics:d,setQueryParams:w,queryParams:u}):null,(0,i.jsx)(eI,{queryParams:u,setQueryParams:w})]}),(0,i.jsx)(e3,{queryParams:u,setQueryParams:w,totalReviews:p}),g?(0,i.jsx)(en.f,{}):(0,i.jsx)("div",{children:0===s.length?(0,i.jsx)("p",{children:"No reviews found."}):(0,i.jsx)("ul",{children:s.map((e,t)=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(Q,{review:e},e.id),(0,i.jsx)(W.f,{}),2===t?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(e2,{pillContents:"DS–01",pillRegistered:!0,product:o(em.g.DAILY_SYNBIOTIC)}),(0,i.jsx)(W.f,{})]}):null]}))})}),(0,i.jsx)(et,{queryParams:u,maxPage:x,setQueryParams:w})]})},io=n.U.div.withConfig({displayName:"results__Container",componentId:"sc-431e202c-0"})`
  padding: 64px 48px;

  @media ${s.v} {
    padding: 64px 0px 0px 24px;
  }

  width: 100%;
  @media ${s.w} {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }
`,ia=n.U.div.withConfig({displayName:"results__HeaderContainer",componentId:"sc-431e202c-1"})`
  padding-right: 16px;
`,ir=n.U.div.withConfig({displayName:"results__Header",componentId:"sc-431e202c-2"})`
  ${ew.pt};
  color: var(--text-primary);
  margin-bottom: 8px;
`,is=n.U.div.withConfig({displayName:"results__Subheader",componentId:"sc-431e202c-3"})`
  ${ew.n7};
  color: var(--text-primary);
  margin-bottom: 32px;
`,il=n.U.div.withConfig({displayName:"results__SliderContainer",componentId:"sc-431e202c-4"})`
  display: flex;
  flex-direction: row;
  gap: 12px;
  height: 100%;
  overflow-x: auto;
  width: 100%;
  max-width: 772px;
  padding: 8px 0px;
  margin-bottom: 24px;
`,id=n.U.button.withConfig({displayName:"results__ImageContainer",componentId:"sc-431e202c-5"})`
  flex-shrink: 0;
  width: 252px;
  height: 252px;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
`,ic=()=>{let e=(0,eY.useRouter)(),t=i=>{(0,D.t)("Learn More UGC",`/reviews?sku=${i}`,{}),e.push(ez.U[i].pdpUrl)},n=(e,i)=>{("Enter"===e.key||" "===e.key)&&((0,D.t)("Learn More UGC",`/reviews?sku=${i}`,{}),e.preventDefault(),t(i))};return(0,i.jsxs)(io,{children:[(0,i.jsxs)(ia,{children:[(0,i.jsx)(ir,{children:"Tested by science, loved by humans."}),(0,i.jsx)(is,{children:"Check out these honest reviews from real Seed members."})]}),(0,i.jsxs)(il,{children:[(0,i.jsx)(id,{onClick:()=>t(em.g.DAILY_SYNBIOTIC),onKeyDown:e=>n(e,em.g.DAILY_SYNBIOTIC),"aria-label":"View DS-01® product details",role:"button",tabIndex:0,children:(0,i.jsx)(eO.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1745431066/ds01Slide.png",height:252,width:252,alt:"DS-01®"})}),(0,i.jsx)(id,{onClick:()=>t(em.g.PDS08_DAILY_KIDS_PROBIOTIC),onKeyDown:e=>n(e,em.g.PDS08_DAILY_KIDS_PROBIOTIC),"aria-label":"View PDS-08® product details",role:"button",tabIndex:0,children:(0,i.jsx)(eO.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1745431066/pds08Slide.png",height:252,width:252,alt:"PDS-08®"})}),(0,i.jsx)(id,{onClick:()=>t(em.g.VAGINAL_SYNBIOTIC),onKeyDown:e=>n(e,em.g.VAGINAL_SYNBIOTIC),"aria-label":"View VS-01™ product details",role:"button",tabIndex:0,children:(0,i.jsx)(eO.default,{src:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1745431066/vs01Slide.png",height:252,width:252,alt:"VS-01™"})})]})]})};var ip=e.i(260719),im=e.i(62800);let ix=n.U.div.withConfig({displayName:"bookend__OuterContainer",componentId:"sc-10c5e7c4-0"})`
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: center;
  height: 550px;
  margin: 0 var(--spacing-56) var(--spacing-56) var(--spacing-56);
  z-index: 0;
  @media ${s.j} {
    height: 572px;
    margin: 0 var(--spacing-16) 0px var(--spacing-16);
  }
`,ig=n.U.div.withConfig({displayName:"bookend__TextContentContainer",componentId:"sc-10c5e7c4-1"})`
  display: flex;
  position: absolute;
  flex-direction: column;
  gap: 16px;
  width: 432px;
  top: 114px;
  left: 114px;
  @media ${s.j} {
    left: 32px;
    max-width: 366px;
    margin-right: var(--spacing-32);
    width: unset;
    top: unset;
    bottom: 118px;
  }
`,ih=n.U.div.withConfig({displayName:"bookend__StarRating",componentId:"sc-10c5e7c4-2"})`
  display: flex;
  justify-content: flex-start;
`,iu=n.U.div.withConfig({displayName:"bookend__TextBody",componentId:"sc-10c5e7c4-3"})`
  ${d.q}
  color: var(--fill-primary);
  @media ${s.j} {
    ${d.v}
  }
`,iw=n.U.div.withConfig({displayName:"bookend__Name",componentId:"sc-10c5e7c4-4"})`
  ${d.O}
  color: var(--fill-primary);
  text-transform: uppercase;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
`,iv=n.U.div.withConfig({displayName:"bookend__BottomContainer",componentId:"sc-10c5e7c4-5"})`
  width: 236px;
`,iy=n.U.div.withConfig({displayName:"bookend__ButtonOuterContainer",componentId:"sc-10c5e7c4-6"})`
  background-color: var(--fill-primary);
  border-radius: 30px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  height: 50px;
  cursor: pointer;
`,i_=n.U.div.withConfig({displayName:"bookend__ButtonInnerContainer",componentId:"sc-10c5e7c4-7"})`
  display: flex;
  flex-direction: column;
  justify-content: center;
  user-select: none;
  ${d.a};
  letter-spacing: -0.04px;
  color: var(--fill-brand);
`,ib=n.U.div.withConfig({displayName:"bookend__RiskFreeContainer",componentId:"sc-10c5e7c4-8"})`
  ${d.N};
  color: var(--fill-primary);
  text-align: center;
  margin-top: 8px;
`,ij={[em.g.DAILY_SYNBIOTIC]:{bodyText:"“I felt really good throughout the day. I became regular. In about two weeks after taking it, I wasn't bloated.”",reviewerName:"Cameron B.",buttonText:"Start Your DS-01® Journey",backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1770057007/reviews-page/testimony-mobile.png",desktopBackgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1770056998/reviews-page/testimony-desktop.png",imageAlt:"DS-01®"},[em.g.VAGINAL_SYNBIOTIC]:{bodyText:'"I have had UTIs for the last 15 years, up to 3 or 4 per year. After starting Seed, I have gone without a UTI for 6 months and counting."',reviewerName:"Alicia L.",buttonText:"Start Your VS-01™ Journey",backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747162332/reviews-page/vs01-mobile.jpg",desktopBackgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747162332/reviews-page/vs01-dsktop.jpg",imageAlt:"VS-01™"},[em.g.PDS08_DAILY_KIDS_PROBIOTIC]:{bodyText:'"This product has truly changed the quality of my child\'s life. After 2 weeks of use, a problem that had us on a waiting list to see a specialist has resolved."',reviewerName:"Ashley B.",buttonText:"Start Your PDS-08® Journey",backgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747162332/reviews-page/pds08-mobile.jpg",desktopBackgroundImage:"https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1747162332/reviews-page/pds08-desktop.jpg",imageAlt:"PDS-08®"}},iI=({sku:e})=>{let n=(0,eY.useRouter)(),[o,a]=(0,t.useState)(ij[e].backgroundImage);return(0,t.useEffect)(()=>{let i=()=>{window.innerWidth>=960&&ij[e].desktopBackgroundImage!==o&&a(ij[e].desktopBackgroundImage),window.innerWidth<960&&ij[e].backgroundImage!==o&&a(ij[e].backgroundImage)};return i(),window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[o,e]),(0,i.jsxs)(ix,{children:[(0,i.jsx)(eO.default,{fill:!0,src:o,alt:ij[e].imageAlt,objectFit:"cover",style:{borderRadius:"32px"}}),(0,i.jsxs)(ig,{children:[(0,i.jsxs)(ih,{children:[(0,i.jsx)(ip.f,{fill:"var(--fill-primary)"}),(0,i.jsx)(ip.f,{fill:"var(--fill-primary)"}),(0,i.jsx)(ip.f,{fill:"var(--fill-primary)"}),(0,i.jsx)(ip.f,{fill:"var(--fill-primary)"}),(0,i.jsx)(ip.f,{fill:"var(--fill-primary)"})]}),(0,i.jsx)(iu,{children:ij[e].bodyText}),(0,i.jsxs)(iw,{children:[ij[e].reviewerName,(0,i.jsx)(im.f,{stroke:"var(--fill-brand)",fill:"var(--fill-primary)"})]}),(0,i.jsxs)(iv,{children:[(0,i.jsx)(iy,{onClick:()=>{(0,D.t)("Learn More UGC",`/reviews?sku=${e}`,{}),n.push(ez.U[e].pdpUrl)},children:(0,i.jsx)(i_,{children:ij[e].buttonText})}),(0,i.jsx)(ib,{children:"30 day risk-free guarantee"})]})]})]})};var iC=e.i(958678);let iN=n.U.div.withConfig({displayName:"reviews__Background",componentId:"sc-1cdb36cf-0"})`
  background: var(--fill-primary);
`,iS=n.U.div.withConfig({displayName:"reviews__Container",componentId:"sc-1cdb36cf-1"})`
  max-width: 1440px;
  margin: auto;
  padding-bottom: 56px;
`;e.s(["__N_SSG",0,!0,"default",0,()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(iC.default,{children:[(0,i.jsx)("title",{children:"Seed • Read 10,000+ Verified Customer Reviews"}),(0,i.jsx)("meta",{name:"reviews",content:"Browse user reviews of Seed products"})]}),(0,i.jsx)(iN,{children:(0,i.jsxs)(iS,{children:[(0,i.jsx)(ic,{}),(0,i.jsx)(it,{}),(0,i.jsx)(iI,{sku:em.g.DAILY_SYNBIOTIC})]})})]})],821843)}]);

//# debugId=a82c8786-c706-485a-d991-44e2d498abb7
//# sourceMappingURL=10kv7sk1fnggu.js.map