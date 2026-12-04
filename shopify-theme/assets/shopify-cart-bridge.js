(function () {
  var cfg = window.__SHOPIFY_THEME_CONFIG__ || {};
  var assetBase = cfg.assetBase || "";
  if (assetBase.indexOf("//") === 0) {
    assetBase = window.location.protocol + assetBase;
  }

  function resolveAssetUrl(url) {
    if (!url || typeof url !== "string") return url;
    var cleanUrl = url;
    if (cleanUrl.indexOf(window.location.origin) === 0) {
      cleanUrl = cleanUrl.slice(window.location.origin.length);
    }
    var scIdx = cleanUrl.indexOf("static/chunks/");
    if (scIdx !== -1) {
      return assetBase + cleanUrl.slice(scIdx + "static/chunks/".length);
    }
    if (cleanUrl.indexOf("/_next/image") === 0 && cleanUrl.indexOf("url=") !== -1) {
      try {
        var uParam = new URLSearchParams(cleanUrl.split("?")[1] || "").get("url");
        if (uParam) return resolveAssetUrl(decodeURIComponent(uParam));
      } catch (e) {}
    }
    if (cleanUrl === "/daily-synbiotic" || cleanUrl === "/is-ds01-right-for-you" || cleanUrl === "/daily-essentials-duo") {
      return "/products/premium-feminine-balance-gummies";
    }
    if (cleanUrl === "/products") return "/collections/all";
    if (cleanUrl === "/science" || cleanUrl === "/approach") return "/pages/science";
    if (cleanUrl.indexOf("/_next/static/F2jTqcCekhChgmlUwZC8_/") === 0) {
      return assetBase + cleanUrl.slice("/_next/static/F2jTqcCekhChgmlUwZC8_/".length);
    }
    if (cleanUrl.indexOf("/_next/") === 0) {
      var nextBn = cleanUrl.split("?")[0].split("/").pop();
      if (nextBn && window.__SHOPIFY_ASSET_FILES__ && window.__SHOPIFY_ASSET_FILES__[nextBn]) {
        return assetBase + nextBn;
      }
    }
    if (cleanUrl.indexOf("/fonts/") === 0) {
      return assetBase + cleanUrl.slice("/fonts/".length);
    }
    if (cleanUrl.charAt(0) === "/" && cleanUrl.charAt(1) !== "/" && /\.(jpg|jpeg|png|webp|gif|mp4|woff2|svg|css|js)(\?|$)/i.test(cleanUrl)) {
      var clean = cleanUrl.slice(1).split("?")[0];
      if (window.__SHOPIFY_ASSET_FILES__ && window.__SHOPIFY_ASSET_FILES__[clean]) {
        return assetBase + clean;
      }
    }
    return url;
  }

  function resolveSrcset(val) {
    if (!val || typeof val !== "string") return val;
    return val.split(",").map(function (part) {
      var trimmed = part.trim();
      if (!trimmed) return part;
      var sp = trimmed.split(/\s+/);
      sp[0] = resolveAssetUrl(sp[0]);
      return sp.join(" ");
    }).join(", ");
  }

  function resolveStyleValue(val) {
    if (!val || typeof val !== "string" || val.indexOf("url(") === -1) return val;
    return val.replace(/url\(\s*(['"]?)(\/[^'")]+)\1\s*\)/gi, function (full, q, p) {
      return "url(" + q + resolveAssetUrl(p) + q + ")";
    });
  }

  window.TURBOPACK_CHUNK_BASE_PATH = assetBase;

  // Patch script/link/img/video/source src, href, srcset, poster & style attributes to resolve to Shopify assets CDN
  var origSetAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (typeof value === "string") {
      var low = (name || "").toLowerCase();
      if (low === "src" || low === "href" || low === "poster") {
        value = resolveAssetUrl(value);
      } else if (low === "srcset" || low === "imagesrcset") {
        value = resolveSrcset(value);
      } else if (low === "style") {
        value = resolveStyleValue(value);
      }
    }
    return origSetAttr.call(this, name, value);
  };

  function patchProp(proto, prop, resolver) {
    var desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (!desc || !desc.set) return;
    var fn = resolver || resolveAssetUrl;
    Object.defineProperty(proto, prop, {
      configurable: true,
      enumerable: desc.enumerable,
      get: desc.get,
      set: function (val) {
        return desc.set.call(this, fn(val));
      }
    });
  }
  try {
    patchProp(HTMLScriptElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLLinkElement.prototype, "href", resolveAssetUrl);
    patchProp(HTMLImageElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLImageElement.prototype, "srcset", resolveSrcset);
    patchProp(HTMLSourceElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLSourceElement.prototype, "srcset", resolveSrcset);
    patchProp(HTMLVideoElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLVideoElement.prototype, "poster", resolveAssetUrl);
  } catch (e) {}

  function fixElementAssets(el) {
    if (!el || el.nodeType !== 1) return;
    ["src", "poster"].forEach(function (attr) {
      if (el.hasAttribute && el.hasAttribute(attr)) {
        var v = el.getAttribute(attr);
        var nv = resolveAssetUrl(v);
        if (nv !== v) origSetAttr.call(el, attr, nv);
      }
    });
    ["srcset", "imagesrcset"].forEach(function (attr) {
      if (el.hasAttribute && el.hasAttribute(attr)) {
        var v = el.getAttribute(attr);
        var nv = resolveSrcset(v);
        if (nv !== v) origSetAttr.call(el, attr, nv);
      }
    });
    if (el.hasAttribute && el.hasAttribute("style")) {
      var st = el.getAttribute("style");
      var nst = resolveStyleValue(st);
      if (nst !== st) origSetAttr.call(el, "style", nst);
    }
  }

  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === "attributes") {
          fixElementAssets(m.target);
        } else if (m.addedNodes) {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            if (n && n.nodeType === 1) {
              fixElementAssets(n);
              if (n.querySelectorAll) {
                var kids = n.querySelectorAll("[src],[srcset],[poster],[style]");
                for (var k = 0; k < kids.length; k++) fixElementAssets(kids[k]);
              }
            }
          }
        }
      }
    }).observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "srcset", "poster", "style"]
    });
  } catch (e) {}

  // Live Shopify Store Currency, Country & Product/Variant Sync
  var STORE_CURRENCY = "USD";
  var STORE_COUNTRY = cfg.country || "US";
  var variants = cfg.variants || {};
  var liveProduct = cfg.product || null;
  var liveVariants = (liveProduct && Array.isArray(liveProduct.variants)) ? liveProduct.variants : [];

  function pickLiveVariant(sku) {
    // 1. Respect explicit Theme Setting Variant ID if user configured one
    var configuredId = String(variants[sku] || "").trim();
    if (configuredId && /^\d+$/.test(configuredId)) {
      for (var i = 0; i < liveVariants.length; i++) {
        if (String(liveVariants[i].id) === configuredId) {
          return { variant: liveVariants[i], qtyMult: 1, explicitId: configuredId };
        }
      }
      return { variant: liveVariants[0] || null, qtyMult: 1, explicitId: configuredId };
    }
    if (liveVariants.length === 0) return { variant: null, qtyMult: 1, explicitId: "" };

    // 2. Match by variant title/sku automatically from Shopify Catalog
    var lower = function (v) { return ((v.title || "") + " " + (v.sku || "")).toLowerCase(); };
    var hasSixTier = liveVariants.some(function (v) { return /\b6\b|6\s*mo|6\s*pouch|6\s*pack|6\s*mes|180/i.test(lower(v)); });
    if (sku === "syn-wk-3mo") {
      for (var j = 0; j < liveVariants.length; j++) {
        if (/\b2\b|2\s*pouch|2\s*pack|60[\s-]*day/i.test(lower(liveVariants[j]))) {
          return { variant: liveVariants[j], qtyMult: 1, explicitId: String(liveVariants[j].id) };
        }
      }
      if (hasSixTier) {
        for (var j2 = 0; j2 < liveVariants.length; j2++) {
          if (/\b3\b|3\s*mo|3\s*pouch|3\s*pack|3\s*mes|90[\s-]*day/i.test(lower(liveVariants[j2]))) {
            return { variant: liveVariants[j2], qtyMult: 1, explicitId: String(liveVariants[j2].id) };
          }
        }
      }
      if (liveVariants.length >= 2) {
        return { variant: liveVariants[1], qtyMult: 1, explicitId: String(liveVariants[1].id) };
      }
      return { variant: liveVariants[0], qtyMult: 3, explicitId: String(liveVariants[0].id) };
    }
    if (sku === "syn-wk-6mo") {
      for (var k = 0; k < liveVariants.length; k++) {
        if (/\b6\b|6\s*mo|6\s*pouch|6\s*pack|6\s*mes|180/i.test(lower(liveVariants[k]))) {
          return { variant: liveVariants[k], qtyMult: 1, explicitId: String(liveVariants[k].id) };
        }
      }
      if (liveVariants.length >= 3) {
        return { variant: liveVariants[2], qtyMult: 1, explicitId: String(liveVariants[2].id) };
      }
      return { variant: liveVariants[0], qtyMult: 6, explicitId: String(liveVariants[0].id) };
    }
    if (sku === "syn-wk-otp" || sku === "syn-wk-onetime") {
      for (var m = 0; m < liveVariants.length; m++) {
        if (/one[\s-]*time|avulso|unico/i.test(lower(liveVariants[m]))) {
          return { variant: liveVariants[m], qtyMult: 1, explicitId: String(liveVariants[m].id) };
        }
      }
      return { variant: liveVariants[0], qtyMult: 1, explicitId: String(liveVariants[0].id) };
    }
    // Default 1-month (syn-wk)
    return { variant: liveVariants[0], qtyMult: 1, explicitId: String(liveVariants[0].id) };
  }

  function makeCatalogEntry(sku, fallbackVariantId, fallbackProductId, fallbackPrice, fallbackSrpPct, fallbackSellingPlan) {
    var picked = pickLiveVariant(sku);
    var v = picked.variant;
    var baseUnitPrice = (liveVariants[0] && typeof liveVariants[0].price === "number")
      ? Number((liveVariants[0].price / 100).toFixed(2))
      : 69.99;
    var realPrice = v && typeof v.price === "number" ? Number(((v.price / 100) * picked.qtyMult).toFixed(2)) : fallbackPrice;
    var realCompare = v && typeof v.compare_at_price === "number" && v.compare_at_price > v.price
      ? Number(((v.compare_at_price / 100) * picked.qtyMult).toFixed(2))
      : null;
    if (!realCompare && v) {
      var tierMult = sku === "syn-wk-3mo" ? 2 : (sku === "syn-wk-6mo" ? 3 : 1);
      if (tierMult > 1 && baseUnitPrice * tierMult > realPrice) {
        realCompare = Number((baseUnitPrice * tierMult).toFixed(2));
      }
    }
    return {
      variantId: fallbackVariantId,
      shopifyVariantId: picked.explicitId || (v ? String(v.id) : ""),
      qtyMult: picked.qtyMult || 1,
      productId: liveProduct ? ("gid://shopify/Product/" + liveProduct.id) : fallbackProductId,
      title: (liveProduct && liveProduct.title) || "Feminine Balance® Daily Intimate Flora",
      variantTitle: (v && v.title && v.title !== "Default Title") ? v.title : null,
      price: realPrice,
      compareAtPrice: realCompare,
      srpPct: v ? 0 : fallbackSrpPct,
      sellingPlanId: cfg.sellingPlanId ? ("gid://shopify/SellingPlan/" + cfg.sellingPlanId) : (v ? null : fallbackSellingPlan)
    };
  }

  var CATALOG_PRODUCTS = {
    "syn-wk": makeCatalogEntry("syn-wk", "gid://shopify/ProductVariant/52451570811169", "gid://shopify/Product/10286167556385", 49.99, 0, "gid://shopify/SellingPlan/691159040289"),
    "syn-wk-3mo": makeCatalogEntry("syn-wk-3mo", "gid://shopify/ProductVariant/52451571073313", "gid://shopify/Product/10286167785761", 149.97, 10, "gid://shopify/SellingPlan/691158810913"),
    "syn-wk-6mo": makeCatalogEntry("syn-wk-6mo", "gid://shopify/ProductVariant/52451570614561", "gid://shopify/Product/10286167327009", 299.94, 15, "gid://shopify/SellingPlan/691158941985"),
    "syn-wk-otp": makeCatalogEntry("syn-wk-otp", "gid://shopify/ProductVariant/53518122287393", "gid://shopify/Product/10550119334177", 59.99, 0, null),
    "syn-wk-onetime": makeCatalogEntry("syn-wk-onetime", "gid://shopify/ProductVariant/53518122287393", "gid://shopify/Product/10550119334177", 59.99, 0, null)
  };
  var SYN_FAMILY = { "syn-wk": true, "syn-wk-3mo": true, "syn-wk-6mo": true, "syn-wk-otp": true, "syn-wk-onetime": true };

  // Patch __NEXT_DATA__ synchronously as soon as it appears so React hydrates with the exact Shopify product price & currency
  var __nextDataPatched = false;
  function patchNextDataWithShopifyProduct() {
    if (__nextDataPatched || !liveProduct) return;
    var ndEl = document.getElementById("__NEXT_DATA__");
    if (!ndEl || !ndEl.textContent) return;
    try {
      var nd = JSON.parse(ndEl.textContent);
      var pp = nd && nd.props && nd.props.pageProps;
      if (!pp) return;
      var baseEntry = CATALOG_PRODUCTS["syn-wk"];
      var basePriceStr = baseEntry.price.toFixed(2);
      var baseCompareStr = (baseEntry.compareAtPrice || baseEntry.price).toFixed(2);

      // Update shopifyProducts map
      var sp = pp.shopifyProducts || {};
      Object.keys(sp).forEach(function (key) {
        var entry = CATALOG_PRODUCTS[key];
        if (!entry) {
          if (key.indexOf("syn-rf-3mo") === 0) entry = CATALOG_PRODUCTS["syn-wk-3mo"];
          else if (key.indexOf("syn-rf-6mo") === 0) entry = CATALOG_PRODUCTS["syn-wk-6mo"];
          else if (key.indexOf("syn-rf") === 0) entry = CATALOG_PRODUCTS["syn-wk"];
        }
        if (entry && sp[key] && typeof sp[key] === "object") {
          var pStr = entry.price.toFixed(2);
          var cStr = (entry.compareAtPrice || entry.price).toFixed(2);
          sp[key].price = { amount: pStr, currencyCode: STORE_CURRENCY };
          sp[key].compareAtPrice = { amount: cStr, currencyCode: STORE_CURRENCY };
          sp[key].productTitle = entry.title;
        }
      });

      // Update products array
      if (Array.isArray(pp.products)) {
        pp.products.forEach(function (prod) {
          if (!prod || !prod.productSku) return;
          var entry = CATALOG_PRODUCTS[prod.productSku] || (prod.productSku.indexOf("syn-") === 0 ? baseEntry : null);
          if (entry) {
            prod.price = entry.price.toFixed(2);
            prod.fullPrice = (entry.compareAtPrice || entry.price).toFixed(2);
            prod.internationalPrice = entry.price.toFixed(2);
            prod.currency = STORE_CURRENCY;
          }
        });
      }

      // Update productInfo priceRange
      if (pp.productInfo) {
        pp.productInfo.priceRange = {
          minVariantPrice: { amount: basePriceStr, currencyCode: STORE_CURRENCY },
          maxVariantPrice: { amount: basePriceStr, currencyCode: STORE_CURRENCY }
        };
        pp.productInfo.compareAtPriceRange = {
          minVariantPrice: { amount: baseCompareStr, currencyCode: STORE_CURRENCY },
          maxVariantPrice: { amount: baseCompareStr, currencyCode: STORE_CURRENCY }
        };
      }

      // Update ds01SalePrice if present
      if (pp.ds01SalePrice != null) {
        pp.ds01SalePrice = basePriceStr;
      }

      ndEl.textContent = JSON.stringify(nd);
      __nextDataPatched = true;
    } catch (e) {}
  }

  try {
    new MutationObserver(function () {
      if (!__nextDataPatched) patchNextDataWithShopifyProduct();
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", patchNextDataWithShopifyProduct);
  patchNextDataWithShopifyProduct();

  function getSeedVariantMap() {
    var map = {
      "52451570811169": "syn-wk",
      "52451571073313": "syn-wk-3mo",
      "52451570614561": "syn-wk-6mo",
      "53518122287393": "syn-wk-otp",
      "68456750907643": "syn-wk",
      "68466948505851": "syn-wk-3mo",
      "68466948538619": "syn-wk-3mo"
    };
    try {
      var ndEl = document.getElementById("__NEXT_DATA__");
      var sp = JSON.parse(ndEl.textContent).props.pageProps.shopifyProducts || {};
      Object.keys(sp).forEach(function (skuKey) {
        var prod = sp[skuKey];
        if (!prod || typeof prod !== "object") return;
        var s = prod.sku || skuKey;
        var vid = prod.variantID || prod.variantId || prod.id || "";
        if (typeof vid === "string" && vid.indexOf("ProductVariant/") !== -1) {
          vid = vid.split("ProductVariant/")[1];
        }
        if (/^\d+$/.test(String(vid))) map[String(vid)] = s;
        if (Array.isArray(prod.variants)) {
          prod.variants.forEach(function (v) {
            var vId = (v && (v.id || v.variantId || v.variantID)) || "";
            if (typeof vId === "string" && vId.indexOf("ProductVariant/") !== -1) {
              vId = vId.split("ProductVariant/")[1];
            }
            if (/^\d+$/.test(String(vId))) map[String(vId)] = (v && v.sku) || s;
          });
        }
      });
    } catch (e) {}
    return map;
  }

  function resolveSku(merchId, lineId) {
    var seedMap = getSeedVariantMap();
    if (merchId) {
      var mStr = String(merchId);
      if (mStr.indexOf("ProductVariant/") !== -1) {
        var rawV = mStr.split("ProductVariant/")[1];
        if (seedMap[rawV]) return seedMap[rawV];
        if (CATALOG_PRODUCTS[rawV]) return rawV;
      }
      if (seedMap[mStr]) return seedMap[mStr];
      if (CATALOG_PRODUCTS[mStr]) return mStr;
    }
    if (lineId) {
      var lStr = String(lineId);
      if (lStr.indexOf("gid://shopify/CartLine/") === 0) {
        var rawL = lStr.slice("gid://shopify/CartLine/".length);
        if (CATALOG_PRODUCTS[rawL] || rawL.indexOf("syn-") === 0) return rawL;
      }
      if (lStr.indexOf("optimistic-") === 0) {
        var m = lStr.match(/^optimistic-(?:gift-)?(.+)-\d+$/);
        if (m && m[1]) return m[1];
      }
    }
    return null;
  }

  function getShadowState() {
    try {
      var raw = localStorage.getItem("_auravie_shadow_cart_v2");
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.items === "object") return parsed;
      }
    } catch (e) {}
    try {
      var seedItems = JSON.parse(localStorage.getItem("seed_shopify_cart_items") || "{}");
      var clean = {};
      Object.keys(seedItems || {}).forEach(function (k) {
        if (k && k !== "travel-vial" && Number(seedItems[k]) > 0) clean[k] = Number(seedItems[k]);
      });
      return { items: clean, discountCode: null };
    } catch (e) {}
    return { items: {}, discountCode: null };
  }

  function saveShadowState(st) {
    try {
      localStorage.setItem("_auravie_shadow_cart_v2", JSON.stringify(st));
    } catch (e) {}
  }

  function getDiscountPct(code) {
    if (!code) return 0;
    var c = String(code).toUpperCase();
    if (c.indexOf("10") !== -1 || c.indexOf("3MO") !== -1) return 10;
    if (c.indexOf("15") !== -1 || c.indexOf("6MO") !== -1) return 15;
    if (c.indexOf("20") !== -1) return 20;
    if (c.indexOf("25") !== -1) return 25;
    if (c.indexOf("30") !== -1) return 30;
    return 10;
  }

  function getVariantInfoForSku(sku) {
    var entry = CATALOG_PRODUCTS[sku] || CATALOG_PRODUCTS["syn-wk"];
    var vid = entry && entry.shopifyVariantId ? entry.shopifyVariantId : "";
    var qtyMult = (entry && entry.qtyMult) || 1;
    return { id: vid, qtyMult: qtyMult };
  }

  function buildFullCartFromShadow(st) {
    var items = (st && st.items) || {};
    var discountCode = (st && st.discountCode) || null;
    var cartMap = {};
    var nodes = [];
    var totalQty = 0;
    var subtotal = 0;
    var linesTotal = 0;
    var img = (liveProduct && liveProduct.featuredImage) || resolveAssetUrl("/sustain_refill_pouch.jpg");

    Object.keys(items).forEach(function (sku) {
      var qty = Number(items[sku] || 0);
      if (qty <= 0 || sku === "travel-vial" || sku.indexOf("52451570155809") !== -1) return;
      cartMap[sku] = qty;
      var p = CATALOG_PRODUCTS[sku] || CATALOG_PRODUCTS["syn-wk"];
      var unitPrice = p.price;
      var lineSub = Number((unitPrice * qty).toFixed(2));
      var srpDisc = p.srpPct > 0 ? Number((lineSub * (p.srpPct / 100)).toFixed(2)) : 0;
      var lineTot = Math.max(0, Number((lineSub - srpDisc).toFixed(2)));
      totalQty += qty;
      subtotal = Number((subtotal + lineSub).toFixed(2));
      linesTotal = Number((linesTotal + lineTot).toFixed(2));

      var lineDiscAllocs = [];
      if (srpDisc > 0) {
        lineDiscAllocs.push({
          __typename: "CartAutomaticDiscountAllocation",
          title: p.srpPct + "% OFF SRP",
          discountedAmount: { amount: srpDisc.toFixed(2), currencyCode: STORE_CURRENCY },
          discountApplication: { value: { percentage: p.srpPct } }
        });
      }

      var node = {
        id: "gid://shopify/CartLine/" + sku,
        quantity: qty,
        attributes: [],
        merchandise: {
          id: p.variantId,
          sku: sku,
          title: p.variantTitle || p.title,
          compareAtPrice: (p.compareAtPrice && p.compareAtPrice > unitPrice)
            ? { amount: p.compareAtPrice.toFixed(2), currencyCode: STORE_CURRENCY }
            : (srpDisc > 0 ? { amount: unitPrice.toFixed(2), currencyCode: STORE_CURRENCY } : null),
          image: { altText: p.title, url: img, largeUrl: img, mediumUrl: img, thumbnailUrl: img },
          product: { title: p.title }
        },
        estimatedCost: {
          subtotalAmount: { amount: lineSub.toFixed(2), currencyCode: STORE_CURRENCY },
          totalAmount: { amount: lineTot.toFixed(2), currencyCode: STORE_CURRENCY }
        },
        discountAllocations: lineDiscAllocs
      };
      if (p.sellingPlanId) {
        node.sellingPlan = { id: p.sellingPlanId };
      }
      nodes.push(node);
    });

    var codePct = (discountCode && totalQty > 0) ? getDiscountPct(discountCode) : 0;
    var codeDiscAmt = codePct > 0 ? Number((linesTotal * (codePct / 100)).toFixed(2)) : 0;
    var finalTotal = Math.max(0, Number((linesTotal - codeDiscAmt).toFixed(2)));
    var cartDiscAllocs = [];
    var cartDiscCodes = [];
    if (discountCode && totalQty > 0) {
      cartDiscCodes.push({ code: discountCode, applicable: true });
      if (codeDiscAmt > 0) {
        cartDiscAllocs.push({
          __typename: "CartCodeDiscountAllocation",
          discountedAmount: { amount: codeDiscAmt.toFixed(2), currencyCode: STORE_CURRENCY },
          discountApplication: { value: { percentage: codePct } }
        });
      }
    }

    var badge = document.getElementById("auravie-cart-count");
    if (badge) {
      badge.textContent = String(totalQty);
      badge.style.display = totalQty > 0 ? "inline-flex" : "none";
    }

    var discQs = (discountCode && totalQty > 0) ? ("?discount=" + encodeURIComponent(discountCode)) : "";
    var directCheckoutUrl = window.location.origin + "/checkout" + discQs;

    return {
      cart: cartMap,
      fullShopifyCart: {
        id: "gid://shopify/Cart/c1-auravie-cart-123",
        checkoutUrl: directCheckoutUrl,
        totalQuantity: totalQty,
        cost: {
          subtotalAmount: { amount: subtotal.toFixed(2), currencyCode: STORE_CURRENCY },
          totalAmount: { amount: finalTotal.toFixed(2), currencyCode: STORE_CURRENCY },
          totalTaxAmount: { amount: "0.00", currencyCode: STORE_CURRENCY },
          totalDutyAmount: null
        },
        lines: { nodes: nodes },
        discountAllocations: cartDiscAllocs,
        discountCodes: cartDiscCodes,
        attributes: []
      }
    };
  }

  var _syncQueue = Promise.resolve();
  function syncShadowToShopifyAjax(st) {
    _syncQueue = _syncQueue.then(async function () {
      try {
        var items = (st && st.items) || {};
        var addItems = [];
        var addItemsNoPlan = [];
        Object.keys(items).forEach(function (sku) {
          var qty = Number(items[sku] || 0);
          if (qty <= 0 || sku === "travel-vial") return;
          var info = getVariantInfoForSku(sku);
          if (info.id) {
            var basePayload = {
              id: Number(info.id),
              quantity: qty * (info.qtyMult || 1),
              properties: { _auravie_sku: sku }
            };
            addItemsNoPlan.push(basePayload);
            var planPayload = {
              id: basePayload.id,
              quantity: basePayload.quantity,
              properties: basePayload.properties
            };
            if (cfg.sellingPlanId && /^\d+$/.test(String(cfg.sellingPlanId)) && sku !== "syn-wk-otp" && sku !== "syn-wk-onetime") {
              planPayload.selling_plan = Number(cfg.sellingPlanId);
            }
            addItems.push(planPayload);
          }
        });
        await origFetch("/cart/clear.js", { method: "POST", credentials: "same-origin" });
        if (addItems.length > 0) {
          var addRes = await origFetch("/cart/add.js", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items: addItems })
          });
          if (!addRes.ok) {
            await origFetch("/cart/add.js", {
              method: "POST",
              credentials: "same-origin",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ items: addItemsNoPlan })
            });
          }
        }
      } catch (e) {}
    });
    return _syncQueue;
  }

  // Route Cart Drawer Checkout button directly to Shopify's native /checkout (single checkout, no double-entry)
  document.addEventListener("click", async function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href*="/checkout"], [class*="CheckoutButton"]') : null;
    if (!link) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    var st = getShadowState();
    saveShadowState(st);
    var disc = (st && st.discountCode) ? ("?discount=" + encodeURIComponent(st.discountCode)) : "";
    try {
      await syncShadowToShopifyAjax(st);
      var cartRes = await origFetch("/cart.js", { credentials: "same-origin" });
      var cartData = cartRes.ok ? await cartRes.json() : { item_count: 0 };
      if (!cartData || cartData.item_count === 0) {
        // Fallback: fetch live /products.json for premium-feminine-balance-gummies
        var pRes = await origFetch("/products.json?limit=20", { credentials: "same-origin" });
        if (pRes.ok) {
          var pData = await pRes.json();
          var prods = pData.products || [];
          var prod = prods.find(function (x) { return x && x.handle === "premium-feminine-balance-gummies"; }) || prods[0];
          if (prod && prod.variants && prod.variants.length > 0) {
            var skus = Object.keys((st && st.items) || {}).filter(function (k) { return Number(st.items[k]) > 0 && k !== "travel-vial"; });
            var firstSku = skus[0] || "syn-wk";
            var qty = Number((st && st.items && st.items[firstSku]) || 1);
            var idx = firstSku === "syn-wk-6mo" ? 2 : (firstSku === "syn-wk-3mo" ? 1 : 0);
            var chosen = prod.variants[idx] || prod.variants[0];
            if (!chosen.available) {
              alert("A variante \"" + chosen.title + "\" está marcada como ESGOTADA (available: false) no painel da Shopify. Desative 'Estoque rastreado' nessa variante para liberar o checkout.");
              return;
            }
            await origFetch("/cart/add.js", {
              method: "POST",
              credentials: "same-origin",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ items: [{ id: Number(chosen.id), quantity: qty }] })
            });
          }
        }
      }
    } catch (err) {}
    var targetCheckout = window.location.origin + "/checkout" + disc;
    var isEditor = !!(window.Shopify && window.Shopify.designMode) || (window.self !== window.top);
    if (isEditor) {
      window.open(targetCheckout, "_blank", "noopener");
    } else {
      window.location.href = targetCheckout;
    }
  }, true);

  function jsonResp(obj) {
    return new Response(JSON.stringify(obj), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  var origFetch = window.fetch;
  window.fetch = async function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (url.indexOf("/_next/data/") !== -1) {
      patchNextDataWithShopifyProduct();
      var ndElData = document.getElementById("__NEXT_DATA__");
      var pp = {};
      try { pp = (JSON.parse(ndElData.textContent).props || {}).pageProps || {}; } catch (e) {}
      return jsonResp({ pageProps: pp, __N_SSG: true });
    }
    if (!url.startsWith("/api/")) {
      return origFetch.apply(this, arguments);
    }

    if (url.startsWith("/api/products/localization")) {
      return jsonResp({ country: STORE_COUNTRY, currency: STORE_CURRENCY });
    }
    if (url.startsWith("/api/auth/check-authentication")) {
      return jsonResp({ authenticated: false, user: null });
    }
    if (url.startsWith("/api/auth/location")) {
      return jsonResp({ country: STORE_COUNTRY, region: "" });
    }
    if (url.startsWith("/api/products/allVariantInfo")) {
      patchNextDataWithShopifyProduct();
      var ndEl = document.getElementById("__NEXT_DATA__");
      var sp = {};
      try { sp = JSON.parse(ndEl.textContent).props.pageProps.shopifyProducts || {}; } catch (e) {}
      return jsonResp({ results: sp, refillVariants: {} });
    }
    if (url.startsWith("/api/cart/discountCode")) {
      var qCode = "WELCOME10";
      try { qCode = new URL(url, window.location.origin).searchParams.get("discountCode") || "WELCOME10"; } catch (e) {}
      var pct = getDiscountPct(qCode);
      return jsonResp({
        response: {
          code: qCode.toUpperCase(),
          value: { percentage: pct },
          recurringCycleLimit: null
        }
      });
    }
    if (url.startsWith("/api/cart/getCart") || url === "/api/cart" || url.startsWith("/api/cart?")) {
      var stGet = getShadowState();
      return jsonResp(buildFullCartFromShadow(stGet));
    }
    if (url.startsWith("/api/cart/createCart") || url.startsWith("/api/cart/addCartLines")) {
      var body = {};
      try { body = JSON.parse((init && init.body) || "{}"); } catch (e) {}
      var stAdd = url.startsWith("/api/cart/createCart") ? { items: {}, discountCode: null } : getShadowState();
      if (Array.isArray(body.discountCodes) && body.discountCodes.length > 0) {
        stAdd.discountCode = body.discountCodes[0];
      }
      var lines = body.lines || [];
      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        var attrs = ln.attributes || [];
        var isGift = attrs.some(function (a) { return a && a.key === "_isGiftWithPurchase"; });
        if (isGift) continue;
        var sku = resolveSku(ln.merchandiseId, ln.id) || "syn-wk";
        if (sku === "travel-vial" || sku.indexOf("52451570155809") !== -1) continue;
        var qty = Number(ln.quantity || 1);
        if (qty > 0) {
          if (SYN_FAMILY[sku]) {
            Object.keys(stAdd.items).forEach(function (k) {
              if (SYN_FAMILY[k] && k !== sku) delete stAdd.items[k];
            });
          }
          stAdd.items[sku] = qty;
        }
      }
      saveShadowState(stAdd);
      syncShadowToShopifyAjax(stAdd);
      return jsonResp(buildFullCartFromShadow(stAdd));
    }
    if (url.startsWith("/api/cart/updateCart")) {
      var bodyU = {};
      try { bodyU = JSON.parse((init && init.body) || "{}"); } catch (e) {}
      var stUpd = getShadowState();
      (bodyU.lines || []).forEach(function (ln) {
        var attrs = ln.attributes || [];
        var isGift = attrs.some(function (a) { return a && a.key === "_isGiftWithPurchase"; });
        if (isGift) return;
        var oldSku = resolveSku("", ln.id);
        var newSku = resolveSku(ln.merchandiseId, "");
        var targetSku = newSku || oldSku;
        if (!targetSku || targetSku === "travel-vial" || targetSku.indexOf("52451570155809") !== -1) return;
        if (oldSku && newSku && oldSku !== newSku) {
          delete stUpd.items[oldSku];
        }
        var qty = Number(ln.quantity != null ? ln.quantity : 1);
        if (SYN_FAMILY[targetSku] && qty > 0) {
          Object.keys(stUpd.items).forEach(function (k) {
            if (SYN_FAMILY[k] && k !== targetSku) delete stUpd.items[k];
          });
        }
        if (qty <= 0) {
          delete stUpd.items[targetSku];
        } else {
          stUpd.items[targetSku] = qty;
        }
      });
      saveShadowState(stUpd);
      syncShadowToShopifyAjax(stUpd);
      return jsonResp(buildFullCartFromShadow(stUpd));
    }
    if (url.startsWith("/api/cart/addCartDiscount")) {
      var bodyD = {};
      try { bodyD = JSON.parse((init && init.body) || "{}"); } catch (e) {}
      var stDisc = getShadowState();
      stDisc.discountCode = bodyD.discountCode || null;
      saveShadowState(stDisc);
      return jsonResp(buildFullCartFromShadow(stDisc));
    }
    if (url.startsWith("/api/cart/updateCartAttributes") || url.startsWith("/api/cart/updateBuyerIdentity")) {
      var stAttr = getShadowState();
      return jsonResp(buildFullCartFromShadow(stAttr));
    }
    return jsonResp({});
  };

  // -------------------------------------------------------------------------
  // Native Shopify UI Fallback & Full Interactive Experience
  // Ensures Shop/Science/Learn, Cart Drawer, Plan Selector, Lightbox,
  // Accordions & Clinical Trials Sidebar work 100% natively on Shopify.
  // -------------------------------------------------------------------------
  async function resolveAnyVariantId(sku) {
    var vid = getVariantIdForSku(sku || "syn-wk");
    if (vid && /^\d+$/.test(String(vid))) return Number(vid);
    try {
      var res = await origFetch("/products.json?limit=5", { credentials: "same-origin" });
      if (res.ok) {
        var data = await res.json();
        var prods = data.products || [];
        for (var i = 0; i < prods.length; i++) {
          var vars = prods[i].variants || [];
          if (vars.length > 0 && vars[0].id) return Number(vars[0].id);
        }
      }
    } catch (e) {}
    return null;
  }

  async function fetchCart() {
    var r = await origFetch("/cart.js", { credentials: "same-origin" });
    return r.ok ? r.json() : { items: [], item_count: 0, total_price: 0 };
  }

  async function updateCartBadge() {
    try {
      var st = getShadowState();
      var cnt = 0;
      Object.keys((st && st.items) || {}).forEach(function (k) {
        if (k !== "travel-vial" && Number(st.items[k]) > 0) cnt += Number(st.items[k]);
      });
      var badge = document.getElementById("auravie-cart-count");
      if (badge) {
        badge.textContent = String(cnt);
        badge.style.display = cnt > 0 ? "inline-flex" : "none";
      }
    } catch (e) {}
  }

  function formatMoney(cents) {
    return "$" + ((cents || 0) / 100).toFixed(2);
  }

  function openNativeProjectCartDrawer() {
    var nativeCartBtn = document.querySelector('[class*="right-nav__CartButton"]');
    if (nativeCartBtn) {
      nativeCartBtn.click();
    } else {
      window.location.href = "/cart";
    }
  }

  var ACCORDION_FALLBACK_CONTENT = {
    "Ingredients": "<ul><li><strong>Bacillus coagulans (Unique IS-2)</strong> — 2 Billion AFU clinically studied spore probiotic for vaginal &amp; digestive balance.</li><li><strong>Pure Hawaiian Pineapple Bromelain</strong> — Gentle proteolytic enzyme complex to ease bloating and support healthy flora.</li><li><strong>Clean Base</strong> — Organic tapioca, pectin, natural pineapple flavor. Zero synthetic dyes, no preservatives, vegan &amp; gluten-free.</li></ul>",
    "Digestive Health Probiotic Blend": "<p>Formulated with spore-forming <em>Bacillus coagulans</em> that survives stomach acid without refrigeration, easing daily bloating, gas, and irregularity.*</p>",
    "Dermatological Health Probiotic Blend": "<p>Supports the gut-skin and microbiome axis with targeted probiotic metabolites for balanced, resilient skin.*</p>",
    "Cardiovascular Health Probiotic Blend": "<p>Clinically studied strains supporting healthy lipid metabolism and systemic inflammatory balance.*</p>",
    "Micronutrient Synthesis Probiotic Blend": "<p>Promotes natural synthesis of key B-vitamins and short-chain fatty acids in the lower GI tract.*</p>"
  };

  function initShopifyNavAndFallback() {
    // 1. Only inject right-side Sign in + Cart actions if native right-nav is not already in the header
    var hasNativeRightNav = document.querySelector('[class*="right-nav__CartButton"], [class*="SiteHeaderCtas"]');
    var navContainer = document.querySelector('[class*="top-navigation-styled__NavContainer"]');
    if (navContainer && !hasNativeRightNav && !document.getElementById("auravie-shopify-nav-actions")) {
      var actions = document.createElement("div");
      actions.id = "auravie-shopify-nav-actions";
      actions.style.cssText = "margin-left:auto;display:flex;align-items:center;gap:18px;z-index:20;";
      actions.innerHTML =
        '<a href="/account/login" style="color:#162E25;text-decoration:none;font-size:14px;font-weight:400;white-space:nowrap;">Sign in</a>' +
        '<button type="button" id="auravie-open-cart-btn" aria-label="Cart" style="position:relative;display:inline-flex;align-items:center;gap:6px;color:#FFFFFF;border:none;cursor:pointer;font-size:14px;font-weight:500;padding:10px 22px;border-radius:999px;background:#162E25;white-space:nowrap;">' +
        '<span>Cart</span>' +
        '<span id="auravie-cart-count" style="display:none;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#ffffff;color:#162e25;font-size:11px;font-weight:700;">0</span>' +
        '</button>';
      navContainer.appendChild(actions);
    }
    updateCartBadge();

    // 2. Floating dropdown menu for Shop / Learn buttons
    var dropdown = document.getElementById("auravie-nav-dropdown");
    if (!dropdown) {
      dropdown = document.createElement("div");
      dropdown.id = "auravie-nav-dropdown";
      dropdown.style.cssText =
        "display:none;position:fixed;top:68px;left:24px;z-index:99997;min-width:260px;" +
        "background:#162e25;color:#fcfcf7;border:1px solid rgba(255,255,255,0.16);border-radius:16px;" +
        "padding:12px;box-shadow:0 18px 42px rgba(0,0,0,0.35);font-family:'Seed Sans',-apple-system,BlinkMacSystemFont,sans-serif;";
      document.body.appendChild(dropdown);
    }

    function openMenu(kind, anchorEl) {
      var items = [];
      if (kind === "shop") {
        var fmtPrice = "";
        try {
          var liveP = CATALOG_PRODUCTS["syn-wk"].price;
          fmtPrice = new Intl.NumberFormat(undefined, { style: "currency", currency: STORE_CURRENCY }).format(liveP);
        } catch (e) { fmtPrice = (cfg.currencySymbol || "$") + CATALOG_PRODUCTS["syn-wk"].price.toFixed(2); }
        items = [
          { label: CATALOG_PRODUCTS["syn-wk"].title, sub: "Daily Intimate Flora — " + fmtPrice, href: (liveProduct && liveProduct.handle) ? ("/products/" + liveProduct.handle) : "/products/premium-feminine-balance-gummies" },
          { label: "Shop All Products", sub: "Explore full Auravie lineup", href: "/collections/all" },
          { label: "Open Cart Drawer", sub: "Select 1, 3 or 6 month supply", href: "#open-cart" }
        ];
      } else if (kind === "learn") {
        items = [
          { label: "Science & Clinical Trials", sub: "Research & spore technology", href: "/pages/science" },
          { label: "Customer Reviews", sub: "4.8/5 from 15,871+ reviews", href: "#reviews-section" },
          { label: "Your Cart Page", sub: "Full cart summary", href: "/cart" }
        ];
      }
      if (dropdown.getAttribute("data-open") === kind && dropdown.style.display === "block") {
        dropdown.style.display = "none";
        dropdown.removeAttribute("data-open");
        return;
      }
      var rect = anchorEl.getBoundingClientRect();
      dropdown.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - 280)) + "px";
      dropdown.style.top = (rect.bottom + 10) + "px";
      dropdown.innerHTML = items.map(function (it) {
        return '<a href="' + it.href + '" style="display:block;padding:10px 12px;border-radius:10px;text-decoration:none;color:#fcfcf7;" onmouseover="this.style.background=\'rgba(255,255,255,0.1)\'" onmouseout="this.style.background=\'transparent\'">' +
          '<div style="font-size:14px;font-weight:600;">' + it.label + '</div>' +
          '<div style="font-size:12px;opacity:0.75;margin-top:2px;">' + it.sub + '</div>' +
          '</a>';
      }).join("");
      dropdown.querySelectorAll('a[href="#open-cart"]').forEach(function (a) {
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          dropdown.style.display = "none";
          openNativeProjectCartDrawer();
        });
      });
      dropdown.style.display = "block";
      dropdown.setAttribute("data-open", kind);
    }

    // Use document-level event delegation so interactions survive React re-renders
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      var shopBtn = t.closest("#tab-shop");
      if (shopBtn) {
        e.preventDefault();
        e.stopPropagation();
        openMenu("shop", shopBtn);
        return;
      }
      var sciBtn = t.closest("#tab-science");
      if (sciBtn) {
        e.preventDefault();
        window.location.href = "/pages/science";
        return;
      }
      var learnBtn = t.closest("#tab-learn");
      if (learnBtn) {
        e.preventDefault();
        e.stopPropagation();
        openMenu("learn", learnBtn);
        return;
      }
      var cartBtn = t.closest('#auravie-open-cart-btn');
      if (cartBtn) {
        e.preventDefault();
        e.stopPropagation();
        openNativeProjectCartDrawer();
        return;
      }
      var loginBtn = t.closest('[class*="right-nav__LoginButton"]');
      if (loginBtn) {
        e.preventDefault();
        window.location.href = "/account/login";
        return;
      }
      if (dropdown && !dropdown.contains(t)) {
        dropdown.style.display = "none";
        dropdown.removeAttribute("data-open");
      }
    }, true);

    // 3b. Wire up inline buybox plan selector buttons
    document.querySelectorAll(".auravie-inline-plan").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".auravie-inline-plan").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        var sku = btn.getAttribute("data-sku") || "syn-wk";
        var price = btn.getAttribute("data-price") || "$49.99";
        var priceEl = document.querySelector('[data-testid="hero-price"]');
        if (priceEl) priceEl.textContent = price;
        var cta = document.querySelector('[class*="AddToCartWrapper"] a');
        if (cta) {
          cta.setAttribute("href", "/cart?cart=" + encodeURIComponent(sku));
          cta.textContent = "Start Now — " + price;
        }
      });
    });

    // 4. Interactive Accordions (Benefits, Ingredients, Blends, FAQ)
    document.querySelectorAll('[class*="accordion__AccordionItemContainer"]').forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        if (e.target && e.target.closest && e.target.closest('[class*="accordion__OpenSidebarButton"]')) return;
        var isOpen = btn.getAttribute("data-is-open") === "true";
        var panel = btn.querySelector(":scope > div:not([class*='AccordionTitleContainer'])");
        if (!panel) {
          var titleText = (btn.textContent || "").trim();
          for (var k in ACCORDION_FALLBACK_CONTENT) {
            if (titleText.indexOf(k) !== -1) {
              panel = document.createElement("div");
              panel.style.cssText = "padding:8px 0 4px;font-size:14px;line-height:1.55;text-align:left;";
              panel.innerHTML = ACCORDION_FALLBACK_CONTENT[k];
              btn.appendChild(panel);
              break;
            }
          }
        }
        var nextOpen = !isOpen;
        btn.setAttribute("data-is-open", nextOpen ? "true" : "false");
        if (panel) panel.style.display = nextOpen ? "block" : "none";
      });
    });

    // 5. Image Gallery Lightbox
    var galleryButtons = Array.prototype.slice.call(document.querySelectorAll('[class*="media-gallery__LightboxButton"]'));
    if (galleryButtons.length > 0) {
      var imgs = galleryButtons.map(function (b) {
        var im = b.querySelector("img");
        return im ? { src: im.src, alt: im.alt || "" } : null;
      }).filter(Boolean);
      var curIdx = 0;
      var lb = document.createElement("div");
      lb.id = "auravie-lightbox";
      lb.style.cssText = "display:none;position:fixed;inset:0;background:rgba(10,23,19,0.88);z-index:99999;align-items:center;justify-content:center;padding:24px;";
      lb.innerHTML =
        '<button type="button" id="auravie-lb-close" style="position:absolute;top:20px;right:24px;background:#fff;color:#162e25;border:none;border-radius:999px;width:40px;height:40px;font-size:22px;cursor:pointer;">&times;</button>' +
        '<button type="button" id="auravie-lb-prev" style="position:absolute;left:20px;background:rgba(255,255,255,0.9);color:#162e25;border:none;border-radius:999px;width:42px;height:42px;font-size:20px;cursor:pointer;">&#8249;</button>' +
        '<img id="auravie-lb-img" src="" alt="" style="max-width:90vw;max-height:85vh;border-radius:16px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,0.4);" />' +
        '<button type="button" id="auravie-lb-next" style="position:absolute;right:20px;background:rgba(255,255,255,0.9);color:#162e25;border:none;border-radius:999px;width:42px;height:42px;font-size:20px;cursor:pointer;">&#8250;</button>';
      document.body.appendChild(lb);
      function showLb(idx) {
        curIdx = (idx + imgs.length) % imgs.length;
        var imEl = document.getElementById("auravie-lb-img");
        imEl.src = imgs[curIdx].src;
        imEl.alt = imgs[curIdx].alt;
        lb.style.display = "flex";
      }
      galleryButtons.forEach(function (b, idx) {
        b.addEventListener("click", function (ev) {
          ev.preventDefault();
          showLb(idx);
        });
      });
      document.getElementById("auravie-lb-close").addEventListener("click", function () { lb.style.display = "none"; });
      document.getElementById("auravie-lb-prev").addEventListener("click", function () { showLb(curIdx - 1); });
      document.getElementById("auravie-lb-next").addEventListener("click", function () { showLb(curIdx + 1); });
      lb.addEventListener("click", function (ev) { if (ev.target === lb) lb.style.display = "none"; });
    }

    // 6. Clinical Trials / Learn More Sidebar
    document.querySelectorAll('[class*="OpenTrialsButton"], [class*="OpenSidebarButton"]').forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var sb = document.querySelector('[class*="clinical-trials__Sidebar"]');
        if (!sb) return;
        sb.removeAttribute("inert");
        sb.style.cssText = "position:fixed;top:0;right:0;height:100vh;width:min(460px,100vw);background:#faf9f6;color:#162e25;z-index:99999;padding:24px;overflow-y:auto;box-shadow:-12px 0 40px rgba(0,0,0,0.25);display:block !important;transform:none !important;visibility:visible !important;";
        if (!sb.querySelector(".auravie-trials-body")) {
          var body = document.createElement("div");
          body.className = "auravie-trials-body";
          body.style.cssText = "margin-top:20px;font-size:14px;line-height:1.6;";
          body.innerHTML =
            "<h3 style='margin-top:0;'>Clinical Research — Feminine Balance®</h3>" +
            "<p>Formulated with <strong>Bacillus coagulans</strong> spore probiotics and <strong>Pure Hawaiian Pineapple Bromelain</strong>, tested for vaginal pH balance, odor defense, and digestive comfort.*</p>" +
            "<ul><li><strong>7 Days:</strong> Rapid freshness &amp; odor relief</li><li><strong>2 Weeks:</strong> Optimizes vaginal pH balance</li><li><strong>4 Weeks:</strong> Reinforces healthy vaginal flora</li><li><strong>3 Months:</strong> Long-term intimate immunity</li></ul>";
          sb.appendChild(body);
        }
        var closeBtn = sb.querySelector('[class*="SidebarCloseButton"]');
        if (closeBtn) {
          closeBtn.onclick = function () {
            sb.setAttribute("inert", "");
            sb.style.display = "none";
          };
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShopifyNavAndFallback);
  } else {
    initShopifyNavAndFallback();
  }
})();
