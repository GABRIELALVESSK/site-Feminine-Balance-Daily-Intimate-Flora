;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="a409f654-0057-65fe-3dda-3a7d657c1392")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,254342,(e,r,t)=>{let o="/refer";(window.__NEXT_P=window.__NEXT_P||[]).push([o,()=>e.r(871805)]),r.hot&&r.hot.dispose(function(){window.__NEXT_P.push([o])})},871805,e=>{"use strict";var r=e.i(391398),t=e.i(191788),o=e.i(958678),i=e.i(760814),n=e.i(869436),a=e.i(920155),s=e.i(816179);let d="https://refer.seed.com",f="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",l=e=>encodeURIComponent(e).replace(/%40/g,"@"),c=async e=>{if(navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}let r=document.createElement("textarea");r.value=e,r.setAttribute("readonly",""),r.style.position="absolute",r.style.left="-9999px",document.body.appendChild(r),r.select();let t=!1;try{t=document.execCommand("copy")}catch{t=!1}return document.body.removeChild(r),t},p=i.Q`
  ${a.f}

  :root {
    --refer-bg: #f3f1e9;
    --refer-ink: #14241c;
    --refer-ink-soft: #55635b;
    --refer-green: #17372a;
    --refer-green-press: #0e241b;
    --refer-line: #dedacd;
    --refer-card: #fbfaf5;
    --refer-ghost-press: #ece9df;
    --refer-radius: 14px;
  }

  html,
  body {
    margin: 0;
    padding: 0;
    background: var(--refer-bg);
    color: var(--refer-ink);
    font-family: ${f};
    -webkit-font-smoothing: antialiased;
  }

  /* Elements paints the site white on the app root; refer keeps its own ground. */
  body #__next {
    background: var(--refer-bg);
  }
`,m=i.U.div.withConfig({displayName:"refer__Wrap",componentId:"sc-959390f5-0"})`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 28px 22px calc(28px + env(safe-area-inset-bottom));
  max-width: 460px;
  margin: 0 auto;
  font-family: ${f};
  color: var(--refer-ink);

  & * {
    font-family: ${f};
    color: inherit;
  }
`,g=i.U.p.withConfig({displayName:"refer__Eyebrow",componentId:"sc-959390f5-1"})`
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--refer-ink-soft);
  margin: 0 0 14px;
  font-weight: 600;
`,h=i.U.h1.withConfig({displayName:"refer__Heading",componentId:"sc-959390f5-2"})`
  font-size: 27px;
  line-height: 1.18;
  letter-spacing: -0.02em;
  margin: 0 0 10px;
  font-weight: 650;
`,u=i.U.p.withConfig({displayName:"refer__Subhead",componentId:"sc-959390f5-3"})`
  font-size: 15px;
  line-height: 1.5;
  color: var(--refer-ink-soft);
  margin: 0 0 26px;
`,x=i.U.div.withConfig({displayName:"refer__Preview",componentId:"sc-959390f5-4"})`
  width: 100%;
  background: var(--refer-card);
  border: 1px solid var(--refer-line);
  border-radius: var(--refer-radius);
  padding: 16px 18px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--refer-ink);
  margin-bottom: 24px;
  word-break: break-word;
`,w=i.U.span.withConfig({displayName:"refer__PreviewLabel",componentId:"sc-959390f5-5"})`
  display: block;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--refer-ink-soft);
  margin-bottom: 8px;
  font-weight: 600;
`,b=i.U.span.withConfig({displayName:"refer__PreviewMessage",componentId:"sc-959390f5-6"})`
  display: block;
  min-height: 21px;
  font-size: inherit;
  line-height: inherit;
`,y=i.m`
  display: block;
  width: 100%;
  text-align: center;
  text-decoration: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  line-height: 1.2;
  font-weight: 600;
  font-family: inherit;
  padding: 17px 20px;
  border-radius: var(--refer-radius);
  transition:
    transform 0.06s ease,
    background 0.15s ease;

  &:focus-visible {
    outline: 2px solid var(--refer-green);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,v=i.U.a.withConfig({displayName:"refer__SmsButton",componentId:"sc-959390f5-7"})`
  ${y}
  background: var(--refer-green);
  color: var(--refer-bg);
  margin-bottom: 12px;

  &:active {
    background: var(--refer-green-press);
    transform: scale(0.99);
  }
`,_=i.U.button.withConfig({displayName:"refer__CopyButton",componentId:"sc-959390f5-8"})`
  ${y}
  background: transparent;
  color: var(--refer-ink);
  border: 1px solid var(--refer-line);

  &:active {
    background: var(--refer-ghost-press);
  }
`,k=i.U.p.withConfig({displayName:"refer__CopiedNote",componentId:"sc-959390f5-9"})`
  font-size: 13px;
  line-height: 18px;
  color: var(--refer-ink-soft);
  text-align: center;
  margin-top: 14px;
  min-height: 18px;

  &:empty {
    display: block;
  }
`,C=i.U.p.withConfig({displayName:"refer__Foot",componentId:"sc-959390f5-10"})`
  font-size: 12px;
  color: var(--refer-ink-soft);
  text-align: center;
  margin-top: 26px;
  line-height: 1.5;
`,j=()=>{let[e,i]=(0,t.useState)(""),[a,s]=(0,t.useState)(""),[f,y]=(0,t.useState)("");(0,t.useEffect)(()=>{var e;let r=(new URLSearchParams(window.location.search).get("email")??"").trim(),t=r?`${d}/by/${l(r)}`:d,o=`Use my code to save $25 on your first order of Seed: ${t}`,a=(e=navigator.userAgent,/iPad|iPhone|iPod/.test(e)?"ios":/Android/.test(e)?"android":null),f=`sms:${"ios"===a?"&":"android"===a?"?":"?&"}body=${l(o)}`;if(i(o),s(f),!a)return;let c=window.setTimeout(()=>{(0,n.z)("SMS Share Auto Opened",{location:"refer",platform:a,url:window.location.href,path:window.location.pathname}),window.location.href=f},350);return()=>window.clearTimeout(c)},[]);let j=async()=>{(0,n.t)("Copy message","refer"),e&&await c(e)&&y("Copied — paste it into a new text.")};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(o.default,{children:[(0,r.jsx)("title",{children:"Share Seed"}),(0,r.jsx)("meta",{name:"robots",content:"noindex"})]}),(0,r.jsx)(p,{}),(0,r.jsxs)(m,{children:[(0,r.jsx)(g,{children:"Seed Referrals"}),(0,r.jsx)(h,{children:"Send a friend $25 off Seed"}),(0,r.jsx)(u,{children:"Opening Messages with your code ready to go — just pick who to send it to. If it doesn't open automatically, tap below."}),(0,r.jsxs)(x,{children:[(0,r.jsx)(w,{children:"Your message"}),(0,r.jsx)(b,{children:e})]}),(0,r.jsx)(v,{href:a||void 0,onClick:()=>(0,n.t)("Open message","refer"),children:"Open Messages"}),(0,r.jsx)(_,{type:"button",onClick:j,children:"Copy message instead"}),(0,r.jsx)(k,{role:"status","aria-live":"polite",children:f}),(0,r.jsx)(C,{children:'If Messages doesn\'t open automatically, use "Copy message instead" and paste it into a new text.'})]})]})};j.getLayout=(e,r)=>(0,s.f)(e,{...r,pageLayout:"blank"}),e.s(["default",0,j])}]);

//# debugId=a409f654-0057-65fe-3dda-3a7d657c1392
//# sourceMappingURL=0suqpqs6kongr.js.map