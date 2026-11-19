;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="ff9aa95c-b5e0-5e8a-eceb-8291c462574b")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,468146,(e,t,r)=>{let i="/_app";(window.__NEXT_P=window.__NEXT_P||[]).push([i,()=>e.r(303115)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([i])})},420018,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useReportWebVitals",{enumerable:!0,get:function(){return n}});let i=e.r(191788),a=e.r(547617);function n(e){(0,i.useEffect)(()=>{(0,a.onCLS)(e,{reportSoftNavs:!0}),(0,a.onLCP)(e,{reportSoftNavs:!0}),(0,a.onINP)(e,{reportSoftNavs:!0}),(0,a.onFCP)(e,{reportSoftNavs:!0}),(0,a.onTTFB)(e)},[e])}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},547617,(e,t,r)=>{!function(){"use strict";let e;var r={};r.d=function(e,t){for(var i in t)r.o(t,i)&&!r.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},r.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},r.r=function(e){"u">typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},void 0!==r&&(r.ab="/ROOT/node_modules/next/dist/compiled/web-vitals/");var i={};r.r(i),r.d(i,{CLSThresholds:function(){return _},FCPThresholds:function(){return P},INPThresholds:function(){return A},LCPThresholds:function(){return R},TTFBThresholds:function(){return N},onCLS:function(){return z},onFCP:function(){return T},onINP:function(){return L},onLCP:function(){return Q},onTTFB:function(){return H}});let a=-1,n=e=>{addEventListener("pageshow",t=>{t.persisted&&(a=t.timeStamp,e(t))},!0)},o=(e,t,r,i)=>{let a,n;return o=>{let s;t.value>=0&&(o||i)&&((n=t.value-(a??0))||void 0===a)&&(a=t.value,t.delta=n,s=t.value,t.rating=s>r[1]?"poor":s>r[0]?"needs-improvement":"good",e(t))}},s=e=>{requestAnimationFrame(()=>requestAnimationFrame(()=>e()))},l=()=>{let e=performance.getEntriesByType("navigation")[0];if(e&&e.responseStart>0&&e.responseStart<performance.now())return e},c=()=>l()?.activationStart??0,u=-1,d=new Set,h=()=>"hidden"!==document.visibilityState||document.prerendering?1/0:0,f=e=>{if("hidden"===document.visibilityState){if("visibilitychange"===e.type)for(let e of d)e();isFinite(u)||(u="visibilitychange"===e.type?e.timeStamp:0,removeEventListener("prerenderingchange",f,!0))}},p=(e=!1)=>{if(e&&(u=1/0),u<0){let e=c();u=(document.prerendering?void 0:globalThis.performance.getEntriesByType("visibility-state").find(t=>"hidden"===t.name&&t.startTime>=e)?.startTime)??h(),addEventListener("visibilitychange",f,!0),addEventListener("prerenderingchange",f,!0),n(()=>{setTimeout(()=>{u=h()})})}return{get firstHiddenTime(){return u},onHidden(e){d.add(e)}}},g=(e,t=-1,r,i=0,n,o,s)=>{let u=l(),d=u?.navigationId||0,h="navigate";return r?h=r:a>=0?h="back-forward-cache":u&&(document.prerendering||c()>0?h="prerender":document.wasDiscarded?h="restore":u.type&&(h=u.type.replace(/_/g,"-"))),{name:e,value:t,rating:"good",delta:0,entries:[],id:`v6-${Date.now()}-${Math.floor(0x82f79cd8fff*Math.random())+1e12}`,navigationType:h,navigationId:i||d,navigationInteractionId:n,navigationURL:o||u?.name,navigationStartTime:s||0}},m=new WeakMap;function y(e,t){let r=m.get(t);return r||(r=new WeakMap,m.set(t,r)),r.get(e)||r.set(e,new t),r.get(e)}class v{t;i=0;o=[];h(e){if(e.hadRecentInput)return;let t=this.o[0],r=this.o.at(-1);this.i&&t&&r&&e.startTime-r.startTime<1e3&&e.startTime-t.startTime<5e3?(this.i+=e.value,this.o.push(e)):(this.i=e.value,this.o=[e]),this.t?.(e)}}let b=(e,t,r={})=>{try{let i=e.filter(e=>PerformanceObserver.supportedEntryTypes.includes(e));if(i.length>0){let e=new PerformanceObserver(e=>{queueMicrotask(()=>{let r=e.getEntries();i.length>1&&r.sort((e,t)=>e.startTime+e.duration-(t.startTime+t.duration)),t(r)})});for(let t of i)e.observe({type:t,buffered:!0,...r});return e}}catch{}},x=e=>globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation")&&"function"==typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint&&e&&e.reportSoftNavs,w=(e,t)=>{if(e.set(t.navigationId,t),e.size>2){let t=e.keys().next().value;void 0!==t&&e.delete(t)}},C=e=>{let t=!1;return()=>{t||(e(),t=!0)}};class S{l}let k=e=>{document.prerendering?addEventListener("prerenderingchange",e,!0):e()},P=[1800,3e3],T=(e,t={})=>{let r=x(t);k(()=>{let i=y(t,S),l=p(),u,d=g("FCP"),h=b(["paint"],e=>{for(let t of e)"first-contentful-paint"===t.name&&(h.disconnect(),t.startTime<l.firstHiddenTime&&(d.value=Math.max(t.startTime-c(),0),d.entries.push(t),d.navigationId=t.navigationId||d.navigationId,u(!0)))});h&&(u=o(e,d,P,t.reportAllChanges),n(r=>{u=o(e,d=g("FCP",-1,"back-forward-cache",d.navigationId,d.navigationInteractionId,d.navigationURL,a),P,t.reportAllChanges),s(()=>{d.value=performance.now()-r.timeStamp,u(!0)})})),r&&b(["soft-navigation"],r=>{r.forEach(r=>{i.l&&r.navigationId&&w(i.l,r),(u=o(e,d=g("FCP",Math.max((r.presentationTime||r.paintTime||0)-r.startTime,0),"soft-navigation",r.navigationId,r.interactionId,r.name,r.startTime),P,t.reportAllChanges))(!0)})},t)})},_=[.1,.25],z=(e,t={})=>{let r=p();T(C(()=>{let i,l=g("CLS",0),c=y(t,v),u=(r,a,n,s,u)=>{l=g("CLS",0,r,a,n,s,u),c.i=0,i=o(e,l,_,t.reportAllChanges)},d=(e=!1)=>{c.i>l.value&&(l.value=c.i,l.entries=c.o),i(e)},h=e=>{d(!0),u("soft-navigation",e.navigationId,e.interactionId,e.name,e.startTime)},f=e=>{for(let t of e)"soft-navigation"!==t.entryType?c.h(t):h(t);d()},p=["layout-shift"];x(t)&&p.push("soft-navigation");let m=b(p,f);m&&(i=o(e,l,_,t.reportAllChanges),r.onHidden(()=>{f(m.takeRecords()),i(!0)}),n(()=>{u("back-forward-cache",l.navigationId,l.navigationInteractionId,l.navigationURL,a),s(i)}),setTimeout(i))}))},I=0,j=1/0,q=0,O=e=>{for(let t of e)t.interactionId&&(j=Math.min(j,t.interactionId),I=(q=Math.max(q,t.interactionId))?(q-j)/7+1:0)},E=()=>e?I:performance.interactionCount??0;class M{u=0;v=[];m=new Map;p;T;_(){return E()-this.u}M(){this.u=E(),this.v.length=0,this.m.clear()}L(e){let t=this._(),r=Math.min(this.v.length-1,Math.floor(t/50));return t&&-1===r&&("soft-navigation"===e||"back-forward-cache"===e)?{P:8,id:-1,entries:[]}:this.v[r]}h(e){if(this.p?.(e),!e.interactionId)return;let t=this.v.at(-1),r=this.m.get(e.interactionId);if(r||this.v.length<10||e.duration>t.P){if(r?e.duration>r.P?(r.entries=[e],r.P=e.duration):e.duration===r.P&&e.startTime===r.entries[0].startTime&&r.entries.push(e):(r={id:e.interactionId,entries:[e],P:e.duration},this.m.set(r.id,r),this.v.push(r)),this.v.sort((e,t)=>t.P-e.P),this.v.length>10)for(let e of this.v.splice(10))this.m.delete(e.id);this.T?.(r)}}}let F=e=>{let t=1e3*("requestIdleCallback"in globalThis),r=globalThis.requestIdleCallback||setTimeout,i=globalThis.cancelIdleCallback||clearTimeout;if("hidden"===document.visibilityState)e();else{let a=C(e),n=-1,o=()=>{i(n),a()};addEventListener("visibilitychange",o,{once:!0,capture:!0}),n=r(()=>{removeEventListener("visibilitychange",o,{capture:!0}),a()},{timeout:t})}},A=[200,500],L=(t,r={})=>{if(!globalThis.PerformanceEventTiming||!("interactionId"in PerformanceEventTiming.prototype))return;let i=p();k(()=>{"interactionCount"in performance||e||(e=b(["event"],O,{durationThreshold:0}));let s,l=g("INP"),c=y(r,M),u=(e,i,a,n,u)=>{c.M(),s=o(t,l=g("INP",-1,e,i,a,n,u),A,r.reportAllChanges)},d=()=>{let e=c.L(l.navigationType);e&&e.P!==l.value&&(l.value=e.P,l.entries=e.entries,s())},h=e=>{d(),s(!0),u("soft-navigation",e.navigationId,e.interactionId,e.name,e.startTime)},f=(e,t=!1)=>{F(()=>{for(let t of e)"soft-navigation"!==t.entryType?c.h(t):h(t);d(),t&&s(!0)})},p=["event","first-input"];x(r)&&p.push("soft-navigation");let m=b(p,f,{...r,durationThreshold:r.durationThreshold??40});s=o(t,l,A,r.reportAllChanges),m&&(i.onHidden(()=>{f(m.takeRecords(),!0)}),n(()=>{u("back-forward-cache",l.navigationId,l.navigationInteractionId,l.navigationURL,a)}))})};class D{p;l;h(e){this.p?.(e)}}let R=[2500,4e3],Q=(e,t={})=>{let r=!1,i=x(t);k(()=>{let l,u=p(),d=g("LCP"),h=y(t,D),f=(i,a,n,s,c)=>{l=o(e,d=g("LCP",-1,i,a,n,s,c),R,t.reportAllChanges),r=!1,"soft-navigation"===i&&(u=p(!0))},m=e=>{h.l&&e.navigationId&&w(h.l,e),r||l(!0),f("soft-navigation",e.navigationId,e.interactionId,e.name,e.startTime);let t=e.getLargestInteractionContentfulPaint?.();t&&v([t])},v=e=>{for(let r of(t.reportAllChanges||i||(e=e.slice(-1)),e)){if(!r)continue;if("soft-navigation"===r.entryType){m(r);continue}let e=0,t=[],i=r.startTime;if("largest-contentful-paint"===r.entryType)e=Math.max(r.startTime-c(),0),h.h(r),t=[r];else if("interaction-contentful-paint"===r.entryType){if(!d.navigationId||"interactionId"in r&&r.interactionId!=d.navigationInteractionId)continue;e=Math.max((i=r.largestContentfulPaint?.renderTime||0)-r.startTime,0),r.largestContentfulPaint&&(h.h(r.largestContentfulPaint),t=[r.largestContentfulPaint])}i<u.firstHiddenTime&&(d.value=e,d.entries=t,l())}},x=["largest-contentful-paint"];i&&x.push("interaction-contentful-paint","soft-navigation");let C=b(x,v);if(C){l=o(e,d,R,t.reportAllChanges);let c=["keydown","click","visibilitychange"],u=e=>{if(e.isTrusted&&!r){let e=d.id;F(()=>{if(!r){if(!i)for(let e of(C.disconnect(),c))removeEventListener(e,u,{capture:!0});e===d.id&&(r=!0,l(!0))}})}};for(let e of c)addEventListener(e,u,{capture:!0});n(i=>{f("back-forward-cache",d.navigationId,d.navigationInteractionId,d.navigationURL,a),l=o(e,d,R,t.reportAllChanges),s(()=>{d.value=performance.now()-i.timeStamp,r=!0,l(!0)})})}})},N=[800,1800],U=e=>{document.prerendering?k(()=>U(e)):"complete"!==document.readyState?addEventListener("load",()=>U(e),!0):setTimeout(e)},H=(e,t={})=>{let r=x(t),i=g("TTFB"),s=o(e,i,N,t.reportAllChanges);U(()=>{let u=l();if(u){let l=u.responseStart;i.value=Math.max(l-c(),0),i.entries=[u],s(!0),n(()=>{(s=o(e,i=g("TTFB",0,"back-forward-cache",i.navigationId,i.navigationInteractionId,i.navigationURL,a),N,t.reportAllChanges))(!0)}),r&&b(["soft-navigation"],r=>{r.forEach(r=>{r.navigationId&&((i=g("TTFB",0,"soft-navigation",r.navigationId,r.interactionId,r.name,r.startTime)).entries=[r],(s=o(e,i,N,t.reportAllChanges))(!0))})},t)}})};t.exports=i}()},133291,(e,t,r)=>{t.exports=e.r(420018)},303115,e=>{"use strict";var t=e.i(391398),r=e.i(191788),i=e.i(760814);let a=i.Q`
  /**
   * Design Token Variables
   * Source: build/css/variables.css
   */
:root {
  --color-dark-opacity-10: rgba(0, 0, 0, 0.1);
  --color-dark-opacity-12: rgba(0, 0, 0, 0.12);
  --color-dark-opacity-16: rgba(0, 0, 0, 0.16);
  --color-dark-opacity-20: rgba(0, 0, 0, 0.2);
  --color-dark-opacity-30: rgba(0, 0, 0, 0.3);
  --color-dark-opacity-40: rgba(0, 0, 0, 0.4);
  --color-dark-opacity-50: rgba(0, 0, 0, 0.5);
  --color-dark-opacity-60: rgba(0, 0, 0, 0.6);
  --color-dark-opacity-70: rgba(0, 0, 0, 0.7);
  --color-dark-opacity-80: rgba(0, 0, 0, 0.8);
  --color-dark-opacity-90: rgba(0, 0, 0, 0.9);
  --color-dark-opacity-100: #000000;
  --color-dark-opacity-00: rgba(0, 0, 0, 0);
  --color-dark-opacity-08: rgba(0, 0, 0, 0.08);
  --color-guidance-bright-green: #d3fa99;
  --color-guidance-error: #eb5757;
  --color-guidance-lemongrass: #e9f0ca;
  --color-guidance-warning: #ebb057;
  --color-light-opacity-10: rgba(255, 255, 255, 0.1);
  --color-light-opacity-12: rgba(255, 255, 255, 0.12);
  --color-light-opacity-16: rgba(255, 255, 255, 0.16);
  --color-light-opacity-20: rgba(255, 255, 255, 0.2);
  --color-light-opacity-30: rgba(255, 255, 255, 0.3);
  --color-light-opacity-40: rgba(255, 255, 255, 0.4);
  --color-light-opacity-50: rgba(255, 255, 255, 0.5);
  --color-light-opacity-60: rgba(255, 255, 255, 0.6);
  --color-light-opacity-70: rgba(255, 255, 255, 0.7);
  --color-light-opacity-80: rgba(255, 255, 255, 0.8);
  --color-light-opacity-90: rgba(255, 255, 255, 0.9);
  --color-light-opacity-100: #ffffff;
  --color-light-opacity-00: rgba(255, 255, 255, 0);
  --color-light-opacity-08: rgba(255, 255, 255, 0.08);
  --color-neutral-cool-neutral-20: #f9f9f9;
  --color-neutral-cool-neutral-40: #efefef;
  --color-neutral-cool-neutral-60: #e6e6e6;
  --color-neutral-faded-green-20: #d2d8d0;
  --color-neutral-faded-green-40: #a4b0a1;
  --color-neutral-faded-green-60: #778971;
  --color-neutral-foam-white: #eff1e4;
  --color-neutral-frosted-glass-08: rgba(87, 94, 85, 0.08);
  --color-neutral-frosted-glass-35: rgba(87, 94, 85, 0.35);
  --color-neutral-yellowish-white: #f6f7ef;
  --color-primary-seed-green: #1c3a13;
  --color-primary-seed-green-05: rgba(28, 58, 19, 0.05);
  --color-primary-seed-green-10: rgba(28, 58, 19, 0.1);
  --color-primary-seed-green-15: rgba(28, 58, 19, 0.15);
  --color-primary-seed-green-20: rgba(28, 58, 19, 0.2);
  --color-primary-seed-green-50: rgba(28, 58, 19, 0.5);
  --color-primary-seed-green-70: rgba(28, 58, 19, 0.7);
  --color-primary-snow-white: #fcfcf7;
  --color-primary-snow-white-10: rgba(252, 252, 247, 0.1);
  --color-primary-snow-white-20: rgba(252, 252, 247, 0.2);
  --color-primary-snow-white-50: rgba(252, 252, 247, 0.5);
  --color-primary-snow-white-70: rgba(252, 252, 247, 0.7);
  --color-primary-soft-green: #3d5b34;
  --color-primary-white: #ffffff;
  --font-family-brand: "Seed Sans";
  --font-family-brand-mono: "Seed Sans Mono";
  --font-size-250: 0.625rem;
  --font-size-300: 0.75rem;
  --font-size-350: 0.875rem;
  --font-size-400: 1rem;
  --font-size-450: 1.125rem;
  --font-size-500: 1.25rem;
  --font-size-600: 1.5rem;
  --font-size-800: 2rem;
  --font-size-1000: 2.5rem;
  --font-size-1200: 3rem;
  --font-size-1600: 4rem;
  --opacity-10: 0.1;
  --opacity-20: 0.2;
  --opacity-30: 0.3;
  --opacity-40: 0.4;
  --opacity-50: 0.5;
  --opacity-60: 0.6;
  --opacity-70: 0.7;
  --opacity-80: 0.8;
  --opacity-90: 0.9;
  --opacity-100: 1;
  --opacity-00: 0;
  --products-am-02-dark: #9f995b;
  --products-am-02-highlight: #fff593;
  --products-am-02-light: #faf7d3;
  --products-am-02-primary: #eae081;
  --products-dm-02-dark: #757c5d;
  --products-dm-02-highlight: #dcf194;
  --products-dm-02-light: #ecf2d7;
  --products-dm-02-primary: #b7c194;
  --products-dvs-01-dark: #6a4540;
  --products-dvs-01-highlight: #e7938e;
  --products-dvs-01-light: #e0cdca;
  --products-dvs-01-primary: #844b4a;
  --products-pm-02-dark: #698e79;
  --products-pm-02-highlight: #c9f3db;
  --products-pm-02-light: #ebf5ef;
  --products-pm-02-primary: #b0d1be;
  --size-100: 0.25rem;
  --size-200: 0.5rem;
  --size-300: 0.75rem;
  --size-400: 1rem;
  --size-600: 1.5rem;
  --size-800: 2rem;
  --size-1000: 2.5rem;
  --size-1200: 3rem;
  --size-1400: 3.5rem;
  --size-1600: 4rem;
  --size-1800: 4.5rem;
  --size-2000: 5rem;
  --size-2500: 6.25rem;
  --size-25000: 62.5rem;
  --size-00: 0;
  --size-025: 0.0625rem;
  --size-037: 0.09375rem;
  --size-050: 0.125rem;
  --actions-bright: var(--color-primary-white);
  --actions-inverse: var(--color-primary-snow-white);
  --actions-primary: var(--color-primary-seed-green);
  --active: var(--opacity-70);
  --column-compact: var(--size-300);
  --column-default: var(--size-100);
  --column-medium: var(--size-200);
  --disabled: var(--opacity-40);
  --fill-brand: var(--color-primary-seed-green);
  --fill-brand-subtle: var(--color-primary-soft-green);
  --fill-bright: var(--color-primary-white);
  --fill-neutral-dark: var(--color-neutral-cool-neutral-60);
  --fill-neutral-light: var(--color-neutral-cool-neutral-20);
  --fill-neutral-medium: var(--color-neutral-cool-neutral-40);
  --fill-primary: var(--color-primary-snow-white);
  --fill-secondary: var(--color-neutral-yellowish-white);
  --fill-tertiary: var(--color-neutral-foam-white);
  --focused: var(--opacity-80);
  --guidance-primary: var(--color-guidance-bright-green);
  --guidance-secondary: var(--color-guidance-lemongrass);
  --gutter-large: var(--size-600);
  --gutter-medium: var(--size-400);
  --gutter-none: var(--size-00);
  --gutter-small: var(--size-200);
  --hover: var(--opacity-80);
  --margin-giant: var(--size-2000);
  --margin-large: var(--size-600);
  --margin-medium: var(--size-400);
  --margin-none: var(--size-00);
  --margin-small: var(--size-200);
  --outline-error: var(--color-guidance-error);
  --outline-light: var(--color-primary-snow-white);
  --outline-light-20: var(--color-primary-snow-white-20);
  --outline-neutral: var(--color-neutral-faded-green-20);
  --outline-primary: var(--color-primary-seed-green);
  --outline-primary-10: var(--color-primary-seed-green-10);
  --page-grid-column: var(--size-200);
  --page-grid-gutter: var(--size-400);
  --page-grid-margin: var(--size-400);
  --radius-full: var(--size-25000);
  --radius-lg: var(--size-600);
  --radius-md: var(--size-400);
  --radius-sm: var(--size-200);
  --radius-xl: var(--size-800);
  --radius-xs: var(--size-100);
  --scrim-dark-20: var(--color-dark-opacity-20);
  --scrim-dark-50: var(--color-dark-opacity-50);
  --scrim-glass-dark-08: var(--color-neutral-frosted-glass-08);
  --scrim-glass-dark-35: var(--color-neutral-frosted-glass-35);
  --scrim-glass-light-10: var(--color-primary-snow-white-10);
  --scrim-glass-light-20: var(--color-primary-snow-white-20);
  --spacing-4: var(--size-100);
  --spacing-8: var(--size-200);
  --spacing-16: var(--size-400);
  --spacing-24: var(--size-600);
  --spacing-32: var(--size-800);
  --spacing-40: var(--size-1000);
  --spacing-48: var(--size-1200);
  --spacing-56: var(--size-1400);
  --spacing-64: var(--size-1600);
  --spacing-72: var(--size-1800);
  --spacing-80: var(--size-2000);
  --state-layer-dark-disabled: var(--color-dark-opacity-40);
  --state-layer-dark-enabled: var(--color-dark-opacity-00);
  --state-layer-dark-focused: var(--color-dark-opacity-12);
  --state-layer-dark-hovered: var(--color-dark-opacity-08);
  --state-layer-dark-pressed: var(--color-dark-opacity-12);
  --state-layer-inner-focused-fixed: var(--color-primary-snow-white);
  --state-layer-light-disabled: var(--color-light-opacity-60);
  --state-layer-light-enabled: var(--color-light-opacity-00);
  --state-layer-light-focused: var(--color-light-opacity-12);
  --state-layer-light-hovered: var(--color-light-opacity-08);
  --state-layer-light-pressed: var(--color-light-opacity-12);
  --stroke-active: var(--size-037);
  --stroke-default: var(--size-025);
  --text-disabled: var(--color-primary-seed-green-50);
  --text-error: var(--color-guidance-error);
  --text-inverse-disabled: var(--color-primary-snow-white-50);
  --text-inverse-primary: var(--color-primary-snow-white);
  --text-inverse-secondary: var(--color-primary-snow-white-70);
  --text-primary: var(--color-primary-seed-green);
  --text-secondary: var(--color-primary-seed-green-70);
  --text-warning: var(--color-guidance-warning);
  --state-layer-outer-focused-fixed: var(--outline-primary);
}


  /**
   * Figma Styles - CSS Classes
   * Source: build/css/styles.css
   */
.text-body-lg-bold {
  font-family: "Seed Sans";
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.18px;
  line-height: 140%;
}

.text-body-lg-reg {
  font-family: "Seed Sans";
  font-size: 18px;
  font-weight: 350;
  letter-spacing: -0.18px;
  line-height: 140%;
}

.text-body-med-bold {
  font-family: "Seed Sans";
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.16px;
  line-height: 140%;
}

.text-body-med-reg {
  font-family: "Seed Sans";
  font-size: 16px;
  font-weight: 350;
  letter-spacing: -0.16px;
  line-height: 140%;
}

.text-body-sm-bold {
  font-family: "Seed Sans";
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.14px;
  line-height: 140%;
}

.text-body-sm-reg {
  font-family: "Seed Sans";
  font-size: 14px;
  font-weight: 350;
  letter-spacing: -0.14px;
  line-height: 140%;
}

.text-body-xl-bold {
  font-family: "Seed Sans";
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.2px;
  line-height: 140%;
}

.text-body-xl-reg {
  font-family: "Seed Sans";
  font-size: 20px;
  font-weight: 350;
  letter-spacing: -0.2px;
  line-height: 140%;
}

.text-body-xs-bold {
  font-family: "Seed Sans";
  font-size: 12px;
  font-weight: 500;
  letter-spacing: -0.06px;
  line-height: 140%;
}

.text-body-xs-reg {
  font-family: "Seed Sans";
  font-size: 12px;
  font-weight: 350;
  letter-spacing: -0.06px;
  line-height: 140%;
}

.text-body-xxs-reg {
  font-family: "Seed Sans";
  font-size: 10px;
  font-weight: 350;
  letter-spacing: -0.05px;
  line-height: 140%;
}

.text-display-lg-reg {
  font-family: "Seed Sans";
  font-size: 64px;
  font-weight: 350;
  letter-spacing: -1.28px;
  line-height: 110%;
}

.text-display-lg-mobile-reg {
  font-family: "Seed Sans";
  font-size: 48px;
  font-weight: 350;
  letter-spacing: -0.96px;
  line-height: 110%;
}

.text-display-med-reg {
  font-family: "Seed Sans";
  font-size: 48px;
  font-weight: 350;
  letter-spacing: -0.96px;
  line-height: 100%;
}

.text-display-sm-reg {
  font-family: "Seed Sans";
  font-size: 40px;
  font-weight: 350;
  letter-spacing: -0.8px;
  line-height: 110%;
}

.text-display-sm-mobile-reg {
  font-family: "Seed Sans";
  font-size: 40px;
  font-weight: 350;
  letter-spacing: -0.8px;
  line-height: 110%;
}

.text-eyebrow-xs-bold {
  font-family: "Seed Sans";
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.24px;
  line-height: 110%;
}

.effect-frosted-glass-light {
  backdrop-filter: blur(19px);
  -webkit-backdrop-filter: blur(19px);
}

.effect-frosted-glass-strong {
  backdrop-filter: blur(37.5px);
  -webkit-backdrop-filter: blur(37.5px);
}

.text-mono-lg-reg {
  font-family: "Seed Sans Mono";
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0px;
  line-height: 110%;
}

.text-mono-sm-reg {
  font-family: "Seed Sans Mono";
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0px;
  line-height: 110%;
}

.shadow-subtle-shadow {
  box-shadow: 0px 4px 30px 0px rgba(0, 0, 0, 0.07999999821186066);
}

.text-title-lg-reg {
  font-family: "Seed Sans";
  font-size: 32px;
  font-weight: 350;
  letter-spacing: -0.64px;
  line-height: 110%;
}

.text-title-sm-reg {
  font-family: "Seed Sans";
  font-size: 24px;
  font-weight: 350;
  letter-spacing: -0.36px;
  line-height: 120.00000762939453%;
}


`;var n=e.i(958678),o=e.i(271568),s=e.i(816179),l=e.i(596639),c=e.i(855938),u=e.i(813108),d=e.i(487478),h=e.i(341949),f=e.i(401856);let p=({stroke:e="var(--fill-brand)",size:r="16"})=>(0,t.jsx)("svg",{width:r,height:r,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M2.5 8.5L6 12L13.5 4.5",stroke:e,strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),g=({stroke:e="var(--text-error)",size:r="16"})=>(0,t.jsxs)("svg",{width:r,height:r,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[(0,t.jsx)("circle",{cx:"8",cy:"8",r:"6.5",stroke:e,strokeWidth:"1.5"}),(0,t.jsx)("path",{d:"M8 5V8.5",stroke:e,strokeWidth:"1.5",strokeLinecap:"round"}),(0,t.jsx)("circle",{cx:"8",cy:"11",r:"0.75",fill:e})]}),m=(0,i.U)(d.f.div).withConfig({displayName:"Snackbar__Wrapper",componentId:"sc-8296994e-0"})`
  position: fixed;
  bottom: 16px;
  left: 16px;
  right: 16px;
  z-index: 10000;

  @media ${h.w} {
    left: auto;
    right: 17px;
    bottom: 19px;
    width: 343px;
  }
`,y=i.U.div.withConfig({displayName:"Snackbar__Container",componentId:"sc-8296994e-1"})`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-radius: 16px;
  background-color: ${({$variant:e})=>"error"===e?"#FFF6F5":"var(--fill-primary)"};
  box-shadow: 0px 4px 30px 0px rgba(0, 0, 0, 0.08);

  @media ${h.w} {
    background-color: ${({$variant:e})=>"error"===e?"#FFF6F5":"rgba(252, 252, 247, 0.8)"};
    backdrop-filter: blur(8px);
  }
`,v=i.U.div.withConfig({displayName:"Snackbar__IconWrapper",componentId:"sc-8296994e-2"})`
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`,b=i.U.p.withConfig({displayName:"Snackbar__Message",componentId:"sc-8296994e-3"})`
  ${f.N};
  color: var(--fill-brand);
  margin: 0;
  padding: 0 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
`,x=({message:e,variant:i="success",duration:a=5e3,onDismiss:n})=>{let o=(0,r.useRef)(null),s=(0,r.useRef)(a),l=(0,r.useRef)(Date.now()),c=(0,r.useCallback)(()=>{o.current&&(clearTimeout(o.current),o.current=null)},[]),u=(0,r.useCallback)(()=>{c(),l.current=Date.now(),o.current=setTimeout(n,s.current)},[n,c]),d=(0,r.useCallback)(()=>{o.current&&(c(),s.current=Math.max(0,s.current-(Date.now()-l.current)))},[c]);return(0,r.useEffect)(()=>(u(),c),[u,c]),(0,t.jsx)(m,{role:"status",initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:12},transition:{duration:.3,ease:"easeOut"},onMouseEnter:d,onMouseLeave:u,onFocus:d,onBlur:u,tabIndex:-1,children:(0,t.jsxs)(y,{$variant:i,children:[(0,t.jsx)(v,{children:"error"===i?(0,t.jsx)(g,{}):(0,t.jsx)(p,{})}),(0,t.jsx)(b,{children:e})]})})};var w=e.i(524083),C=e.i(61976);let S=(0,r.createContext)({showSnackbar:()=>{}}),k=({children:e})=>{let[i,a]=(0,r.useState)(null),[n,o]=(0,r.useState)(0),s=(0,r.useCallback)(e=>{a(e),o(e=>e+1)},[]);(0,r.useEffect)(()=>{let e=(0,w.f)("pendingSnackbar");e&&((0,C.f)("pendingSnackbar"),s(e))},[]);let l=(0,r.useCallback)(()=>{a(null)},[]);return(0,t.jsxs)(S.Provider,{value:{showSnackbar:s},children:[e,(0,t.jsx)(u.f,{children:i&&(0,t.jsx)(x,{message:i.message,variant:i.variant,duration:i.duration,onDismiss:l},n)})]})};var P=e.i(833874),T=e.i(908178),_=e.i(456298),z=e.i(84813),I=e.i(465235),j=e.i(895564),q=class extends j.f{constructor(e={}){super(),this.config=e,this.#e=new Map}#e;build(e,t,r){let i=t.queryKey,a=t.queryHash??(0,_.J)(i,t),n=this.get(a);return n||(n=new z.X({client:e,queryKey:i,queryHash:a,options:e.defaultQueryOptions(t),state:r,defaultOptions:e.getQueryDefaults(i)}),this.add(n)),n}add(e){this.#e.has(e.queryHash)||(this.#e.set(e.queryHash,e),this.notify({type:"added",query:e}))}remove(e){let t=this.#e.get(e.queryHash);t&&(e.destroy(),t===e&&this.#e.delete(e.queryHash),this.notify({type:"removed",query:e}))}clear(){I.f.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let t={exact:!0,...e};return this.getAll().find(e=>(0,_.N)(t,e))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter(t=>(0,_.N)(e,t)):t}notify(e){I.f.batch(()=>{this.listeners.forEach(t=>{t(e)})})}onFocus(){I.f.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){I.f.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}},O=e.i(948123),E=j,M=class extends E.f{constructor(e={}){super(),this.config=e,this.#t=new Set,this.#r=new Map,this.#i=0}#t;#r;#i;build(e,t,r){let i=new O.I({client:e,mutationCache:this,mutationId:++this.#i,options:e.defaultMutationOptions(t),state:r});return this.add(i),i}add(e){this.#t.add(e);let t=F(e);if("string"==typeof t){let r=this.#r.get(t);r?r.push(e):this.#r.set(t,[e])}this.notify({type:"added",mutation:e})}remove(e){if(this.#t.delete(e)){let t=F(e);if("string"==typeof t){let r=this.#r.get(t);if(r)if(r.length>1){let t=r.indexOf(e);-1!==t&&r.splice(t,1)}else r[0]===e&&this.#r.delete(t)}}this.notify({type:"removed",mutation:e})}canRun(e){let t=F(e);if("string"!=typeof t)return!0;{let r=this.#r.get(t),i=r?.find(e=>"pending"===e.state.status);return!i||i===e}}runNext(e){let t=F(e);if("string"!=typeof t)return Promise.resolve();{let r=this.#r.get(t)?.find(t=>t!==e&&t.state.isPaused);return r?.continue()??Promise.resolve()}}clear(){I.f.batch(()=>{this.#t.forEach(e=>{this.notify({type:"removed",mutation:e})}),this.#t.clear(),this.#r.clear()})}getAll(){return Array.from(this.#t)}find(e){let t={exact:!0,...e};return this.getAll().find(e=>(0,_.L)(t,e))}findAll(e={}){return this.getAll().filter(t=>(0,_.L)(e,t))}notify(e){I.f.batch(()=>{this.listeners.forEach(t=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter(e=>e.state.isPaused);return I.f.batch(()=>Promise.all(e.map(e=>e.continue().catch(_.z))))}};function F(e){return e.options.scope?.id}var A=e.i(879971),L=e.i(490140);function D(e){return{onFetch:(t,r)=>{let i=t.options,a=t.fetchOptions?.meta?.fetchMore?.direction,n=t.state.data?.pages||[],o=t.state.data?.pageParams||[],s={pages:[],pageParams:[]},l=0,c=async()=>{let r=!1,c=(0,_.W)(t.options,t.fetchOptions),u=async(e,i,a)=>{let n;if(r)return Promise.reject();if(null==i&&e.pages.length)return Promise.resolve(e);let o=(n={client:t.client,queryKey:t.queryKey,pageParam:i,direction:a?"backward":"forward",meta:t.options.meta},(0,_.d)(n,()=>t.signal,()=>r=!0),n),s=await c(o),{maxPages:l}=t.options,u=a?_.R:_.E;return{pages:u(e.pages,s,l),pageParams:u(e.pageParams,i,l)}};if(a&&n.length){let e="backward"===a,t={pages:n,pageParams:o},r=(e?function(e,{pages:t,pageParams:r}){return t.length>0?e.getPreviousPageParam?.(t[0],t,r[0],r):void 0}:R)(i,t);s=await u(t,r,e)}else{let t=e??n.length;do{let e=0===l?o[0]??i.initialPageParam:R(i,s);if(l>0&&null==e)break;s=await u(s,e),l++}while(l<t)}return s};t.options.persister?t.fetchFn=()=>t.options.persister?.(c,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},r):t.fetchFn=c}}}function R(e,{pages:t,pageParams:r}){let i=t.length-1;return t.length>0?e.getNextPageParam(t[i],t,r[i],r):void 0}var Q=class{#a;#n;#o;#s;#l;#c;#u;#d;constructor(e={}){this.#a=e.queryCache||new q,this.#n=e.mutationCache||new M,this.#o=e.defaultOptions||{},this.#s=new Map,this.#l=new Map,this.#c=0}mount(){this.#c++,1===this.#c&&(this.#u=A.f.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#a.onFocus())}),this.#d=L.f.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#a.onOnline())}))}unmount(){this.#c--,0===this.#c&&(this.#u?.(),this.#u=void 0,this.#d?.(),this.#d=void 0)}isFetching(e){return this.#a.findAll({...e,fetchStatus:"fetching"}).length}isMutating(e){return this.#n.findAll({...e,status:"pending"}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return this.#a.get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),r=this.#a.build(this,t),i=r.state.data;return void 0===i?this.fetchQuery(e):(e.revalidateIfStale&&r.isStaleByTime((0,_.H)(t.staleTime,r))&&this.prefetchQuery(t),Promise.resolve(i))}getQueriesData(e){return this.#a.findAll(e).map(({queryKey:e,state:t})=>[e,t.data])}setQueryData(e,t,r){let i=this.defaultQueryOptions({queryKey:e}),a=this.#a.get(i.queryHash),n=a?.state.data,o=(0,_.b)(t,n);if(void 0!==o)return this.#a.build(this,i).setData(o,{...r,manual:!0})}setQueriesData(e,t,r){return I.f.batch(()=>this.#a.findAll(e).map(({queryKey:e})=>[e,this.setQueryData(e,t,r)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return this.#a.get(t.queryHash)?.state}removeQueries(e){let t=this.#a;I.f.batch(()=>{t.findAll(e).forEach(e=>{t.remove(e)})})}resetQueries(e,t){let r=this.#a;return I.f.batch(()=>(r.findAll(e).forEach(e=>{e.reset()}),this.refetchQueries({type:"active",...e},t)))}cancelQueries(e,t={}){let r={revert:!0,...t};return Promise.all(I.f.batch(()=>this.#a.findAll(e).map(e=>e.cancel(r)))).then(_.z).catch(_.z)}invalidateQueries(e,t={}){return I.f.batch(()=>(this.#a.findAll(e).forEach(e=>{e.invalidate()}),e?.refetchType==="none")?Promise.resolve():this.refetchQueries({...e,type:e?.refetchType??e?.type??"active"},t))}refetchQueries(e,t={}){let r={...t,cancelRefetch:t.cancelRefetch??!0};return Promise.all(I.f.batch(()=>this.#a.findAll(e).filter(e=>!e.isDisabled()&&!e.isStatic()).map(e=>{let t=e.fetch(void 0,r);return r.throwOnError||(t=t.catch(_.z)),"paused"===e.state.fetchStatus?Promise.resolve():t}))).then(_.z)}fetchQuery(e){let t=this.defaultQueryOptions(e);void 0===t.retry&&(t.retry=!1);let r=this.#a.build(this,t);return r.isStaleByTime((0,_.H)(t.staleTime,r))?r.fetch(t):Promise.resolve(r.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(_.z).catch(_.z)}fetchInfiniteQuery(e){return e.behavior=D(e.pages),this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(_.z).catch(_.z)}ensureInfiniteQueryData(e){return e.behavior=D(e.pages),this.ensureQueryData(e)}resumePausedMutations(){return L.f.isOnline()?this.#n.resumePausedMutations():Promise.resolve()}getQueryCache(){return this.#a}getMutationCache(){return this.#n}getDefaultOptions(){return this.#o}setDefaultOptions(e){this.#o=e}setQueryDefaults(e,t){this.#s.set((0,_.q)(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...this.#s.values()],r={};return t.forEach(t=>{(0,_.P)(e,t.queryKey)&&Object.assign(r,t.defaultOptions)}),r}setMutationDefaults(e,t){this.#l.set((0,_.q)(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...this.#l.values()],r={};return t.forEach(t=>{(0,_.P)(e,t.mutationKey)&&Object.assign(r,t.defaultOptions)}),r}defaultQueryOptions(e){if(e._defaulted)return e;let t={...this.#o.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};return t.queryHash||(t.queryHash=(0,_.J)(t.queryKey,t)),void 0===t.refetchOnReconnect&&(t.refetchOnReconnect="always"!==t.networkMode),void 0===t.throwOnError&&(t.throwOnError=!!t.suspense),!t.networkMode&&t.persister&&(t.networkMode="offlineFirst"),t.queryFn===_.V&&(t.enabled=!1),t}defaultMutationOptions(e){return e?._defaulted?e:{...this.#o.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#a.clear(),this.#n.clear()}},N=e.i(285700),U=e.i(203828),H=e.i(869436),B=e.i(133291),W=e.i(92262),K=e.i(738396),$=e.i(781936);let V={};var X=e.i(531530);let G="pending_shopify_login";var J=e.i(677755),Y=e.i(435187),Z=e.i(833021),ee=e.i(333592),et=e.i(158418);let er=[...Object.keys(V),"cf_ds01_pdp_jan2026_v1","cf_ds_quiz_pdp_feb_2026_v2"],ei=()=>{let e=(0,U.useRouter)(),{userState:t}=(0,r.useContext)(l.q),i=(0,r.useRef)(new Map),a=(0,r.useRef)(1),n=(0,r.useRef)(!1),o=(0,r.useRef)(t);o.current=t;let s=(0,r.useRef)(e.isPreview);return s.current=e.isPreview,(()=>{let{userState:e}=(0,r.useContext)(l.q),{userCart:t}=(0,r.useContext)(c.$),{products:i}=(0,r.useContext)(P.R),a=(0,r.useRef)(!1);(0,r.useEffect)(()=>{if(a.current||!(0,w.f)(G)||!e?.externalId)return;(0,C.f)(G,null),a.current=!0;let t=(0,X.k)("seed_shopify_cart_items");(0,H.z)("Login",{info:"Login",social:"Shopify",source:"navbar",cartItems:t})},[e,t,i])})(),(()=>{let{userState:e,isLoadingUser:t}=(0,r.useContext)(l.q),{data:i}=(0,Y.X)(),a=!t&&!!e?.email;(0,r.useEffect)(()=>{if(!a||!i)return;let e=i.length>0&&!i.some(Z.l);(0,J.setCookie)(null,"_seed_winback",String(e),{maxAge:31536e3,path:"/"})},[a,i])})(),(0,B.useReportWebVitals)(e=>{i.current.has(e.name)||i.current.set(e.name,e.value)}),(0,r.useEffect)(()=>{(()=>{let e=new URLSearchParams(window.location.search),t={};for(let[r,i]of e.entries())t[r.toLowerCase()]=i;let r=t.utm_campaign,i=t.utm_source,a=t.utm_medium,n=t.utm_term,o=t.utm_content,s=t.utm_id;r&&(null===(0,X.k)("utm_campaign_first")&&(0,ee.f)("utm_campaign_first",r),(0,ee.f)("utm_campaign_last",r)),i&&(null===(0,X.k)("utm_source_first")&&(0,ee.f)("utm_source_first",i),(0,ee.f)("utm_source_last",i)),a&&(null===(0,X.k)("utm_medium_first")&&(0,ee.f)("utm_medium_first",a),(0,ee.f)("utm_medium_last",a)),n&&(null===(0,X.k)("utm_term_first")&&(0,ee.f)("utm_term_first",n),(0,ee.f)("utm_term_last",n)),o&&(null===(0,X.k)("utm_content_first")&&(0,ee.f)("utm_content_first",o),(0,ee.f)("utm_content_last",o)),s&&null===(0,X.k)("utm_id_first")&&(0,ee.f)("utm_id_first",s),(r||s)&&(0,ee.f)("utm_id_last",s)})(),(0,W.o)(),W.U.ready(()=>{if(n.current||(n.current=!0,window.location.pathname===et.C))return;let e=(0,K.P)();if(e&&Object.entries(e).forEach(([e,t])=>{er.includes(e)&&((0,H.z)("Experiment Viewed",{experimentName:e,variationName:t}),"string"==typeof t&&(0,$.U)(e,t))}),!s.current){let e;Promise.all([(e=["FCP","TTFB"],new Promise(t=>{let r=setInterval(()=>{e.every(e=>i.current.has(e))&&(clearInterval(r),t())},100);setTimeout(()=>{clearInterval(r),t()},300)})),new Promise(e=>{if(o.current?.email)return e();let t=setInterval(()=>{o.current?.email&&(clearInterval(t),e())},50);setTimeout(()=>{clearInterval(t),e()},300)})]).then(async()=>{let e={fcp:i.current.get("FCP")||0,ttfb:i.current.get("TTFB")||0,pageCounter:a.current},t=await (0,H.i)(o.current);t&&(e.userData=t),(0,H.h)(window.location.pathname,e),a.current+=1})}})},[]),(0,r.useEffect)(()=>{let t=async e=>{let t=await (0,H.i)(o.current);(0,H.h)(window.location.pathname,{path:window.location.pathname,url:`${window.location.origin}${e}`,title:document.title,pageCounter:a.current,...t?{userData:t}:{}}),a.current+=1},r=e=>{s.current||setTimeout(()=>{t(e)},1)};return e.events.on("routeChangeComplete",r),()=>{e.events.off("routeChangeComplete",r)}},[e.events]),null};var ea=e.i(74706),en=e.i(591995),eo=e.i(577138),es=e.i(686137),el=e.i(168489),ec=r,eu=e.i(720549),ed=e.i(329452),eh=e.i(363131),ef=e.i(137864);let ep=i.U.div.withConfig({displayName:"site-down__PageWrapper",componentId:"sc-8093c2f9-0"})`
  margin: 5rem 2rem;
  max-width: 1440px;

  h1 {
    color: var(--primary-green, #1c3a13);
    font-size: 40px;
    font-style: normal;
    font-weight: 350;
    line-height: 48px; /* 120% */
    letter-spacing: -0.4px;
  }

  @media (min-width: 769px) {
    margin: 5rem;
  }
`,eg=()=>(0,t.jsxs)(ef.f,{children:[(0,t.jsx)(a,{}),(0,t.jsxs)(ep,{children:[(0,t.jsx)(ed.f,{theme:{margin:"0 0 1rem 0 "},children:(0,t.jsx)("h1",{className:"title",children:"Sorry, Something Went Wrong"})}),(0,t.jsx)(ed.f,{theme:{margin:"0 0 1rem 0 "},children:(0,t.jsx)(eh.U,{children:"Something unexpected happened, and our team has been notified of this error."})}),(0,t.jsx)(ed.f,{theme:{margin:"0 0 1rem 0 "},children:(0,t.jsx)(eh.U,{children:"Refresh the page to continue."})}),(0,t.jsx)(ed.f,{children:(0,t.jsx)(eu.f,{theme:{maxWidth:"264px"},onClick:()=>{(0,H.z)("Button Clicked",{buttonName:"Refresh Page"}),window.location.reload()},children:"Refresh the Page"})})]})]});class em extends ec.default.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(e){return{hasError:!0}}componentDidUpdate(e){this.state.hasError&&e.resetKey!==this.props.resetKey&&this.setState({hasError:!1})}componentDidCatch(e,t){let{appProps:r}=this.props;(0,H.z)("Site Down",{page:r?.router?.pathname||"unknown",message:e,errorInfo:JSON.stringify(t)}),(0,$.q)(e,{source:"error_boundary",page:r?.router?.pathname||"unknown",componentStack:t.componentStack,errorBoundary:!0})}render(){return this.state.hasError?(0,t.jsx)(eg,{}):this.props.children}}var ey=e.i(194182),ev=e.i(897289);let eb=()=>{let e=(0,U.useRouter)(),{userState:i}=(0,r.useContext)(l.q),{experimentFlags:a}=(0,ea.X)(),[n,o]=(0,r.useState)(null),s=a[ea.l.DigitalGeniusChat];return((0,r.useEffect)(()=>{i&&e.pathname.startsWith("/account")&&(async()=>{try{let e=await (0,ev.R)();e?.token&&o(e.token)}catch(e){console.error("Failed to fetch chat token:",e)}})()},[i,e.pathname]),(0,r.useEffect)(()=>{!i&&window.dgchat&&(window.dgchat?.methods?.resetChat?.(),o(null))},[i]),((e,t,r,i)=>{if(!i)return!1;let a=!e.pathname.startsWith("/account")||!t,n=e.pathname.startsWith("/account/home")||e.pathname.startsWith("/account/journey")||"/account/refer"===e.pathname;return!a&&!n&&!!r})(e,i,n,s))?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(ey.default,{id:"dg-chat-config",strategy:"afterInteractive",dangerouslySetInnerHTML:{__html:`
            window.DG_CHAT_WIDGET_CONFIG = {
              "widgetId": "fc356064-be07-45c4-a753-6d26559b2c80",
              "env": "us",
              "metadata": {
                "auth_token": "${n}"
              }
            };
          `}}),(0,t.jsx)(ey.default,{id:"dg-chat-init",strategy:"afterInteractive",src:"https://chat.digitalgenius.com/init.js",onLoad:()=>{window.dgchat&&window.dgchat.init()}})]}):null};(0,el.default)(()=>e.A(72272),{loadableGenerated:{modules:[417752]}});let ex=(0,el.default)(()=>e.A(200507).then(e=>e.VisualEditing),{loadableGenerated:{modules:[612516]}});e.s(["default",0,e=>{let i,u,{Component:d,pageProps:h,err:f,...p}=e,[g]=(0,r.useState)(()=>new Q),[m,y]=(0,r.useState)(!1),v=(0,U.useRouter)();i=(0,U.useRouter)(),u=(0,r.useRef)(!1),(0,r.useEffect)(()=>{if(0===Object.keys(V).length)return;let e=e=>{if(!u.current)try{let t=new URL(e,window.location.origin),r=t.pathname,a=Object.values(V).find(e=>e.basePath===r);if(!a)return;let n=(0,K.P)(),o=Object.keys(V).find(e=>V[e]===a);if(!n){if(!o)return;let e=Object.keys(a.variants),t=["control",...e],r=Math.floor(Math.random()*t.length),i=t[r];document.cookie=`${K.T}=${encodeURIComponent(JSON.stringify({[o]:i}))}; path=/; max-age=31536000`,(0,H.z)("Experiment Viewed",{experimentName:o,variationName:i}),n={[o]:i}}if(!o||!n[o])return;let s=n[o],l=a.variants[s];if(l&&l!==r){u.current=!0;let e=l+t.search+t.hash;i.replace(e).finally(()=>{u.current=!1})}}catch(e){console.error("Error with experiment route change",e)}};return i.events.on("routeChangeStart",e),()=>{i.events.off("routeChangeStart",e)}},[i]);let b=d.getLayout??s.f;(0,r.useEffect)(()=>{(0,$.$)(),(0,en.D)(),(0,eo.l)(),(0,es.d)(),window.FBQ_SETUP=()=>{},o.U.Load()},[]);let x=(0,r.useRef)("");return(0,r.useEffect)(()=>{x.current=v.asPath,y(!0),window.__APP_HYDRATED__=!0},[]),(0,r.useEffect)(()=>{let e=["/is-ds01-right-for-you","/is-ds01-right-for-you-glp1"],t=t=>{if(e.includes(t))return window.location.href=t,!1},r=t=>{e.includes(x.current)&&document.querySelectorAll("head style").forEach(e=>{e.textContent?.includes("background-color: unset")&&(console.log("Found embeddables CSS, removing:",e),e.remove())}),x.current=t};return v.events.on("routeChangeComplete",r),v.events.on("routeChangeStart",t),()=>{v.events.off("routeChangeComplete",r),v.events.off("routeChangeStart",t)}},[v.events]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.default,{children:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("meta",{name:"viewport",content:"width=device-width, height=device-height, initial-scale=1"}),(0,t.jsx)("meta",{httpEquiv:"Content-Type",content:"text/html; charset=utf-8"})]})}),(0,t.jsx)(em,{appProps:p,children:(0,t.jsx)(N.P,{client:g,children:(0,t.jsxs)(ea.y,{children:[null,(0,t.jsx)(T.x,{children:(0,t.jsx)(P.j,{products:h.products,shopifyProducts:h.shopifyProducts,refillProducts:h.refillProducts,children:(0,t.jsx)(k,{children:(0,t.jsx)(l.k,{children:(0,t.jsxs)(c.X,{children:[(0,t.jsx)(ei,{}),(0,t.jsx)(a,{}),v.isPreview&&(0,t.jsx)(ex,{}),(0,t.jsx)(eb,{}),(0,t.jsx)(em,{appProps:p,resetKey:v.asPath,children:b((0,t.jsx)(d,{...h,err:f}),h)})]})})})})})]})})})]})}],303115)}]);

//# debugId=ff9aa95c-b5e0-5e8a-eceb-8291c462574b
//# sourceMappingURL=2l31e4nux6hhu.js.map