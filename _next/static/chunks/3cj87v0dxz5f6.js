;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="47e145c6-c875-8c89-2dc4-3f192c9307b3")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,576185,(t,e,i)=>{let a="/account/styles";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>t.r(61572)]),e.hot&&e.hot.dispose(function(){window.__NEXT_P.push([a])})},61572,t=>{"use strict";var e=t.i(760814),i=t.i(341949),a=t.i(148225);let o=e.Q`
  ${t=>t.$adjustMainPadding&&`
    main {
      padding-top: var(--flag-site-content-padding-top-2) !important;
    }
  `}

  .site-content > .container {
    display: block;
    padding-top: 0;

    .title {
      ${a.xT}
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
    @media ${i.L} {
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
     @media ${i.L} {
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
   @media ${i.L} {
      display: none;
    }
  }
  .visible-small {
    display: none;
   @media ${i.L} {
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
`;t.s(["default",0,o])}]);

//# debugId=47e145c6-c875-8c89-2dc4-3f192c9307b3
//# sourceMappingURL=0j__70a7njbt6.js.map