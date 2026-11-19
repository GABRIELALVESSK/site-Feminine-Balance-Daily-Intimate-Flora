;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="38d4b277-9bbd-2d46-1b89-1aebe7099f42")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,472563,(t,i,a)=>{let o="/account/subscriptions/styles";(window.__NEXT_P=window.__NEXT_P||[]).push([o,()=>t.r(917968)]),i.hot&&i.hot.dispose(function(){window.__NEXT_P.push([o])})},917968,t=>{"use strict";var i=t.i(760814),a=t.i(341949),o=t.i(148225);let r=i.Q`
.s-account-subscriptions {
  margin-top: 32px;
  @media ${a.L} {
    margin-top: 64px;
  }

  .banner * {
    color: var(--text-primary);
    font-size: var(--font-size-400);

   @media ${a.L} {
      font-size: var(--font-size-350);
    }
  }

  .banner {
    display: block;
    padding: var(--spacing-48);
    background: var(--fill-secondary);
    margin: var(--spacing-48) 0 0;
   @media ${a.L} {
      display: block;
      padding: var(--spacing-24);
    }

    .headline {
      font-size: var(--font-size-1000);
      width: 75%;
      line-height: 1.25;
    }

    .copy {
      font-size: var(--font-size-350);
      sup {
        font-size: var(--font-size-300);
      }
    }

    .enroll {
      margin-top: var(--spacing-48);
      font-size: 13px;
      sup {
        font-size: 11px;
      }
    }
  }

  .banner-no-subscription {
    display: block;
    text-align: center;
    background: var(--fill-secondary);
    padding: 100px;
    margin-top: var(--spacing-24);
  }
  .banner-no-subscription .title {
    ${o.xT}
    display: block;
    text-align: center;
    font-size: var(--font-size-800);
  }
  .banner-no-subscription .blurb {
    display: block;
    text-align: center;
    font-size: var(--font-size-400);
    margin-top: var(--spacing-24);
  }
  .systems-upgrade {
    color: var(--text-primary);
    margin: var(--spacing-24) auto;
    max-width: 558px;
    padding: 0 100px 100px 100px;
    .title {
      font-weight: 500;
      font-size: var(--font-size-350);
      text-align: center;
    }
    .blurb {
      font-size: var(--font-size-350);
      margin-top: var(--spacing-24);
      a {
        color: var(--text-primary);
        font-size: var(--font-size-350);
      }
    }
  }
  .subscription-table {
    .button {
      color: #fff;
      width: 100%;
      margin-bottom: 1rem;
    }

    .confirmation-pill {
      background-color: var(--fill-secondary);
      max-width: 125px;
      height: 30px;
      border-radius: 20px;
      font-weight: bold;
      margin-bottom: var(--spacing-24);
      display: flex;
      align-items: center;
      justify-content: center;

      .icon {
        display: block;
        width: 25px;
        height: 25px;
        margin-right: 8px;
      }

      .text {
        font-weight: bold;
      }
    }
    .paused-pill {
      background-color: var(--fill-neutral-light);
      width: fit-content;
      .text {
        padding: 4px 12px;
      }
    }
  }

  .table {
    margin: var(--spacing-48) 0 0;
    border-left: 0;
    border-right: 0;
    border-bottom: 1px solid var(--outline-neutral);
    padding-bottom: 1rem;

    &.visible-small {
      border: none;
      .sub-table {
        border: 1px solid var(--outline-neutral);
        margin: 0 0 var(--spacing-48) 0;
      }
    }

    &.inactive {
      .th,
      .td,
      .value,
      .plan-info,
      .plan-name {
        color: var(--text-secondary);
      }
    }
    .sub-table.paused {
      .td,
      .td,
      .value,
      .plan-info,
      .cta > *,
      .form-action,
      .plan-name,
      ul {
        color: var(--text-disabled);
      }
      .form-account-shipping > .value,
      .form-account-shipping > .cta > * {
        color: var(--text-primary);
      }
    }
  }
  .table .row {
    border-bottom: 0;
    border-top: 1px solid var(--outline-neutral);
    margin-bottom: 0;
    @media ${a.I} {
      margin-bottom: var(--spacing-40);

    }
    &.paused {
      .th,
      .td,
      .td,
      .value,
      .plan-info,
      .cta > *,
      .form-action,
      .plan-name,
      ul {
        color: var(--text-disabled);
      }
      .form-account-shipping > .value,
      .form-account-shipping > .cta > * {
        color: var(--text-primary);
      }
    }
  }
  .table .row:empty {
    border-top: 0;
  }
  .table .row:first-child {
    margin-bottom: 0;
    border-top: 0;
  }
  .table .th {
    display: flex;
    align-items: center;
    padding: var(--spacing-8) var(--spacing-24);
    text-align: left;
    border-bottom: 0;
    border-right: 0;
    width: 25%;
  }
  .table .td {
    padding: var(--spacing-48) var(--spacing-24) 0;
    position: relative;
    border-bottom: 0;
    border-right: 0;
    width: 25%;

    .srp-enroll {
      padding-bottom: var(--spacing-24);
    }

   @media ${a.L} {
      padding: var(--spacing-24);
    }
  }
  .table .value,
  .table .plan-info {
    margin: 0 0 var(--spacing-24);
    width: 100%;
    display: block;
   @media ${a.L} {
      margin: 0;
    }
    .plan-name {
      margin-bottom: 8px;
    }
  }
  .table .label {
    text-transform: uppercase;
    font-size: var(--font-size-300);
    color: var(--text-primary);
    font-weight: 500;
    display: none;
  }
  .table.international .th {
    width: 25%;
   @media ${a.L} {
      width: 100%;
    }
  }
  .table.international .td {
    width: 25%;
   @media ${a.L} {
      width: 100%;
    }
  }

  .form {
    &:not(.form-account-promo-code) {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      padding-bottom: var(--spacing-48);
      position: relative;
      height: 100%;
     @media ${a.L} {
        height: auto;
      }
    }
  }
  .form input {
    display: none;
    background: var(--fill-primary);
  }
  .form input[type='number'] {
    -moz-appearance: textfield;
  }
  .form .info {
    display: block;
    width: 100%;
    color: var(--text-primary);
    margin-bottom: var(--spacing-24);
  }
  .form .column {
    width: 50%;
  }
  .form .column.left {
    padding-right: var(--spacing-8)/2;
  }
  .form .column.right {
    padding-left: var(--spacing-8)/2;
  }
  .form .select-wrapper {
    margin: 12px 0 var(--spacing-24);
    background: var(--fill-primary);
    display: none;
  }

  .quantity {
    display: none;
  }
  .quantity .price {
    color: var(--text-primary);
  }
  .quantity .counter {
    width: 80px;
    $height: 2rem;
    position: relative;
    margin: 0 var(--spacing-24) 0 0;
    .field {
      border: 1px solid var(--outline-neutral);
      padding: 0 30px 0 0;
      margin: 0 30px 0 0;
      line-height: $height;
      text-align: center;
      background: #fff;
      height: $height;
      display: block;
      width: 100%;
    }
    .more,
    .less {
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--fill-primary);
      font-size: var(--font-size-300);
      position: absolute;
      cursor: pointer;
      width: 30px;
      height: 50%;
      right: 0;
      * {
        stroke: var(--outline-primary);
        fill: var(--fill-brand);
      }
      svg {
        display: none;
      }
    }
    .more {
  speak: never;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
      left: auto;
      right: 1px;
      bottom: auto;
      top: 1px;
      &:before {
        transform: translateY(2px);
      }
    }
    .less {
  speak: never;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
      top: auto;
      bottom: 1px;
      left: auto;
      right: 1px;
      &:before {
        transform: translateY(-2px);
      }
    }
  }

  .cta,
  .form-action,
  .sub-action {
    position: absolute;
    left: 0;
    bottom: 0;
    line-height: var(--spacing-16);
  }
  .edit .form-action {
    margin-bottom: var(--spacing-40);
    position: relative;
  }
  .cta,
  .form-action {
    display: flex;
    width: 100%;
   @media ${a.L} {
      position: relative;
      margin-top: 0;
      .enroll {
        margin-bottom: var(--spacing-24);
      }
    }
  }
  .sub-action input {
    cursor: pointer;
  }
  .cta input,
  .form-action input {
    font-size: 13px;
    background: transparent;
    cursor: pointer;
  }
  .cta .enroll {
    display: block;
    width: 100%;
  }

  .manage {
    all: unset;
    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    line-height: var(--spacing-16);
    text-decoration: underline;
    cursor: pointer;
    display: inline-block;
    font-weight: 400;
    font-size: 13px;
   @media ${a.L} {
      line-height: 40px;
    }
  }
  .save {
    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    font-family: var(--flag-font-family);
    border: 0;
    background: none;
    text-decoration: underline;
    margin-right: var(--spacing-16);
    line-height: var(--spacing-16);
    font-weight: 400;
  }
  .back {
    all: unset;

    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    line-height: var(--spacing-16);
    margin-right: var(--spacing-24);
    text-decoration: underline;
    cursor: pointer;
    display: none;
    font-weight: 400;
  }
  .date {
    display: none;
  }

  .edit .select-wrapper {
    display: block;
  }
  .edit .quantity {
    display: flex;
    align-items: center;
    width: 100%;
    margin-bottom: var(--spacing-16);
  }
  .edit .back {
    display: inline-block;
  }
  .edit .manage {
    display: none;
  }
  .edit .value {
    display: none;
  }
  .edit .label {
    display: block;
  }
  .edit .date {
    display: block;
    width: 100%;
  }
  .edit .date .react-datepicker__input-container:before {
    margin-top: 0;
  }
  .react-datepicker__day--selected {
    color: #fff;
  }
  .edit .date input {
    margin-top: 0;
  }
  .edit input {
    display: inline-block;
  }

  .site-alert {
    margin: 0 0 var(--spacing-24) 0;
    width: 100%;
  }
  .form-account-schedule .form-group {
    display: block;
    width: 100%;
  }
  .form-account-schedule .label {
    margin-bottom: var(--spacing-8);
  }
  .form-account-schedule .cta {
   @media ${a.L} {
      margin: var(--spacing-16) 0;
    }
  }
  .form-account-subscriptions {
    flex-direction: column;
    &.edit {
     @media ${a.L} {
        padding-bottom: 3rem;
      }
    }
  }
  .form-account-subscriptions .qty {
    padding-left: var(--spacing-8);
    opacity: 0.5;
  }
  .form-account-subscriptions .counter,
  .form-account-subscriptions .label {
    margin-bottom: var(--spacing-8);
  }
  .form-account-subscriptions .coupon {
    opacity: 0.5;
    &:not(:last-child):after {
      content: ', ';
    }
  }
  .form-account-shipping.edit {
    input {
      margin: 12px 0 var(--spacing-24);
    }
    .cta input {
      margin: 0 var(--spacing-16) 0 0;
    }
  }
  .form-account-promo-code {
    min-height: 0;
    height: auto;
    width: 100%;
    position: absolute;
    top: calc(100% + #{var(--spacing-24)});
    left: 0;

   @media ${a.L} {
      position: relative;
      margin-bottom: var(--spacing-48);
      top: auto;
      left: auto;
    }
  }
  .form-account-promo-code.edit {
    display: none;
  }
  .form-account-promo-code .row {
    justify-content: flex-start;
    align-items: center;
    border-top: 0;
    width: 100%;
    padding: 0 var(--spacing-24);
    margin: 0;
   @media ${a.L} {
      padding: 0;
    }
  }
  .form-account-promo-code .cta {
    position: relative;
    margin: 0;
    width: auto;
  }
  .form-account-promo-code .save {
    width: auto;
    margin: 0;
  }
  .form-account-promo-code .info {
    margin: 0;
    width: auto;
    font-size: 13px;
  }
  .form-account-promo-code input {
    margin: 0 var(--spacing-24);
    display: flex;
    flex-grow: 1
  }
  .form-account-promo-code [type='submit'] {
    line-height: 1;
  }

  .button-popup-cancel,
  .button-popup-pause {
    text-align: center;
    cursor: pointer;
    all: unset;
    color: var(--text-primary);
    &:hover, &:focus {
      color: var(--text-primary);
    }
    line-height: var(--spacing-16);
    margin-right: var(--spacing-16);
    text-decoration: underline;
    cursor: pointer;
    font-weight: 400;

    &.edit {
      display: block;
    }
    &:focus:not(.disabled):not(.loading) {
      color: var(--text-primary);
      border: 1px solid var(--outline-primary);
    }
  }
}
`;t.s(["default",0,r])}]);

//# debugId=38d4b277-9bbd-2d46-1b89-1aebe7099f42
//# sourceMappingURL=1x6mklgdwtnsh.js.map