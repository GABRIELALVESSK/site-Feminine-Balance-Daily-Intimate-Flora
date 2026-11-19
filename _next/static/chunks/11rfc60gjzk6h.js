;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="02b1ec70-f6a3-3e63-5f5f-53cc36963f30")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,900827,(e,t,i)=>{let n="/seeduniversity";(window.__NEXT_P=window.__NEXT_P||[]).push([n,()=>e.r(310548)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([n])})},25646,(e,t,i)=>{t.exports=[{id:"Acupuncturist",name:"Acupuncturist"},{id:"Audiologist",name:"Audiologist"},{id:"Chiropractor",name:"Chiropractor"},{id:"Dentist",name:"Dentist"},{id:"Licensed Educational Psychologist",name:"Licensed Educational Psychologist"},{id:"Licensed Marriage and Family Therapist",name:"Licensed Marriage and Family Therapist"},{id:"Licensed Professional Clinical Counselor",name:"Licensed Professional Clinical Counselor"},{id:"Massage Therapist",name:"Massage Therapist"},{id:"Midwife",name:"Midwife"},{id:"Naturopathic Doctor",name:"Naturopathic Doctor"},{id:"Nurse",name:"Nurse"},{id:"Occupational Therapist",name:"Occupational Therapist"},{id:"Optometrist",name:"Optometrist"},{id:"Perfusionist",name:"Perfusionist"},{id:"Pharmacist",name:"Pharmacist"},{id:"Physical Therapist",name:"Physical Therapist"},{id:"Physician (MD or DO)",name:"Physician (MD or DO)"},{id:"Physician Assistant",name:"Physician Assistant"},{id:"Podiatrist",name:"Podiatrist"},{id:"Polysomnographic Technologist",name:"Polysomnographic Technologist"},{id:"Psychologist",name:"Psychologist"},{id:"Respiratory Therapist",name:"Respiratory Therapist"},{id:"Social Worker",name:"Social Worker"},{id:"Speech-language Pathologist",name:"Speech-language Pathologist"},{id:"Not health practitioner",name:"Not a Health Practitioner"}]},138274,(e,t,i)=>{t.exports={accountability:"#Accountability is a big deal, so here’s a really big application:",apply:"<span>1.</span>Apply.",apply_to:"Apply to join",are_you:"Are you a health practitioner? If so, select your certification below:",at_seeduniversity:"@SeedUniversity",audience:"(Audience Size)",country:"(Country)",email:"(Email)",enroll:"<span>2.</span>Enroll.",facebook:"(Facebook URL)",from:"from",full_name:"(Full Name)",have_even:"Have even more? We're here to help—<a href='mailto:seeduniversity@seed.com'>seeduniversity@seed.com</a>",i:"I,",i_am:"I am a...",i_pledge:"I pledge to live more scientifically, to inform myself before misinforming others, and to commit to a practice of learning and questioning.",instagram:"(Instagram URL)",is_now:" is now accepting applicants",learn_before:"Learn before you link.",lets_do:"Let’s do this!",lifetime:"• LIFETIME access to seed university • First access to new products • LIFETIME access to seed university • First access to new products • LIFETIME access to seed university • LIFETIME access to seed university • First access to new products • LIFETIME access to seed university • First access to new products • LIFETIME access to seed university • LIFETIME access to seed university • First access to new products • LIFETIME access to seed university • First access to new products • LIFETIME access to seed university ",members_of:"members of my community that I publish to on",page_name:"seed-university-application",page_desc:"The future of influence is #accountable.",page_title:"SeedUniversity - Partner Program",seed_the:"<span>3.</span>Seed the World.",tik_tok:"(TikTok URL)",want_to:" want to co-create a future of accountable influence. I acknowledge that as a Seed partner, I have a responsibility to the",we_are:"We’re taking you back to school—on Instagram.",we_love:"We love questions.",web:"(Web URL)",youtube:"(Youtube URL)",wonderful:"Wonderful— we’ve received your application, and our admissions office will be in touch with you soon!",next_step:"Your next step—<br>enroll in @SeedUniversity.",follow:"Follow @SeedUniversity to start learning"}},939377,(e,t,i)=>{e.e,t.exports=function(e){var t=[function(e,t,i){"use strict";function n(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(t,"__esModule",{value:!0});var a=function(){function e(e,t){for(var i=0;i<t.length;i++){var n=t[i];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,i,n){return i&&e(t.prototype,i),n&&e(t,n),t}}(),r=i(6),o=n(r),l=n(i(4)),s={className:l.default.string,onloadCallbackName:l.default.string,elementID:l.default.string,onloadCallback:l.default.func,verifyCallback:l.default.func,expiredCallback:l.default.func,render:l.default.oneOf(["onload","explicit"]),sitekey:l.default.string,theme:l.default.oneOf(["light","dark"]),type:l.default.string,verifyCallbackName:l.default.string,expiredCallbackName:l.default.string,size:l.default.oneOf(["invisible","compact","normal"]),tabindex:l.default.string,hl:l.default.string,badge:l.default.oneOf(["bottomright","bottomleft","inline"])},c=function(){return"u">typeof window&&void 0!==window.grecaptcha&&"function"==typeof window.grecaptcha.render},d=void 0,p=function(e){function t(e){if(!(this instanceof t))throw TypeError("Cannot call a class as a function");var i=function(e,t){if(!e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&("object"==typeof t||"function"==typeof t)?t:e}(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e));return i._renderGrecaptcha=i._renderGrecaptcha.bind(i),i.reset=i.reset.bind(i),i.state={ready:c(),widget:null},i.state.ready||"u"<typeof window||(d=setInterval(i._updateReadyState.bind(i),1e3)),i}return function(e,t){if("function"!=typeof t&&null!==t)throw TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}(t,e),a(t,[{key:"componentDidMount",value:function(){this.state.ready&&this._renderGrecaptcha()}},{key:"componentDidUpdate",value:function(e,t){var i=this.props,n=i.render,a=i.onloadCallback;"explicit"===n&&a&&this.state.ready&&!t.ready&&this._renderGrecaptcha()}},{key:"componentWillUnmount",value:function(){clearInterval(d)}},{key:"reset",value:function(){var e=this.state,t=e.ready,i=e.widget;t&&null!==i&&grecaptcha.reset(i)}},{key:"execute",value:function(){var e=this.state,t=e.ready,i=e.widget;t&&null!==i&&grecaptcha.execute(i)}},{key:"_updateReadyState",value:function(){c()&&(this.setState({ready:!0}),clearInterval(d))}},{key:"_renderGrecaptcha",value:function(){this.state.widget=grecaptcha.render(this.props.elementID,{sitekey:this.props.sitekey,callback:this.props.verifyCallback?this.props.verifyCallback:void 0,theme:this.props.theme,type:this.props.type,size:this.props.size,tabindex:this.props.tabindex,hl:this.props.hl,badge:this.props.badge,"expired-callback":this.props.expiredCallback?this.props.expiredCallback:void 0}),this.props.onloadCallback&&this.props.onloadCallback()}},{key:"render",value:function(){return"explicit"===this.props.render&&this.props.onloadCallback?o.default.createElement("div",{id:this.props.elementID,"data-onloadcallbackname":this.props.onloadCallbackName,"data-verifycallbackname":this.props.verifyCallbackName}):o.default.createElement("div",{id:this.props.elementID,className:this.props.className,"data-sitekey":this.props.sitekey,"data-theme":this.props.theme,"data-type":this.props.type,"data-size":this.props.size,"data-badge":this.props.badge,"data-tabindex":this.props.tabindex})}}]),t}(r.Component);t.default=p,p.propTypes=s,p.defaultProps={elementID:"g-recaptcha",className:"g-recaptcha",onloadCallback:void 0,onloadCallbackName:"onloadCallback",verifyCallback:void 0,verifyCallbackName:"verifyCallback",expiredCallback:void 0,expiredCallbackName:"expiredCallback",render:"onload",theme:"light",type:"image",size:"normal",tabindex:"0",hl:"en",badge:"bottomright"},e.exports=t.default},function(e,t){"use strict";function i(e){return function(){return e}}var n=function(){};n.thatReturns=i,n.thatReturnsFalse=i(!1),n.thatReturnsTrue=i(!0),n.thatReturnsNull=i(null),n.thatReturnsThis=function(){return this},n.thatReturnsArgument=function(e){return e},e.exports=n},function(e,t,i){"use strict";var n=function(e){};e.exports=function(e,t,i,a,r,o,l,s){if(n(t),!e){var c;if(void 0===t)c=Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var d=[i,a,r,o,l,s],p=0;(c=Error(t.replace(/%s/g,function(){return d[p++]}))).name="Invariant Violation"}throw c.framesToPop=1,c}}},function(e,t,i){"use strict";var n=i(1),a=i(2),r=i(5);e.exports=function(){function e(e,t,i,n,o,l){l!==r&&a(!1,"Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types")}function t(){return e}e.isRequired=e;var i={array:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t};return i.checkPropTypes=n,i.PropTypes=i,i}},function(e,t,i){e.exports=i(3)()},function(e,t){"use strict";e.exports="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"},function(t,i){t.exports=e}];function i(e){if(n[e])return n[e].exports;var a=n[e]={exports:{},id:e,loaded:!1};return t[e].call(a.exports,a,a.exports,i),a.loaded=!0,a.exports}var n={};return i.m=t,i.c=n,i.p="",i(0)}(e.r(191788))},310548,e=>{"use strict";var t=e.i(391398),i=e.i(191788),n=e.i(80897),a=e.i(958678),r=e.i(557735),o=e.i(781971),l=e.i(605990),s=e.i(665759),c=i,d=e.i(939377),p=e.i(897289);function u(e,t){this.v=e,this.k=t}function f(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,n=Array(t);i<t;i++)n[i]=e[i];return n}function h(e){var t,i;function n(t,i){try{var r=e[t](i),o=r.value,l=o instanceof u;Promise.resolve(l?o.v:o).then(function(i){if(l){var s="return"===t&&o.k?t:"next";if(!o.k||i.done)return n(s,i);i=e[s](i).value}a(!!r.done,i)},function(e){n("throw",e)})}catch(e){a(2,e)}}function a(e,a){2===e?t.reject(a):t.resolve({value:a,done:e}),(t=t.next)?n(t.key,t.arg):i=null}this._invoke=function(e,a){return new Promise(function(r,o){var l={key:e,arg:a,resolve:r,reject:o,next:null};i?i=i.next=l:(t=i=l,n(e,a))})},"function"!=typeof e.return&&(this.return=void 0)}h.prototype["function"==typeof Symbol&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},h.prototype.next=function(e){return this._invoke("next",e)},h.prototype.throw=function(e){return this._invoke("throw",e)},h.prototype.return=function(e){return this._invoke("return",e)};let m=Object.entries,g=Object.setPrototypeOf,x=Object.isFrozen,y=Object.getPrototypeOf,b=Object.getOwnPropertyDescriptor,v=Object.freeze,w=Object.seal,_=Object.create,k="u">typeof Reflect&&Reflect,T=k.apply,j=k.construct;v||(v=function(e){return e}),w||(w=function(e){return e}),T||(T=function(e,t){for(var i=arguments.length,n=Array(i>2?i-2:0),a=2;a<i;a++)n[a-2]=arguments[a];return e.apply(t,n)}),j||(j=function(e){for(var t=arguments.length,i=Array(t>1?t-1:0),n=1;n<t;n++)i[n-1]=arguments[n];return new e(...i)});let N=K(Array.prototype.forEach);Array.prototype.indexOf;let S=K(Array.prototype.lastIndexOf),E=K(Array.prototype.pop),A=K(Array.prototype.push),C=K(Array.prototype.slice),O=K(Array.prototype.splice),I=Array.isArray,z=Z(Set),R=K(Set.prototype.add),D=K(Set.prototype.has),L=K(String.prototype.toLowerCase),P=K(String.prototype.toString),$=K(String.prototype.match),M=K(String.prototype.replace),U=K(String.prototype.indexOf),F=K(String.prototype.trim),H=K(Number.prototype.toString),W=K(Boolean.prototype.toString),Y="u"<typeof BigInt?null:K(BigInt.prototype.toString),B="u"<typeof Symbol?null:K(Symbol.prototype.toString),G=K(Object.prototype.hasOwnProperty),q=K(Object.prototype.toString),X=K(RegExp.prototype.test),V=Z(TypeError);function K(e){return function(t){t instanceof RegExp&&(t.lastIndex=0);for(var i=arguments.length,n=Array(i>1?i-1:0),a=1;a<i;a++)n[a-1]=arguments[a];return T(e,t,n)}}function Z(e){return function(){for(var t=arguments.length,i=Array(t),n=0;n<t;n++)i[n]=arguments[n];return j(e,i)}}function Q(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:L;if(g&&g(e,null),!I(t))return e;let n=t.length;for(;n--;){let a=t[n];if("string"==typeof a){let e=i(a);e!==a&&(x(t)||(t[n]=e),a=e)}e[a]=!0}return e}function J(e){let t=_(null);for(let n of m(e)){var i=function(e){if(Array.isArray(e))return e}(n)||function(e){var t=null==e?null:"u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=t){var i,n,a,r,o=[],l=!0,s=!1;try{a=(t=t.call(e)).next,!1;for(;!(l=(i=a.call(t)).done)&&(o.push(i.value),2!==o.length);l=!0);}catch(e){s=!0,n=e}finally{try{if(!l&&null!=t.return&&(r=t.return(),Object(r)!==r))return}finally{if(s)throw n}}return o}}(n)||function(e){if(e){if("string"==typeof e)return f(e,2);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?f(e,2):void 0}}(n)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}();let a=i[0],r=i[1];G(e,a)&&(I(r)?t[a]=function(e){for(let t=0;t<e.length;t++)G(e,t)||(e[t]=null);return e}(r):r&&"object"==typeof r&&r.constructor===Object?t[a]=J(r):t[a]=r)}return t}function ee(e,t){for(;null!==e;){let i=b(e,t);if(i){if(i.get)return K(i.get);if("function"==typeof i.value)return K(i.value)}e=y(e)}return function(){return null}}let et=v(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),ei=v(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),en=v(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),ea=v(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),er=v(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),eo=v(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),el=v(["#text"]),es=v(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),ec=v(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),ed=v(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),ep=v(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),eu=w(/{{[\w\W]*|^[\w\W]*}}/g),ef=w(/<%[\w\W]*|^[\w\W]*%>/g),eh=w(/\${[\w\W]*/g),em=w(/^data-[\-\w.\u00B7-\uFFFF]+$/),eg=w(/^aria-[\-\w]+$/),ex=w(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),ey=w(/^(?:\w+script|data):/i),eb=w(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),ev=w(/^html$/i),ew=w(/^[a-z][.\w]*(-[.\w]+)+$/i),e_=w(/<[/\w!]/g),ek=w(/<[/\w]/g),eT=w(/<\/no(script|embed|frames)/i),ej=w(/\/>/i),eN=v(Q({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),eS=function(e,t){if("object"!=typeof e||"function"!=typeof e.createPolicy)return null;let i=null,n="data-tt-policy-suffix";t&&t.hasAttribute(n)&&(i=t.getAttribute(n));let a="dompurify"+(i?"#"+i:"");try{return e.createPolicy(a,{createHTML:e=>e,createScriptURL:e=>e})}catch(e){return console.warn("TrustedTypes policy "+a+" could not be created."),null}},eE=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},eA=function(e,t,i,n){return G(e,t)&&I(e[t])?Q(n.base?J(n.base):{},e[t],n.transform):i},eC=function(e,t,i){let n=G(e,t)?e[t]:void 0;return n&&"object"==typeof n?J(n):i()};var eO=function e(){let t,i,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"u"<typeof window?null:window,a=t=>e(t);if(a.version="3.4.17",a.removed=[],!n||!n.document||9!==n.document.nodeType||!n.Element)return a.isSupported=!1,a;let r=n.document,o=r,l=o.currentScript;n.DocumentFragment;let s=n.HTMLTemplateElement,c=n.Node,d=n.Element,p=n.NodeFilter;void 0===n.NamedNodeMap&&(n.NamedNodeMap||n.MozNamedAttrMap),n.HTMLFormElement;let u=n.DOMParser,f=n.trustedTypes,h=d.prototype,g=ee(h,"cloneNode"),x=ee(h,"remove"),k=ee(h,"removeAttributeNode"),T=ee(h,"nextSibling"),j=ee(h,"childNodes"),Z=ee(h,"parentNode"),eO=ee(h,"shadowRoot"),eI=ee(h,"attributes"),ez=c&&c.prototype?ee(c.prototype,"nodeType"):null,eR=c&&c.prototype?ee(c.prototype,"nodeName"):null,eD=c&&c.prototype?ee(c.prototype,"ownerDocument"):null,eL=function(e){return ez?ez(e):e.nodeType},eP=function(e){return eR?eR(e):e.nodeName},e$=function(e,t){for(;null!==e;){let i=b(e,t);if(i)return i.get?K(i.get):null;e=y(e)}return null}(h,"namespaceURI"),eM=function(e){return e$?e$(e):e.namespaceURI};if("function"==typeof s){let e=r.createElement("template");e.content&&e.content.ownerDocument&&(r=e.content.ownerDocument)}let eU="",eF=!1,eH=0,eW=function(){if(eH>0)throw V('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},eY=function(e){eW(),eH++;try{return t.createHTML(e)}finally{eH--}},eB=function(e){eW(),eH++;try{return t.createScriptURL(e)}finally{eH--}},eG=r,eq=eG.implementation,eX=eG.createNodeIterator,eV=eG.createDocumentFragment,eK=eG.getElementsByTagName,eZ=o.importNode,eQ=eE();a.isSupported="function"==typeof m&&"function"==typeof Z&&eq&&void 0!==eq.createHTMLDocument;let eJ=ex,e0=null,e1=Q({},[...et,...ei,...en,...er,...el]),e2=null,e3=Q({},[...es,...ec,...ed,...ep]),e5=Object.seal(_(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),e8=null,e4=null,e6=Object.seal(_(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),e7=!0,e9=!0,te=!1,tt=!0,ti=!1,tn=!0,ta=!1,tr=!1,to=null,tl=null,ts=!1,tc=!1,td=!1,tp=!1,tu=!0,tf=!1,th="user-content-",tm=!0,tg=!1,tx=null,ty={},tb=null,tv=Q({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),tw=null,t_=Q({},["audio","video","img","source","image","track"]),tk=null,tT=Q({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),tj="http://www.w3.org/1998/Math/MathML",tN="http://www.w3.org/2000/svg",tS="http://www.w3.org/1999/xhtml",tE=tS,tA=!1,tC=null,tO=Q({},[tj,tN,tS],P),tI=v(["mi","mo","mn","ms","mtext"]),tz=Q({},tI),tR=v(["annotation-xml"]),tD=Q({},tR),tL=Q({},["title","style","font","a","script"]),tP=null,t$=["application/xhtml+xml","text/html"],tM=null,tU=null,tF=r.createElement("form"),tH=function(e){return e instanceof RegExp||e instanceof Function},tW=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(tU&&tU===e)return;e&&"object"==typeof e||(e={}),e=J(e),tM="application/xhtml+xml"===(tP=-1===t$.indexOf(e.PARSER_MEDIA_TYPE)?"text/html":e.PARSER_MEDIA_TYPE)?P:L,e0=eA(e,"ALLOWED_TAGS",e1,{transform:tM}),e2=eA(e,"ALLOWED_ATTR",e3,{transform:tM}),tC=eA(e,"ALLOWED_NAMESPACES",tO,{transform:P}),tk=eA(e,"ADD_URI_SAFE_ATTR",tT,{transform:tM,base:tT}),tw=eA(e,"ADD_DATA_URI_TAGS",t_,{transform:tM,base:t_}),tb=eA(e,"FORBID_CONTENTS",tv,{transform:tM}),e8=eA(e,"FORBID_TAGS",J({}),{transform:tM}),e4=eA(e,"FORBID_ATTR",J({}),{transform:tM}),ty=!!G(e,"USE_PROFILES")&&(e.USE_PROFILES&&"object"==typeof e.USE_PROFILES?J(e.USE_PROFILES):e.USE_PROFILES),e7=!1!==e.ALLOW_ARIA_ATTR,e9=!1!==e.ALLOW_DATA_ATTR,te=e.ALLOW_UNKNOWN_PROTOCOLS||!1,tt=!1!==e.ALLOW_SELF_CLOSE_IN_ATTR,ti=e.SAFE_FOR_TEMPLATES||!1,tn=!1!==e.SAFE_FOR_XML,ta=e.WHOLE_DOCUMENT||!1,tc=e.RETURN_DOM||!1,td=e.RETURN_DOM_FRAGMENT||!1,tp=e.RETURN_TRUSTED_TYPE||!1,ts=e.FORCE_BODY||!1,tu=!1!==e.SANITIZE_DOM,tf=e.SANITIZE_NAMED_PROPS||!1,tm=!1!==e.KEEP_CONTENT,tg=e.IN_PLACE||!1,eJ=!function(e){try{return X(e,""),!0}catch(e){return!1}}(e.ALLOWED_URI_REGEXP)?ex:e.ALLOWED_URI_REGEXP,tE="string"==typeof e.NAMESPACE?e.NAMESPACE:tS,tz=eC(e,"MATHML_TEXT_INTEGRATION_POINTS",()=>Q({},tI)),tD=eC(e,"HTML_INTEGRATION_POINTS",()=>Q({},tR));let n=eC(e,"CUSTOM_ELEMENT_HANDLING",()=>_(null));if(e5=_(null),G(n,"tagNameCheck")&&tH(n.tagNameCheck)&&(e5.tagNameCheck=n.tagNameCheck),G(n,"attributeNameCheck")&&tH(n.attributeNameCheck)&&(e5.attributeNameCheck=n.attributeNameCheck),G(n,"allowCustomizedBuiltInElements")&&"boolean"==typeof n.allowCustomizedBuiltInElements&&(e5.allowCustomizedBuiltInElements=n.allowCustomizedBuiltInElements),w(e5),ti&&(e9=!1),td&&(tc=!0),ty&&(e0=Q({},el),e2=_(null),!0===ty.html&&(Q(e0,et),Q(e2,es)),!0===ty.svg&&(Q(e0,ei),Q(e2,ec),Q(e2,ep)),!0===ty.svgFilters&&(Q(e0,en),Q(e2,ec),Q(e2,ep)),!0===ty.mathMl&&(Q(e0,er),Q(e2,ed),Q(e2,ep))),e6.tagCheck=null,e6.attributeCheck=null,G(e,"ADD_TAGS")&&("function"==typeof e.ADD_TAGS?e6.tagCheck=e.ADD_TAGS:I(e.ADD_TAGS)&&(e0===e1&&(e0=J(e0)),Q(e0,e.ADD_TAGS,tM))),G(e,"ADD_ATTR")&&("function"==typeof e.ADD_ATTR?e6.attributeCheck=e.ADD_ATTR:I(e.ADD_ATTR)&&(e2===e3&&(e2=J(e2)),Q(e2,e.ADD_ATTR,tM))),G(e,"ADD_FORBID_CONTENTS")&&I(e.ADD_FORBID_CONTENTS)&&(tb===tv&&(tb=J(tb)),Q(tb,e.ADD_FORBID_CONTENTS,tM)),tm&&(e0["#text"]=!0),ta&&Q(e0,["html","head","body"]),e0.table&&(Q(e0,["tbody"]),delete e8.tbody),e.TRUSTED_TYPES_POLICY){if("function"!=typeof e.TRUSTED_TYPES_POLICY.createHTML)throw V('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if("function"!=typeof e.TRUSTED_TYPES_POLICY.createScriptURL)throw V('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let i=t;t=e.TRUSTED_TYPES_POLICY;try{eU=eY("")}catch(e){throw t=i,e}}else null===e.TRUSTED_TYPES_POLICY?(t=void 0,eU=""):(void 0===t&&(eF||(i=eS(f,l),eF=!0),t=i),t&&"string"==typeof eU&&(eU=eY("")));v&&v(e),tU=e},tY=Q({},[...ei,...en,...ea]),tB=Q({},[...er,...eo]),tG=function(e){var t,i,n,a,r,o;let l,s,c=eM(e),d=L(eP(e)),p=Z(e);return p&&1===eL(p)?(l={namespaceURI:eM(p)},s=L(eP(p))):(l={namespaceURI:tE},s="template"),!!tC[c]&&(c===tN?(t=l,i=s,t.namespaceURI===tS?"svg"===d:t.namespaceURI===tj?"svg"===d&&("annotation-xml"===i||tz[i]):!!tY[d]):c===tj?(n=l,a=s,n.namespaceURI===tS?"math"===d:n.namespaceURI===tN?"math"===d&&tD[a]:!!tB[d]):c===tS?(r=l,o=s,(r.namespaceURI!==tN||!!tD[o])&&(r.namespaceURI!==tj||!!tz[o])&&!tB[d]&&(tL[d]||!tY[d])):"application/xhtml+xml"===tP&&!!tC[c])},tq=function(e){A(a.removed,{element:e});try{Z(e).removeChild(e)}catch(t){if(x(e),!Z(e))throw V("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},tX=function(e,t,i){try{k(e,t)}catch(t){try{e.removeAttribute(i)}catch(e){}}},tV=function(e){tJ(e);let t=j(e);t&&N(C(t),e=>{try{x(e)}catch(e){}});let i=1===eL(e)?eI(e):null;if(i)for(let t=i.length-1;t>=0;--t){let n=i[t],a=n&&n.name;"string"==typeof a&&tX(e,n,a)}},tK=function(e,t,i){if(!i)try{i=t.getAttributeNode(e)}catch(e){i=null}A(a.removed,{attribute:i||null,from:t});try{i?k(t,i):t.removeAttribute(e)}catch(i){try{t.removeAttribute(e)}catch(e){}}if("is"===e)if(tc||td)try{tq(t)}catch(e){}else try{t.setAttribute(e,"")}catch(e){}},tZ=function(e){let t=eI(e);if(t)for(let i=t.length-1;i>=0;--i){let n=t[i],a=n&&n.name;"string"!=typeof a||e2[tM(a)]||tX(e,n,a)}},tQ=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]&&arguments[2],n=[e];for(;n.length>0;){let e=n.pop();if(!1===t(e))continue;if(i&&1===eL(e)){let t=eO(e);ir(t)&&n.push(t)}let a=j(e);if(a)for(let e=a.length-1;e>=0;--e)n.push(a[e])}},tJ=function(e){tQ(e,e=>{1===eL(e)&&tZ(e)})},t0=function(e){let t=[];return tQ(e,e=>{t.push(e)},!0),t},t1=function(e,t){let i=z();N(t0(e),e=>{1===eL(e)&&R(i,e)}),N(t,e=>{1!==eL(e)||D(i,e)||tZ(e)})},t2=function(e,t){let i=!1;return N(a.removed,t=>{t.element&&(i=i||t.element===e,tJ(t.element))}),t1(e,t),i},t3=function(e,t){let i=tx,n=null,a=()=>(n||(n=z(),N(t,e=>{R(n,e)})),n);for(let t=0;;t++){let n=t0(e),r=[e],o=!1;if(N(n,e=>{11===eL(e)?A(r,e):o||D(i,e)||(o=D(a(),e))}),!o)return;if(t>=8)throw V("the tree kept changing during in-place sanitization; refusing to return it");N(r,(t,i)=>{t5(t,i>0,e,a())})}},t5=function(e,t,i,n){let a,r=t9(e);for(;a=r.nextNode();)!(!D(n,a)||D(tx,a))&&(t&&il(eQ.uponSanitizeShadowNode,a,null),iu(a,i),iv(a,i),ir(a.content)&&iw(a.content))},t8=function(e){tx&&R(tx,e)},t4=function(e,t){return!!tn&&("patchsrc"===e||"for"===e&&"label"!==t&&"output"!==t)},t6=function(e){tn&&tQ(e,e=>{let t=eL(e);if(7===t||8===t&&X(ek,e.data)){try{x(e)}catch(e){}return!1}if(1===t){let t=tM(eP(e));try{e.hasAttribute&&e.hasAttribute("patchsrc")&&e.removeAttribute("patchsrc"),e.hasAttribute&&e.hasAttribute("for")&&t4("for",t)&&e.removeAttribute("for")}catch(e){}}return!0})},t7=function(e){let i=null,n=null;if(ts)e="<remove></remove>"+e;else{let t=$(e,/^[\r\n\t ]+/);n=t&&t[0]}"application/xhtml+xml"===tP&&tE===tS&&(e='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+e+"</body></html>");let a=t?eY(e):e;if(tE===tS)try{i=new u().parseFromString(a,tP)}catch(e){}if(!i||!i.documentElement){i=eq.createDocument(tE,"template",null);try{i.documentElement.innerHTML=tA?eU:a}catch(e){}}let o=i.body||i.documentElement;return(e&&n&&o.insertBefore(r.createTextNode(n),o.childNodes[0]||null),tE===tS)?eK.call(i,ta?"html":"body")[0]:ta?i.documentElement:o},t9=function(e){let t=eD?eD(e):e.ownerDocument;return eX.call(t||e,e,p.SHOW_ELEMENT|p.SHOW_COMMENT|p.SHOW_TEXT|p.SHOW_PROCESSING_INSTRUCTION|p.SHOW_CDATA_SECTION,null)},ie=function(e){return e=M(e,eu," "),e=M(e,ef," "),e=M(e,eh," ")},it=function(e){var t;ii(e);let i=null==(t=e.querySelectorAll)?void 0:t.call(e,"template");i&&N(i,e=>{ir(e.content)&&it(e.content)})},ii=function(e){e.normalize();let t=eD?eD(e):e.ownerDocument,i=eX.call(t||e,e,p.SHOW_TEXT|p.SHOW_COMMENT|p.SHOW_CDATA_SECTION|p.SHOW_PROCESSING_INSTRUCTION,null),n=i.nextNode();for(;n;)n.data=ie(n.data),n=i.nextNode()},ia=function(e){let t=eR?eR(e):null;return"string"==typeof t&&"form"===tM(t)&&("string"!=typeof e.nodeName||"string"!=typeof e.textContent||"function"!=typeof e.removeChild||e.attributes!==eI(e)||"function"!=typeof e.removeAttribute||"function"!=typeof e.removeAttributeNode||"function"!=typeof e.getAttributeNode||"function"!=typeof e.setAttribute||"string"!=typeof e.namespaceURI||"function"!=typeof e.insertBefore||"function"!=typeof e.hasChildNodes||e.nodeType!==ez(e)||e.childNodes!==j(e))},ir=function(e){if(!ez||"object"!=typeof e||null===e)return!1;try{return 11===ez(e)}catch(e){return!1}},io=function(e){if(!ez||"object"!=typeof e||null===e)return!1;try{return"number"==typeof ez(e)}catch(e){return!1}};function il(e,t,i){0!==e.length&&N(e,e=>{e.call(a,t,i,tU)})}let is=function(e,t){if(e instanceof RegExp)return X(e,t);if(e instanceof Function){for(var i=arguments.length,n=Array(i>2?i-2:0),a=2;a<i;a++)n[a-2]=arguments[a];return!!e(t,...n)}return!1},ic=function(e,t,i){if(!e8[t]&&ig(t)&&is(e5.tagNameCheck,t))return!1;if(tm&&!tb[t]&&!tb[L(t)]){let t=Z(e),n=j(e);if(n&&t){let a=n.length;for(let r=a-1;r>=0;--r){let a=e===i?g(n[r],!0):n[r];t.insertBefore(a,T(e))}}}return tq(e),!0},id=function(e,t,i,n){return 0===e.length?t:t===i||t===n?J(t):t},ip=function(e,t){return e!==t&&null===Z(e)&&(tg&&tJ(e),!0)},iu=function(e,t){if(t8(e),il(eQ.beforeSanitizeElements,e,null),ip(e,t))return!0;if(ia(e))return tq(e),!0;let i=tM(eP(e));if(e0=id(eQ.uponSanitizeElement,e0,e1,to),il(eQ.uponSanitizeElement,e,{tagName:i,allowedTags:e0}),ip(e,t))return!0;if(tn&&e.hasChildNodes()&&!io(e.firstElementChild)&&X(e_,e.textContent)&&X(e_,e.innerHTML)||tn&&eN[i]&&1===eL(e)&&eM(e)===tS&&(io(e.firstElementChild)||"string"==typeof e.textContent&&X(e_,e.textContent))||7===e.nodeType||tn&&8===e.nodeType&&X(ek,e.data))return tq(e),!0;if(e8[i]||!(e6.tagCheck instanceof Function&&e6.tagCheck(i))&&!e0[i]){let n=ic(e,i,t);return!!(!1===n&&(il(eQ.afterSanitizeElements,e,null),ip(e,t)))||n}if(1===eL(e)&&!tG(e)||("noscript"===i||"noembed"===i||"noframes"===i)&&X(eT,e.innerHTML))return tq(e),!0;if(ti&&3===e.nodeType){let t=ie(e.textContent);e.textContent!==t&&(A(a.removed,{element:e.cloneNode()}),e.textContent=t)}return il(eQ.afterSanitizeElements,e,null),ip(e,t)},ih=function(e,t,i){if(e4[t]||t4(t,e)||tu&&("id"===t||"name"===t)&&(i in r||i in tF))return!1;let n=e2[t]||e6.attributeCheck instanceof Function&&e6.attributeCheck(t,e);return!!(e9&&X(em,t)||e7&&X(eg,t))||(n?!(!(tk[t]||X(eJ,M(i,eb,"")))&&("src"!==t&&"xlink:href"!==t&&"href"!==t||"script"===e||0!==U(i,"data:")||!tw[e])&&(!te||X(ey,M(i,eb,""))))||!i:ig(e)&&is(e5.tagNameCheck,e)&&is(e5.attributeNameCheck,t,e)||"is"===t&&e5.allowCustomizedBuiltInElements&&is(e5.tagNameCheck,i))},im=Q({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),ig=function(e){return!im[L(e)]&&X(ew,e)},ix=function(e,i,n,a){if(t&&"object"==typeof f&&"function"==typeof f.getAttributeType&&!n)switch(f.getAttributeType(e,i)){case"TrustedHTML":return eY(a);case"TrustedScriptURL":return eB(a)}return a},iy=function(e,t,i,n){try{if(i?e.setAttributeNS(i,t,n):e.setAttribute(t,n),ia(e))return tq(e),!1;return!0}catch(i){return tK(t,e),!1}},ib=function(e,t){return!!(tn&&X(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,t))||"attributename"===L(e)&&null!==$(t,"href")},iv=function(e,t){if(il(eQ.beforeSanitizeAttributes,e,null),ip(e,t))return;let i=e.attributes;if(!i||ia(e))return;let n={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:e2=id(eQ.uponSanitizeAttribute,e2,e3,tl),forceKeepAttr:void 0},r=i.length,o=tM(e.nodeName);for(;r--;){let t=i[r],l=t.name,s=t.namespaceURI,c=t.value,d=tM(l),p="value"===l?c:F(c),u=!1;if(n.attrName=d,n.attrValue=p,n.keepAttr=!0,n.forceKeepAttr=void 0,il(eQ.uponSanitizeAttribute,e,n),p=n.attrValue,tf&&("id"===d||"name"===d)&&0!==U(p,th)&&(tK(l,e,t),p=th+p,u=!0),ib(l,p)){tK(l,e,t);continue}if(!n.forceKeepAttr){if(!n.keepAttr||!tt&&X(ej,p)||(ti&&(p=ie(p)),!ih(o,d,p))){tK(l,e,t);continue}(p=ix(o,d,s,p))!==c&&iy(e,l,s,p)&&u&&E(a.removed)}}il(eQ.afterSanitizeAttributes,e,null),ip(e,t)},iw=function(e){let t=null,i=t9(e);for(il(eQ.beforeSanitizeShadowDOM,e,null);t=i.nextNode();)if(il(eQ.uponSanitizeShadowNode,t,null),iu(t,e),iv(t,e),ir(t.content)&&iw(t.content),1===eL(t)){let e=eO(t);ir(e)&&(i_(e),iw(e))}ti&&ii(e),il(eQ.afterSanitizeShadowDOM,e,null)},i_=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){iw(e.shadow);continue}let i=e.node,n=1===eL(i),a=j(i);if(a)for(let e=a.length-1;e>=0;--e)t.push({node:a[e],shadow:null});if(n){let e=eR?eR(i):null;if("string"==typeof e&&"template"===tM(e)){let e=i.content;ir(e)&&t.push({node:e,shadow:null})}}if(n){let e=eO(i);ir(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}};return a.sanitize=function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=null,r=null,l=null,s=null;if((tA=!e)&&(e="<!-->"),"string"!=typeof e&&!io(e)&&"string"!=typeof(e=function(e){switch(typeof e){case"string":return e;case"number":return H(e);case"boolean":return W(e);case"bigint":return Y?Y(e):"0";case"symbol":return B?B(e):"Symbol()";case"undefined":default:return q(e);case"function":case"object":{if(null===e)return q(e);let t=ee(e,"toString");if("function"==typeof t){let i=t(e);return"string"==typeof i?i:q(i)}return q(e)}}}(e)))throw V("dirty is not a string, aborting");if(!a.isSupported)return e;tr?(e0=to,e2=tl):tW(i),(eQ.uponSanitizeElement.length>0||eQ.uponSanitizeAttribute.length>0)&&(e0=J(e0)),eQ.uponSanitizeAttribute.length>0&&(e2=J(e2)),a.removed=[];let c=tg&&"string"!=typeof e&&io(e),d=[],p=tx;if(c){t6(e);let t=eP(e);if("string"==typeof t){let i=tM(t);if(!e0[i]||e8[i])throw tV(e),V("root node is forbidden and cannot be sanitized in-place")}if(ia(e))throw tV(e),V("root node is clobbered and cannot be sanitized in-place");d=t0(e),tx=z()}else if(io(e))1===(r=(n=t7("<!---->")).ownerDocument.importNode(e,!0)).nodeType&&"BODY"===r.nodeName||"HTML"===r.nodeName?n=r:n.appendChild(r),i_(n);else{if(!tc&&!ti&&!ta&&-1===e.indexOf("<"))return t&&tp?eY(e):e;if(!(n=t7(e)))return tc?null:tp?eU:""}n&&ts&&tq(n.firstChild);let u=c?e:n;try{c&&i_(e);let t=t9(u);for(;l=t.nextNode();)iu(l,u),iv(l,u),ir(l.content)&&iw(l.content);c&&t3(e,d)}catch(t){throw c&&(tV(e),t2(e,d)),t}finally{tx=p}if(c){if(t2(e,d))throw V("a node selected for removal could not be safely returned; refusing to sanitize in place");return ti&&it(e),e}if(tc){if(ti&&it(n),td)for(s=eV.call(n.ownerDocument);n.firstChild;)s.appendChild(n.firstChild);else s=n;return(e2.shadowroot||e2.shadowrootmode)&&(s=eZ.call(o,s,!0)),s}let f=ta?n.outerHTML:n.innerHTML;return ta&&e0["!doctype"]&&n.ownerDocument&&n.ownerDocument.doctype&&n.ownerDocument.doctype.name&&X(ev,n.ownerDocument.doctype.name)&&(f="<!DOCTYPE "+n.ownerDocument.doctype.name+">\n"+f),ti&&(f=ie(f)),t&&tp?eY(f):f},a.setConfig=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};tW(e),tr=!0,to=e0,tl=e2},a.clearConfig=function(){tU=null,tr=!1,to=null,tl=null,t=i,eU=""},a.isValidAttribute=function(e,t,i){tU||tW({});let n=tM(e),a=tM(t);return!("string"==typeof i&&(ib(t,i)||!tt&&X(ej,i)))&&ih(n,a,i)},a.addHook=function(e,t){"function"!=typeof t||G(eQ,e)&&A(eQ[e],t)},a.removeHook=function(e,t){if(G(eQ,e)){if(void 0!==t){let i=S(eQ[e],t);return -1===i?void 0:O(eQ[e],i,1)[0]}return E(eQ[e])}},a.removeHooks=function(e){G(eQ,e)&&(eQ[e]=[])},a.removeAllHooks=function(){eQ=eE()},a}(),eI=e.i(573099),ez=e.i(830188),eR=e.i(138274),eD=e.i(710760),eL=e.i(25646),eP=e.i(517577),e$=e.i(295378),eM=e.i(581056),eU=e.i(728576),eF=e.i(816416);class eH extends c.Component{constructor(e){super(e),this.state={full_name:"",email:"",job:"",country:"",audience:"",instagram:"",facebook:"",tiktok:"",youtube:"",web:"",other:"",loading:!1,errorCount:0,errors:[],show:!0,hasError:!1,hasAlert:{msg:null,type:null,show:!1},verified:!1,shareMore:""},this.checkErrors=this.checkErrors.bind(this),this.handleChange=this.handleChange.bind(this),this.handleSubmit=this.handleSubmit.bind(this)}async handleChange(e){let{id:t,value:i}=e.target,n=i;"shareMore"===t&&(n=eO.sanitize(i)),await this.setState({[t]:n})}async handleSubmit(e){e.preventDefault();let{loading:t,hasAlert:i,full_name:n,job:a,email:r,country:o,audience:l,instagram:s,facebook:c,tiktok:d,youtube:u,web:f,other:h,shareMore:m}=this.state;if(i.show=!1,await this.setState({hasAlert:i}),!t)if(this.state.errorCount>4&&!this.state.verified)alert(eI.default.captcha_alert);else{await this.setState({loading:!0});let e=await this.checkErrors();if(await this.setState({errors:e}),Object.entries(e).length>0)this.setState({loading:!1}),await this.setState({hasError:!0,hasAlert:{msg:Object.values(e).join("<br/>"),type:"error",show:!0}});else{let e=await (0,p.H)({audience:l,country:o,email:r,facebook:c,full_name:n,instagram:s,job:a,other:h,shareMore:m,tiktok:d,web:f,youtube:u}),t={msg:e.data.msg,type:200===e.status?"success":"error",show:!0};200===e.status?(this.setState({loading:!1}),this.props.handleSuccess()):this.setState({errorCount:this.state.errorCount+1,hasAlert:t,loading:!1})}}}async checkErrors(){let{email:e,instagram:t,tiktok:i,facebook:n,youtube:a}=this.state,r={};return Object.entries({full_name:eI.default.error_name_required,job:eI.default.error_job_required}).forEach(e=>{let t=e[0]in this.state&&this.state[e[0]].trim();(!t||t.length<2)&&(r[e[0]]=e[1])}),t&&!t.includes("instagram.com/")&&(r.instagram="Please enter a valid Instagram URL."),i&&!i.includes("tiktok.com/")&&(r.tiktok="Please enter a valid TikTok URL."),a&&!a.includes("youtube.com/")&&(r.youtube="Please enter a valid YouTube URL."),n&&!n.includes("facebook.com/")&&(r.facebook="Please enter a valid Facebook URL."),(0,eU.f)(e)||(r.email=ez.default.error_email),r}captchaLoaded(){}captchaVerify(e){e&&this.setState({verified:!0})}render(){let{loading:e,errorCount:i,errors:a,full_name:r,email:o,country:l,audience:s,instagram:c,facebook:p,tiktok:u,youtube:f,web:h,other:m,hasAlert:g,show:x,shareMore:y}=this.state;return(0,t.jsxs)("div",{className:"form-university",children:[(0,t.jsxs)("form",{noValidate:!0,onSubmit:this.handleSubmit,className:"form",children:[(0,t.jsx)("div",{className:"form-group g0",children:(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{children:eR.default.lets_do}),(0,t.jsx)(n.default,{src:"university/Fill_1_pzj7sx",width:600,height:35,layout:"responsive",loader:eM.default,alt:""})]})}),(0,t.jsx)("div",{className:"form-group g1",children:(0,t.jsx)("p",{children:eR.default.accountability})}),(0,t.jsxs)("div",{className:"form-group g2",children:[(0,t.jsx)("p",{className:"punc",children:eR.default.i}),"full_name"in a&&(0,t.jsx)("input",{type:"text",id:"full_name",value:r,onChange:this.handleChange,className:"alert-error",placeholder:`${eR.default.full_name} *`,"aria-label":eR.default.full_name})||(0,t.jsx)("input",{type:"text",id:"full_name",value:r,onChange:this.handleChange,placeholder:eR.default.full_name,"aria-label":eR.default.full_name}),"email"in a&&(0,t.jsx)("input",{type:"text",id:"email",value:o,onChange:this.handleChange,className:"alert-error",placeholder:`${eR.default.email} *`,"aria-label":eR.default.email})||(0,t.jsx)("input",{type:"text",id:"email",value:o,onChange:this.handleChange,placeholder:eR.default.email,"aria-label":eR.default.email}),(0,t.jsx)("p",{className:"pg mt3 mt0-ns",children:eR.default.from}),(0,t.jsx)("input",{type:"text",id:"country",value:l,onChange:this.handleChange,placeholder:eR.default.country,"aria-label":eR.default.country}),(0,t.jsx)("p",{className:"punc",children:","}),(0,t.jsx)("p",{className:"pg",children:eR.default.want_to}),(0,t.jsx)("input",{id:"audience",type:"text",value:s,onChange:this.handleChange,placeholder:eR.default.audience,"aria-label":eR.default.audience}),(0,t.jsx)("p",{className:"pg",children:eR.default.members_of}),(0,t.jsx)("input",{type:"text",id:"instagram",value:c,className:"social",placeholder:eR.default.instagram,onChange:this.handleChange,"aria-label":eR.default.instagram}),(0,t.jsx)("p",{className:"punc",children:","}),(0,t.jsx)("input",{type:"text",id:"facebook",value:p,className:"social",placeholder:eR.default.facebook,onChange:this.handleChange,"aria-label":eR.default.facebook}),(0,t.jsx)("p",{className:"punc",children:","}),(0,t.jsx)("input",{type:"text",id:"tiktok",value:u,className:"social",placeholder:eR.default.tik_tok,onChange:this.handleChange,"aria-label":eR.default.tik_tok}),(0,t.jsx)("p",{className:"punc",children:","}),(0,t.jsx)("input",{type:"text",id:"youtube",value:f,className:"social",placeholder:eR.default.youtube,onChange:this.handleChange,"aria-label":eR.default.youtube}),(0,t.jsx)("p",{className:"punc",children:","}),(0,t.jsx)("input",{id:"web",type:"text",value:h,className:"social",placeholder:eR.default.web,onChange:this.handleChange,"aria-label":eR.default.web}),(0,t.jsx)("p",{className:"punc",children:","}),(0,t.jsx)("input",{id:"other",type:"text",value:m,className:"social",placeholder:"(Other)",onChange:this.handleChange,"aria-label":"Other social"}),(0,t.jsx)("p",{className:"punc",children:"."})]}),(0,t.jsx)("div",{className:"form-group g4",children:(0,t.jsx)("p",{children:eR.default.i_pledge})}),(0,t.jsxs)("div",{className:"form-group g5",children:[(0,t.jsxs)("p",{children:[eR.default.are_you,"job"in a&&(0,t.jsx)("span",{className:"alert-error",children:" *"})]}),(0,t.jsxs)("div",{className:"select-wrap",children:[(0,t.jsx)("i",{className:"icon",dangerouslySetInnerHTML:(0,eF.f)(eD.default.arrow_down)}),(0,t.jsxs)("select",{id:"job",defaultValue:"default",onChange:this.handleChange,"aria-label":eR.default.i_am,children:[(0,t.jsx)("option",{value:"default",children:eR.default.i_am}),eL.default.map(e=>(0,t.jsx)("option",{value:e.id,children:e.name},e.name))]})]})]}),(0,t.jsxs)("div",{className:"form-group g5",children:[(0,t.jsx)("p",{children:"Would you like to share more about how you plan to work with us on an affiliate basis?"}),(0,t.jsx)("textarea",{id:"shareMore",value:y,placeholder:"Share more...",onChange:this.handleChange,rows:5,maxLength:1e3,style:{paddingTop:"10px",marginTop:"20px",maxWidth:"400px",border:"1px solid #1c3a13"},"aria-label":"Share more"})]}),(0,t.jsx)("div",{className:i>4?"db":"dn",children:(0,t.jsx)(d.default,{render:"explicit",sitekey:"6LdloqUZAAAAALn1nqZvnykmSDSivVnMkewh3g1L",verifyCallback:this.captchaVerify,onloadCallback:this.captchaLoaded})}),x&&(0,t.jsx)("div",{className:"cta",style:{pointerEvents:"none"},children:e&&(0,t.jsx)(e$.f,{})||(0,t.jsxs)("button",{type:"submit",style:{pointerEvents:"all"},children:[(0,t.jsx)("div",{dangerouslySetInnerHTML:(0,eF.f)(eD.default.arrow_angle)}),(0,t.jsx)("span",{children:eR.default.apply_to})]})})]}),(0,t.jsx)(eP.f,{msg:g.msg,type:g.type,show:g.show})]})}}var eW=e.i(760814),eY=e.i(341949),eB=e.i(148225),eG=e.i(216586),eq=e.i(131869);let eX="1140px",eV="var(--text-primary)",eK="#1c3a43",eZ="138px",eQ=eW.Q`
  .site-content {
    .hero {
      ${eB.P0}
      padding: 0 0 50px;
      position: relative;
      display: block;
      width: 100%;
      .scroll-space {
        display: block;
        height: 100vh;
      }
      .hero1 {
        display: flex;
        justify-content: center;
        align-items: center;
        transform: translateX(-50%);
        width: 345px;
        height: 100vh;
        position: fixed;
        left: 50%;
        top: 0;

        @media ${eY.I} {
          transform: translateX(-45%);
          width: 614px;
        }
        @media ${eY.o} {
          transform: translateX(-45%);
          width: 820px;
        }

        .content {
          width: 100%;
          padding: 130px 0 100px 0;
        }

        * {
          color: var(--text-primary);
          word-break: break-word;
          text-transform: uppercase;
          font-size: 67px;
          line-height: 1;

          @media ${eY.I} {
            font-size: 120px;
            line-height: 110px;
          }

          @media ${eY.o} {
            font-size: 150px;
            line-height: 140px;
          }
        }
      }
      .hero2 {
        box-shadow: 10px 10px 8px 0px rgba(0,0,0, 0.2);
        border: 1px solid hsla(0,0%,59%,.2);
        transition: opacity .5s ease;
        margin: 0 auto;
        position: relative;
        display: block;
        max-width: 85%;
        width: 450px;

        @media ${eY.o} {
          width: 620px;
        }

        .container {
          overflow: hidden;
          position: relative;
          .top-header {
            height: 60px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            @media ${eY.I} {
              height: 119px;
            }
            &::before {
              content: '';
              display: block;
              width: 32px;
              height: 32px;
              border-radius: 50%;
              background-color: transparent;
              box-shadow: inset 10px 10px 8px 0 rgba(0,0,0,.196),0 0 0 1000px #fff;
            }
          }
        }

        .content {
          padding: 0 var(--spacing-24);
          background: #fff;
          @media ${eY.I} {
            padding: 0 var(--spacing-48);
          }
          @media ${eY.o} {
            padding: 0 var(--spacing-32);
          }
        }

        p {
          color: var(--text-primary);
          font-size: var(--font-size-600);
          padding-bottom: 30px;
          font-weight: 300;
          letter-spacing: -0.3px;
          font-size: 21px;
          line-height: 29px;
          @media ${eY.I} {
            font-size: var(--font-size-800);
          }
          @media ${eY.o} {
            padding-bottom: var(--spacing-48);
            font-size: 36px;
            line-height: 48px;
          }
        }

        img {
          transform: translateY(2px);
          display: inline-block;
          height: 20px;
          width: auto;
          @media ${eY.o} {
            transform: translateY(8px);
            margin-top: -10px;
            height: 30px;
          }
        }
      }
    }
    .s1 {
      position: relative;
      background-color: var(--fill-secondary);
      background-size: var(--spacing-48) var(--spacing-48);
      background-image: linear-gradient(to right, #fff 1px, transparent 1px),
        linear-gradient(to bottom, #fff 1px, transparent 1px);
      display: block;
      z-index: 1;
      width: 100%;
      &:after,
      &:before {
        content: '';
        ${eB.Ni}
        height: 8px;
        box-shadow: inset -1px -1px 1px rgba(255, 255, 255, 0.5), inset 1px 1px 3px rgba(0, 0, 0, 0.257048);
      }
      &:after {
        display: none;
        @media ${eY.o} {
          display: block;
        }
      }
      > .container {
        ${eB.P0}
        width: ${eX};
        max-width: 100%;
        display: block;
        padding-top: 35px;
        padding-bottom: 60px;
        @media ${eY.o} {
          padding-top: 70px;
          padding-bottom: 70px;
        }
      }
      .poster {
        width: 275px;
        max-width: 100%;
        margin: var(--spacing-48) auto;
        @media ${eY.o} {
          margin: 100px auto;
          margin: 60px auto 55px;
          width: 375px;
        }
      }
      .title {
        width: 100%;
        display: block;
        margin: 0;
        * {
          font-size: 30px;
          line-height: 1.2;
          color: var(--text-primary);
          @media ${eY.o} {
            font-size: 60px;
            max-width: 750px;
            line-height: 70px;
            letter-spacing: -0.5px;
          }
        }
      }
      .blurb {
        text-align: left;
        display: block;
        margin: 0 auto;
        width: 100%;
        @media ${eY.o} {
          padding: 0 0 0 calc(50% + ${eZ});
        }
        > .container {
          ${eB.wV}
          display: inline-block;
          position: relative;
          text-align: left;
          width: auto;
          @media ${eY.o} {
            width: 380px;
          }
        }
        .thumb {
          display: inline-block;
          width: 32px;
          height: 32px;
          @media ${eY.o} {
            width: auto;
            display: inline;
            height: auto;
          }
          > div {
            margin-bottom: -5px !important;
            margin-left: 10px !important;
            @media ${eY.o} {
              margin-bottom: -30px !important;
            }
          }
          img {
            vertical-align: text-top;
            width: 60px;
          }
        }
        p {
          display: inline;
          * {
            ${eB.xT}
            text-decoration: underline;
            color: var(--text-primary);
            line-height: 29px;
            font-size: 21px;
            @media ${eY.o} {
              line-height: 48px;
              font-size: 36px;
            }
          }
          a {
            color: ${"#54bafe"};
            position: relative;
          }
        }
      }
    }
    .s2 {
      position: relative;
      background: $white;
      display: block;
      z-index: 1;
      width: 100%;
      overflow: hidden;
      position: relative;
      padding: 50px 0;

      @media ${eY.o} {
        padding: 80px 0;
      }

      > .container {
        ${eB.P0}
        width: ${eX};
        max-width: 100%;
        position: relative;

        .extra-credit {
          margin-left: auto;
          min-width: 60px;
          display: block;
          width: 60px;
          margin-top: 30px;
          @media ${eY.o} {
            margin-right: 0px;
            margin-top: 40px;
          }
        }

        .title {
          display: flex;
          font-weight: 300;
          margin: 0 auto 50px;

          @media ${eY.o} {
            text-align: right;
            max-width: 100%;
            width: calc(100% - ${eZ});
            margin: 0px 0px 95px auto;
            padding: 0 0 0 50%;
          }

          h2 {
            font-size: var(--font-size-800);
            display: inline-block;
            font-weight: 300;
            text-align: left;
            color: #fff;

            @media ${eY.o} {
              font-size: 60px;
              line-height: 60px;
              max-width: 400px;
              padding: 0;
            }
          }
        }

        ul {
          display: block;
          @media ${eY.o} {
            padding: 0;
          }
        }

        li {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 40px;
          @media ${eY.o} {
            margin-bottom: 150px;
          }

          &:last-child {
            margin-bottom: 0;
          }

          .content-wrap {
            justify-content: space-between;
            display: flex;
            @media ${eY.o} {
              width: calc(100% - 138px);
            }
          }

          .img-wrap {
            width: 138px;
            height: 138px;
            min-width: 138px;
            min-height: 138px;
            display: none;
            @media ${eY.o} {
              transform: translateY(-40px);
              display: block;
            }
          }

          .text {
            position: relative;

            @media ${eY.o} {
              width: 50%;
            }

            .title {
              margin-bottom: 0;
              font-size: var(--font-size-400);
              font-weight: 300;
              display: block;
              text-align: left;
              margin-left: 0;
              padding: 0;
              width: 100%;
              @media ${eY.o} {
                font-size: 36px;
                margin: 0;
              }

              span {
                font-size: var(--font-size-400);
                font-weight: 300;
                display: inline-block;
                margin-right: 28px;
                @media ${eY.o} {
                  font-size: 36px;
                }
              }
            }
          }

          .line {
            display: none;
            @media ${eY.o} {
              width: 50%;
              display: block;
              margin: 10px 30px 0 90px;
            }

            > div {
              transition: width .5s ease-in;
              display: inline-block;
              position: relative;
              background: #fff;
              height: 1px;
              width: 0;

              &::before {
                content: '';
                position: absolute;
                border: solid #fff;
                border-width: 0 0 0 1px;
                display: inline-block;
                height: 9px;
                top: -4px;
                left: 0;
              }

              &::after {
                right: 0;
                transform: rotate(-45deg);
                content: '';
                position: absolute;
                border: solid #fff;
                border-width: 0 1px 1px 0;
                display: inline-block;
                padding: 3px;
                top: -3px;
              }
            }

            &.aos-animate > div {
              width: 100%;
            }
          }

          p {
            display: block;
            font-size: var(--font-size-400);
            padding: 20px 20px 0 40px;
            font-size: 16px;
            @media ${eY.o} {
              font-size: 21px;
              padding: var(--spacing-24) var(--spacing-24) 0 var(--spacing-48);
              line-height: 29px;
            }
          }
        }
      }

      .bg {
        ${(0,eB._a)(eV,eK)}
        position: absolute;
        height: 100%;
        width: 100%;
        left: 0;
        top: 0;
      }

      * {
        color: #fff;
      }
    }
    .s3 {
      padding: var(--spacing-48) 0;
      position: relative;
      background: #fff;
      display: block;
      z-index: 1;

      @media ${eY.o} {
        padding: 115px 0 0;
      }

      &:after {
        content: '';
        ${eB.Ni}
        height: 11px;
      }

      > .container {
        ${eB.P0}
        width: ${eX};
        max-width: 100%;
      }

      .form {
        display: block;
        max-width: 100%;
        margin: 0 auto;
        position: relative;

        @media ${eY.o} {
          width: 100%;
        }

        p {
          display: inline;
          font-size: var(--font-size-800);
          font-weight: 300;
          color: var(--text-primary);
          line-height: 36px;
          margin-top: 0;
          @media ${eY.o} {
            font-size: 59px;
            line-height: 79px;
          }
        }

        input[type='text'] {
          transform: translateY(-10px);
          border: 0;
          border-bottom: 3px solid var(--outline-primary);
          margin: 45px auto 0;
          display: block;
          height: 30px;
          padding: 0;
          width: 90%;
          max-width: 100%;
          color: var(--text-primary);
          font-size: 21px !important;
          text-align: center;

          @media ${eY.I} {
            display: inline;
          }

          @media ${eY.o} {
            width: 190px;
            margin: 0 var(--spacing-8);
            display: inline-block;
          }

          &::placeholder {
            text-align: center;
            font-weight: 300;
          }

          &.alert-error {
            &::placeholder {
              color: var(--text-error);
            }
          }
        }

        input[type='text']#full_name,
        input[type='text']#email {
          width: 90%;
          margin-bottom: 30px;
          @media ${eY.o} {
            width: 470px;
            margin-bottom: 0;
          }
        }

        input[type='text']#country {
          margin-bottom: 30px;
          margin-top: 30px;
          width: 90%;
          @media ${eY.o} {
            margin-bottom: 0;
            width: 195px;
          }
        }

        input[type='text']#size {
          margin-bottom: 30px;
          width: 90%;

          @media ${eY.o} {
            margin-bottom: 0;
            width: 195px;
          }

          &::placeholder {
            text-transform: lowercase;
          }
        }

        .cta {
          display: flex;
          justify-content: center;
          width: 100%;
          margin: 40px 0;
          min-height: 228px;
          position: relative;
          @media ${eY.o} {
            justify-content: flex-end;
            margin: -100px 0 40px 0;
            min-height: 262px;
          }

          button {
            transition: all 0.25s ease;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background-color: #1f530f;
            width: 228px;
            height: 228px;
            cursor: pointer;
            border: 0;
            position: relative;
            @media ${eY.o} {
              width: 262px;
              height: 262px;
            }

            &:hover,
            &:focus {
              background: var(--fill-brand);
            }

            span {
              font-weight: 300;
              color: #fff;
              font-size: 36px;
              @media ${eY.o} {
                font-size: var(--font-size-600);
              }
            }
            svg {
              margin-top: -10px;
              max-width: 40px;
            }
          }

        }

        .punc {
          display: none;
          @media ${eY.o} {
            display: inline-block;
          }
          @media ${eY.I} {
            display: inline-block;
            margin: 0 4px 0 1px;
          }
        }

        .form-group {
          display: block;
          margin: 36px 0 0;
          @media ${eY.o} {
            margin: var(--spacing-48) 0 0;
          }

          &.g0 {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            margin-top: 0;
            p {
              display: flex;
              position: relative;
              img {
                position: absolute;
                width: 100%;
                bottom: -10px;
                display: none;
                @media ${eY.o} {
                  display: block;
                }
              }
            }
          }
          &.g2 {
            margin-top: 30px;
            .punc:first-of-type {
              display: inline-block;
              margin-right: 0px;
              width: calc((100% - 275px) / 2);

              @media ${eY.I} {
                display: inline;
                width: auto;
                margin-right: 10px;
              }
            }
          }
          &.g4 {
            margin-top: 36px;
            @media ${eY.o} {
              margin: var(--spacing-48) 0 0;
            }
          }
          &.g5 {
            .coordinates {
              margin-bottom: 20px;
            }

            p {
              ${eB.fA}
              max-width: 255px;
              font-size: var(--font-size-350);
              display: block;
            }
            input {
              border: 1px solid #000;
              padding: var(--spacing-8);
              max-width: 400px;
              width: 100%;
              display: block;
              margin: var(--spacing-8) 0;
              height: 50px;
            }
          }
        }

        .select-wrap {
          margin-top: var(--spacing-24);
          position: relative;
          max-width: 400px;
          display: block;

          .icon {
            position: absolute;
            right: 10px;
            z-index: 6;
            top: 12px;
          }

          select {
            width: 100%;
            border: none;
            padding: 0 10px;
            cursor: pointer;
            border: 1px solid var(--outline-primary);
            font-size: var(--font-size-400);
            font-weight: 300;
            height: 50px;
            position: relative;
            z-index: 5;
          }
        }
      }
    }
    .s4 {
      position: relative;
      background: #fff;
      display: block;
      z-index: 1;
      padding: 55px var(--spacing-32);

      @media ${eY.o} {
        padding: 66px 0;
      }
      > .container {
        margin-right: auto;
        margin-left: auto;
        ${eB.hT}
        width: ${eX};
        max-width: 100%;
        position: relative;
        padding: 0;
      }
      .card {
        border-radius: 1rem;
        box-shadow: 1px 10px 8px 0 rgba(0,0,0, 0.195);
        max-width: 100%;
        width: 550px;
        display: block;
        margin: 0 auto;
        position: relative;
        .img-wrap {
          transform: translateX(-50%);
          position: absolute;
          left: 50%;
          top: -20px;
          width: 42px;
        }
        .head {
          ${(0,eB.jv)(eK,eV)}
          padding: var(--spacing-24);
          position: relative;
          display: block;
          border-top-left-radius: 18px;
          border-top-right-radius: 18px;
          .txt {
            color: #fff;
            text-align: center;
            padding: var(--spacing-8) 0 0;
            font-weight: 300;
            font-size: 26px;
            @media ${eY.o} {
              font-size: 30px;
            }
          }
        }
        .body {
          padding: 19px 30px;
          @media ${eY.o} {
            padding: 32px 37px;
          }
          p {
            text-align: center;
            color: var(--text-primary);
            font-size: 16px;
            line-height: 24px;
          }
          a {
            text-decoration: none;
            border-bottom: 1px solid transparent;
            &:hover {
              border-bottom: 1px solid var(--outline-primary);
            }
          }
        }
      }
    }
    .s5 {
      position: relative;
      background: #fff;
      padding: 0 0 66px;
      display: block;
      z-index: 1;
      * {
        color: var(--text-primary);
      }
      > .container {
        ${eB.P0}
        position: relative;
        .site-accordion {
          border-color: var(--outline-neutral);
          border-right: 0;
          border-left: 0;
        }
        .site-accordion .head {
          padding: var(--font-size-300) 0;
          padding: 1.25rem 0;
        }
        .site-accordion .head .title {
          font-size: var(--font-size-400);
          font-weight: 500;
        }
        .site-accordion .head .icon {
          margin: 0;
          @media ${eY.o} {
            margin-right: 10px;
          }
          &.minus {
            transform: translateY(1px);
          }
        }
        .site-accordion .head * {
          ${eB.fA}
          font-size: var(--font-size-400);
          font-weight: 500;
        }
        .site-accordion .container {
          padding: 0 0 var(--spacing-24);
          border-top: 0;
        }
        .site-accordion .content {
          border-color: var(--outline-neutral);
          background: transparent;
        }
        .site-accordion .content p {
          &:not(:first-child) {
            margin: var(--spacing-8) 0 0;
          }
        }
      }
    }
    .site-marquee {
      position: relative;
      display: flex;
      align-items: center;
      box-shadow: inset -1px -1px 1px rgba(0, 0, 0, 0.26), inset 1px 1px 3px rgba(0, 0, 0, 0.257048);
      background: #fff;
      height: 65px;
      border: none;
      z-index: 1;
      span {
        text-transform: uppercase;
        color: var(--text-primary);
        font-size: 16px;
        @media ${eY.o} {
          font-size: 21px;
        }
      }
    }
    .site-alert {
      ${eB.xT}
      width: ${eX};
      margin: 0 auto var(--spacing-24);
      padding: 0 var(--spacing-32);
      background: none;
      max-width: 100%;
      border: 0;
      font-size: var(--font-size-600);

      @media ${eY.o} {
        margin: -80px auto 70px;
        padding: 0;
      }
    }
  }

  .base-weboscope-modal {
    background-color: #1c3a13f2;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
    opacity: 0;
    visibility: hidden;
    height: auto;
    overflow-y: auto;
    width: 100vw;
    transition: all 0.2s ease-in-out;
    @media ${eY.o} {
      height: 100vh;
    }
    &.active {
      z-index: 999;
      opacity: 1;
      visibility: visible;
    }
    .modal-container {
      max-width: 1160px;
      margin: 0 auto;
      padding-top: 30px;
      margin-top: 40px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      padding-bottom: 100px;
      @media ${eY.o} {
        padding-bottom: 0;
        flex-direction: row;
        justify-content: center;
      }
      .base-weboscope-text {
        width: 100%;
        padding: 20px 10px 0 10px;
        margin-top: 5px;
        @media ${eY.o} {
          width: 50%;
        }
        * {
          color: white;
          font-weight: 300;
        }
        p {
          font-size: 28px;
          line-height: 32px;
          letter-spacing: -0.84px;
          &:first-of-type {
            margin: 0 0 25px 0;
          }
          @media ${eY.o} {
            font-size: 60px;
            line-height: 60px;
          }
        }
        a {
          margin-top: 20px;
          letter-spacing: -0.38px;
          cursor: inherit;
          display: block;
          font-size: 16px;
          line-height: 21px;
          cursor: pointer;
          @media ${eY.o} {
            font-size: 21px;
            line-height: 29px;
            margin-top: 40px;
          }
        }
      }
      .base-weboscope-image {
        width: 100%;
        margin: 5px 20px 20px 0;
        padding: 20px 10px 0 10px;
        position: relative;
        a {
          position: absolute;
          cursor: pointer;
          z-index: 10;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }
        @media ${eY.o} {
          max-width: 450px;
          width: 420px;
        }
      }
    }
  }
`,eJ={page_type:"default",page_class:"page-seed-university-app",page_name:eR.default.page_name,page_title:eR.default.page_title,page_description:eR.default.page_desc},e0=()=>(0,t.jsxs)(a.default,{children:[(0,t.jsx)("title",{children:`${eI.default.brand} • ${eJ.page_title}`}),(0,t.jsx)("meta",{name:"description",content:eJ.page_description}),(0,t.jsx)("script",{src:"https://www.google.com/recaptcha/api.js",async:!0,defer:!0})]}),e1=()=>(0,t.jsxs)("section",{className:"hero","data-sticky-container":!0,children:[(0,t.jsx)("div",{className:"scroll-space"}),(0,t.jsx)("div",{className:"hero1",children:(0,t.jsx)("div",{className:"content",children:(0,t.jsx)("h1",{children:"THIS IS NOT YOUR TYPICAL PARTNER PROGRAM."})})}),(0,t.jsx)("div",{className:"hero2",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"top-header"}),(0,t.jsxs)("div",{className:"content",children:[(0,t.jsx)("p",{children:"Affiliates, ambassadors, partners, dot-connectors, microinfluencers, macroinfluencers, advocates, and amplifiers—"}),(0,t.jsx)("p",{children:"The Internet means more connection, more content, and more cat memes. But it also means misinformation can spread faster and deeper than truth, especially when it comes to our health."}),(0,t.jsx)("p",{children:"Together, we can evolve this, power the movement to accountability, and set a new standard in the products and information we consume."}),(0,t.jsx)("p",{children:"It starts with a commitment to learn. Come with us."})]})]})})]}),e2=()=>(0,t.jsx)("section",{className:"s1",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsx)("div",{className:"title",children:(0,t.jsx)("h2",{children:eR.default.we_are})}),(0,t.jsx)("div",{className:"poster",children:(0,t.jsx)(n.default,{alt:"seed university mobile phone",about:"phone",src:`${o.f.cloudinary}/f_auto,q_auto/university/phone_tk5n3d.png`,width:375,height:817,layout:"responsive",loader:eM.default})}),(0,t.jsx)("div",{className:"blurb",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsxs)("p",{children:[(0,t.jsx)("a",{href:"",children:eR.default.at_seeduniversity}),(0,t.jsx)("span",{children:eR.default.is_now})]})})})]})}),e3=()=>(0,t.jsxs)("section",{className:"s2",children:[(0,t.jsx)("div",{className:"bg"}),(0,t.jsxs)("div",{className:"container",children:[(0,t.jsxs)("div",{className:"title",children:[(0,t.jsx)("div",{}),(0,t.jsx)("h2",{children:eR.default.learn_before})]}),(0,t.jsxs)("ul",{children:[(0,t.jsxs)("li",{children:[(0,t.jsx)("div",{className:"img-wrap",children:(0,t.jsx)(n.default,{alt:"how it works",src:`${o.f.cloudinary}/w_276/university/icon_howitworks.svg`,width:276,height:276,layout:"responsive",loader:eM.default})}),(0,t.jsxs)("div",{className:"content-wrap",children:[(0,t.jsx)("div",{className:"line","data-aos":"aos-anim",children:(0,t.jsx)("div",{})}),(0,t.jsxs)("div",{className:"text",children:[(0,t.jsx)("div",{className:"title",dangerouslySetInnerHTML:(0,eF.f)(eR.default.apply)}),(0,t.jsx)("p",{children:"Tell us about yourself and sign our #accountable influence manifesto."})]})]})]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("div",{className:"img-wrap",children:(0,t.jsx)(n.default,{alt:"university phone",src:`${o.f.cloudinary}/w_276/university/icon_phone.svg`,width:276,height:276,layout:"responsive",loader:eM.default})}),(0,t.jsxs)("div",{className:"content-wrap",children:[(0,t.jsx)("div",{className:"line","data-aos":"aos-anim",children:(0,t.jsx)("div",{})}),(0,t.jsxs)("div",{className:"text",children:[(0,t.jsx)("div",{className:"title",dangerouslySetInnerHTML:(0,eF.f)(eR.default.enroll)}),(0,t.jsx)("p",{children:"Take the course upon approval (or just for fun), pass the final exam, and graduate with leveled-up nerd status.."})]})]})]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("div",{className:"img-wrap",children:(0,t.jsx)(n.default,{alt:"university earth",src:`${o.f.cloudinary}/w_276/university/icon_earth.svg`,width:276,height:276,layout:"responsive",loader:eM.default})}),(0,t.jsxs)("div",{className:"content-wrap",children:[(0,t.jsx)("div",{className:"line","data-aos":"aos-anim",children:(0,t.jsx)("div",{})}),(0,t.jsxs)("div",{className:"text",children:[(0,t.jsx)("div",{className:"title",dangerouslySetInnerHTML:(0,eF.f)(eR.default.seed_the)}),(0,t.jsx)("p",{children:"Share your unique code or URL, drop that new @SeedUniversity knowledge, and start Seeding the world."})]})]})]})]}),(0,t.jsx)("div",{className:"extra-credit img-wrap",children:(0,t.jsx)(n.default,{alt:"extra credit",src:`${o.f.cloudinary}/f_auto,q_auto/university/icon_extra_credit_enmkfs`,width:60,height:60,layout:"responsive",loader:eM.default})})]})]}),e5=({handleSuccess:e})=>(0,t.jsx)("section",{className:"s3",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsx)(eH,{handleSuccess:e})})}),e8=()=>(0,t.jsx)("section",{className:"s4",children:(0,t.jsx)("div",{className:"container",children:(0,t.jsxs)("div",{className:"card",children:[(0,t.jsxs)("div",{className:"head",children:[(0,t.jsx)("div",{className:"img-wrap",children:(0,t.jsx)(n.default,{alt:"we love header",src:`${o.f.cloudinary}/f_auto,q_auto/university/Tal_R1_selects_midres__Page_17_Image_0001_slbo5z.png`,width:40,height:40,layout:"responsive",loader:eM.default})}),(0,t.jsx)("div",{className:"txt",children:eR.default.we_love})]}),(0,t.jsx)("div",{className:"body",children:(0,t.jsx)("p",{dangerouslySetInnerHTML:(0,eF.f)(eR.default.have_even)})})]})})}),e4=({postList:e})=>e&&(0,t.jsx)("section",{className:"s5",children:(0,t.jsx)("div",{className:"container",children:e.map((e,i)=>(0,t.jsx)(l.f,{index:i,title:e.fields.question,content:e.fields.response},`q${i}`))})})||(0,t.jsx)("div",{}),e6=(0,i.memo)(({active:e})=>{let a=(0,i.useRef)(null),r=(0,i.useRef)(null),l="https://www.instagram.com/seeduniversity";return(0,t.jsx)("div",{className:`base-weboscope-modal ${e?"active":""}`,children:(0,t.jsxs)("div",{className:"modal-container",children:[(0,t.jsxs)("div",{className:"base-weboscope-text",ref:a,children:[(0,t.jsx)("p",{children:eR.default.wonderful}),(0,t.jsx)("p",{dangerouslySetInnerHTML:(0,eF.f)(eR.default.next_step)}),(0,t.jsx)("a",{href:l,target:"_blank",rel:"noreferrer",children:eR.default.follow})]}),(0,t.jsxs)("div",{className:"base-weboscope-image",ref:r,children:[(0,t.jsx)(n.default,{alt:"weboscope modal image",src:`${o.f.cloudinary}/f_auto,q_auto/university/webscope_modal_img.png`,width:710,height:1425,loader:eM.default,layout:"responsive"}),(0,t.jsx)("a",{href:l,target:"_blank",rel:"noreferrer"})]})]})})});e.s(["__N_SSG",0,!0,"default",0,e=>{let[n,a]=(0,i.useState)({overlay:!1}),{universityHelp:o}=e;return(0,i.useEffect)(()=>{(0,eG.f)(eJ),setTimeout(()=>{r.default.init()},500)}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(eQ,{}),(0,t.jsx)(e0,{}),(0,t.jsx)(e1,{}),(0,t.jsx)(e2,{}),(0,t.jsx)(e3,{}),(0,t.jsx)(s.f,{txt:eR.default.lifetime}),(0,t.jsx)(e5,{handleSuccess:()=>{(0,eq.f)(),a({overlay:!0})}}),(0,t.jsx)(e8,{}),(0,t.jsx)(e4,{postList:o}),(0,t.jsx)(e6,{active:n.overlay})]})}],310548)}]);

//# debugId=02b1ec70-f6a3-3e63-5f5f-53cc36963f30
//# sourceMappingURL=25e4je595wj-c.js.map