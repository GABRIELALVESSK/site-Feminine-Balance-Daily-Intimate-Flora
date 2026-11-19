;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="26da0a6d-e8b4-e82a-5b92-0b9b08ac5f28")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[849325,e=>{e.s(["f",0,({data:e,title:t,type:r})=>{let n=e?.reference||e?.fields?.reference||null;if(r)return n=n?.find(e=>(e?.sys?.contentType?.sys?.id||null)===r)?.fields||null,["heading","paragraph","small"].indexOf(r)>-1&&(n=n?.paragraph||null),"poster"===r&&(n=n?.image||n?.poster||null),n;if(t){let e;return["heading","paragraph","small"].indexOf((e=n=n?.find(e=>(e?.fields?.title||null)===t)||null,e?.sys?.contentType?.sys?.id||null))>-1?n?.fields?.paragraph||null:n?.fields}return n}])},681174,e=>{e.s(["f",0,({data:e,include:t,exclude:r})=>{let n=e?.section||null;return(n||(n=e?.heroSection&&[e?.heroSection]),t)?n=n?.filter(e=>t.indexOf(e?.fields?.title)>=0)||null:(r&&(n=n?.filter(e=>0>r.indexOf(e?.fields?.title))||null),n)}])},816416,e=>{e.s(["f",0,e=>({__html:e})])},455468,(e,t,r)=>{var n=e.r(854525),o=e.r(774559);let i={[n.BLOCKS.PARAGRAPH]:(e,t)=>`<p>${t(e.content)}</p>`,[n.BLOCKS.HEADING_1]:(e,t)=>`<h1>${t(e.content)}</h1>`,[n.BLOCKS.HEADING_2]:(e,t)=>`<h2>${t(e.content)}</h2>`,[n.BLOCKS.HEADING_3]:(e,t)=>`<h3>${t(e.content)}</h3>`,[n.BLOCKS.HEADING_4]:(e,t)=>`<h4>${t(e.content)}</h4>`,[n.BLOCKS.HEADING_5]:(e,t)=>`<h5>${t(e.content)}</h5>`,[n.BLOCKS.HEADING_6]:(e,t)=>`<h6>${t(e.content)}</h6>`,[n.BLOCKS.EMBEDDED_ENTRY]:(e,t)=>`<div>${t(e.content)}</div>`,[n.BLOCKS.EMBEDDED_RESOURCE]:(e,t)=>`<div>${t(e.content)}</div>`,[n.BLOCKS.UL_LIST]:(e,t)=>`<ul>${t(e.content)}</ul>`,[n.BLOCKS.OL_LIST]:(e,t)=>`<ol>${t(e.content)}</ol>`,[n.BLOCKS.LIST_ITEM]:(e,t)=>`<li>${t(e.content)}</li>`,[n.BLOCKS.QUOTE]:(e,t)=>`<blockquote>${t(e.content)}</blockquote>`,[n.BLOCKS.HR]:()=>"<hr/>",[n.BLOCKS.TABLE]:(e,t)=>`<table>${t(e.content)}</table>`,[n.BLOCKS.TABLE_ROW]:(e,t)=>`<tr>${t(e.content)}</tr>`,[n.BLOCKS.TABLE_HEADER_CELL]:(e,t)=>`<th>${t(e.content)}</th>`,[n.BLOCKS.TABLE_CELL]:(e,t)=>`<td>${t(e.content)}</td>`,[n.INLINES.ASSET_HYPERLINK]:e=>l(n.INLINES.ASSET_HYPERLINK,e),[n.INLINES.ENTRY_HYPERLINK]:e=>l(n.INLINES.ENTRY_HYPERLINK,e),[n.INLINES.RESOURCE_HYPERLINK]:e=>u(n.INLINES.RESOURCE_HYPERLINK,e),[n.INLINES.EMBEDDED_ENTRY]:e=>l(n.INLINES.EMBEDDED_ENTRY,e),[n.INLINES.EMBEDDED_RESOURCE]:e=>u(n.INLINES.EMBEDDED_RESOURCE,e),[n.INLINES.HYPERLINK]:(e,t)=>{let r="string"==typeof e.data.uri?e.data.uri:"";return`<a href="${r.replace(/"/g,"&quot;")}">${t(e.content)}</a>`}},a={[n.MARKS.BOLD]:e=>`<b>${e}</b>`,[n.MARKS.ITALIC]:e=>`<i>${e}</i>`,[n.MARKS.UNDERLINE]:e=>`<u>${e}</u>`,[n.MARKS.CODE]:e=>`<code>${e}</code>`,[n.MARKS.SUPERSCRIPT]:e=>`<sup>${e}</sup>`,[n.MARKS.SUBSCRIPT]:e=>`<sub>${e}</sub>`,[n.MARKS.STRIKETHROUGH]:e=>`<s>${e}</s>`},l=(e,t)=>`<span>type: ${o(e)} id: ${o(t.data.target.sys.id)}</span>`,u=(e,t)=>`<span>type: ${o(e)} urn: ${o(t.data.target.sys.urn)}</span>`;r.documentToHtmlString=function(e,t={}){if(!e||!e.content)return"";let r=e;return t.stripEmptyTrailingParagraph&&(r=n.helpers.stripEmptyTrailingParagraphFromDocument(e)),function e(t,{renderNode:r,renderMark:i,preserveWhitespace:a}){return t.map(t=>(function(t,{renderNode:r,renderMark:i,preserveWhitespace:a}){if(n.helpers.isText(t)){let e=o(t.value);return(a&&(e=e.replace(/\n/g,"<br/>").replace(/ {2,}/g,e=>"&nbsp;".repeat(e.length))),t.marks.length>0)?t.marks.reduce((e,t)=>i[t.type]?i[t.type](e):e,e):e}return t.nodeType&&r[t.nodeType]?r[t.nodeType](t,t=>e(t,{renderMark:i,renderNode:r,preserveWhitespace:a})):""})(t,{renderNode:r,renderMark:i,preserveWhitespace:a})).join("")}(r.content,{renderNode:{...i,...t.renderNode},renderMark:{...a,...t.renderMark},preserveWhitespace:t.preserveWhitespace})}},786528,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"BLOCKS",{enumerable:!0,get:function(){return o}});var n,o=((n={}).DOCUMENT="document",n.PARAGRAPH="paragraph",n.HEADING_1="heading-1",n.HEADING_2="heading-2",n.HEADING_3="heading-3",n.HEADING_4="heading-4",n.HEADING_5="heading-5",n.HEADING_6="heading-6",n.OL_LIST="ordered-list",n.UL_LIST="unordered-list",n.LIST_ITEM="list-item",n.HR="hr",n.QUOTE="blockquote",n.EMBEDDED_ENTRY="embedded-entry-block",n.EMBEDDED_ASSET="embedded-asset-block",n.EMBEDDED_RESOURCE="embedded-resource-block",n.TABLE="table",n.TABLE_ROW="table-row",n.TABLE_CELL="table-cell",n.TABLE_HEADER_CELL="table-header-cell",n)},348764,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"EMPTY_DOCUMENT",{enumerable:!0,get:function(){return o}});var n=e.r(786528),o={nodeType:n.BLOCKS.DOCUMENT,data:{},content:[{nodeType:n.BLOCKS.PARAGRAPH,data:{},content:[{nodeType:"text",value:"",marks:[],data:{}}]}]}},914162,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0});var n={get isBlock(){return c},get isEmptyParagraph(){return f},get isInline(){return u},get isText(){return s},get stripEmptyTrailingParagraphFromDocument(){return p}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get});var i=e.r(786528),a=e.r(283798);function l(e,t){var r=!0,n=!1,o=void 0;try{for(var i,a=Object.keys(e)[Symbol.iterator]();!(r=(i=a.next()).done);r=!0){var l=i.value;if(t===e[l])return!0}}catch(e){n=!0,o=e}finally{try{r||null==a.return||a.return()}finally{if(n)throw o}}return!1}function u(e){return l(a.INLINES,e.nodeType)}function c(e){return l(i.BLOCKS,e.nodeType)}function s(e){return"text"===e.nodeType}function f(e){if(e.nodeType!==i.BLOCKS.PARAGRAPH||1!==e.content.length)return!1;var t=e.content[0];return"text"===t.nodeType&&""===t.value}function p(e){var t,r;return!(null!=e&&(void 0===e?"undefined":e&&"u">typeof Symbol&&e.constructor===Symbol?"symbol":typeof e)=="object"&&"content"in e&&Array.isArray(e.content))||e.content.length<2?e:f(e.content[e.content.length-1])?(t=function(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{},n=Object.keys(r);"function"==typeof Object.getOwnPropertySymbols&&(n=n.concat(Object.getOwnPropertySymbols(r).filter(function(e){return Object.getOwnPropertyDescriptor(r,e).enumerable}))),n.forEach(function(t){var n;n=r[t],t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n})}return e}({},e),r=r={content:e.content.slice(0,-1)},Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):(function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t.push.apply(t,r)}return t})(Object(r)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}),t):e}},854525,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0});var n={get BLOCKS(){return i.BLOCKS},get EMPTY_DOCUMENT(){return u.EMPTY_DOCUMENT},get INLINES(){return a.INLINES},get MARKS(){return l.MARKS},get helpers(){return c},get validateRichTextDocument(){return s.validateRichTextDocument}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get});var i=e.r(786528),a=e.r(283798),l=e.r(442377);f(e.r(976464),r),f(e.r(858900),r),f(e.r(139929),r);var u=e.r(348764),c=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=p(void 0);if(t&&t.has(e))return t.get(e);var r={__proto__:null},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var i=n?Object.getOwnPropertyDescriptor(e,o):null;i&&(i.get||i.set)?Object.defineProperty(r,o,i):r[o]=e[o]}return r.default=e,t&&t.set(e,r),r}(e.r(914162)),s=e.r(594884);function f(e,t){return Object.keys(e).forEach(function(r){"default"===r||Object.prototype.hasOwnProperty.call(t,r)||Object.defineProperty(t,r,{enumerable:!0,get:function(){return e[r]}})}),e}function p(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(p=function(e){return e?r:t})(e)}},283798,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"INLINES",{enumerable:!0,get:function(){return o}});var n,o=((n={}).ASSET_HYPERLINK="asset-hyperlink",n.EMBEDDED_ENTRY="embedded-entry-inline",n.EMBEDDED_RESOURCE="embedded-resource-inline",n.ENTRY_HYPERLINK="entry-hyperlink",n.HYPERLINK="hyperlink",n.RESOURCE_HYPERLINK="resource-hyperlink",n)},442377,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"MARKS",{enumerable:!0,get:function(){return o}});var n,o=((n={}).BOLD="bold",n.ITALIC="italic",n.UNDERLINE="underline",n.CODE="code",n.SUPERSCRIPT="superscript",n.SUBSCRIPT="subscript",n.STRIKETHROUGH="strikethrough",n)},139929,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0})},976464,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0});var n={get CONTAINERS(){return d},get HEADINGS(){return m},get LIST_ITEM_BLOCKS(){return p},get TABLE_BLOCKS(){return h},get TEXT_CONTAINERS(){return E},get TOP_LEVEL_BLOCKS(){return f},get V1_MARKS(){return b},get V1_NODE_TYPES(){return g},get VOID_BLOCKS(){return y}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get});var i,a=e.r(786528),l=e.r(283798),u=e.r(442377);function c(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function s(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var f=[a.BLOCKS.PARAGRAPH,a.BLOCKS.HEADING_1,a.BLOCKS.HEADING_2,a.BLOCKS.HEADING_3,a.BLOCKS.HEADING_4,a.BLOCKS.HEADING_5,a.BLOCKS.HEADING_6,a.BLOCKS.OL_LIST,a.BLOCKS.UL_LIST,a.BLOCKS.HR,a.BLOCKS.QUOTE,a.BLOCKS.EMBEDDED_ENTRY,a.BLOCKS.EMBEDDED_ASSET,a.BLOCKS.EMBEDDED_RESOURCE,a.BLOCKS.TABLE],p=[a.BLOCKS.PARAGRAPH,a.BLOCKS.HEADING_1,a.BLOCKS.HEADING_2,a.BLOCKS.HEADING_3,a.BLOCKS.HEADING_4,a.BLOCKS.HEADING_5,a.BLOCKS.HEADING_6,a.BLOCKS.OL_LIST,a.BLOCKS.UL_LIST,a.BLOCKS.HR,a.BLOCKS.QUOTE,a.BLOCKS.EMBEDDED_ENTRY,a.BLOCKS.EMBEDDED_ASSET,a.BLOCKS.EMBEDDED_RESOURCE],h=[a.BLOCKS.TABLE,a.BLOCKS.TABLE_ROW,a.BLOCKS.TABLE_CELL,a.BLOCKS.TABLE_HEADER_CELL],y=[a.BLOCKS.HR,a.BLOCKS.EMBEDDED_ENTRY,a.BLOCKS.EMBEDDED_ASSET,a.BLOCKS.EMBEDDED_RESOURCE],d=(s(i={},a.BLOCKS.OL_LIST,[a.BLOCKS.LIST_ITEM]),s(i,a.BLOCKS.UL_LIST,[a.BLOCKS.LIST_ITEM]),s(i,a.BLOCKS.LIST_ITEM,p),s(i,a.BLOCKS.QUOTE,[a.BLOCKS.PARAGRAPH]),s(i,a.BLOCKS.TABLE,[a.BLOCKS.TABLE_ROW]),s(i,a.BLOCKS.TABLE_ROW,[a.BLOCKS.TABLE_CELL,a.BLOCKS.TABLE_HEADER_CELL]),s(i,a.BLOCKS.TABLE_CELL,[a.BLOCKS.PARAGRAPH,a.BLOCKS.UL_LIST,a.BLOCKS.OL_LIST]),s(i,a.BLOCKS.TABLE_HEADER_CELL,[a.BLOCKS.PARAGRAPH]),i),m=[a.BLOCKS.HEADING_1,a.BLOCKS.HEADING_2,a.BLOCKS.HEADING_3,a.BLOCKS.HEADING_4,a.BLOCKS.HEADING_5,a.BLOCKS.HEADING_6],E=[a.BLOCKS.PARAGRAPH].concat(function(e){if(Array.isArray(e))return c(e)}(m)||function(e){if("u">typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(m)||function(e){if(e){if("string"==typeof e)return c(e,void 0);var t=Object.prototype.toString.call(e).slice(8,-1);if("Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t)return Array.from(t);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return c(e,void 0)}}(m)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()),g=[a.BLOCKS.DOCUMENT,a.BLOCKS.PARAGRAPH,a.BLOCKS.HEADING_1,a.BLOCKS.HEADING_2,a.BLOCKS.HEADING_3,a.BLOCKS.HEADING_4,a.BLOCKS.HEADING_5,a.BLOCKS.HEADING_6,a.BLOCKS.OL_LIST,a.BLOCKS.UL_LIST,a.BLOCKS.LIST_ITEM,a.BLOCKS.HR,a.BLOCKS.QUOTE,a.BLOCKS.EMBEDDED_ENTRY,a.BLOCKS.EMBEDDED_ASSET,l.INLINES.HYPERLINK,l.INLINES.ENTRY_HYPERLINK,l.INLINES.ASSET_HYPERLINK,l.INLINES.EMBEDDED_ENTRY,"text"],b=[u.MARKS.BOLD,u.MARKS.CODE,u.MARKS.ITALIC,u.MARKS.UNDERLINE]},858900,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0})},531084,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"ObjectAssertion",{enumerable:!0,get:function(){return c}});var n,o=(n=e.r(698935))&&n.__esModule?n:{default:n},i=e.r(896704);function a(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function l(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function u(e){return function(e){if(Array.isArray(e))return a(e)}(e)||function(e){if("u">typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e){if(e){if("string"==typeof e)return a(e,void 0);var t=Object.prototype.toString.call(e).slice(8,-1);if("Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t)return Array.from(t);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return a(e,void 0)}}(e)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}var c=function(){var e;function t(e,r){var n=this,a=this;if(!(this instanceof t))throw TypeError("Cannot call a class as a function");l(this,"obj",void 0),l(this,"path",void 0),l(this,"_errors",void 0),l(this,"catch",void 0),l(this,"exists",void 0),l(this,"object",void 0),l(this,"string",void 0),l(this,"number",void 0),l(this,"array",void 0),l(this,"enum",void 0),l(this,"empty",void 0),l(this,"minLength",void 0),l(this,"noAdditionalProperties",void 0),l(this,"each",void 0),this.obj=e,this.path=r,this._errors=[],this.catch=function(){for(var e,t=arguments.length,r=Array(t),n=0;n<t;n++)r[n]=arguments[n];(e=a._errors).push.apply(e,u(r))},this.exists=function(e){return e in n.obj||(n.catch((0,i.requiredPropertyError)({property:e,path:n.path.of(e)})),!1)},this.object=function(e){var t,r=e?n.obj[e]:n.obj;if(e&&!n.exists(e))return!1;if((0,o.default)(r))return!0;var a=e?n.path.of(e):n.path,l=null!=(t=null!=e?e:n.path.last())?t:"value";return n.catch((0,i.typeMismatchError)({typeName:"Object",property:l,path:a,value:r})),!1},this.string=function(e){var t=n.obj[e];return(!e||!!n.exists(e))&&("string"==typeof t||(n.catch((0,i.typeMismatchError)({typeName:"String",property:e,path:n.path.of(e),value:t})),!1))},this.number=function(e,t){var r=n.obj[e];return!!t&&!(e in n.obj)||!!n.exists(e)&&(!("number"!=typeof r||Number.isNaN(r))||(n.catch((0,i.typeMismatchError)({typeName:"Number",property:e,path:n.path.of(e),value:r})),!1))},this.array=function(e){var t=n.obj[e];return(!e||!!n.exists(e))&&(!!Array.isArray(t)||(n.catch((0,i.typeMismatchError)({typeName:"Array",property:e,path:n.path.of(e),value:t})),!1))},this.enum=function(e,t){var r=n.obj[e];return!!("string"==typeof r&&t.includes(r))||(n.catch((0,i.enumError)({expected:t,value:r,path:n.path.of(e)})),!1)},this.empty=function(e){if(!n.array(e))return!1;var t=n.obj[e];return 0===t.length||(n.catch((0,i.maxSizeError)({max:0,value:t,path:n.path.of(e)})),!1)},this.minLength=function(e,t){if(!n.array(e))return!1;var r=n.obj[e];return r.length>=t||(n.catch((0,i.minSizeError)({min:t,value:r,path:n.path.of(e)})),!1)},this.noAdditionalProperties=function(e){var t=Object.keys(n.obj).sort().filter(function(t){return!e.includes(t)});return t.forEach(function(e){return n.catch((0,i.unknownPropertyError)({property:e,path:n.path.of(e)}))}),0===t.length},this.each=function(e,t){if(n.array(e)){var r=n.obj[e],o=!1;r.forEach(function(r,i){if(!o){var a=t(r,n.path.of(e).of(i));a.length>0&&(o=!0),n.catch.apply(n,u(a))}})}}}return e=[{key:"errors",get:function(){var e=this,t=function(e){return JSON.stringify({details:e.details,path:e.path})};return this._errors.filter(function(r,n){return e._errors.findIndex(function(e){return t(r)===t(e)})===n})}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}(t.prototype,e),t}()},896704,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0});var n={get enumError(){return c},get maxSizeError(){return u},get minSizeError(){return l},get requiredPropertyError(){return f},get typeMismatchError(){return a},get unknownPropertyError(){return s}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get});function i(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var a=function(e){var t=e.path,r=e.property,n=e.typeName,o=e.value;return{details:'The type of "'.concat(r,'" is incorrect, expected type: ').concat(n),name:"type",path:t.toArray(),type:n,value:o}},l=function(e){var t=e.min,r=e.value;return{name:"size",min:t,path:e.path.toArray(),details:"Size must be at least ".concat(t),value:r}},u=function(e){var t=e.max,r=e.value;return{name:"size",max:t,path:e.path.toArray(),details:"Size must be at most ".concat(t),value:r}},c=function(e){var t=e.expected,r=e.value,n=e.path;return{details:"Value must be one of expected values",name:"in",expected:((function(e){if(Array.isArray(e))return i(e)})(t)||function(e){if("u">typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(t)||function(e){if(e){if("string"==typeof e)return i(e,void 0);var t=Object.prototype.toString.call(e).slice(8,-1);if("Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t)return Array.from(t);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return i(e,void 0)}}(t)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()).sort(),path:n.toArray(),value:r}},s=function(e){var t=e.property,r=e.path;return{details:'The property "'.concat(t,'" is not expected'),name:"unexpected",path:r.toArray()}},f=function(e){var t=e.property,r=e.path;return{details:'The property "'.concat(t,'" is required here'),name:"required",path:r.toArray()}}},594884,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"validateRichTextDocument",{enumerable:!0,get:function(){return b}});var n,o=e.r(786528),i=e.r(283798),a=e.r(976464),l=e.r(531084),u=e.r(488035),c=e.r(843758),s=e.r(994155);function f(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function p(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function h(e){return function(e){if(Array.isArray(e))return f(e)}(e)||function(e){if("u">typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e){if(e){if("string"==typeof e)return f(e,void 0);var t=Object.prototype.toString.call(e).slice(8,-1);if("Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t)return Array.from(t);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return f(e,void 0)}}(e)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}var y=(0,u.assert)(h(Object.values(i.INLINES)).concat(["text"]).sort()),d=(0,u.assert)([o.BLOCKS.LIST_ITEM]),m=(0,u.assertLink)("Entry",u.VOID_CONTENT),E=(0,u.assert)(function(){return{nodeTypes:[o.BLOCKS.PARAGRAPH],min:1}},function(e,t){var r=new l.ObjectAssertion(e,t);return r.noAdditionalProperties(["colspan","rowspan"]),r.number("colspan",!0),r.number("rowspan",!0),r.errors}),g=(p(n={},o.BLOCKS.DOCUMENT,(0,u.assert)(a.TOP_LEVEL_BLOCKS)),p(n,o.BLOCKS.PARAGRAPH,y),p(n,o.BLOCKS.HEADING_1,y),p(n,o.BLOCKS.HEADING_2,y),p(n,o.BLOCKS.HEADING_3,y),p(n,o.BLOCKS.HEADING_4,y),p(n,o.BLOCKS.HEADING_5,y),p(n,o.BLOCKS.HEADING_6,y),p(n,o.BLOCKS.QUOTE,(0,u.assert)(a.CONTAINERS[o.BLOCKS.QUOTE])),p(n,o.BLOCKS.EMBEDDED_ENTRY,m),p(n,o.BLOCKS.EMBEDDED_ASSET,(0,u.assertLink)("Asset",u.VOID_CONTENT)),p(n,o.BLOCKS.EMBEDDED_RESOURCE,(0,u.assertLink)("Contentful:Entry",u.VOID_CONTENT)),p(n,o.BLOCKS.HR,(0,u.assert)(u.VOID_CONTENT)),p(n,o.BLOCKS.OL_LIST,d),p(n,o.BLOCKS.UL_LIST,d),p(n,o.BLOCKS.LIST_ITEM,(0,u.assert)(h(a.LIST_ITEM_BLOCKS).sort())),p(n,o.BLOCKS.TABLE,(0,u.assert)(function(){return{nodeTypes:[o.BLOCKS.TABLE_ROW],min:1}})),p(n,o.BLOCKS.TABLE_ROW,(0,u.assert)(function(){return{nodeTypes:[o.BLOCKS.TABLE_CELL,o.BLOCKS.TABLE_HEADER_CELL],min:1}})),p(n,o.BLOCKS.TABLE_CELL,E),p(n,o.BLOCKS.TABLE_HEADER_CELL,E),p(n,i.INLINES.HYPERLINK,new u.HyperLinkAssertion),p(n,i.INLINES.EMBEDDED_ENTRY,m),p(n,i.INLINES.EMBEDDED_RESOURCE,(0,u.assertLink)("Contentful:Entry",u.VOID_CONTENT)),p(n,i.INLINES.ENTRY_HYPERLINK,(0,u.assertLink)("Entry",["text"])),p(n,i.INLINES.ASSET_HYPERLINK,(0,u.assertLink)("Asset",["text"])),p(n,i.INLINES.RESOURCE_HYPERLINK,(0,u.assertLink)("Contentful:Entry",["text"])),n),b=function(e){var t=new c.Path,r=new l.ObjectAssertion(e,t);return(r.object()&&r.enum("nodeType",[o.BLOCKS.DOCUMENT]),r.errors.length>0)?r.errors:function e(t,r){if("text"===t.nodeType)return(0,s.assertText)(t,r);var n=g[t.nodeType].assert(t,r);if(n.length>0)return n;var o=new l.ObjectAssertion(t,r);return o.each("content",function(t,r){return e(t,r)}),o.errors}(e,t)}},488035,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0});var n={get EntityLinkAssertion(){return g},get HyperLinkAssertion(){return b},get NodeAssertion(){return E},get VOID_CONTENT(){return m},get assert(){return O},get assertLink(){return S}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get});var i=e.r(531084);function a(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function l(e){if(void 0===e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function u(e,t,r){var n,o,i;return t=f(t),n=e,(o=d()?Reflect.construct(t,r||[],f(e).constructor):t.apply(e,r))&&("object"==((i=o)&&"u">typeof Symbol&&i.constructor===Symbol?"symbol":typeof i)||"function"==typeof o)?o:l(n)}function c(e,t){if(!(e instanceof t))throw TypeError("Cannot call a class as a function")}function s(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function f(e){return(f=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function p(e,t){if("function"!=typeof t&&null!==t)throw TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&h(e,t)}function h(e,t){return(h=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function y(e){return function(e){if(Array.isArray(e))return a(e)}(e)||function(e){if("u">typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e){if(e){if("string"==typeof e)return a(e,void 0);var t=Object.prototype.toString.call(e).slice(8,-1);if("Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t)return Array.from(t);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return a(e,void 0)}}(e)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function d(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(d=function(){return!!e})()}var m=[],E=function(){var e;function t(e,r){c(this,t),s(this,"contentRule",void 0),s(this,"validateData",void 0),this.contentRule=e,this.validateData=r}return e=[{key:"assert",value:function(e,t){var r=new i.ObjectAssertion(e,t);if(!r.object())return r.errors;r.noAdditionalProperties(["nodeType","data","content"]);var n=Array.isArray(this.contentRule)?{nodeTypes:this.contentRule}:this.contentRule(e,t),o=n.nodeTypes,a=n.min,l=void 0===a?0:a;if(0===o.length&&l>0)throw Error("Invalid content rule. Cannot have enforce a 'min' of ".concat(l," with no nodeTypes"));if(r.minLength("content",l),0===o.length?r.empty("content"):r.each("content",function(e,t){var r=new i.ObjectAssertion(e,t);return r.object()&&r.enum("nodeType",o),r.errors}),r.object("data")){var u,c,s=null!=(c=null==(u=this.validateData)?void 0:u.call(this,e.data,t.of("data")))?c:[];r.catch.apply(r,y(s))}return r.errors}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}(t.prototype,e),t}(),g=function(e){function t(e,r){var n;return c(this,t),s(n=u(this,t,[r,function(e,t){return l(n).assertLink(e,t)}]),"linkType",void 0),s(n,"type",void 0),s(n,"assertLink",void 0),n.linkType=e,n.assertLink=function(e,t){var r=new i.ObjectAssertion(e,t);if(r.object("target")){var o=new i.ObjectAssertion(e.target.sys,t.of("target").of("sys"));o.object()&&(o.enum("type",[n.type]),o.enum("linkType",[n.linkType]),"Link"===n.type?(o.string("id"),o.noAdditionalProperties(["type","linkType","id"])):"ResourceLink"===n.type&&(o.string("urn"),o.noAdditionalProperties(["type","linkType","urn"]))),r.catch.apply(r,y(o.errors))}return r.noAdditionalProperties(["target"]),r.errors},n.type=n.linkType.startsWith("Contentful:")?"ResourceLink":"Link",n}return p(t,e),t}(E),b=function(e){function t(){var e;return c(this,t),s(e=u(this,t,[["text"],function(t,r){return l(e).assertLink(t,r)}]),"assertLink",function(e,t){var r=new i.ObjectAssertion(e,t);return r.string("uri"),r.noAdditionalProperties(["uri"]),r.errors}),e}return p(t,e),t}(E),O=function(e,t){return new E(e,t)},S=function(e,t){return new g(e,t)}},843758,(e,t,r)=>{function n(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function o(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"Path",{enumerable:!0,get:function(){return i}});var i=function e(){var t=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!(this instanceof e))throw TypeError("Cannot call a class as a function");o(this,"path",void 0),o(this,"of",void 0),o(this,"isRoot",void 0),o(this,"last",void 0),o(this,"toArray",void 0),this.path=r,this.of=function(r){var o;return new e(((function(e){if(Array.isArray(e))return n(e)})(o=t.path)||function(e){if("u">typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(o)||function(e){if(e){if("string"==typeof e)return n(e,void 0);var t=Object.prototype.toString.call(e).slice(8,-1);if("Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t)return Array.from(t);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return n(e,void 0)}}(o)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()).concat([r]))},this.isRoot=function(){return 0===t.path.length},this.last=function(){return t.path[t.path.length-1]},this.toArray=function(){return t.path}}},994155,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"assertText",{enumerable:!0,get:function(){return o}});var n=e.r(531084);function o(e,t){var r=new n.ObjectAssertion(e,t);return r.object()&&(r.noAdditionalProperties(["nodeType","data","value","marks"]),r.object("data"),r.each("marks",function(e,t){var r=new n.ObjectAssertion(e,t);return r.object()&&r.string("type"),r.errors}),r.string("value")),r.errors}},774559,(e,t,r)=>{var n=/["'&<>]/;t.exports=function(e){var t,r=""+e,o=n.exec(r);if(!o)return r;var i="",a=0,l=0;for(a=o.index;a<r.length;a++){switch(r.charCodeAt(a)){case 34:t="&quot;";break;case 38:t="&amp;";break;case 39:t="&#39;";break;case 60:t="&lt;";break;case 62:t="&gt;";break;default:continue}l!==a&&(i+=r.substring(l,a)),l=a+1,i+=t}return l!==a?i+r.substring(l,a):i}},698935,(e,t,r)=>{t.exports=e=>{if("[object Object]"!==Object.prototype.toString.call(e))return!1;let t=Object.getPrototypeOf(e);return null===t||t===Object.prototype}},189280,e=>{var t=function(e,r){return(t=Object.setPrototypeOf||({__proto__:[]})instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])})(e,r)},r=function(){return(r=Object.assign||function(e){for(var t,r=1,n=arguments.length;r<n;r++)for(var o in t=arguments[r])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)};function n(e){var t="function"==typeof Symbol&&Symbol.iterator,r=t&&e[t],n=0;if(r)return r.call(e);if(e&&"number"==typeof e.length)return{next:function(){return e&&n>=e.length&&(e=void 0),{value:e&&e[n++],done:!e}}};throw TypeError(t?"Object is not iterable.":"Symbol.iterator is not defined.")}function o(e,t){var r="function"==typeof Symbol&&e[Symbol.iterator];if(!r)return e;var n,o,i=r.call(e),a=[];try{for(;(void 0===t||t-- >0)&&!(n=i.next()).done;)a.push(n.value)}catch(e){o={error:e}}finally{try{n&&!n.done&&(r=i.return)&&r.call(i)}finally{if(o)throw o.error}}return a}function i(e){return this instanceof i?(this.v=e,this):new i(e)}"function"==typeof SuppressedError&&SuppressedError,e.s(["u",()=>r,"Q",0,function(e,t,r){if(!Symbol.asyncIterator)throw TypeError("Symbol.asyncIterator is not defined.");var n,o=r.apply(e,t||[]),a=[];return n=Object.create(("function"==typeof AsyncIterator?AsyncIterator:Object).prototype),l("next"),l("throw"),l("return",function(e){return function(t){return Promise.resolve(t).then(e,s)}}),n[Symbol.asyncIterator]=function(){return this},n;function l(e,t){o[e]&&(n[e]=function(t){return new Promise(function(r,n){a.push([e,t,r,n])>1||u(e,t)})},t&&(n[e]=t(n[e])))}function u(e,t){try{var r;(r=o[e](t)).value instanceof i?Promise.resolve(r.value.v).then(c,s):f(a[0][2],r)}catch(e){f(a[0][3],e)}}function c(e){u("next",e)}function s(e){u("throw",e)}function f(e,t){e(t),a.shift(),a.length&&u(a[0][0],a[0][1])}},"I",0,function(e){if(!Symbol.asyncIterator)throw TypeError("Symbol.asyncIterator is not defined.");var t,r=e[Symbol.asyncIterator];return r?r.call(e):(e=n(e),t={},o("next"),o("throw"),o("return"),t[Symbol.asyncIterator]=function(){return this},t);function o(r){t[r]=e[r]&&function(t){return new Promise(function(n,o){var i,a,l;i=n,a=o,l=(t=e[r](t)).done,Promise.resolve(t.value).then(function(e){i({value:e,done:l})},a)})}}},"Z",0,i,"W",0,function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{u(n.next(e))}catch(e){i(e)}}function l(e){try{u(n.throw(e))}catch(e){i(e)}}function u(e){var t;e.done?o(e.value):((t=e.value)instanceof r?t:new r(function(e){e(t)})).then(a,l)}u((n=n.apply(e,t||[])).next())})},"S",0,function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var l=e.length-1;l>=0;l--)(o=e[l])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a},"w",0,function(e,r){if("function"!=typeof r&&null!==r)throw TypeError("Class extends value "+String(r)+" is not a constructor or null");function n(){this.constructor=e}t(e,r),e.prototype=null===r?Object.create(r):(n.prototype=r.prototype,new n)},"t",0,function(e,t){var r,n,o,i={label:0,sent:function(){if(1&o[0])throw o[1];return o[1]},trys:[],ops:[]},a=Object.create(("function"==typeof Iterator?Iterator:Object).prototype);return a.next=l(0),a.throw=l(1),a.return=l(2),"function"==typeof Symbol&&(a[Symbol.iterator]=function(){return this}),a;function l(l){return function(u){var c=[l,u];if(r)throw TypeError("Generator is already executing.");for(;a&&(a=0,c[0]&&(i=0)),i;)try{if(r=1,n&&(o=2&c[0]?n.return:c[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,c[1])).done)return o;switch(n=0,o&&(c=[2&c[0],o.value]),c[0]){case 0:case 1:o=c;break;case 4:return i.label++,{value:c[1],done:!1};case 5:i.label++,n=c[1],c=[0];continue;case 7:c=i.ops.pop(),i.trys.pop();continue;default:if(!(o=(o=i.trys).length>0&&o[o.length-1])&&(6===c[0]||2===c[0])){i=0;continue}if(3===c[0]&&(!o||c[1]>o[0]&&c[1]<o[3])){i.label=c[1];break}if(6===c[0]&&i.label<o[1]){i.label=o[1],o=c;break}if(o&&i.label<o[2]){i.label=o[2],i.ops.push(c);break}o[2]&&i.ops.pop(),i.trys.pop();continue}c=t.call(e,i)}catch(e){c=[6,e],n=0}finally{r=o=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}}},"J",0,o,"z",0,function(e,t){var r={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols)for(var o=0,n=Object.getOwnPropertySymbols(e);o<n.length;o++)0>t.indexOf(n[o])&&Object.prototype.propertyIsEnumerable.call(e,n[o])&&(r[n[o]]=e[n[o]]);return r},"L",0,function(){for(var e=[],t=0;t<arguments.length;t++)e=e.concat(o(arguments[t]));return e},"p",0,function(e,t,r){if(r||2==arguments.length)for(var n,o=0,i=t.length;o<i;o++)!n&&o in t||(n||(n=Array.prototype.slice.call(t,0,o)),n[o]=t[o]);return e.concat(n||Array.prototype.slice.call(t))},"_",0,n])},341949,808068,32118,e=>{let t={xs:376,s:480,m:600,tb:720,tb2:768,l:960,sxl:1024,xl:1280,xxl:1440};e.s(["f",0,t],808068);let r=(e,t=16)=>`${e/t}em`;e.s(["f",0,r],32118);let n=(e,n="min",o="width")=>{let i;return i="max"===n?r(t[e]-1):r(t[e]),`(${n}-${o}: ${i})`},o=n("xs","max"),i=n("s"),a=n("s","max"),l=n("m"),u=n("m","max"),c=n("tb","max"),s=n("tb2"),f=n("tb2","max"),p=n("l"),h=n("l","max"),y=n("sxl");n("sxl","max");let d=n("xl"),m=n("xxl"),E=n("xxl","max");e.s(["j",0,h,"o",0,p,"b",0,u,"t",0,l,"l",0,y,"g",0,a,"I",0,i,"v",0,f,"L",0,c,"w",0,s,"P",0,d,"h",0,o,"Q",0,E,"i",0,m],341949)},148225,e=>{var t=e.i(760814),r=e.i(341949);let n=t.m`
  font-family: var(--flag-font-family);
  font-style: normal;
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
`;t.m`
  ${n}
  font-weight: 350;
  font-size: 12px;
  line-height: 20px;
`;let o=t.m`
  ${n}
  font-weight: 350;
  font-size: 14px;
  line-height: 14px;
`,i=t.m`
  ${n}
  font-weight: 350;
  font-size: 16px;
  line-height: 24px;
`,a=t.m`
  ${n}
  font-weight: 350;
  font-size: 18px;
  line-height: 24px;
`,l=t.m`
  ${n}
  font-weight: 350;
  font-size: 18px;
  line-height: 28px;
`,u=t.m`
  ${n}
  font-weight: 350;
  font-size: 24px;
  line-height: 32px;
`,c=t.m`
  ${n}
  font-weight: 350;
  font-size: 26px;
  line-height: 31.2px;
`;t.m`
  ${n}
  font-weight: 350;
  font-size: 26px;
  line-height: 40px;
`;let s=t.m`
  ${n}
  font-weight: 350;
  font-size: 32px;
  line-height: 40px;
`,f=t.m`
  ${n}
  font-weight: 350;
  font-size: 40px;
  line-height: 48px;
`,p=t.m`
  ${n}
  font-weight: 350;
  font-size: 48px;
  line-height: 56px;
`,h=t.m`
  ${n}
  font-weight: 350;
  font-size: 48px;
  line-height: 60px;
`,y=t.m`
  ${n}
  font-weight: 350;
  font-size: 56px;
  line-height: 64px;
`,d=t.m`
  ${n}
  font-weight: 350;
  font-size: 64px;
  line-height: 72px;
`;t.m`
  ${n}
  font-weight: 350;
  font-size: 68px;
  line-height: 80px;
`;let m=t.m`
  ${n}
  font-weight: 350;
  font-size: 72px;
  line-height: 80px;
`,E=t.m`
  ${n}
  font-weight: 400;
  font-size: 10px;
  line-height: 12px;
`,g=t.m`
  ${n}
  font-weight: 400;
  font-size: 10px;
  line-height: 16px;
`,b=t.m`
  ${n}
  font-weight: 400;
  font-size: 12px;
  line-height: 12px;
`,O=t.m`
  ${n}
  font-weight: 400;
  font-size: 12px;
  line-height: 16px;
`,S=t.m`
  ${n}
  font-weight: 400;
  font-size: 12px;
  line-height: 18px;
`,L=t.m`
  ${n}
  font-weight: 400;
  font-size: 12px;
  line-height: 24px;
`,v=t.m`
  ${n}
  font-weight: 400;
  font-size: 14px;
  line-height: 16px;
`,_=t.m`
  ${n}
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
`,x=t.m`
  ${n}
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
`;t.m`
  ${n}
  font-weight: 400;
  font-size: 14px;
  line-height: 24px;
`;let A=t.m`
  ${n}
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
`;t.m`
  ${n}
  font-weight: 400;
  font-size: 18px;

  line-height: 20px;
`;let C=t.m`
  ${n}
  font-weight: 400;
  font-size: 18px;

  line-height: 24px;
`,T=t.m`
  ${n}
  font-weight: 400;
  font-size: 18px;
  line-height: 28px;
`,I=t.m`
  ${n}
  font-weight: 400;
  font-size: 22px;
  line-height: 30px;
`,B=t.m`
  ${n}
  font-weight: 400;
  font-size: 24px;
  line-height: 30px;
`,w=t.m`
  ${n}
  font-weight: 400;
  font-size: 24px;
  line-height: 32px;
`,D=t.m`
  ${n}
  font-weight: 350;
  font-size: 24px;
  line-height: 36px;
`,N=t.m`
  ${n}
  font-weight: 350;
  font-size: 30px;
  line-height: 40px;
`,K=t.m`
  ${n}
  font-weight: 400;
  font-size: 30px;
  line-height: 36px;
`,P=t.m`
  ${n}
  font-weight: 400;
  font-size: 32px;
  line-height: 40px;
`,R=t.m`
  ${n}
  font-weight: 400;
  font-size: 36px;
  line-height: 48px;
`,j=t.m`
  ${n}
  font-weight: 400;
  font-size: 40px;
  line-height: 44px;
`,$=t.m`
  ${n}
  font-weight: 500;
  font-size: 12px;
  line-height: 18px;
`,k=t.m`
  ${n}
  font-weight: 500;
  font-size: 12px;
  line-height: 20px;
`,M=t.m`
  ${n}
  font-weight: 500;
  font-size: 12px;
  line-height: 24px;
`,H=t.m`
  ${n}
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
`,z=t.m`
  ${n}
  font-weight: 500;
  font-size: 14px;
  line-height: 24px;
`;t.m`
  ${n}
  font-weight: 500;
  font-size: 14px;
  line-height: 40px;
`;let G=t.m`
  ${n}
  font-weight: 500;
  font-size: 16px;
  line-height: 18px;
`,U=t.m`
  ${n}
  font-weight: 500;
  font-size: 16px;
  line-height: 20px;
`,Y=t.m`
  ${n}
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
`,q=t.m`
  ${n}
  font-weight: 500;
  font-size: 16px;
  line-height: 28px;
`,V=t.m`
  ${n}
  font-weight: 500;
  font-size: 18px;
  line-height: 24px;
`,W=t.m`
  ${n}
  font-weight: 500;
  font-size: 18px;
  line-height: 28px;
`,Q=t.m`
  ${n}
  font-weight: 500;
  font-size: 24px;
  line-height: 32px;
`;t.m`
  ${n}
  font-weight: 500;
  font-size: 32px;
  line-height: 45px;
`;let F=t.m`
  ${n}
  font-weight: 500;
  font-size: 12px;
  line-height: 12px;
`,J=t.m`
  ${n}
  font-weight: 500;
  font-size: 12px;
  line-height: 16px;
`,X=t.m`
  ${n}
  font-weight: 500;
  font-size: 14px;
  line-height: 12px;
`,Z=t.m`
  ${n}
  font-weight: 500;
  font-size: 14px;
  line-height: 16px;
`,ee=t.m`
  ${n}
  font-weight: 500;
  font-size: 14px;
  line-height: 18px;
`;t.m`
  ${n}
  font-weight: 350;
  font-size: 80px;
  line-height: 80px;
`,t.m`
  ${n}
  font-weight: 700;
  font-size: 14px;
  line-height: 20px;
`,t.m`
  ${n}
`;let et="50px",er="30px",en=t.m`
  max-width: ${"1440px"};
  width: 100%;
`,eo=t.m`
  padding-left: ${er};
  padding-right: ${er};

  @media ${r.o} {
    padding-left: ${et};
    padding-right: ${et};
  }
`,ei=t.m`
  margin-left: auto;
  margin-right: auto;
`,ea=t.m`
  ${en}
  ${eo}
  ${ei}
`,el=t.m`
  font-style: normal;
  font-weight: 300;
  font-family: var(--flag-font-family);
  letter-spacing: normal;
  line-height: 1.1;
`,eu=t.m`
  ${el}
  color: var(--text-primary);
  font-size: 70px;
  @media ${r.L} {
    font-size: 45px;
  }
`,ec=t.m`
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  font-family: var(--flag-font-family);
  letter-spacing: normal;
  line-height: 1.5;
`,es=t.m`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 100;
`,ef=t.m`
  &::after {
    content: '';
    display: table;
    clear: both;
  }
  *zoom: 1;
`,ep=t.m`
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.25) inset;
  background: #fff;
  display: block;
  width: 100%;
  height: 15px;
`,eh=t.m`
  filter: drop-shadow(5px 5px 5px rgba(0, 0, 0, 0.3));
`,ey=t.m`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,ed=t.m`
  &::-webkit-scrollbar {
    width: 0px;
    height: 0px;
    display: none;
    background: transparent;
  }
`,em=t.m`
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  font-weight: 500;
  font-family: var(--flag-font-family);
  letter-spacing: normal;
  line-height: 1;
  font-size: 14px;
  text-align: center;
  border-width: 1px;
  border-style: solid;
  padding: 0 1rem;
  margin: 0;
  height: 50px;
  cursor: pointer;
  color: #fff;
  background-color: var(--fill-brand);
  border-radius: 99px;
  border-color: var(--outline-primary);
  letter-spacing: 0.5px;
  text-decoration: none;
  min-width: 180px;
  margin-top: 20px;
  width: 100%;
  @media ${r.I} {
    margin-top: 0;
    width: auto;
  }
`,eE=t.m`
  ${em}
  color: #fff;
  background-color: #54bafe;
  border-color: #54bafe;
`,eg=t.m`
  color: #fff;
  background-color: #162e0f;
  border-color: #162e0f;
  outline: solid 2px #162e0f;
  outline-offset: 5px;
`,eb=t.m`
  color: #fff;
  background-color: #016095;
  border-color: #016095;
`,eO=t.m`
  width: 100%;
  @media ${r.o} {
    width: calc() (100% + ((100vw - 100%) / 2));
  }
`;e.s(["TW",0,e=>{let r;switch(e){case"16x9":r="56.25%";break;case"9x16":r="177.77%";break;case"4x3":r="75%";break;case"3x4":r="133.33%";break;case"6x4":r="66.6%";break;case"4x6":r="150%";break;case"8x5":r="62.5%";break;case"5x8":r="160%";break;case"7x5":r="71.42%";break;case"5x7":r="140%";break;default:r="100%"}return t.m`
    height: 0;
    position: relative;
    padding-bottom: ${r};
  `},"Uv",0,es,"wV",0,ef,"pg",0,ey,"nk",0,o,"eL",0,i,"qn",0,a,"EF",0,l,"Es",0,u,"oz",0,D,"Yd",0,c,"Vb",0,N,"Bj",0,s,"pt",0,f,"OB",0,p,"D9",0,h,"zV",0,y,"$a",0,d,"ng",0,m,"tp",0,E,"tD",0,g,"_y",0,b,"Ex",0,O,"HS",0,S,"nc",0,L,"T9",0,v,"l6",0,_,"V5",0,x,"n7",0,A,"vK",0,C,"Ak",0,T,"Mn",0,I,"$9",0,B,"yI",0,w,"k7",0,K,"xj",0,P,"yX",0,R,"Vq",0,j,"Xz",0,F,"kR",0,J,"i8",0,$,"x5",0,k,"jm",0,M,"aC",0,X,"QE",0,Z,"oo",0,ee,"mJ",0,H,"IX",0,z,"wD",0,G,"YS",0,U,"bg",0,Y,"dM",0,q,"tH",0,V,"TU",0,W,"wW",0,Q,"_a",0,(e,r,n=0,o=100)=>t.m`
  background-image: linear-gradient(
    to bottom right,
    ${e} ${n}%,
    ${r} ${o}%
  );
`,"jv",0,(e,r,n=0,o=100)=>t.m`
  background-image: linear-gradient(
    to right,
    ${e} ${n}%,
    ${r} ${o}%
  );
  background-repeat: repeat-x;
`,"rF",0,(e,r,n=0,o=100)=>t.m`
  background-image: linear-gradient(
    to bottom,
    ${e} ${n}%,
    ${r} ${o}%
  );
  background-repeat: repeat-x;
`,"GK",0,ed,"NK",0,eh,"Ni",0,ep,"Jr",0,em,"GP",0,eE,"nL",0,eg,"mk",0,eb,"fA",0,ec,"xT",0,el,"Th",0,eu,"Oo",0,e=>t.m`
    width: 100%;
    @media ${r.o} {
      width: ${e+(1440-e-100)/2}px;
    }
  `,"M9",0,eO,"P0",0,ea,"iq",0,eo,"hT",0,en,"dN",0,n])}],573099,(e,t,r)=>{t.exports={apply:"Apply",brand:"Seed",cancel_subscription:"Cancel Subscription",captcha_alert:"Captcha failed to validate. Please refresh the page and try again.",category:"Category",cc:"Credit card",cc_cvv:"CVV",cc_end:"Credit card ending in ",cc_exp:"Expires ",cc_first_name:"First name",cc_last_name:"Last name",city:"City",company:"Company",company_affiliation:"Company / Affiliation",reason_meet:"I think it’s time our microbes met. Here’s why:",company_:"Company (optional)",country:"Country",default_error_message:"Sorry we encountered an error",email:"Email",email_address:"Email Address",error_address_required:"Enter your address.",error_city_required:"Enter your city.",error_country_required:"Enter your country.",error_data_required:"Missing entries. Enter your information.",error_email_invalid:"Enter a valid email address.",error_email_validation:"We could not validate this email address. Please try again.",error_first_name_required:"Enter your first name.",error_job_required:"Answer the question about health certification.",error_name_required:"Enter your full name.",error_last_name_required:"Enter your last name.",error_message_invalid:"Enter a valid message.",error_pass_length:"Password must be at least 6 characters.",error_postalCode_required:"Enter your zip code.",error_promo_code:"Enter a valid promo code.",error_rate_limit:"You have exceeded the 1000 requests in 24 hrs limit!",error_region_required:"Enter your region.",error_size_required:"Enter rough community members size",error_hcp_required:"Select a healthcare certification",error_subscription_id_invalid:"Enter a valid Subscription ID",error_token_invalid:"Apologies—your access is not authorized. Contact care@seed.com for assistance.",error_shopify_api:"Sorry, we encountered an error fetching data from Shopify",error_shopify_cart_parameters_missing:"Missing cart parameter(s)",first_name:"First name",formulation:"Formulation",gift_code:"Code",last_name:"Last name",learn_more:"Learn More",password:"Password",paypal:"PayPal",phone:"Phone number",postalCode:"Zip code",region:"State",save:"Save",save_and_continue:"Save and Continue",scicare_mailto:"mailto:scicare@seed.com",share:"Share",signin:"Sign in",street1:"Address",street2:"Address line 2",street2Placeholder:"Apt / Suite / Unit",submit:"submit",success_contact:"Thank you for your inquiry. We will be in touch soon.",success_email_subscribed:"Email in. Thank you.",promo_code_failure:"Invalid promo code",success_university:"Thank you for your inquiry. We will be in touch soon."}}]);

//# debugId=26da0a6d-e8b4-e82a-5b92-0b9b08ac5f28
//# sourceMappingURL=1-nndvi63kwkl.js.map