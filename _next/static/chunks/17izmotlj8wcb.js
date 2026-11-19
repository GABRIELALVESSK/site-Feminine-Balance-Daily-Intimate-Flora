;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="74c1af59-c669-2bf9-6b1a-034074f2909e")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,768410,e=>{"use strict";var a=e.i(391398),t=e.i(191788),i=e.i(24297),s=e.i(603783),r=e.i(57641),n=e.i(193987),l=e.i(120672),o=e.i(321091);function p({swiper:e,extendParams:a,on:t}){a({fadeEffect:{crossFade:!1}}),(0,r.e)({effect:"fade",swiper:e,on:t,setTranslate:()=>{let{slides:a}=e,t=e.params.fadeEffect;for(let i=0;i<a.length;i+=1){let a=e.slides[i],s=-a.swiperSlideOffset;e.params.virtualTranslate||(s-=e.translate);let r=0;e.isHorizontal()||(r=s,s=0);let l=e.params.fadeEffect.crossFade?Math.max(1-Math.abs(a.progress),0):1+Math.min(Math.max(a.progress,-1),0),o=(0,n.e)(t,a);o.style.opacity=l,o.style.transform=`translate3d(${s}px, ${r}px, 0px)`}},setTransition:a=>{let t=e.slides.map(e=>(0,o.g)(e));t.forEach(e=>{e.style.transitionDuration=`${a}ms`}),(0,l.e)({swiper:e,duration:a,transformElements:t,allSlides:!0})},overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!e.params.cssMode})})}var c=e.i(760814);let d=c.Q`
  .swiper-button-prev,
  .swiper-button-next {
    transition: opacity .25s ease;
    opacity: 0;
  }

  .swiper-pagination {
    text-align: center;

    .swiper-pagination-bullet {
      display: inline-block;
      height: 5px;
      width: 5px;
      margin: 3.5px;
      border-radius: 5px;
      background: #1c3a13cc;
      border: none;
      &.swiper-pagination-bullet-active {
        background: var(--fill-brand);
      }
    }
  }
`,f=(0,t.memo)(({children:e,params:r,onChange:n,...l})=>{let o={modules:[s.f,p],autoHeight:!0,pagination:{},...r,...l};return o?.pagination?.clickable===!0&&(o.onClick=e=>{e.slideNext()}),n&&(o.onSlideChange=n),(0,a.jsxs)(i.X,{...o,children:[(0,a.jsx)(d,{}),t.Children.map(e,e=>(0,a.jsx)(i.L,{children:e})),(0,a.jsx)("div",{className:"swiper-pagination"})]})});e.s(["default",0,f],768410)},187646,function(e){e.n(e.i(768410))}]);

//# debugId=74c1af59-c669-2bf9-6b1a-034074f2909e
//# sourceMappingURL=3j5ax4cx7kgzk.js.map