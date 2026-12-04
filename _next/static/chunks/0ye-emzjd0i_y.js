; !function () { try { var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = (new e.Error).stack; n && ((e._debugIds || (e._debugIds = {}))[n] = "1fc41be2-64d5-1b4d-97be-cf5f71f90104") } catch (e) { } }();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 519675, (e, i, a) => { (window.__NEXT_P = window.__NEXT_P || []).push(["/", () => e.r(543181)]), i.hot && i.hot.dispose(function () { window.__NEXT_P.push(["/"]) }) }, 233017, (e, i, a) => { i.exports = { page_name: "Home", page_desc: "Seed develops clinically studied probiotics to impact human and planetary health. Our first product is the DS-01® Daily Synbiotic—a probiotic + prebiotic for systemic benefits.", page_title: "Auravie • Feminine Balance® Daily Intimate Flora" } }, 543181, e => {
  "use strict"; var i = e.i(391398), a = e.i(191788), t = e.i(760814), r = e.i(833874); let o = [{ backgroundDesktop: { src: "/hero_gummies_desktop.jpg", alt: "Open hand holding two translucent orange gummies over blurred green grass" }, backgroundMobile: { src: "/hero_gummies_mobile.jpg", alt: "DS-01 Daily Synbiotic jar and capsules beside a glass of water" }, title: "A life-changing<br />health routine, built<br />for your microbiome.", mobileTitle: "A life-changing health<br />routine, built for your<br />microbiome", titleMobileFontSize: "32px", subhead: "Clinically studied spore probiotics and pure Hawaiian pineapple enzymes for vaginal pH, odor defense, and digestive balance.*", alignment: "left", position: "midtop", mobilePosition: "top", hideFilter: !0, textColor: "snowwhite", desktopVerticalCenter: !0, mobileImageFit: "cover", desktopImageFit: "cover", primaryButton: { label: "Shop Feminine Balance®", url: "/daily-synbiotic", color: "snowwhite" }, secondaryButton: null }], n = o.map(e => ({ ...e, desktopMarginTop: "var(--spacing-16)", secondaryButton: null })); var l = e.i(97984), s = e.i(285003), d = e.i(908033), c = e.i(341949); let p = t.U.section.withConfig({ displayName: "headline.styled__HeadlineWrapper", componentId: "sc-fcf9d40a-0" })`
  background: var(--fill-primary);
  padding: var(--spacing-16);

  @media ${c.t} {
    padding: var(--spacing-24);
  }

  @media ${c.o} {
    padding: var(--spacing-32);
  }
`, m = t.U.div.withConfig({ displayName: "headline.styled__HeadlineContainer", componentId: "sc-fcf9d40a-1" })`
  display: ${({ variant: e }) => "50-50" === e ? "grid" : "flex"};
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  & > * + * {
    margin-top: var(--spacing-16);
  }

  @media ${c.o} {
    & > * + * {
      margin-top: var(--spacing-24);
    }
  }

  ${({ variant: e }) => "center" === e ? t.m`
        @media ${c.t} {
          align-items: center;
          text-align: center;
        }
      `: "50-50" === e ? t.m`
        grid-template-columns: repeat(
          auto-fit,
          minmax(clamp(256px, 50vw, 448px), 1fr)
        );
        gap: var(--spacing-24);

        @media ${c.o} {
          gap: var(--spacing-32);
        }
      `: ""}
`, g = t.U.div.withConfig({ displayName: "headline.styled__HeadlineContent", componentId: "sc-fcf9d40a-2" })`
  max-inline-size: ${e => e.$contentMaxInlineSize || "350px"};
  & > * + * {
    margin-top: var(--spacing-32);
  }

  ${({ variant: e }) => "50-50" === e && `
    margin-top: 0;
      & > button,
      & > a {
        width: fit-content;
        flex-shrink: 0;
      }
    `}
`, u = (0, t.U)(l.H).withConfig({ displayName: "headline.styled__HeadlineTitle", componentId: "sc-fcf9d40a-3" })`
  max-inline-size: ${e => e.$titleMaxInlineSize || "500px"};
  margin: 0;
`, h = ({ title: e, body: a, primaryButton: t, variant: r, wrapperType: o = "section", contentMaxInlineSize: n, titleMaxInlineSize: c }) => (0, i.jsx)(p, { as: o ?? "section", children: (0, i.jsx)(d.f, { children: (0, i.jsxs)(m, { variant: r, children: [(0, i.jsx)(u, { $titleMaxInlineSize: c, children: e }), (0, i.jsxs)(g, { $contentMaxInlineSize: n, variant: r, children: [a && (0, i.jsx)(l.Z, { children: a }), t && (0, i.jsx)(s.f, { label: t?.label, url: t?.url })] })] }) }) }), f = () => (0, i.jsx)(h, { title: (0, i.jsx)(i.Fragment, { children: "Real experiences from women, clinicians, and our daily community." }), variant: "left" }), v = [{ cover: { src: "/social_circle_bathroom.jpg", width: 524, height: 860, alt: "ds01 on bathroom sink" }, shape: "round" }, { cover: { src: "/social_hand_gummies.jpg", width: 552, height: 860, alt: "dispensing two seed pills" }, shape: "vertical" }, { cover: { src: "/social_woman_eating_gummy.webp", width: 552, height: 860, alt: "woman taking Feminine Balance gummy" }, shape: "vertical" }, { cover: { src: "/social_pill_shelf.jpg", width: 552, height: 860, alt: "ds-01 on a counter" }, shape: "horizontal-pill" }, { quote: "“Pushing the boundaries on what modern feminine health solutions are capable of is where our science and passion lie.”", shape: "horizontal" }, { video: { src: "/social_orange_gummy_video.mp4", playbackId: "ulw3ww5UZIgdyYqXJgZq1rqt4GxjG631zzxeGLdN9Co", devPlaybackId: "RLZOmOM7ozom02ekPi3tw7U6dUFJ5A9cfu0002ErlRvouo", format: "mp4" }, ratio: "9:14", shape: "vertical" }, { cover: { src: "/social_woman_hat_auravie.jpg", width: 552, height: 860, alt: "woman wearing seed merchandise" }, shape: "vertical" }, { cover: { src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1753366892/library/scroller/ugc-8.png", width: 552, height: 860, alt: "quote from forbes" }, url: "https://www.forbes.com/sites/oliviaobryon/2022/11/06/how-can-microbes-support-wellness-and-save-the-planet-seed-health-co-founders-explain/", shape: "horizontal" }, { cover: { src: "/social_pill_microbiome.jpg", width: 552, height: 860, alt: "clip 5" }, shape: "horizontal-pill" }]; var b = e.i(935703); let y = "Bio-Shield Absorption™", x = { src: "/viacap_microbial_pink.jpg", alt: "ViaCap background" }, w = { desktop: { playbackId: "xww9WQg67VV0089Z7uunN3sSgnWhOo6z005YEq9ArP9lI", devPlaybackId: "HZLxQ01KrbcSxSCwZfPI5ac6bbczCmuoTwyHUF72ejfg" }, mobile: { playbackId: "00NC1RZPKERmq1OvN1ug9ZWliJgsNW9bjY00PGyIuNR800", devPlaybackId: "HaYekpBRLhFe02l3sz2gmMn00VNF4meLZ9Hp100015CnZ00s" } }, _ = "Most probiotics never reach your flora—our Bio-Shield does.", j = { title: "Optimizes targeted vaginal flora°*", pill: "FEMININE BALANCE®", performance: 10 }, k = { media: { src: "/gummy_translucent.png", fallbackSrc: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756048619/library/viacap/viacap-fallback.gif", fallbackStillSrc: "/gummy_translucent.png", alt: "DS-01 3D 360° Product Catalog Capsule", type: "image", width: 484, height: 484 }, top: { title: "PECTIN BIO-MATRIX SHIELD", body: "Protects live spore-forming Bacillus coagulans through harsh stomach acid, delivering concentrated Hawaiian Pineapple enzymes directly to your digestive tract." }, bottom: { title: "TARGETED MICROBIOME DELIVERY", body: "Releases 1 Billion CFUs of active probiotics directly into the gut and vaginal microbiome to balance natural pH and eliminate odor at the root." } }, C = { media: { src: "/gummy_translucent.png", fallbackSrc: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1756048619/library/viacap/viacap-fallback.gif", fallbackStillSrc: "/gummy_translucent.png", alt: "DS-01 3D 360° Product Catalog Capsule", type: "image", width: 300, height: 300 }, top: { title: "Pectin Bio-Matrix Shield", body: "Protects live spore-forming Bacillus coagulans through harsh stomach acid, delivering concentrated Hawaiian Pineapple enzymes directly to your digestive tract." }, bottom: { title: "Targeted Microbiome Delivery", body: "Releases 1 Billion CFUs of active probiotics directly into the gut and vaginal microbiome to balance natural pH and eliminate odor at the root." } }, $ = { top: { title: "Pectin Bio-Matrix Shield", body: "Protects live spore-forming Bacillus coagulans through harsh stomach acid, delivering concentrated Hawaiian Pineapple enzymes directly to your digestive tract." }, bottom: { title: "Targeted Microbiome Delivery", body: "Releases 1 Billion CFUs of active probiotics directly into the gut and vaginal microbiome to balance natural pH and eliminate odor at the root." } }, I = { ...k, ...$ }, S = { ...C, ...$ }, N = { label: "Shop Feminine Balance®", url: "#" }, z = { media: { src: "/bookend_pure_origin_full.jpg", alt: "Pure Origin Sourcing", width: 1312, height: 1208 }, title: "Pure", word: "Origin", body: "Clean botanical extracts harvested with environmental integrity.", eyebrow: "● Hawaiian Botanical Sourcing", primaryButton: { label: "Learn More", url: "/science" }, align: "center" }, U = { media: { src: "/bookend_feminine_balance.jpg", alt: "Bookend cover", width: 1312, height: 1208 }, title: "Change your feminine wellness for good.*", titleStyle: { fontWeight: "350", fontSize: "var(--font-size-600)", lineHeight: "28px", color: "var(--text-inverse-primary)", marginTop: "-32px" }, body: "Feel lasting balance in one week with Feminine Balance®*", primaryButton: { label: "Shop Now", url: "/daily-synbiotic", color: "snowwhite" }, align: "center", additionalImage: { src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=", alt: "Additional image", width: 232, height: 142 } }, M = [z, U], P = [z, { ...U, title: "Change your feminine wellness for good.°", body: "Feel lasting balance in one week with Feminine Balance®°" }], E = { type: "image", devPlaybackId: "6Z02R016zJ8VbZNridGTzV9ylf02ttaS79MAmV9aT3OtLk", mobileDevPlaybackId: "RFXOFtkg01hHzL4dNrudCPoPr84Xol00PgJnLOjoUuWqM", playbackId: "lghhNZvdjkKNBiuV2g1GIWP9hBYnAYYQrd83swVFayM", mobilePlaybackId: "oMCpXSzvLPcYg8jZeStvs9LUXPFb37BDmjjjkMRgH900" }, T = { type: "image", src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1750392786/library/microbiome/microbiome-fpo-2.jpg", heading: "Science-backed probiotics for your whole body of health.", title: "Whole Body Health", chapter: 5, description: "From gut to brain to skin health, your microbiome plays a key role in how you feel every day. Seed’s science-backed probiotics are designed to support your body where it’s needed most." }, B = [{ type: "image", title: "The Microbiome", chapter: 1, startTime: 0, duration: 16.5 }, { type: "image", title: "The Gut Microbiome", chapter: 2, startTime: 16.5, duration: 24 }, { type: "image", title: "The Probiotics", chapter: 3, startTime: 40.89, duration: 50 }, { type: "image", title: "DS-01 Daily Synbiotic", chapter: 4, startTime: 91.88, duration: 41 }], D = t.U.div.withConfig({ displayName: "review-carousel.content__StyledHeadline", componentId: "sc-3996226a-0" })`
  margin-bottom: 13px;
  @media (${c.j}) {
    margin-bottom: 36.14px;
  }
`, L = [{ videoSrc: "/benefits_feminine_balance.mp4#t=0.1", thumb: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1752675690/library/reviews/thumbnail_zam.png", title: "Customer" }], F = () => (0, i.jsx)(D, { children: (0, i.jsx)(h, { title: "Over 100,000 intimate wellness transformations (and counting).", body: "See how women everywhere are reclaiming daily comfort and flora balance with Auravie.", variant: "center", wrapperType: "div", contentMaxInlineSize: "450px", titleMaxInlineSize: "700px" }) }); var V = e.i(312895); let A = { title: "Daily Synbiotic", microNavTitle: "Gut Health", label: "Bestseller", pills: [{ text: "DS–01", registered: !0 }], media: { src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1762362135/library/carousel/ds01-carousel-poster.png", videoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1755780716/library/carousel/Seed_DS01_Jar_1080-web_hd_720p.mov", webmVideoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1758217610/library/carousel/ds01_webm.webm", playbackId: "c6C1Y5Bwf00B6b9gQ25X9MpyFX8LMg43ier45AvpYoRs", devPlaybackId: "3jJ4yBBBZLDlmc7x7JKXfW02sehzxWMUyXpvwmIQPnJY", alt: "DS-01 Daily Synbiotic", width: 360, height: 360 }, primaryButton: { label: "Shop Now", url: "/daily-synbiotic" }, sku: V.g.DAILY_SYNBIOTIC, labelColor: "seedgreen" }, R = { title: "Daily Multivitamin", pills: [{ text: "DM–02", registered: !0 }], media: { src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1762362131/library/carousel/dm02-carousel-poster.png", videoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1758201890/library/carousel/dm02clipped-mov_hd_720p_small.mov", webmVideoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1757706601/library/carousel/dm02clipped.webm", playbackId: "c6C1Y5Bwf00B6b9gQ25X9MpyFX8LMg43ier45AvpYoRs", devPlaybackId: "3jJ4yBBBZLDlmc7x7JKXfW02sehzxWMUyXpvwmIQPnJY", alt: "DM-02 Daily Multivitamin", width: 360, height: 360 }, primaryButton: { label: "Shop Now", url: "/daily-multivitamin" }, sku: V.g.DAILY_MULTIVITAMIN, labelColor: "dmprimary" }, q = { title: "Sleep + Restore", pills: [{ text: "PM–02", registered: !0 }], media: { src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1762362130/library/carousel/pm02-carousel-poster.png", videoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1758201889/library/carousel/pm02clipped-mov_hd_720p_small.mov", webmVideoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1757706600/library/carousel/pm02clipped.webm", playbackId: "c6C1Y5Bwf00B6b9gQ25X9MpyFX8LMg43ier45AvpYoRs", devPlaybackId: "3jJ4yBBBZLDlmc7x7JKXfW02sehzxWMUyXpvwmIQPnJY", alt: "PM-02 Sleep + Restore", width: 360, height: 360 }, primaryButton: { label: "Shop Now", url: "/sleep-restore" }, sku: V.g.SLEEP_RESTORE, labelColor: "pmprimary" }, O = { title: "2-in-1 synbiotics for whole body health.", body: "Seed’s probiotics and prebiotics restore optimal microbiome health, with scientifically studied strains shown to promote systemic benefits.", primaryButton: { label: "Shop all", url: "/products" }, reviews: { videos: L }, items: [A, { title: "Pediatric Daily Synbiotic", microNavTitle: "Kids’ Gut Health", pills: [{ text: "PDS–08", registered: !0 }], media: { src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1753458405/library/carousel/pds08-green-lighter.png", videoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1755121850/library/carousel/Seed_PDS08_Jar_1080-web_hd_720p.mov", webmVideoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1758218246/library/carousel/pds_08_webm.webm", playbackId: "61EjIv6SXVFsvkOyKrtIahRipMPuvLGfd3YjFNpgvmo", devPlaybackId: "2BPGCAC02G4t52jB6mgnUG0033wocKDDqgcXbByo36ykc", alt: "PDS-08 Pediatric Daily Synbiotic", width: 360, height: 360 }, primaryButton: { label: "Shop Now", url: "pds08-daily-kids-probiotic" }, sku: V.g.PDS08_DAILY_KIDS_PROBIOTIC }, { title: "Vaginal Synbiotic", microNavTitle: "Vaginal Health", pills: [{ text: "VS–01", trademark: !0 }], media: { videoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1755121850/library/carousel/Seed_VS01_Box_1080-web_hd_720p.mov", webmVideoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1758218247/library/carousel/vs_01_webm.webm", src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1753458290/library/carousel/vs01-green-lighter.png", playbackId: "hn6eszHn1C9TAW01dWLRErquE8ys9SQB3ZnX1G200ePjs", devPlaybackId: "XBSEWIByvhqzhdA5NrBD9UgfXD6mNFW00AvjGvI02f01Po", alt: "VS–01 Vaginal Synbiotic", width: 360, height: 360 }, primaryButton: { label: "Shop Now", url: "/vaginal-synbiotic" }, sku: V.g.VAGINAL_SYNBIOTIC }] }, Y = { title: "Energy + Focus", pills: [{ text: "AM–02", registered: !0 }], media: { src: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1762362130/library/carousel/am02-carousel-poster.png", videoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1758201889/library/carousel/am02clipped-mov_hd_720p_small.mov", webmVideoSrc: "https://res.cloudinary.com/dljz0lko8/video/upload/v1757686131/library/carousel/am02clipped.webm", playbackId: "c6C1Y5Bwf00B6b9gQ25X9MpyFX8LMg43ier45AvpYoRs", devPlaybackId: "3jJ4yBBBZLDlmc7x7JKXfW02sehzxWMUyXpvwmIQPnJY", alt: "AM-02 Energy + Focus", width: 360, height: 360 }, primaryButton: { label: "Shop Now", url: "/energy-focus" }, sku: V.g.ENERGY_FOCUS, labelColor: "amprimary" }, W = { ...O, title: "Whole body health starts in the gut.", body: "Formulations that provide sustained support using key scientifically and clinically studied ingredients", items: [A, R, Y, q] }; V.g.ENERGY_FOCUS, V.g.VAGINAL_SYNBIOTIC, V.g.PDS08_DAILY_KIDS_PROBIOTIC, V.g.ENERGY_FOCUS, V.g.VAGINAL_SYNBIOTIC, V.g.PDS08_DAILY_KIDS_PROBIOTIC, V.g.PDS08_DAILY_KIDS_PROBIOTIC, V.g.DAILY_SYNBIOTIC, V.g.DAILY_MULTIVITAMIN, V.g.ENERGY_FOCUS, V.g.SLEEP_RESTORE, V.g.VAGINAL_SYNBIOTIC; var X = e.i(926405); let H = t.U.section.withConfig({ displayName: "bookend.styled__Section", componentId: "sc-98d93319-0" })`
  background: var(--fill-primary);
  padding-block: var(--spacing-16);
  padding-inline: var(--spacing-16);

  @media ${c.t} {
    padding-inline: var(--spacing-24);
  }

  @media ${c.o} {
    padding-block: var(--spacing-80);
    padding-inline: var(--spacing-32);
  }
`, G = t.U.div.withConfig({ displayName: "bookend.styled__Frame", componentId: "sc-98d93319-1" })`
  background-color: var(--fill-brand);
  background-size: cover;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-md);
  align-items: center;
  justify-content: ${e => e.align || "center"};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  grid-column: auto / span 6;
  padding: var(--spacing-48) 128px;
  width: 100%;

  ${e => "end" == e.align && `
    justify-content: end;

    &:has(.eyebrow) {
        justify-content: space-between;
    }
  `}

  @media ${c.j} {
    padding: var(--spacing-24) var(--spacing-56);
    grid-column: 1 / -1;
  }

  & > picture,
  & img,
  & > video {
    block-size: 100%;
    inline-size: 100%;
    object-fit: cover;
  }
`, Z = t.U.div.withConfig({ displayName: "bookend.styled__BookendContent", componentId: "sc-98d93319-2" })`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  & > * + * {
    margin-top: var(--spacing-24);
  }
`, J = (0, t.U)(l.L).withConfig({ displayName: "bookend.styled__Eyebrow", componentId: "sc-98d93319-3" })`
  color: var(--fill-primary);
  align-self: center;
  ${e => "center" == e.align && `
      transform-origin: 0 0;
    transform: rotate(90deg);
      position: absolute;
      top: 33%;
      left: var(--spacing-32);
    `}
`, K = (0, t.U)(l.V).withConfig({ displayName: "bookend.styled__BookendWordWrapper", componentId: "sc-98d93319-4" })`
  position: relative;

  &:before,
  &:after {
    position: absolute;
    top: 0;
  }

  &:before {
    content: '【';
    left: -44px;
  }

  &:after {
    content: '】';
    right: 60px;
    transition: all 0.5s linear;
  }

  &.is-visible:after {
    right: -44px;
  }
`, Q = (0, t.U)(l.V).withConfig({ displayName: "bookend.styled__BookendWord", componentId: "sc-98d93319-5" })``, ee = (0, t.U)(l.V).withConfig({ displayName: "bookend.styled__BookendTitle", componentId: "sc-98d93319-6" })`
  color: var(--fill-primary);
  font-feature-settings: 'ss05' on;
  display: flex;
  gap: var(--spacing-32);

  &[data-pill]:before {
    content: attr(data-pill);
    color: var(--fill-primary);
    font-family: var(--ff);
    font-size: var(--font-size-350);
    font-weight: 500;
    text-transform: uppercase;
    border-radius: var(--radius-full);
    border: 1.5px solid currentColor;
    padding-block: var(--spacing-8);
    padding-inline: 12px;
    vertical-align: middle;
    display: inline-block;
    margin-right: var(--spacing-8);
    margin-bottom: var(--spacing-8);
  }
`; var ei = e.i(309675), ea = e.i(114168), et = e.i(715367); let er = (0, t.U)(G).withConfig({ displayName: "bookend-item__StyledFrame", componentId: "sc-1a472bd0-0" })``, eo = ({ item: e, index: a }) => { let t = e.align ?? "center", { ref: r, inView: o } = (0, ea.E)({ triggerOnce: !0, rootMargin: "100% 0px" }); return (0, i.jsxs)(er, { ref: r, align: t, style: o ? { backgroundImage: `url(${e.media.src})` } : void 0, children: [["center", "end"].includes(t) && e.eyebrow && (0, i.jsx)(J, { align: t, className: "eyebrow", children: e.eyebrow }), (0, i.jsxs)(Z, { children: [e.additionalImage && (0, i.jsx)("div", { style: { marginTop: 0, width: `${e.additionalImage.width}px`, height: `${e.additionalImage.height}px`, alignSelf: "center" }, children: (0, i.jsx)(ei.default, { src: e.additionalImage.src, alt: e.additionalImage.alt, width: e.additionalImage.width, height: e.additionalImage.height }) }), (0, i.jsx)("div", { children: (0, i.jsxs)(ee, { "data-pill": e.pill, children: [e.titleStyle ? (0, i.jsx)("span", { style: e.titleStyle, children: e.title }) : e.title, e.word && (0, i.jsx)(K, { as: "span", className: "is-visible", color: "inverse-primary", children: (0, i.jsx)(Q, { as: "span", color: "inverse-primary", children: e.word }) })] }) }), (0, i.jsx)("div", { children: (0, i.jsx)(l.Z, { color: "inverse-primary", children: e.body }) }), (0, i.jsx)("div", { children: (0, i.jsx)(s.f, { onClick: () => { (0, et.f)(`${e.primaryButton.label}`, "Bookend") }, url: e.primaryButton.url, color: e.primaryButton.color ?? "snowwhite", label: e.primaryButton.label }) })] })] }) }, en = ({ items: e }) => (0, i.jsx)(H, { children: (0, i.jsx)(d.f, { children: (0, i.jsx)(X.f, { children: e.map((e, a) => (0, i.jsx)(eo, { item: e, index: a }, a)) }) }) }); var el = e.i(487478), es = e.i(733491), ed = e.i(401856), ec = e.i(24297), ep = e.i(630051), em = e.i(4912), eg = e.i(321091); function eu({ swiper: e, extendParams: i, on: a }) { i({ parallax: { enabled: !1 } }); let t = "[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]", r = (i, a) => { let { rtl: t } = e, r = t ? -1 : 1, o = i.getAttribute("data-swiper-parallax") || "0", n = i.getAttribute("data-swiper-parallax-x"), l = i.getAttribute("data-swiper-parallax-y"), s = i.getAttribute("data-swiper-parallax-scale"), d = i.getAttribute("data-swiper-parallax-opacity"), c = i.getAttribute("data-swiper-parallax-rotate"); if (n || l ? (n = n || "0", l = l || "0") : e.isHorizontal() ? (n = o, l = "0") : (l = o, n = "0"), n = n.indexOf("%") >= 0 ? `${parseInt(n, 10) * a * r}%` : `${n * a * r}px`, l = l.indexOf("%") >= 0 ? `${parseInt(l, 10) * a}%` : `${l * a}px`, null != d) { let e = d - (d - 1) * (1 - Math.abs(a)); i.style.opacity = e } let p = `translate3d(${n}, ${l}, 0px)`; if (null != s) { let e = s - (s - 1) * (1 - Math.abs(a)); p += ` scale(${e})` } c && null != c && (p += ` rotate(${-(c * a * 1)}deg)`), i.style.transform = p }, o = () => { let { el: i, slides: a, progress: o, snapGrid: n, isElement: l } = e, s = (0, eg.e)(i, t); e.isElement && s.push(...(0, eg.e)(e.hostEl, t)), s.forEach(e => { r(e, o) }), a.forEach((i, a) => { let l = i.progress; e.params.slidesPerGroup > 1 && "auto" !== e.params.slidesPerView && (l += Math.ceil(a / 2) - o * (n.length - 1)), l = Math.min(Math.max(l, -1), 1), i.querySelectorAll(`${t}, [data-swiper-parallax-rotate]`).forEach(e => { r(e, l) }) }) }; a("beforeInit", () => { e.params.parallax.enabled && (e.params.watchSlidesProgress = !0, e.originalParams.watchSlidesProgress = !0) }), a("init", () => { e.params.parallax.enabled && o() }), a("setTranslate", () => { e.params.parallax.enabled && o() }), a("setTransition", (i, a) => { e.params.parallax.enabled && ((i = e.params.speed) => { let { el: a, hostEl: r } = e, o = [...a.querySelectorAll(t)]; e.isElement && o.push(...r.querySelectorAll(t)), o.forEach(e => { let a = parseInt(e.getAttribute("data-swiper-parallax-duration"), 10) || i; 0 === i && (a = 0), e.style.transitionDuration = `${a}ms` }) })(a) }) } var eh = e.i(477431); function ef({ swiper: e, extendParams: i, on: a, emit: t }) { let r, o, n = (0, eh.a)(); i({ mousewheel: { enabled: !1, releaseOnEdges: !1, invert: !1, forceToAxis: !1, sensitivity: 1, eventsTarget: "container", thresholdDelta: null, thresholdTime: null, noMousewheelClass: "swiper-no-mousewheel" } }), e.mousewheel = { enabled: !1 }; let l = (0, eg.h)(), s = []; function d() { e.enabled && (e.mouseEntered = !0) } function c() { e.enabled && (e.mouseEntered = !1) } function p(i) { return !(e.params.mousewheel.thresholdDelta && i.delta < e.params.mousewheel.thresholdDelta || e.params.mousewheel.thresholdTime && (0, eg.h)() - l < e.params.mousewheel.thresholdTime) && (!!(i.delta >= 6 && (0, eg.h)() - l < 60) || (i.direction < 0 ? e.isEnd && !e.params.loop || e.animating || (e.slideNext(), t("scroll", i.raw)) : e.isBeginning && !e.params.loop || e.animating || (e.slidePrev(), t("scroll", i.raw)), l = new n.Date().getTime(), !1)) } function m(i) { var a; let n, l, d, c, m = i; if (!e.enabled || i.target.closest(`.${e.params.mousewheel.noMousewheelClass}`)) return; let g = e.params.mousewheel; e.params.cssMode && m.preventDefault(); let u = e.el; "container" !== e.params.mousewheel.eventsTarget && (u = document.querySelector(e.params.mousewheel.eventsTarget)); let h = u && u.contains(m.target); if (!e.mouseEntered && !h && !g.releaseOnEdges) return !0; m.originalEvent && (m = m.originalEvent); let f = 0, v = e.rtlTranslate ? -1 : 1, b = (n = 0, l = 0, d = 0, c = 0, "detail" in (a = m) && (l = a.detail), "wheelDelta" in a && (l = -a.wheelDelta / 120), "wheelDeltaY" in a && (l = -a.wheelDeltaY / 120), "wheelDeltaX" in a && (n = -a.wheelDeltaX / 120), "axis" in a && a.axis === a.HORIZONTAL_AXIS && (n = l, l = 0), d = 10 * n, c = 10 * l, "deltaY" in a && (c = a.deltaY), "deltaX" in a && (d = a.deltaX), a.shiftKey && !d && (d = c, c = 0), (d || c) && a.deltaMode && (1 === a.deltaMode ? (d *= 40, c *= 40) : (d *= 800, c *= 800)), d && !n && (n = d < 1 ? -1 : 1), c && !l && (l = c < 1 ? -1 : 1), { spinX: n, spinY: l, pixelX: d, pixelY: c }); if (g.forceToAxis) if (e.isHorizontal()) if (!(Math.abs(b.pixelX) > Math.abs(b.pixelY))) return !0; else f = -b.pixelX * v; else { if (!(Math.abs(b.pixelY) > Math.abs(b.pixelX))) return !0; f = -b.pixelY } else f = Math.abs(b.pixelX) > Math.abs(b.pixelY) ? -b.pixelX * v : -b.pixelY; if (0 === f) return !0; g.invert && (f = -f); let y = e.getTranslate() + f * g.sensitivity; if (y >= e.minTranslate() && (y = e.minTranslate()), y <= e.maxTranslate() && (y = e.maxTranslate()), (e.params.loop || y !== e.minTranslate() && y !== e.maxTranslate()) && e.params.nested && m.stopPropagation(), e.params.freeMode && e.params.freeMode.enabled) { let i = { time: (0, eg.h)(), delta: Math.abs(f), direction: Math.sign(f) }, a = o && i.time < o.time + 500 && i.delta <= o.delta && i.direction === o.direction; if (!a) { o = void 0; let n = e.getTranslate() + f * g.sensitivity, l = e.isBeginning, d = e.isEnd; if (n >= e.minTranslate() && (n = e.minTranslate()), n <= e.maxTranslate() && (n = e.maxTranslate()), e.setTransition(0), e.setTranslate(n), e.updateProgress(), e.updateActiveIndex(), e.updateSlidesClasses(), (!l && e.isBeginning || !d && e.isEnd) && e.updateSlidesClasses(), e.params.loop && e.loopFix({ direction: i.direction < 0 ? "next" : "prev", byMousewheel: !0 }), e.params.freeMode.sticky) { clearTimeout(r), r = void 0, s.length >= 15 && s.shift(); let a = s.length ? s[s.length - 1] : void 0, t = s[0]; if (s.push(i), a && (i.delta > a.delta || i.direction !== a.direction)) s.splice(0); else if (s.length >= 15 && i.time - t.time < 500 && t.delta - i.delta >= 1 && i.delta <= 6) { let a = f > 0 ? .8 : .2; o = i, s.splice(0), r = (0, eg.n)(() => { !e.destroyed && e.params && e.slideToClosest(e.params.speed, !0, void 0, a) }, 0) } r || (r = (0, eg.n)(() => { e.destroyed || !e.params || (o = i, s.splice(0), e.slideToClosest(e.params.speed, !0, void 0, .5)) }, 500)) } if (a || t("scroll", m), e.params.autoplay && e.params.autoplay.disableOnInteraction && e.autoplay.stop(), g.releaseOnEdges && (n === e.minTranslate() || n === e.maxTranslate())) return !0 } } else { let a = { time: (0, eg.h)(), delta: Math.abs(f), direction: Math.sign(f), raw: i }; s.length >= 2 && s.shift(); let t = s.length ? s[s.length - 1] : void 0; if (s.push(a), t ? (a.direction !== t.direction || a.delta > t.delta || a.time > t.time + 150) && p(a) : p(a), function (i) { let a = e.params.mousewheel; if (i.direction < 0) { if (e.isEnd && !e.params.loop && a.releaseOnEdges) return !0 } else if (e.isBeginning && !e.params.loop && a.releaseOnEdges) return !0; return !1 }(a)) return !0 } return m.preventDefault ? m.preventDefault() : m.returnValue = !1, !1 } function g(i) { let a = e.el; "container" !== e.params.mousewheel.eventsTarget && (a = document.querySelector(e.params.mousewheel.eventsTarget)), a[i]("mouseenter", d), a[i]("mouseleave", c), a[i]("wheel", m) } function u() { return e.params.cssMode ? (e.wrapperEl.removeEventListener("wheel", m), !0) : !e.mousewheel.enabled && (g("addEventListener"), e.mousewheel.enabled = !0, !0) } function h() { return e.params.cssMode ? (e.wrapperEl.addEventListener(event, m), !0) : !!e.mousewheel.enabled && (g("removeEventListener"), e.mousewheel.enabled = !1, !0) } a("init", () => { !e.params.mousewheel.enabled && e.params.cssMode && h(), e.params.mousewheel.enabled && u() }), a("destroy", () => { e.params.cssMode && u(), e.mousewheel.enabled && h() }), Object.assign(e.mousewheel, { enable: u, disable: h }) } var ev = e.i(603783), eb = e.i(57641), ey = e.i(193987), ex = e.i(120672); function ew({ swiper: e, extendParams: i, on: a }) { i({ creativeEffect: { limitProgress: 1, shadowPerProgress: !1, progressMultiplier: 1, perspective: !0, prev: { translate: [0, 0, 0], rotate: [0, 0, 0], opacity: 1, scale: 1 }, next: { translate: [0, 0, 0], rotate: [0, 0, 0], opacity: 1, scale: 1 } } }); let t = e => "string" == typeof e ? e : `${e}px`; (0, eb.e)({ effect: "creative", swiper: e, on: a, setTranslate: () => { let { slides: i, wrapperEl: a, slidesSizesGrid: r } = e, o = e.params.creativeEffect, { progressMultiplier: n } = o, l = e.params.centeredSlides, s = (0, eg.a)(e); if (l) { let i = r[0] / 2 - e.params.slidesOffsetBefore || 0; a.style.transform = `translateX(calc(50% - ${i}px))` } for (let a = 0; a < i.length; a += 1) { let r = i[a], d = r.progress, c = Math.min(Math.max(r.progress, -o.limitProgress), o.limitProgress), p = c; l || (p = Math.min(Math.max(r.originalProgress, -o.limitProgress), o.limitProgress)); let m = r.swiperSlideOffset, g = [e.params.cssMode ? -m - e.translate : -m, 0, 0], u = [0, 0, 0], h = !1; e.isHorizontal() || (g[1] = g[0], g[0] = 0); let f = { translate: [0, 0, 0], rotate: [0, 0, 0], scale: 1, opacity: 1 }; c < 0 ? (f = o.next, h = !0) : c > 0 && (f = o.prev, h = !0), g.forEach((e, i) => { g[i] = `calc(${e}px + (${t(f.translate[i])} * ${Math.abs(c * n)}))` }), u.forEach((e, i) => { let a = f.rotate[i] * Math.abs(c * n); u[i] = a }), r.style.zIndex = -Math.abs(Math.round(d)) + i.length; let v = g.join(", "), b = `rotateX(${s(u[0])}deg) rotateY(${s(u[1])}deg) rotateZ(${s(u[2])}deg)`, y = p < 0 ? `scale(${1 + (1 - f.scale) * p * n})` : `scale(${1 - (1 - f.scale) * p * n})`, x = p < 0 ? 1 + (1 - f.opacity) * p * n : 1 - (1 - f.opacity) * p * n, w = `translate3d(${v}) ${b} ${y}`; if (h && f.shadow || !h) { let e = r.querySelector(".swiper-slide-shadow"); if (!e && f.shadow && (e = function (e, i) { let a = `swiper-slide-shadow${e ? ` swiper-slide-shadow-${e}` : ""}`, t = (0, eg.g)(i), r = t.querySelector(`.${a.split(" ").join(".")}`); return r || (r = (0, eg.c)("div", a.split(" ")), t.append(r)), r }("creative", r)), e) { let i = o.shadowPerProgress ? c * (1 / o.limitProgress) : c; e.style.opacity = Math.min(Math.max(Math.abs(i), 0), 1) } } let _ = (0, ey.e)(o, r); _.style.transform = w, _.style.opacity = x, f.origin && (_.style.transformOrigin = f.origin) } }, setTransition: i => { let a = e.slides.map(e => (0, eg.g)(e)); a.forEach(e => { e.style.transitionDuration = `${i}ms`, e.querySelectorAll(".swiper-slide-shadow").forEach(e => { e.style.transitionDuration = `${i}ms` }) }), (0, ex.e)({ swiper: e, duration: i, transformElements: a, allSlides: !0 }) }, perspective: () => e.params.creativeEffect.perspective, overwriteParams: () => ({ watchSlidesProgress: !0, virtualTranslate: !e.params.cssMode }) }) } let e_ = t.m`
  mask-image: linear-gradient(to top, black 0% 50%, transparent);
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
`, ej = t.U.section.withConfig({ displayName: "hero.styled__HeroSwiperContainer", componentId: "sc-b48ab127-0" })`
  background-color: ${({ $backgroundColor: e }) => e ?? "var(--fill-brand)"};
  --offset: var(--spacing-48);
  height: min(calc(100vh - 56px), 900px);

  margin-top: 0px;

  @media ${c.j} {
    margin-top: var(--spacing-8);
  }

  .pause-play-white {
    path {
      stroke: var(--fill-primary);
      color: var(--fill-primary);
      fill: var(--fill-primary);
    }
    margin-right: 6px;
    margin-left: 6px;
  }

  .swiper {
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 0 0 var(--radius-xl) var(--radius-xl);
  }

  .swiper-slide {
    width: 100%;
    height: 100% !important;
  }

  .swiper-pagination-bullet {
    --swiper-pagination-bullet-inactive-color: var(--fill-primary);
    transition: all 0.25s ease-in-out;
  }

  .swiper-pagination-bullet-active {
    background-color: #fff;
    border-radius: 99em;
    height: 16px;
  }

  .swiper-vertical > .swiper-pagination-bullets,
  .swiper-pagination-vertical.swiper-pagination-bullets {
    bottom: 0;
    right: 50%;
    top: auto;
  }

  &:has(.swiper-pagination) .content {
    @media ${c.b} {
      padding-block-end: var(--spacing-40);
    }
  }
`, ek = t.U.div.withConfig({ displayName: "hero.styled__SlideContent", componentId: "sc-b48ab127-1" })`
  display: flex;
  height: 100%;
  justify-content: center;
  align-items: center;
  position: relative;
  padding-inline: var(--spacing-16);
  padding-block-start: var(--offset, var(--spacing-16));
  padding-block-end: calc(var(--offset) + var(--spacing-32));
  width: 100%;

  @media ${c.t} {
    padding-block-end: calc(var(--offset) + var(--spacing-40));
  }

  @media ${c.o} {
    // needs to change
    padding-inline: var(--spacing-56);
    padding-bottom: 0px;
  }

  ${({ position: e }) => "center" === e && `
      @media ${c.b} {
        align-items: flex-end;
      }
    `}

  &:before {
    content: '';
    ${({ $hideFilter: e }) => !e && `
      background: linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.2) 0%,
        rgba(0, 0, 0, 0.2) 100%
      );
    `}
    inset: 0;
    position: absolute;
    height: 100%;
    width: 100%;
    z-index: 2;
  }

  &:after {
    @media ${c.j} {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 30%;
      z-index: 2;
      ${({ $hideFilter: e }) => e ? "" : e_}
      ${({ $hideFilter: e }) => !e && `
        background: rgba(0, 0, 0, 0.06);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
      `}
    }
  }

  ${({ alignment: e }) => "left" == e && `
      justify-content: start;
    `}

  ${({ position: e }) => "top" == e && `
      align-items: start;
    `}

  ${({ position: e }) => "bottom" == e && `
      align-items: end;
    `}

  ${({ $desktopVerticalCenter: e }) => !e && `
      @media ${c.o} {
        padding-block-end: var(--spacing-16);
      }
    `}

  ${({ $mobilePosition: e }) => e && `
      @media ${c.b} {
        align-items: ${"top" === e ? "flex-start" : "bottom" === e ? "flex-end" : "center"};
      }
    `}
`, eC = t.U.div.withConfig({ displayName: "hero.styled__SlideText", componentId: "sc-b48ab127-2" })`
  ${({ alignment: e }) => "center" == e && `
        text-align: center;
        margin-inline: auto;
  `}
  color: #fff;
  position: relative;
  max-width: 750px;
  z-index: 5;
`, e$ = t.U.div.withConfig({ displayName: "hero.styled__SlideTextContainer", componentId: "sc-b48ab127-3" })`
  @media (${c.i}) {
    width: 100%;
    margin-left: auto;
    margin-right: auto;
    max-width: 1440px;
    ${({ position: e, $desktopVerticalCenter: i }) => "center" === e && `
        ${!i ? "margin-top: auto;" : ""}
      `}
  }
  @media (min-width: 1550px) {
    padding-inline: 2em;
  }

  ${({ position: e, $titleVariant: i }) => "top" === e && `
      @media ${c.j} {
        margin-top: ${"catalog" === i ? "102px" : "227px"};
      }
      margin-top: 0px;
    `}

  ${({ position: e }) => "midtop" === e && `
      margin-top: -219px;
    `}

  ${({ $mobilePosition: e }) => "top" === e && `
      @media ${c.j} {
        margin-top: 40px;
      }
    `}

  ${({ $mobilePosition: e }) => e && "top" !== e && `
      @media ${c.j} {
        margin-top: 0;
      }
    `}
`, eI = (0, t.U)(el.f.img).withConfig({ displayName: "hero.styled__SlideImage", componentId: "sc-b48ab127-4" })`
  height: 100%;
  left: 0;
  object-fit: cover;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 1;

  @media ${c.j} {
    ${({ $mobileImageFit: e, $mobileBackgroundColor: i }) => "contain" === e && `
      object-fit: contain;
      object-position: center center;
      background-color: ${i || "transparent"};
    `}
  }

  @media ${c.o} {
    ${({ $desktopImageFit: e, $desktopBackgroundColor: i }) => "contain" === e && `
      object-fit: contain;
      object-position: center center;
      background-color: ${i || "transparent"};
    `}
  }
`, eS = t.U.picture.withConfig({ displayName: "hero.styled__SlidePicture", componentId: "sc-b48ab127-5" })`
  display: contents;
`, eN = (0, t.U)(el.f.div).withConfig({ displayName: "hero.styled__SlideVideo", componentId: "sc-b48ab127-6" })`
  height: 100%;
  left: 0;
  object-fit: cover;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 1;
`, ez = t.U.div.withConfig({ displayName: "hero.styled__HeroHead", componentId: "sc-b48ab127-7" })`
  & > * + * {
    margin-top: var(--spacing-16);
  }

  ${({ alignment: e }) => "center" == e && `
        text-align: center;
        p {
          margin-inline: auto;
        }
  `}
`, eU = (0, t.U)(l.r).withConfig({ displayName: "hero.styled__HeroTitle", componentId: "sc-b48ab127-8" })`
  margin-top: ${({ $desktopMarginTop: e }) => e || "20px"};
  @media ${c.b} {
    margin-top: var(--spacing-16);
    margin-bottom: var(--spacing-16);
    ${({ $titleMobileFontSize: e }) => e && `font-size: ${e};`}
  }

  &[data-pill]:before {
    content: attr(data-pill);
    color: var(--fill-primary);
    font-family: var(--ff);
    font-size: var(--font-size-350);
    font-weight: 500;
    height: 30px;
    text-transform: uppercase;
    border-radius: var(--radius-full);
    border: 1.5px solid currentColor;
    padding-inline: 12px;
    vertical-align: middle;
    display: inline-flex;
    align-items: center;
    margin-right: var(--spacing-8);
    margin-bottom: var(--spacing-8);
  }
`, eM = (0, t.U)(l.Z).withConfig({ displayName: "hero.styled__HeroSubhead", componentId: "sc-b48ab127-9" })`
  max-width: 426px;
`, eP = t.U.div.withConfig({ displayName: "hero.styled__HeroActions", componentId: "sc-b48ab127-10" })`
  align-items: center;
  display: flex;
  justify-content: center;
  gap: var(--spacing-16);
  margin-top: var(--spacing-24);
  @media ${c.o} {
    margin-top: 28px;
  }

  ${({ alignment: e, position: i }) => "center" == e && "bottom" == i && `
        @media ${c.b} {
            flex-direction: column;
        }
  `}

  ${({ alignment: e }) => "left" == e && `
        justify-content: start;
  `}

  ${({ position: e }) => "bottom" == e && `
        @media ${c.b} {
            margin-bottom: var(--spacing-56);
        }
  `}

  ${({ $mobilePosition: e }) => "bottom" === e && `
      @media ${c.b} {
        margin-bottom: var(--spacing-56);
      }
    `}
`, eE = t.U.div.withConfig({ displayName: "hero.styled__HeroPauseButtonContainer", componentId: "sc-b48ab127-11" })`
  position: absolute;
  bottom: var(--spacing-16);
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  justify-content: flex-end;
  max-width: 1440px;
  margin: 0 auto;
  @media ${c.Q} {
    padding-right: var(--spacing-16);
  }
`; t.U.div.withConfig({ displayName: "hero.styled__HeroPauseButton", componentId: "sc-b48ab127-12" })`
  /* No positioning needed - flexbox handles it */
`; var eT = e.i(114307), eB = e.i(964717), eD = e.i(440884); let eL = { animate: { scale: 1, transition: { duration: .8, ease: "easeOut" } } }, eF = { animate: { scale: 1, transition: { duration: .8, ease: "easeOut" } } }, eV = ({ slides: e, imageAnimationControls: t, config: r, label: o, pillAndTitle: n }) => { let l = (0, b.f)(960), [d, p] = (0, a.useState)(""), m = (0, a.useRef)([]), g = (0, a.useRef)([]), [u, h] = (0, a.useState)(!0), f = () => { g.current && (u ? (g.current[0]?.pause(), h(!1), (0, et.f)("Pause video", "Hero")) : (g.current[0]?.play(), h(!0), (0, et.f)("Play video", "Hero"))) }; return (0, a.useEffect)(() => { let e = window.pageYOffset, i = !1, a = () => { let a = window.pageYOffset; if (0 > Math.abs(a - e)) { i = !1; return } p(a > e ? "down" : "up"), e = a > 0 ? a : 0, i = !1 }, t = () => { i || (window.requestAnimationFrame(a), i = !0) }; return window.addEventListener("scroll", t), () => window.removeEventListener("scroll", t) }, []), (0, i.jsx)(ej, { $backgroundColor: r?.backgroundColor, children: (0, i.jsx)(ec.X, { effect: "creative", creativeEffect: { prev: { translate: [0, "-20%", -1] }, next: { translate: [0, "100%", 0] } }, speed: 400, parallax: !0, direction: "vertical", slidesPerView: 1, pagination: { clickable: !0 }, mousewheel: { forceToAxis: !0, sensitivity: 1, releaseOnEdges: !0 }, touchReleaseOnEdges: !0, threshold: 5, modules: [ew, eu, ef, ev.f], children: e.map((e, p) => { let h = l ? e.backgroundMobile : e.backgroundDesktop, v = l ? e.videoMobile : e.videoDesktop, b = v?.playbackId, y = l && e.mobileAlignment ? e.mobileAlignment : e.alignment, x = l && e.mobileTitle ? e.mobileTitle : e.title; return (0, i.jsx)(ec.L, { children: (0, i.jsxs)(ek, { id: `slide-content-${p}`, "data-swiper-parallax": "5%", position: e.position, $mobilePosition: e.mobilePosition, alignment: y, className: "content", $hideFilter: e.hideFilter, $desktopVerticalCenter: e.desktopVerticalCenter, children: [(0, i.jsx)(e$, { id: "slide-text-container", position: e.position, $mobilePosition: e.mobilePosition, $desktopVerticalCenter: e.desktopVerticalCenter, $titleVariant: e.titleVariant, children: (0, i.jsxs)(eC, { "data-swiper-parallax-y": "-168", "data-swiper-parallax-x": "0", "data-swiper-parallax-duration": "700", alignment: y, children: [o && (0, i.jsx)(eT.f, { size: "small", children: o }), n && n, (0, i.jsxs)(ez, { alignment: y, children: [(0, i.jsxs)(eU, { color: e?.textColor === "seedgreen" ? "primary" : "inverse-primary", as: "h2", "data-pill": e?.pill, $titleMobileFontSize: e?.titleMobileFontSize, $desktopMarginTop: e?.desktopMarginTop, children: [x.split("<br />").map((e, t) => (0, i.jsxs)(a.default.Fragment, { children: [e, t < x.split("<br />").length - 1 && (0, i.jsx)("br", {})] }, t)), (0, i.jsx)("br", {})] }), e?.subhead && (0, i.jsx)(eM, { color: e?.textColor === "seedgreen" ? "primary" : "inverse-primary", children: (0, eD.D)(e?.subhead) })] }), (e?.primaryButton || e?.secondaryButton) && (0, i.jsxs)(eP, { alignment: y, position: e.position, $mobilePosition: e.mobilePosition, children: [e?.primaryButton && (0, i.jsx)(s.f, { animated: !0, color: e?.primaryButton?.color || "snowwhite", url: e.primaryButton.url, onClick: () => (0, et.f)(e?.primaryButton?.label, "Hero"), children: (0, eD.D)(e?.primaryButton?.label ?? "", !1, "0.1rem") }), e?.secondaryButton && (0, i.jsx)(ep.f, { color: e?.textColor || "snowwhite", label: e?.secondaryButton?.label, url: e.secondaryButton.url, underline: !0, transform: "lower", hideArrow: e?.secondaryButton?.hideArrow, onClick: () => (0, et.f)(e?.secondaryButton?.label, "Hero"), children: (0, i.jsx)(eD.I, { children: (0, eD.D)(e.secondaryButton.label ?? "", !1, "0.1rem") }) })] })] }) }), v && b ? (0, i.jsx)(eE, { children: (0, i.jsx)("div", { children: (0, i.jsx)(s.f, { color: "frostedglass", size: "small", onClick: f, children: u ? (0, i.jsx)(eB.f, { name: "pause", size: "md", className: "pause-play-white", "aria-label": "Pause" }) : (0, i.jsx)(eB.f, { name: "play", size: "md", className: "pause-play-white", "aria-label": "Play" }) }) }) }) : null, v && b ? (0, i.jsx)(eN, { ref: e => { e && (m.current[p] = e) }, "data-swiper-parallax-y": "-20%", "data-swiper-parallax-x": "0", "data-swiper-parallax-duration": "400", animate: "down" == d || "up" == d ? "animate" : t, variants: "down" == d ? eL : "up" == d ? eF : void 0, initial: { scale: 1.2 }, children: (0, i.jsx)(em.default, { playbackId: b, autoPlay: !0, muted: !0, videoRefs: g, isManuallyControlled: !1, loop: !0, index: 0, lazy: !1, height: "100%", style: { "--controls": "none", "--media-object-fit": "cover", "--media-object-position": "center" } }) }) : (0, i.jsxs)(eS, { children: [(0, i.jsx)("source", { media: c.o, srcSet: e.backgroundDesktop.src }), (0, i.jsx)(eI, { src: e.backgroundMobile.src, alt: h.alt ?? "", ref: e => { e && (m.current[p] = e) }, "data-swiper-parallax-y": "-20%", "data-swiper-parallax-x": "0", "data-swiper-parallax-duration": "400", animate: "down" == d || "up" == d ? "animate" : t, variants: "down" == d ? eL : "up" == d ? eF : void 0, initial: { scale: r?.imageScale || 1 }, $mobileImageFit: e.mobileImageFit, $mobileBackgroundColor: e.mobileBackgroundColor, $desktopImageFit: e.desktopImageFit, $desktopBackgroundColor: e.desktopBackgroundColor })] })] }) }, p) }) }) }) }; var eA = e.i(366998); (0, t.U)(el.f.div).withConfig({ displayName: "Loader__GlassBackground", componentId: "sc-98882353-0" })`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: var(--scrim-glass-dark-08);
  backdrop-filter: ${ed.W};
  -webkit-backdrop-filter: ${ed.W};
  z-index: 9998;
`, (0, t.U)(el.f.div).withConfig({ displayName: "Loader__LoaderWrapper", componentId: "sc-98882353-1" })`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: var(--fill-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
`; let eR = t.U.div.withConfig({ displayName: "Loader__ContentWrapper", componentId: "sc-98882353-2" })`
  background: ${e => e.$contentWrapperBackground || "var(--fill-primary)"};
  width: 100%;
`; (0, t.U)(el.f.h1).withConfig({ displayName: "Loader__WordContainer", componentId: "sc-98882353-3" })`
  font-family: ${eA.f.sans};
  font-weight: 350;
  letter-spacing: -0.025em;
  line-height: 1.1;
  display: flex;
  user-select: none;
  text-align: center;
  color: var(--fill-primary);
  font-size: clamp(3rem, 8vw, 8rem);
  filter: url(#threshold) blur(0.6px);
`, t.U.span.withConfig({ displayName: "Loader__MorphElement", componentId: "sc-98882353-4" })`
  color: inherit;
  display: inline-block;
  font-size: inherit;
  transition: none;
`, t.U.span.withConfig({ displayName: "Loader__Circle", componentId: "sc-98882353-5" })`
  font-size: inherit;
  width: 1ex;
  height: 1ex;
  background-color: #ffffff;
  border-radius: 50%;
  display: inline-block;
`, t.U.svg.withConfig({ displayName: "Loader__SVGFilter", componentId: "sc-98882353-6" })`
  position: absolute;
  width: 0;
  height: 0;
`; let eq = ({ isVisible: e = !0, slides: t = [], label: r, config: o, id: n, pillAndTitle: l }) => { let s = (0, a.useRef)(void 0), d = (0, a.useRef)([]), [c, p] = (0, a.useState)([]), [m, g] = (0, a.useState)([]), [u, h] = (0, a.useState)(!1), [f, v] = (0, a.useState)(!1), b = (0, a.useRef)([]), y = (0, a.useRef)(!1), x = (0, es.f)(), w = (0, es.f)(), _ = (0, es.f)(), j = (0, es.f)(); return ((0, a.useEffect)(() => (document.body.classList.remove("has-loader"), () => { document.body.classList.remove("has-loader") }), [!0]), (0, a.useEffect)(() => { }, ["Seed"]), (0, a.useEffect)(() => { if (!e || 0 === c.length) return; let i = new Date, a = 0, t = .15, r = !1; return b.current = Array(c.length).fill(!1), y.current = !1, d.current.forEach((e, i) => { e && (e.style.opacity = "0%", e.style.filter = "blur(100px)", "letter" === c[i].type && (e.textContent = c[i].content)) }), !function e() { if (y.current) return; s.current = requestAnimationFrame(e); let o = new Date, n = (o.getTime() - i.getTime()) / 1e3; if (i = o, (t -= n) <= 0) { var l; let e; r || (r = !0), a -= t, t = 0, (e = a / 2.5) > 2 && (t = .15, e = 2), l = e, d.current.forEach((e, i) => { if (!e) return; let a = Math.max(0, Math.min(1, (2.5 * l - 35 * m.indexOf(i) / 1e3) / 2.5)); if (a > 0) if (a >= 1) e.style.filter = "", e.style.opacity = "100%", b.current[i] || (b.current[i] = !0, b.current.every(e => e) && !y.current && (y.current = !0, s.current && cancelAnimationFrame(s.current), h(!0))); else { let i = Math.min(8 / a - 8, 100), t = 100 * Math.pow(a, .4); e.style.filter = `blur(${Math.max(0, i)}px)`, e.style.opacity = `${Math.max(0, t)}%` } else e.style.filter = "blur(100px)", e.style.opacity = "0%" }) } else y.current || (d.current.forEach((e, i) => { e && (e.style.filter = "blur(100px)", e.style.opacity = "0%", "letter" === c[i].type && (e.textContent = c[i].content)) }), a = 0) }(), () => { s.current && cancelAnimationFrame(s.current) } }, [c, m, e]), (0, a.useEffect)(() => { u && (d.current.forEach(e => { e && (e.style.opacity = "", e.style.filter = "") }), w.start({ opacity: 0, scale: .5, transition: { duration: .3, ease: "easeInOut" } }).then(() => x.start({ opacity: 0, transition: { duration: .5, ease: "easeInOut" } })).then(() => (_.start({ opacity: 0, transition: { duration: .3, ease: "easeInOut" } }), j.start({ scale: 1.1, transition: { duration: .8, ease: "easeOut" } }))).then(() => { v(!0) }).then(() => { document.body.classList.remove("has-loader") })) }, [u, x, w, _, j]), e) ? (0, i.jsxs)("div", { id: n, children: [!1, (0, i.jsx)(eR, { $contentWrapperBackground: o?.contentWrapperBackground, children: (0, i.jsx)(eV, { slides: t, imageAnimationControls: j, config: o, label: r, pillAndTitle: l }) })] }) : null }; var eO = e.i(58521), eY = e.i(689860); let eW = ({ color: e = "#1C3A13" }) => (0, i.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", fill: "none", children: (0, i.jsx)("path", { stroke: e, strokeWidth: "1.5", d: "M12 3.99999V8m0-4.00001H8m4 0L8 8m3 2v2H4V5h2" }) }), eX = ({ color: e = "#1C3A13" }) => (0, i.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", fill: "none", children: (0, i.jsx)("path", { fill: e, d: "M12.4231 8 5.5 12.5v-9L12.4231 8Z" }) }), eH = ({ color: e = "#1C3A13" }) => (0, i.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", fill: "none", children: (0, i.jsx)("path", { stroke: e, strokeWidth: "1.5", d: "M6 3v10M10 3v10" }) }), eG = (0, t.U)(s.f).withConfig({ displayName: "scroller.styled__ScrollerButton", componentId: "sc-8dc22021-0" })`
  background-color: rgba(0, 0, 0, 0.3);
  position: absolute;
  top: var(--spacing-16);
  right: var(--spacing-16);
  z-index: 3;
`, eZ = t.U.div.withConfig({ displayName: "scroller.styled__Frame", componentId: "sc-8dc22021-1" })`
  aspect-ratio: var(--ratio);
  align-items: center;
  display: flex;
  overflow: hidden;
  position: relative;
  transition: width 0.6s cubic-bezier(0.75, 0, 0.25, 1);
  transition-delay: 0.4s;
  will-change: width;
  width: var(--width);

  ${({ type: e }) => "double" === e && `
          flex-shrink: 0;
          border-radius: var(--radius-md);
      `}

  ${({ shape: e }) => "round" === e && `
          border-radius: 100%;
          grid-row:span 2;
      `}
    ${({ shape: e }) => "vertical" === e && `
          grid-row:span 2;
      `}
    ${({ shape: e }) => "horizontal-pill" === e && `
          border-radius: var(--radius-full);
          grid-row:span 1;
      `}
    ${({ shape: e }) => "horizontal" === e && `
          grid-row:span 1;
      `}
    ${({ shape: e }) => ("vertical" === e || "horizontal" === e) && `
          border-radius: var(--radius-md);
      `}

    & > picture,
    & img,
    & > mux-player {
    block-size: 100%;
    inline-size: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.75, 0, 0.25, 1);
    will-change: transform;
  }

  @media (hover: hover) {
    &:has(mux-player):hover,
    &:is(a):hover {
      cursor: pointer;
      width: calc(var(--width) * 1.2);

      > picture,
      > img,
      > mux-player {
        transform: scale(1.05);
      }
    }
  }
`, eJ = (0, t.U)(el.f.div).withConfig({ displayName: "scroller.styled__ScrollerWrapper", componentId: "sc-8dc22021-2" })`
  position: relative;
  display: flex;
  white-space: nowrap;
  gap: var(--spacing-16);

  ${({ type: e }) => "double" === e && `
        &:nth-child(1) {
          align-items: end;
        }
        &:nth-child(2) {
          align-items: start;
        }
    `}

  ${({ type: e }) => "simple" === e && `
          display: inline-grid;
          grid-auto-flow: column;
          grid-template-rows: 1fr 1fr;
          gap: var(--spacing-16);
          align-items: center;
      `}
`, eK = ({ items: e, type: t }) => { let [r, o] = (0, a.useState)({}), n = (0, a.useRef)([]), { ref: l, inView: s } = (0, ea.E)({ rootMargin: "100%", triggerOnce: !0 }), [d, c] = (0, a.useState)(""); (0, a.useEffect)(() => { c("9 / 16") }, []); let p = e.map(e => { switch (e?.shape) { case "horizontal": case "horizontal-pill": return "14/9"; case "round": return "1/1"; default: return "9/14" } }), m = e.map(e => { switch (e?.ratio) { case "14:9": return "270"; case "1:1": return "260"; default: return "238" } }), g = e.map(e => { switch (e?.shape) { case "round": return "430"; case "vertical": return "276"; default: return "322" } }), u = e => { let i = n.current[e]; i && (i.paused ? (i.play(), o(i => ({ ...i, [e]: !0 })), (0, et.f)(`Play video ${e}`, "UGC Scroller")) : (i.pause(), o(i => ({ ...i, [e]: !1 })), (0, et.f)(`Pause video ${e}`, "UGC Scroller"))) }; return (0, i.jsx)(eJ, { ref: l, type: t, children: e.map((e, a) => { let o = e?.ratio ? e?.ratio.replace(":", "/") : p[a], l = "simple" == t ? g[a] : m[a], c = r[a] || !1; return (0, i.jsxs)(eZ, { as: e.url ? "a" : "div", href: e.url, target: "_blank", style: { "--ratio": o, "--width": `${l}px` }, shape: e?.shape, type: t, onClick: () => { e.url && (0, et.f)(`Click link to ${e.url}`, "UGC Scroller") }, children: [e.url && (0, i.jsx)(eG, { forwardedAs: "div", children: (0, i.jsx)(eW, { color: "#fcfcf7" }) }), e.video && !e.videoLoop && (0, i.jsx)(eG, { "aria-label": "Play or pause video", onClick: () => u(a), children: c ? (0, i.jsx)(eH, { color: "#fcfcf7" }) : (0, i.jsx)(eX, { color: "#fcfcf7" }) }), e?.video && s && (0, i.jsx)("div", { onClick: () => u(a), style: { position: "relative", width: "100%", height: "100%" }, children: e.video.src ? (0, i.jsx)("video", { ref: e => { n.current[a] = e }, src: e.video.src, playsInline: !0, loop: !0, muted: !0, autoPlay: !0, style: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "var(--radius-md)", display: "block" } }) : (0, i.jsx)(em.default, { playbackId: e.video.playbackId, wrapperPosition: "relative", videoRefs: n, onClick: () => u(a), index: a, isManuallyControlled: !0, lazy: !1, thumbnailTime: 0, posterWidth: 3 * Number(l), preload: "metadata", style: { "--controls": "none", ...d ? { aspectRatio: d } : {} } }) }), e.quote && (0, i.jsx)("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: "18px", background: "#F2F0EA", boxSizing: "border-box", overflow: "hidden" }, children: (0, i.jsx)("p", { style: { margin: 0, width: "100%", maxWidth: "100%", fontSize: "12.5px", lineHeight: 1.4, color: "#2E4038", textAlign: "center", fontWeight: 400, overflowWrap: "break-word", whiteSpace: "normal", wordBreak: "normal" }, children: e.quote }) }), e.cover && (0, i.jsx)("img", { src: e.cover.src, width: e.cover.width, height: e.cover.height, alt: e.cover.alt, style: { width: "100%", height: "100%", objectFit: "cover" } }, a)] }, a) }) }) }; (0, t.U)(s.f).withConfig({ displayName: "marquee.styled__ScrollerButton", componentId: "sc-831d506d-0" })`
  background-color: rgba(0, 0, 0, 0.3);
  position: absolute;
  top: var(--spacing-16);
  right: var(--spacing-16);
  z-index: 3;
`, t.U.div.withConfig({ displayName: "marquee.styled__Frame", componentId: "sc-831d506d-1" })`
  aspect-ratio: var(--ratio);
  align-items: center;
  display: flex;
  overflow: hidden;
  position: relative;
  transition: width 0.6s cubic-bezier(0.75, 0, 0.25, 1);
  transition-delay: 0.4s;
  will-change: width;
  width: var(--width);

  ${({ type: e }) => "double" === e && `
          flex-shrink: 0;
          border-radius: var(--radius-md);
      `}

  ${({ shape: e }) => "round" === e && `
          border-radius: 100%;
          grid-row:span 2;
      `}
    ${({ shape: e }) => "vertical" === e && `
          grid-row:span 2;
      `}
    ${({ shape: e }) => "horizontal-pill" === e && `
          border-radius: var(--radius-full);
          grid-row:span 1;
      `}
    ${({ shape: e }) => "horizontal" === e && `
          grid-row:span 1;
      `}
    ${({ shape: e }) => ("vertical" === e || "horizontal" === e) && `
          border-radius: var(--radius-md);
      `}

    & > picture,
    & img,
    & > video {
    block-size: 100%;
    inline-size: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.75, 0, 0.25, 1);
    will-change: transform;
  }

  @media (hover: hover) {
    &:has(video):hover,
    &:is(a):hover {
      cursor: pointer;
      width: calc(var(--width) * 1.2);

      > picture,
      > img,
      > video {
        transform: scale(1.05);
      }
    }
  }
`, t.U.div.withConfig({ displayName: "marquee.styled__ItemWrap", componentId: "sc-831d506d-2" })`
  display: flex;
  gap: var(--spacing-16);
`, t.U.div.withConfig({ displayName: "marquee.styled__ScrollerWrapper", componentId: "sc-831d506d-3" })`
  display: flex;
  gap: var(--spacing-16);
  overflow: hidden;
  white-space: nowrap;
  flex-wrap: nowrap;

  ${({ type: e }) => "double" === e && `
        &:nth-child(1) > :nth-child(1) > * {
          align-items: end;
        }
        &:nth-child(2) > :nth-child(1) > * {
          align-items: start;
        }
    `}
`, t.U.div.withConfig({ displayName: "marquee.styled__MarqueeWrapper", componentId: "sc-831d506d-4" })`
  ${({ pos: e, speed: i }) => {
        let a = t.q`
    from {
      transform: translateX(${e.from}); 
    }
    to { 
      transform: translateX(${e.to}); 
    }
  `; return t.m`
    animation: ${a} ${i}s linear infinite;
  `}};
  display: flex;
  gap: var(--spacing-16);

  &:hover {
    animation-play-state: paused;
  }
`; let eQ = t.U.section.withConfig({ displayName: "ugc.styled__Wrapper", componentId: "sc-dacb5bb6-0" })`
  background: var(--fill-primary);
  padding: var(--spacing-16);
  overflow: scroll;
  width: 100vw;
  & > * + * {
    margin-top: var(--spacing-16);
  }

  /* Safari and Webkit browsers */
  &::-webkit-scrollbar {
    width: 8px;
    height: 8px;
    -webkit-appearance: none;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 4px;
    transition: all 0.2s ease;
    -webkit-transition: all 0.2s ease;
  }

  /* Firefox */
  scrollbar-width: none;
  scrollbar-color: transparent transparent;

  &:has(.marquee) {
    padding-inline: 0;
  }

  @media ${c.t} {
    padding: var(--spacing-24);

    &:has(.marquee) {
      padding-inline: 0;
    }
  }

  @media ${c.o} {
    padding: var(--spacing-32);

    &:has(.marquee) {
      padding-inline: 0;
    }
  }
`, e0 = ({ type: e, items: t, headline: r }) => { let o = (0, b.f)(960), n = (0, a.useRef)(null), { scrollYProgress: l } = (0, eO.f)({ target: n, offset: ["start end", "end start"] }), s = 0, d = [], c = []; "double" === e && (s = Math.ceil(t.length / 2), d = t.slice(0, s), c = t.slice(s)); let p = (0, eY.f)(n), m = (0, a.useRef)(0), g = (0, a.useRef)(void 0); return (0, a.useEffect)(() => { let e = () => { g.current && cancelAnimationFrame(g.current), g.current = requestAnimationFrame(() => { if (!p || !n.current) return; let e = window.scrollY, i = e - m.current; n.current.scrollLeft += .5 * i, m.current = e }) }; return m.current = window.scrollY, window.addEventListener("scroll", e, { passive: !0 }), () => { window.removeEventListener("scroll", e), g.current && cancelAnimationFrame(g.current) } }, [p]), (0, a.useEffect)(() => { o && n.current && (n.current.scrollLeft = 250) }, [o]), "simple" === e ? (0, i.jsxs)(i.Fragment, { children: [r && r, (0, i.jsx)(eQ, { ref: n, children: (0, i.jsx)(eK, { items: t, direction: "left", left: o ? "-100%" : "-10%", progress: l, type: "simple" }) })] }) : (0, i.jsxs)(i.Fragment, { children: [r && r, (0, i.jsxs)(eQ, { ref: n, children: [(0, i.jsx)(eK, { items: d, direction: "right", left: o ? "-100%" : "-10%", progress: l, type: "double" }), (0, i.jsx)(eK, { items: c, direction: "left", left: o ? "-100%" : "-10%", progress: l, type: "double" })] })] }) }; var e1 = e.i(417532); let e2 = t.U.section.withConfig({ displayName: "via-cap.styled__ViaCapSection", componentId: "sc-d417921c-0" })`
  position: relative;
  padding-inline: var(--spacing-16);
  padding-block: var(--spacing-64);
  background-size: cover;
  overflow-x: hidden;

  @media ${c.t} {
    padding-inline: var(--spacing-24);
    padding-block: var(--spacing-72);
  }

  @media ${c.o} {
    padding-inline: var(--spacing-32);
    padding-block: var(--spacing-80);
  }
`, e3 = t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapBackgroundVideo", componentId: "sc-d417921c-1" })`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;

  mux-player {
    width: 100%;
    height: 100%;
    --controls: none;
    --media-object-fit: cover;
    --dialog: none;
  }
`, e6 = t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapVideoControl", componentId: "sc-d417921c-2" })`
  position: absolute;
  right: var(--spacing-16);
  bottom: var(--spacing-16);
  z-index: 1;

  @media ${c.t} {
    right: var(--spacing-24);
  }

  @media ${c.o} {
    right: var(--spacing-32);
    bottom: var(--spacing-24);
  }

  /* The glass variant's focus ring matches its fill and disappears over the video. */
  button:focus-visible {
    outline-color: var(--actions-inverse);
  }

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`, e4 = (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapContainer", componentId: "sc-d417921c-3" })`
  border-radius: var(--radius-xl);
  background: rgba(87, 94, 85, 0.35);
  backdrop-filter: ${ed.Y};
  -webkit-backdrop-filter: ${ed.Y};
  padding: var(--spacing-16);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  align-items: center;
  margin-left: auto;
  margin-right: auto;
  max-width: 1440px;
  width: 100%;
  overflow: hidden;
  position: relative;

  @media ${c.t} {
    gap: var(--spacing-24);
  }

  @media ${c.j} {
    flex-direction: column;
    padding: var(--spacing-16);
  }

  /* Desktop: switch to row layout */
  @media ${c.o} {
    flex-direction: row;
    align-items: flex-start;
    padding: var(--spacing-80);
    gap: var(--spacing-32);
  }

  ${({ $split: e }) => e && t.m`
      @media ${c.j} {
        padding: var(--spacing-32) var(--spacing-24) var(--spacing-24);
      }
    `}
`, e5 = (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapContent", componentId: "sc-d417921c-4" })`
  & > * + * {
    margin-top: var(--spacing-24);
  }
  margin-bottom: var(--spacing-32);

  @media ${c.t} {
    margin-bottom: var(--spacing-40);
  }

  @media ${c.o} {
    flex: 0 1 45%;
    min-width: 0;
    margin-bottom: 0;
  }

  ${({ $split: e }) => e && t.m`
      @media ${c.o} {
        align-self: stretch;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
      }
    `}
`, e8 = t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapBottomNote", componentId: "sc-d417921c-5" })`
  & > * + * {
    margin-top: var(--spacing-24);
  }

  max-width: 100%;

  @media ${c.j} {
    & > * + * {
      margin-top: var(--spacing-16);
    }
  }

  @media ${c.o} {
    margin-top: 57px;
  }
`, e9 = (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapNote", componentId: "sc-d417921c-6" })`
  padding: var(--spacing-16);
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.25);
  display: flex;
  align-items: center;
  gap: var(--spacing-24);
  max-width: 380px;

  @media ${c.t} {
    padding: var(--spacing-24);
  }

  @media ${c.o} {
    padding: var(--spacing-32);
  }

  ${({ $pinToBottom: e }) => e && t.m`
      @media ${c.o} {
        && {
          margin-top: auto;
        }
      }
    `}
`, e7 = (0, t.U)(l.K).withConfig({ displayName: "via-cap.styled__NoteTitle", componentId: "sc-d417921c-7" })`
  --fz: var(--font-size-450);
  color: var(--fill-primary);
  width: 190px;
`, ie = t.U.span.withConfig({ displayName: "via-cap.styled__NotePill", componentId: "sc-d417921c-8" })`
  color: var(--fill-primary);
  font-family: var(--ff);
  font-size: var(--font-size-300);
  font-weight: 500;
  height: 24px;
  text-transform: uppercase;
  border-radius: var(--radius-full);
  border: 1.5px solid currentColor;
  padding-inline: var(--spacing-8);
  vertical-align: middle;
  display: inline-flex;
  align-items: center;
  margin-right: var(--spacing-8);
  margin-bottom: var(--spacing-4);
`, ii = (0, t.U)(el.f.p).withConfig({ displayName: "via-cap.styled__NotePerf", componentId: "sc-d417921c-9" })`
  display: flex;
  align-items: center;
  justify-content: space-between;

  & > * {
    font-family: ${eA.f.sans};
    font-size: var(--font-size-800);
    font-weight: 300;
    color: var(--fill-primary);
  }

  & span > sup {
    color: var(--fill-primary);
  }
`, ia = (0, t.U)(el.f.span).withConfig({ displayName: "via-cap.styled__NotePerfArrow", componentId: "sc-d417921c-10" })`
  font-family: ${eA.f.sans};
  font-size: var(--font-size-800);
  font-weight: 300;
  color: var(--fill-primary);
  display: inline-block;
  font-feature-settings: 'ss03' on;
`, it = t.U.span.withConfig({ displayName: "via-cap.styled__NoteCount", componentId: "sc-d417921c-11" })`
  color: var(--fill-primary);
  font-family: ${eA.f.sans};
  font-size: var(--font-size-800);
  font-weight: 300;
`, ir = (0, t.U)(el.f.span).withConfig({ displayName: "via-cap.styled__TypeLabelLetter", componentId: "sc-d417921c-12" })`
  font-family: ${eA.f.mono};
  font-size: var(--font-size-300);
  font-weight: 300;
  text-transform: uppercase;
  display: inline-block;
  color: var(--fill-primary);
`, io = t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapWrapper", componentId: "sc-d417921c-13" })`
  display: flex;
  align-items: center;
  position: relative;
  min-height: 400px;
  max-width: 100%;
  flex: 0 0 auto;
  width: 60%;
  margin-bottom: 0;
  padding: var(--spacing-32) 0;
  justify-content: space-between;

  @media ${c.t} {
    padding: var(--spacing-40) 0;
  }

  @media ${c.o} {
    padding: 57px 0;
    flex: 0 1 60%;
    min-width: 0;
  }
`, il = t.U.div.withConfig({ displayName: "via-cap.styled__Spacer", componentId: "sc-d417921c-14" })`
  width: ${({ $width: e }) => e || "100px"};
  flex-shrink: 0;
`, is = t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapVideoContainer", componentId: "sc-d417921c-15" })`
  position: absolute;
  z-index: 5;
  display: flex;
  justify-content: center;
  align-items: center;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 484px;
  height: 484px;
  pointer-events: none;
`, id = (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapTextColumn", componentId: "sc-d417921c-16" })`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 0 1 auto;
  position: relative;
  z-index: 100;
  order: ${({ $order: e }) => e};
  max-width: 200px;
  word-wrap: break-word;
  overflow-wrap: break-word;

  ${({ $position: e }) => "left" === e && `
    align-self: flex-start;
  `}

  ${({ $position: e }) => "right" === e && `
    align-self: flex-end;
    align-items: flex-start;
    margin-top: var(--spacing-16);
    padding: 0 var(--spacing-16);
  `}
`, ic = t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapNestedColumn", componentId: "sc-d417921c-17" })`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0;
  flex-shrink: 1;
  margin-top: -30px;
  margin-bottom: 96px;

  ${({ $position: e }) => "left" === e && `
    align-self: flex-start;
    justify-content: flex-start;
  `}

  ${({ $position: e }) => "right" === e && `
    align-self: flex-end;
    justify-content: flex-end;
  `}
`, ip = t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapDottedLine", componentId: "sc-d417921c-18" })`
  border-top: 1px dashed var(--fill-primary);
  opacity: 0.8;
  height: 1px;
  width: 70px;
  align-self: ${({ $alignSelf: e }) => e};

  z-index: 10;
  transform: translateY(-50%);

  ${({ $position: e }) => "left" === e && `
    margin-top: var(--spacing-16);
  `}

  ${({ $position: e }) => "right" === e && `
    margin-bottom: var(--spacing-80);
  `}

  @media ${c.o} {
    margin-bottom: var(--spacing-48);

    ${({ $position: e }) => "left" === e && `
      margin-top: var(--spacing-48);
    `}

    ${({ $position: e }) => "right" === e && `
      transform: translateY(0);
      margin-top: var(--spacing-32);
    `}
  }
`; (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapText", componentId: "sc-d417921c-19" })`
  color: var(--fill-primary);
  font-family: ${eA.f.sans};
  font-size: var(--font-size-300);
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  word-wrap: break-word;
  overflow-wrap: break-word;

  ${e => "right" == e.$position && `
    align-items: flex-end;
    text-align: right;
  `}
`; let im = t.U.h3.withConfig({ displayName: "via-cap.styled__ViaCapSubhead", componentId: "sc-d417921c-20" })`
  color: var(--fill-primary);
  font-size: var(--font-size-300);
  font-weight: 500;
  margin-block-end: 4px;
  text-transform: uppercase;
`; (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapBorder", componentId: "sc-d417921c-21" })`
  border-top: 1px dashed var(--fill-primary);
  opacity: 0.5;
  height: 1px;
  right: -50px;
  position: absolute;
  top: 10%;
  width: 70px;
  transform: scaleX(0);
  transform-origin: right;

  ${({ direction: e }) => "right" == e && `
    transform-origin: left;
    top: 15px;
    left: -65px;
    width: 50px;
  `}

  @media ${c.j} {
    height: 32px;
    width: 1px;
    border-left: 1px dashed var(--fill-primary);
    border-top: none;
    left: 50px;
    top: 110%;
    transform: scaleY(0);
    transform-origin: top;

    ${({ direction: e }) => "right" == e && `
        height: 42px;
        top: -55px;
        left: 75px;
        transform-origin: bottom;
    `}
  }
`; let ig = t.m`
  &:after {
    content: '';
    background: transparent;
    border-radius: 99em 99em 0 0;
    box-shadow:
      0 76px 61px 0 rgba(0, 0, 0, 0.07),
      0 38px 30px 0 rgba(0, 0, 0, 0.05),
      0 23px 18px 0 rgba(0, 0, 0, 0.05),
      0 14px 11px 0 rgba(0, 0, 0, 0.04),
      0 9px 7px 0 rgba(0, 0, 0, 0.04),
      0 6px 5px 0 rgba(0, 0, 0, 0.03),
      0 3px 3px 0 rgba(0, 0, 0, 0.02),
      0 2px 1px 0 rgba(0, 0, 0, 0.02);
    height: 90%;
    inset: 5%;
    position: absolute;
    width: 90%;
  }
`; (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapTop", componentId: "sc-d417921c-22" })`
  position: relative;
  z-index: 5;

  ${ig};

  @media ${c.j} {
    &:after {
      border-radius: 99em 0 0 99em;
    }
  }
`, t.U.div.withConfig({ displayName: "via-cap.styled__ViaCapMiddle", componentId: "sc-d417921c-23" })`
  position: relative;
  z-index: 1;
  ${ig};

  &:after {
    border-radius: 99em;
  }
`, (0, t.U)(el.f.div).withConfig({ displayName: "via-cap.styled__ViaCapBottom", componentId: "sc-d417921c-24" })`
  z-index: 3;
  ${ig};

  &:after {
    border-radius: 0 0 99em 99em;
  }

  @media ${c.j} {
    &:after {
      border-radius: 0 99em 99em 0;
    }
  }
`; let iu = t.U.div.withConfig({ displayName: "via-cap.styled__MobileContainer", componentId: "sc-d417921c-25" })`
  display: flex;
  flex-direction: column-reverse;
  gap: var(--spacing-24);
  width: 100%;
  box-sizing: border-box;

  @media ${c.t} {
    gap: var(--spacing-40);
  }

  @media ${c.o} {
    gap: 57px;
  }
`, ih = t.U.div.withConfig({ displayName: "via-cap.styled__MobileColumn1", componentId: "sc-d417921c-26" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  flex: 1 1 100%;
  max-width: 100%;
  box-sizing: border-box;
  z-index: 10;
  position: relative;
  padding-top: 32px;

  @media ${c.t} {
    gap: var(--spacing-32);
  }

  @media ${c.o} {
    gap: var(--spacing-40);
  }
`, iv = t.U.div.withConfig({ displayName: "via-cap.styled__MobileColumn2", componentId: "sc-d417921c-27" })`
  flex: 1 1 100%;
  max-width: 100%;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-height: 100%;
  z-index: 1;
`, ib = t.U.div.withConfig({ displayName: "via-cap.styled__MobileSolidLine", componentId: "sc-d417921c-28" })`
  height: 2px;
  background: var(--fill-primary);
  width: 100%;
  opacity: 0.8;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 6px;
    height: 6px;
    background: var(--fill-primary);
    border-radius: 50%;
  }
`, iy = t.U.div.withConfig({ displayName: "via-cap.styled__MobileTextBlock", componentId: "sc-d417921c-29" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);

  @media ${c.t} {
    gap: var(--spacing-24);
  }

  @media ${c.o} {
    gap: var(--spacing-32);
  }
`; var ix = e.i(779986); let iw = ({ src: e, fallbackSrc: t, fallbackStillSrc: r, paused: o = !1, alt: n, width: l, height: s, loop: d = !0, muted: c = !0, playsInline: p = !0 }) => { let m = (0, a.useRef)(null), [g, u] = (0, ea.E)(); return (0, a.useEffect)(() => { let e; if (!window.disableAnimations) return o ? void m.current?.pause() : (u && (e = setTimeout(() => { m.current?.play()?.catch(() => void 0) }, 1e3)), () => clearTimeout(e)) }, [u, o]), (0, i.jsx)("img", { src: e, alt: n, "data-testid": "viacap-video", className: "gummy-responsive-img", style: { objectFit: "contain", width: "100%", maxWidth: "280px", height: "auto", maxHeight: "320px", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.4))", display: "block", margin: "0 auto" } }) }, i_ = { initial: { y: "20px" }, animate: { y: "-10px", transition: { duration: .5, delay: .25, when: "beforeChildren", staggerChildren: 1 } } }, ij = { initial: { y: "-20px" }, animate: { y: "10px", transition: { duration: .5, delay: .25 } } }, ik = ({ paused: e, capsule: a = { media: { src: "", fallbackSrc: "", alt: "", width: 69, height: 48, type: "image" }, top: { title: "", body: "" }, center: {}, bottom: { title: "", body: "" } } }) => (0, i.jsx)(i.Fragment, { children: (0, i.jsxs)(io, { children: [(0, i.jsx)(is, { children: (0, i.jsx)(iw, { src: a.media.src, fallbackSrc: a.media.fallbackSrc, fallbackStillSrc: a.media.fallbackStillSrc, paused: e, alt: a.media.alt, width: a.media.width, height: a.media.height }) }), (0, i.jsxs)(ic, { $position: "left", children: [(0, i.jsxs)(id, { $position: "left", variants: i_, initial: "initial", whileInView: "animate", children: [(0, i.jsx)(im, { children: a.top.title }), (0, i.jsx)(l.Q, { color: "inverse-primary", children: a.top.body })] }), (0, i.jsx)(ip, { $position: "left", $alignSelf: "flex-start" })] }), (0, i.jsx)(il, { $width: "100px" }), (0, i.jsxs)(ic, { $position: "right", children: [(0, i.jsx)(ip, { $position: "right", $alignSelf: "center" }), (0, i.jsxs)(id, { $position: "right", variants: ij, initial: "initial", whileInView: "animate", children: [(0, i.jsx)(im, { children: a.bottom.title }), (0, i.jsx)(l.Q, { color: "inverse-primary", children: a.bottom.body })] })] })] }) }), iC = { initial: { scaleX: 0 }, animate: { scaleX: 1, transition: { duration: .8, ease: "easeOut" } } }, i$ = ({ paused: e, capsule: a = { media: { src: "", fallbackSrc: "", alt: "", width: 69, height: 48, type: "image" }, top: { title: "", body: "" }, center: {}, bottom: { title: "", body: "" } } }) => (0, i.jsxs)(iu, { children: [(0, i.jsxs)(ih, { children: [(0, i.jsx)(ib, { as: el.f.div, variants: iC, initial: "initial", whileInView: "animate" }), (0, i.jsxs)(iy, { children: [(0, i.jsx)(im, { children: a.top.title }), (0, i.jsx)(l.Q, { color: "inverse-primary", children: a.top.body })] }), (0, i.jsx)(ib, { as: el.f.div, variants: iC, initial: "initial", whileInView: "animate" }), (0, i.jsxs)(iy, { children: [(0, i.jsx)(im, { children: a.bottom.title }), (0, i.jsx)(l.Q, { color: "inverse-primary", children: a.bottom.body })] })] }), (0, i.jsx)(iv, { children: (0, i.jsx)(iw, { src: a.media.src, fallbackSrc: a.media.fallbackSrc, fallbackStillSrc: a.media.fallbackStillSrc, paused: e, alt: a.media.alt, width: 500, height: 375 }) })] }), iI = { initial: { transform: "translateY(30px)", opacity: 0 }, animate: { transform: "translateY(0px)", opacity: 1, transition: { duration: 1 } } }, iS = ({ eyebrow: e, description: t, background: r, backgroundVideo: o, note: n, footnote: s, primaryButton: d, layout: c = "default", capsule: p }) => { let m = "split" === c, g = (0, b.f)(960), [u, h] = (0, ea.E)(), [f, v] = (0, a.useState)(e), [y, x] = (0, a.useState)(0), [w, _] = (0, a.useState)(!1), j = (0, b.f)("(prefers-reduced-motion: reduce)"), k = (0, a.useRef)(null), C = w || j; (0, a.useEffect)(() => { if (h) { let i, a, t; v(e), (() => { let e = 5, i = n.performance; if (parseFloat(e.toFixed(2)) === i) return; let a = setInterval(() => { x(parseFloat((e += 1).toFixed(2))), parseFloat(e.toFixed(2)) === i && clearInterval(a) }, 100) })() } }, [h]); let $ = g ? o?.mobile : o?.desktop, I = $?.playbackId, S = (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(e9, { $pinToBottom: m, children: [(0, i.jsxs)(e7, { children: [(0, i.jsx)(ie, { children: (0, eD.D)(n.pill, !0) }), n.title] }), (0, i.jsxs)(ii, { children: [(0, i.jsx)(ia, { variants: iI, initial: "initial", whileInView: "animate", children: "↑" }), (0, i.jsx)(it, { children: y }), (0, i.jsx)("span", { children: "x" })] })] }), s && (0, i.jsx)(l.Q, { color: "inverse-primary", children: s })] }); return (0, i.jsxs)(e2, { style: { backgroundImage: `url(${r.src})` }, children: [o && (0, i.jsx)(e3, { "aria-hidden": "true", ref: k, children: (0, i.jsx)(em.default, { playbackId: I, poster: r.src, height: "100%", width: "100%", muted: !0, autoPlay: !j, paused: C, loop: !0, playsInline: !0 }) }), (0, i.jsx)(e6, { children: (0, i.jsx)(e1.f, { glass: !0, size: "sm", onClick: () => { if (w) { let e = k.current?.querySelector("mux-player"); e?.play()?.catch(() => void 0) } _(e => !e) }, "aria-label": w ? "Play animations" : "Pause animations", children: (0, i.jsx)(eB.f, { name: w ? "play" : "pause", size: "sm" }) }) }), (0, i.jsxs)(e4, { $split: m, children: [(0, i.jsxs)(e5, { ref: u, $split: m, children: [(0, i.jsxs)(l.L, { color: "inverse-primary", children: ["●", " ", f.split("").map((e, a) => (0, i.jsx)(ir, { style: { opacity: +!!h, transitionDelay: `${.05 * a}s` }, children: e }, a))] }), (0, i.jsx)(l.V, { color: "inverse-primary", children: t }), d && (0, i.jsx)(e1.f, { light: !0, size: { base: "sm", desktop: "md" }, href: d.url, onClick: () => (0, et.f)(d.label, "ViaCap"), children: (0, i.jsx)(eD.I, { children: (0, eD.D)(d.label, !1, "0.1rem") }) }), (!g || m) && S] }), g ? (0, i.jsx)(i$, { capsule: p, paused: C }) : (0, i.jsx)(ik, { capsule: p, paused: C }), g && !m && (0, i.jsx)(e8, { children: S })] })] }) }; var iN = e.i(215349); let iz = '<svg class="swiper-navigation-icon" width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/></svg>'; function iU({ swiper: e, extendParams: i, on: a, emit: t }) { function r(i) { let a; return i && "string" == typeof i && e.isElement && (a = e.el.querySelector(i) || e.hostEl.querySelector(i)) ? a : (i && ("string" == typeof i && (a = [...document.querySelectorAll(i)]), e.params.uniqueNavElements && "string" == typeof i && a && a.length > 1 && 1 === e.el.querySelectorAll(i).length ? a = e.el.querySelector(i) : a && 1 === a.length && (a = a[0])), i && !a) ? i : a } function o(i, a) { let t = e.params.navigation; (i = (0, eg.m)(i)).forEach(i => { i && (i.classList[a ? "add" : "remove"](...t.disabledClass.split(" ")), "BUTTON" === i.tagName && (i.disabled = a), e.params.watchOverflow && e.enabled && i.classList[e.isLocked ? "add" : "remove"](t.lockClass)) }) } function n() { let { nextEl: i, prevEl: a } = e.navigation; if (e.params.loop) { o(a, !1), o(i, !1); return } o(a, e.isBeginning && !e.params.rewind), o(i, e.isEnd && !e.params.rewind) } function l(i) { i.preventDefault(), (!e.isBeginning || e.params.loop || e.params.rewind) && (e.slidePrev(), t("navigationPrev")) } function s(i) { i.preventDefault(), (!e.isEnd || e.params.loop || e.params.rewind) && (e.slideNext(), t("navigationNext")) } function d() { let i = e.params.navigation; if (e.params.navigation = (0, iN.c)(e, e.originalParams.navigation, e.params.navigation, { nextEl: "swiper-button-next", prevEl: "swiper-button-prev" }), !(i.nextEl || i.prevEl)) return; let a = r(i.nextEl), t = r(i.prevEl); Object.assign(e.navigation, { nextEl: a, prevEl: t }), a = (0, eg.m)(a), t = (0, eg.m)(t); let o = (a, t) => { if (a) { if (i.addIcons && a.matches(".swiper-button-next,.swiper-button-prev") && !a.querySelector("svg")) { let e = document.createElement("div"); (0, eg.s)(e, iz), a.appendChild(e.querySelector("svg")), e.remove() } a.addEventListener("click", "next" === t ? s : l) } !e.enabled && a && a.classList.add(...i.lockClass.split(" ")) }; a.forEach(e => o(e, "next")), t.forEach(e => o(e, "prev")) } function c() { let { nextEl: i, prevEl: a } = e.navigation; i = (0, eg.m)(i), a = (0, eg.m)(a); let t = (i, a) => { i.removeEventListener("click", "next" === a ? s : l), i.classList.remove(...e.params.navigation.disabledClass.split(" ")) }; i.forEach(e => t(e, "next")), a.forEach(e => t(e, "prev")) } i({ navigation: { nextEl: null, prevEl: null, addIcons: !0, hideOnClick: !1, disabledClass: "swiper-button-disabled", hiddenClass: "swiper-button-hidden", lockClass: "swiper-button-lock", navigationDisabledClass: "swiper-navigation-disabled" } }), e.navigation = { nextEl: null, prevEl: null, arrowSvg: iz }, a("init", () => { !1 === e.params.navigation.enabled ? p() : (d(), n()) }), a("toEdge fromEdge lock unlock", () => { n() }), a("destroy", () => { c() }), a("enable disable", () => { let { nextEl: i, prevEl: a } = e.navigation; (i = (0, eg.m)(i), a = (0, eg.m)(a), e.enabled) ? n() : [...i, ...a].filter(e => !!e).forEach(i => i.classList.add(e.params.navigation.lockClass)) }), a("click", (i, a) => { let { nextEl: r, prevEl: o } = e.navigation; r = (0, eg.m)(r), o = (0, eg.m)(o); let n = a.target, l = o.includes(n) || r.includes(n); if (e.isElement && !l) { let e = a.path || a.composedPath && a.composedPath(); e && (l = e.find(e => r.includes(e) || o.includes(e))) } if (e.params.navigation.hideOnClick && !l) { let i; if (e.pagination && e.params.pagination && e.params.pagination.clickable && (e.pagination.el === n || e.pagination.el.contains(n))) return; r.length ? i = r[0].classList.contains(e.params.navigation.hiddenClass) : o.length && (i = o[0].classList.contains(e.params.navigation.hiddenClass)), !0 === i ? t("navigationShow") : t("navigationHide"), [...r, ...o].filter(e => !!e).forEach(i => i.classList.toggle(e.params.navigation.hiddenClass)) } }); let p = () => { e.el.classList.add(...e.params.navigation.navigationDisabledClass.split(" ")), c() }; Object.assign(e.navigation, { enable: () => { e.el.classList.remove(...e.params.navigation.navigationDisabledClass.split(" ")), d(), n() }, disable: p, update: n, init: d, destroy: c }) } let iM = t.U.section.withConfig({ displayName: "review-carousel.styled__Section", componentId: "sc-c32dd239-0" })`
  background: var(--fill-primary);
  padding-block: var(--spacing-64);

  @media ${c.t} {
    padding-block: var(--spacing-72);
  }

  @media ${c.o} {
    padding-block: 133px;
  }
`, iP = t.U.div.withConfig({ displayName: "review-carousel.styled__CarouselContainer", componentId: "sc-c32dd239-1" })`
  display: grid;

  .swiper {
    padding-inline: var(--spacing-16);
    max-width: 100%;

    @media ${c.t} {
      padding-inline: var(--spacing-24);
    }

    @media ${c.o} {
      padding-inline: var(--spacing-32);
    }
  }

  .swiper-wrapper {
    padding-block-end: var(--spacing-8);
    width: 100%;
  }

  .swiper:not(.swiper-backface-hidden) .swiper-slide {
    transform: none;
    transition: none;
    opacity: 0;
  }

  .swiper-slide:not(.swiper-slide-prev, .swiper-slide-next) {
    transform: scale(0.95);
  }

  .swiper-backface-hidden .swiper-slide {
    transform: scale(0.95) translateZ(0);
    opacity: 1;
    transition: transform 0.3s ease-in-out 0.1s;
  }

  .swiper-backface-hidden .swiper-slide-prev {
    transform: translateX(-40px) translateZ(0) scale(0.95);
  }

  .swiper-backface-hidden .swiper-slide-next {
    transform: translateX(40px) translateZ(0) scale(0.95);
  }

  .swiper-slide.swiper-slide-active {
    transform: scale(1) !important;
  }

  &.in-view .swiper-backface-hidden .swiper-slide.swiper-slide-prev,
  &.in-view .swiper-backface-hidden .swiper-slide.swiper-slide-next {
    transform: scale(0.95) translateZ(0) !important;
  }

  .swiper-backface-hidden .swiper-slide.swiper-slide-active {
    transform: scale(1) translateZ(0) !important;
  }
`, iE = t.U.div.withConfig({ displayName: "review-carousel.styled__Pagination", componentId: "sc-c32dd239-2" })`
  filter: url(#filter);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-inline: auto;
  width: fit-content;
`, iT = t.U.div.withConfig({ displayName: "review-carousel.styled__Thumbnails", componentId: "sc-c32dd239-3" })`
  background: #efefea;
  border-radius: var(--radius-full);
  padding: 12px;
  display: flex;
  align-items: center;
  gap: var(--spacing-16);
  margin-left: -12px;

  & > div {
    cursor: pointer;
  }
`, iB = t.U.div.withConfig({ displayName: "review-carousel.styled__Frame", componentId: "sc-c32dd239-4" })`
  width: 100%;
  --ratio: 5 / 6;
  aspect-ratio: var(--ratio);
  align-items: center;
  border-radius: var(--radius-md);
  display: flex;
  position: relative;
  overflow: hidden;

  @media ${c.o} {
    --ratio: 16 / 9;
  }

  ${({ type: e }) => "rounded" === e && `
          border-radius: 100%;
          max-width: 36px;
      `}

  & > img,
    & > picture,
    & > video {
    block-size: 100%;
    inline-size: 100%;
    object-fit: cover;
  }
`, iD = t.U.div.withConfig({ displayName: "review-carousel.styled__Controls", componentId: "sc-c32dd239-5" })`
  background: #efefea;
  border-radius: 50%;
  padding: 12px;
  align-items: center;
  gap: var(--spacing-16);
  display: flex;
`, iL = t.U.div.withConfig({ displayName: "review-carousel.styled__ProgressWrapper", componentId: "sc-c32dd239-6" })`
  border-radius: var(--radius-full);
  height: 36px;
  width: fit-content;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
`, iF = t.U.div.withConfig({ displayName: "review-carousel.styled__ProgressBuffer", componentId: "sc-c32dd239-7" })`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`, iV = t.U.div.withConfig({ displayName: "review-carousel.styled__ProgressBar", componentId: "sc-c32dd239-8" })`
  background-color: rgba(0, 0, 0, 0.1);
  height: 100%;
  width: 100%;
  inset: 0;
  transform-origin: left;
  position: absolute;
  pointer-events: none;
  transform: scaleX(0);
  z-index: 3;
`, iA = t.U.button.withConfig({ displayName: "review-carousel.styled__ProgressButton", componentId: "sc-c32dd239-9" })`
  --focus-color: var(--fill-brand);
  --focus-offset: -1ch;
  color: var(--fill-brand);
  font-family: ${eA.f.sans};
  font-size: var(--font-size-350);
  font-weight: 350;
  cursor: pointer;
  appearance: none;
  background-color: var(--fill-primary);
  border: none;
  display: flex;
  gap: var(--spacing-8);
  align-items: center;
  padding: 10px;
  overflow: hidden;
  z-index: 2;
`, iR = t.U.button.withConfig({ displayName: "review-carousel.styled__FullscreenButton", componentId: "sc-c32dd239-10" })`
  --focus-color: var(--fill-primary);
  position: absolute;
  background: var(--color-neutral-frosted-glass-35, rgba(73, 73, 73, 0.7));
  color: var(--fill-primary);
  top: var(--spacing-16);
  right: var(--spacing-16);
  border: none;
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  transform: scale(0);
  transition: transform 0.2s;
  transition-delay: 0.3s;
  z-index: 10;

  > svg > path {
    color: var(--fill-primary);
    transition: 0.2s;
  }

  &:hover {
    > .fullscreen {
      :nth-child(1) {
        transform: translate(-3px, -3px);
      }
      :nth-child(2) {
        transform: translate(-3px, 3px);
      }
      :nth-child(3) {
        transform: translate(3px, -3px);
      }
      :nth-child(4) {
        transform: translate(3px, 3px);
      }
    }
  }

  &.is-active {
    transform: none;
  }
`, iq = "opacity 0.5s cubic-bezier(0.75, 0, 0.25, 1) 0.3s", iO = t.U.div.withConfig({ displayName: "review-carousel.styled__Review", componentId: "sc-c32dd239-11" })`
  color: var(--fill-primary);
  font-family: ${eA.f.sans};
  font-size: var(--font-size-600);
  font-weight: 350;
  text-align: left;
  position: absolute;
  bottom: var(--spacing-24);
  left: var(--spacing-24);
  max-width: 300px;
  width: 100%;
  opacity: 0;
  transition: ${iq};
  &.is-active {
    opacity: 1;
  }
`, iY = t.U.div.withConfig({ displayName: "review-carousel.styled__Member", componentId: "sc-c32dd239-12" })`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: var(--spacing-24);
  position: absolute;
  top: 50%;
  left: 0;
  transform: translate3D(0, -50%, 0);
  width: 100%;
  opacity: 0;
  transition: ${iq};
  &.is-active {
    opacity: 1;
  }

  @media ${c.o} {
    padding-inline: 57px;
  }
`, iW = t.U.span.withConfig({ displayName: "review-carousel.styled__MemberPill", componentId: "sc-c32dd239-13" })`
  color: var(--fill-primary);
  font-family: ${eA.f.sansMedium};
  font-size: var(--font-size-350);
  font-weight: 500;
  line-height: 110%;
  letter-spacing: 0.56px;
  text-transform: uppercase;
  border-radius: var(--radius-full);
  border: 1.5px solid currentColor;
  padding-block: var(--spacing-4);
  padding-inline: var(--spacing-8);
  vertical-align: middle;
  display: inline-block;
`, iX = ({ videos: e, headline: t }) => { let r = (0, a.useRef)(null), o = (0, a.useRef)(null), n = (0, a.useRef)([]), c = (0, a.useRef)(null), [p, m] = (0, a.useState)(0), [g, u] = (0, a.useState)(!1), [h, f] = (0, a.useState)(!1), [v, y] = (0, a.useState)(!1), [x, w] = (0, a.useState)(!1), [_, j] = (0, a.useState)({}), k = (0, b.f)(959), C = (0, eY.f)(o, { initial: !1, amount: .2 }), $ = (0, eY.f)(o, { initial: !1, amount: .5 }), I = (0, a.useRef)(null), S = (0, a.useRef)(null), N = e => { e.preventDefault(), n.current[p] && (g ? (n.current[p]?.pause(), u(!1), w(!1), (0, et.f)(`Pause video at index ${p}`, "Reviews Carousel")) : (n.current[p]?.play(), x && w(!1), u(!0), (0, et.f)(`Play video at index ${p}`, "Reviews Carousel"))) }, z = () => { let e = n.current[p]; if (!e.buffered || 0 === e.buffered.length) return; let i = e.buffered.end(e.buffered.length - 1), a = e.duration; S && a > 0 && (S.current.style.transform = `scaleX(${i / a * 100}%)`) }, U = () => { w(!1); let e = n.current[p], i = e.duration, a = e.currentTime; j(e => ({ ...e, [p]: { progress: a / i * 100, currentTime: a } })), I && i > 0 && (I.current.style.transform = `scaleX(${a / i * 100}%)`) }; return (0, a.useEffect)(() => { let e = () => { y(!!(document.fullscreenElement || document.webkitFullscreenElement)) }; return document.addEventListener("fullscreenchange", e), () => { document.removeEventListener("fullscreenchange", e) } }, []), (0, a.useEffect)(() => { if (!n.current) return; let e = n.current[p]; if (!e) return; let i = _[p]; return i ? (e.currentTime = i.currentTime, I.current && (I.current.style.transform = `scaleX(${i.progress}%)`)) : (I.current && (I.current.style.transform = "scaleX(0)"), S.current && (S.current.style.transform = "scaleX(0)")), e.addEventListener("progress", z), e.addEventListener("timeupdate", U), () => { e.removeEventListener("progress", z), e.removeEventListener("timeupdate", U) } }, [p]), (0, i.jsxs)(iM, { children: [t && t, (0, i.jsxs)(iP, { ref: o, className: C ? "in-view" : void 0, children: [(0, i.jsx)(ec.X, { modules: [iU], spaceBetween: 12, slidesPerView: 1.1, speed: 800, breakpoints: { 960: { slidesPerView: 1.5 } }, centeredSlides: !0, initialSlide: e.length > 2 ? e.length / 2 : 0, grabCursor: !0, onSwiper: e => r.current = e, onSlideChange: e => { m(e.realIndex), g && (n.current[p]?.pause(), u(!1)), I.current && (I.current.style.transform = "scaleX(0)") }, children: e.map((e, a) => { let t; return (0, i.jsx)(ec.L, { children: (0, i.jsxs)(iB, { ref: p == a ? c : void 0, className: `${v ? "video-frame is-fullscreen" : "video-frame"}`, style: { width: "100%" }, onClick: e => N(e), children: [(0, i.jsx)(iR, { onClick: e => { if (e.stopPropagation(), v) document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen(), (0, et.f)("Exit fullscreen", "Reviews Carousel"); else { let e = n.current[p]; e && (e.requestFullscreen ? e.requestFullscreen() : e.webkitEnterFullscreen && e.webkitEnterFullscreen(), (0, et.f)("Enter fullscreen", "Reviews Carousel")) } }, className: p == a ? "is-active" : void 0, children: v ? (0, i.jsx)(eB.f, { name: "close", size: "md", className: "close", "aria-label": "Exit fullscreen" }) : (0, i.jsx)(eB.f, { name: "fullscreen", size: "md", className: "fullscreen", "aria-label": "Fullscreen" }) }), e.review && (0, i.jsxs)(iO, { className: p == a && C ? "is-active" : void 0, children: ['"', e.review, '"'] }), e.name && e.memberFrom && (0, i.jsxs)(iY, { className: p == a && $ ? "is-active" : void 0, children: [(0, i.jsxs)(l.K, { color: "inverse-primary", children: ["● ", e.name] }), (0, i.jsxs)(l.K, { color: "inverse-primary", children: ["Member for ", (0, i.jsx)(iW, { children: e.memberFrom })] })] }), e.videoSrc ? (0, i.jsx)("div", { className: "mux-player__MuxWrapper-sc-5ee63904-0 gxhWbh", style: { height: "100%", width: "100%" }, children: (0, i.jsx)("video", { ref: e => { n.current[a] = e }, src: e.videoSrc, muted: h, playsInline: !0, preload: "auto", onPause: () => { u(!1) }, onPlay: () => { u(!0) }, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) }) : (0, i.jsx)(em.default, { playbackId: k ? e.mobilePlaybackId : e.playbackId, isManuallyControlled: !0, onPause: () => { u(!1) }, onPlay: () => { u(!0) }, videoRefs: n, muted: h, height: "100%", width: "100%", index: a, posterTime: e.posterTime, lazy: !1, deferUntilNearView: !1, posterWidth: k ? 1080 : 1600, thumbnailTime: e.posterTime, style: (t = { "--controls": "none" }, k ? { ...t, "--media-object-fit": "cover" } : { ...t }) })] }) }, a) }) }), (0, i.jsx)(d.f, { children: (0, i.jsxs)(iE, { className: "video-pagination", children: [(0, i.jsx)("svg", { style: { display: "none" }, children: (0, i.jsx)("defs", { children: (0, i.jsxs)("filter", { id: "filter", children: [(0, i.jsx)("feGaussianBlur", { in: "SourceGraphic", stdDeviation: "7", result: "blur" }), (0, i.jsx)("feColorMatrix", { in: "blur", mode: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -11", result: "filter" }), (0, i.jsx)("feComposite", { in: "SourceGraphic", in2: "filter" })] }) }) }), (0, i.jsx)(iD, { children: (0, i.jsx)(s.f, { onClick: () => { let e = h ? "Unmute" : "Mute"; (0, et.f)(`${e} video`, "Reviews Carousel"), f(!h) }, size: "small", color: "seedgreen", children: h ? (0, i.jsx)(eB.f, { name: "volume-off", size: "md", "aria-label": "Unmute" }) : (0, i.jsx)(eB.f, { name: "volume-on", size: "md", "aria-label": "Mute" }) }) }), (0, i.jsx)(iT, { children: e.map((a, t) => t == p ? (0, i.jsxs)(iL, { children: [(0, i.jsx)(iF, { ref: S }), (0, i.jsx)(iV, { ref: I }), (0, i.jsxs)(iA, { onClick: e => N(e), children: [g ? (0, i.jsx)(eB.f, { name: "pause", size: "md" }) : (0, i.jsx)(eB.f, { name: "play", size: "md" }), e[p].title] })] }, t) : (0, i.jsx)(iB, { style: { "--ratio": "1 / 1" }, type: "rounded", children: (0, i.jsx)("img", { src: a.thumb, alt: `Thumbnail ${t}`, loading: "eager", decoding: "sync", onClick: () => { r.current && (g && (n.current[p]?.pause(), u(!1)), r.current.slideToLoop(t), (0, et.f)(`Thumbnail click at index ${t}`, "Reviews Carousel")) } }) }, t)) })] }) })] })] }) }; var iH = e.i(478767); let iG = t.m`
  background: var(--scrim-glass-dark-35);
  backdrop-filter: ${ed.W};
  -webkit-backdrop-filter: ${ed.W};
`, iZ = t.U.section.withConfig({ displayName: "micro-biome.styled__MicrobiomeContainer", componentId: "sc-ac1e3246-0" })``, iJ = (0, t.U)(l.Z).withConfig({ displayName: "micro-biome.styled__FlexContainer", componentId: "sc-ac1e3246-1" })`
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
`, iK = (0, t.U)(iJ).withConfig({ displayName: "micro-biome.styled__BookContainer", componentId: "sc-ac1e3246-2" })`
  border-radius: var(--radius-full);
  padding: 10px var(--spacing-16);
  ${iG}

  && svg * {
    color: var(--fill-primary);
  }
`, iQ = (0, t.U)(el.f.header).withConfig({ displayName: "micro-biome.styled__MicrobiomeHeader", componentId: "sc-ac1e3246-3" })`
  color: var(--fill-primary);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: var(--spacing-16);
  z-index: 10;
`, i0 = t.U.button.withConfig({ displayName: "micro-biome.styled__FullscreenButton", componentId: "sc-ac1e3246-4" })`
  ${iG}
  border: none;
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 10px var(--spacing-16);
  border-radius: var(--radius-full);

  && svg * {
    color: var(--fill-primary);
  }
`, i1 = (0, t.U)(el.f.div).withConfig({ displayName: "micro-biome.styled__ControlsContainer", componentId: "sc-ac1e3246-5" })`
  & > * + * {
    margin-top: var(--spacing-8);
  }
  background-color: var(--scrim-glass-light-20);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border-radius: var(--radius-md);
  position: absolute;
  bottom: var(--spacing-16);
  left: var(--spacing-16);
  right: var(--spacing-16);
  padding: var(--spacing-16);
  z-index: 10;
  @media ${c.o} {
    width: 416px;
  }
`, i2 = (0, t.U)(el.f.div).withConfig({ displayName: "micro-biome.styled__Controls", componentId: "sc-ac1e3246-6" })`
  align-items: center;
  display: flex;
  gap: var(--spacing-8);
  flex: 1;
  width: 100%;
`, i3 = (0, t.U)(el.f.div).withConfig({ displayName: "micro-biome.styled__ProgressWrapper", componentId: "sc-ac1e3246-7" })`
  border-radius: var(--radius-full);
  height: 36px;
  width: fit-content;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
`, i6 = t.U.div.withConfig({ displayName: "micro-biome.styled__ProgressBuffer", componentId: "sc-ac1e3246-8" })`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`, i4 = t.U.div.withConfig({ displayName: "micro-biome.styled__ProgressBar", componentId: "sc-ac1e3246-9" })`
  background-color: rgba(0, 0, 0, 0.1);
  height: 100%;
  width: 100%;
  inset: 0;
  transform-origin: left;
  position: absolute;
  pointer-events: none;
  transform: scaleX(0);
  z-index: 3;
`, i5 = (0, t.U)(el.f.button).withConfig({ displayName: "micro-biome.styled__ProgressButton", componentId: "sc-ac1e3246-10" })`
  color: var(--fill-brand);
  font-family: ${eA.f.sans};
  font-size: var(--font-size-350);
  font-weight: 350;
  cursor: pointer;
  appearance: none;
  background-color: var(--fill-primary);
  border: none;
  display: flex;
  gap: var(--spacing-8);
  align-items: center;
  padding: 10px;
  z-index: 2;
`, i8 = t.U.video.withConfig({ displayName: "micro-biome.styled__BiomeMedia", componentId: "sc-ac1e3246-11" })`
  border-radius: var(--radius-xl);
  height: 100%;
  object-fit: cover;
  width: 100%;

  @media ${c.j} {
    border-radius: 0;
  }
`, i9 = t.U.button.withConfig({ displayName: "micro-biome.styled__ChapterButton", componentId: "sc-ac1e3246-12" })`
  background-color: var(--fill-brand);
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  height: 12px;
  width: 12px;
`, i7 = t.U.div.withConfig({ displayName: "micro-biome.styled__ChapterConnector", componentId: "sc-ac1e3246-13" })`
  background-color: var(--fill-brand);
  opacity: 0.2;
  height: 2px;
  align-self: center;
  flex: 1;
  min-width: 8px;
  max-width: 40px;

  @media ${c.j} {
    min-width: 4px;
    max-width: 20px;
  }

  @media (max-width: 400px) {
    min-width: 2px;
    max-width: 12px;
  }
`, ae = t.U.div.withConfig({ displayName: "micro-biome.styled__CarouselContainer", componentId: "sc-ac1e3246-14" })`
  aspect-ratio: 1440 / 760;
  display: grid;
  margin-inline: auto;
  max-width: 1440px;
  overflow: hidden;
  position: relative;
  width: 100%;

  .swiper {
    border-radius: var(--radius-xl);
    max-width: 100%;
    width: 100%;
  }

  .swiper-wrapper {
    width: 100%;
  }

  @media ${c.j} {
    aspect-ratio: 9/16;
    .swiper {
      border-radius: 0;
    }
  }
`, ai = t.U.section.withConfig({ displayName: "micro-biome.styled__MicrobioSection", componentId: "sc-ac1e3246-15" })`
  background: rgba(252, 252, 247, 1);
  padding-inline: var(--spacing-16);

  @media ${c.t} {
    padding-inline: var(--spacing-24);
  }

  @media ${c.o} {
    padding-inline: var(--spacing-32);
  }

  @media ${c.j} {
    padding-block: 46px;
  }
`, aa = (0, t.U)(X.f).withConfig({ displayName: "micro-biome.styled__MicrobiomeIntro", componentId: "sc-ac1e3246-16" })`
  place-items: center;
  margin-inline: auto;
  max-width: 1440px;
  width: 100%;

  @media ${c.o} {
    position: relative;
    min-height: 760px;
  }
`, at = t.U.div.withConfig({ displayName: "micro-biome.styled__MicrobiomeIntroBook", componentId: "sc-ac1e3246-17" })`
  grid-column: 1 / span 2;
  justify-self: start;
  color: var(--fill-brand);
  font-variant-numeric: slashed-zero;
  font-family: var(--ff-sans, 'Seed Sans');
  font-size: 20px;
  font-style: normal;
  font-weight: 350;
  line-height: 90%; /* 18px */
  letter-spacing: -0.6px;

  svg {
    vertical-align: text-top;
  }
`, ar = t.U.div.withConfig({ displayName: "micro-biome.styled__MicrobiomeIntroContent", componentId: "sc-ac1e3246-18" })`
  & > * + * {
    margin-top: var(--spacing-32);
  }
  grid-column: 1 / span 5;

  @media ${c.j} {
    grid-column: 1 / -1;
  }
`, ao = (0, t.U)(el.f.figure).withConfig({ displayName: "micro-biome.styled__MicrobiomeIntroImage", componentId: "sc-ac1e3246-19" })`
  --padding: calc(100% - 1440px);
  background-color: rgba(238, 238, 233, 1);
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-xl);
  overflow: hidden;

  @media ${c.j} {
    grid-column: 1 / -1;
    order: 2;
    width: 100% !important;
    position: relative;
  }

  @media ${c.o} {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translate3d(0, -50%, 0);
    transform-origin: left;
    ${t.m`
  width: calc(${5} * var(--grid-col-width) + (${5} - 1) * 20px);
`};
  }

  & > picture,
  & img,
  & > video {
    block-size: 100%;
    inline-size: 100%;
    object-fit: cover;
  }
`, an = t.U.img.withConfig({ displayName: "micro-biome.styled__MicrobiomeIntroStill", componentId: "sc-ac1e3246-20" })`
  display: none;

  @media (prefers-reduced-motion: reduce) {
    display: block;
  }
`, al = t.U.div.withConfig({ displayName: "micro-biome.styled__MicrobiomeFooter", componentId: "sc-ac1e3246-21" })`
  grid-column: 1 / span 3;
  align-self: end;
  justify-self: start;
  padding-block: 46px;
  color: var(--fill-brand);

  @media ${c.j} {
    display: none; // Hide on mobile
  }
`, as = t.U.span.withConfig({ displayName: "micro-biome.styled__MicrobiomeFooterLabel", componentId: "sc-ac1e3246-22" })`
  letter-spacing: 0.24px;
  font-family: var(--ff-sans-mono, ${eA.f.mono});
  text-transform: uppercase;
`, ad = t.U.span.withConfig({ displayName: "micro-biome.styled__MicrobiomeFooterTitle", componentId: "sc-ac1e3246-23" })`
  font-weight: 500;
  letter-spacing: -0.12px;
  margin-left: var(--spacing-8);
`; (0, t.U)(el.f.div).withConfig({ displayName: "micro-biome.styled__Panel", componentId: "sc-ac1e3246-24" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  max-width: 416px;
`; let ac = (0, t.U)(l.K).withConfig({ displayName: "micro-biome.styled__PanelTitle", componentId: "sc-ac1e3246-25" })`
  color: var(--fill-brand);
  font-weight: 500;
`, ap = t.U.span.withConfig({ displayName: "micro-biome.styled__PlayCircle", componentId: "sc-ac1e3246-26" })`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #36542d; /* TODO: move to colors file */
  color: var(--fill-primary);
`, am = (0, t.U)(s.f).withConfig({ displayName: "micro-biome.styled__DiscoverButton", componentId: "sc-ac1e3246-27" })`
  padding-top: 5px;
  padding-bottom: 5px;
  padding-right: 5px;
  padding-left: 34px;
  gap: 18px;
`, ag = (0, t.U)(s.f).withConfig({ displayName: "micro-biome.styled__DiscoverButtonSmall", componentId: "sc-ac1e3246-28" })`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding-top: 5px;
  padding-bottom: 5px;
  padding-right: 5px;
  padding-left: 34px;
  gap: 18px;
`; var au = e.i(813108), ah = e.i(849850), af = e.i(852345), av = e.i(32118); let ab = { initial: { opacity: 0, transition: { ease: af.J, duration: .25 } }, exit: { opacity: 0, transition: { ease: af.J, duration: .25 } }, visible: { background: "rgba(252, 252, 247, 1)", opacity: 1, paddingLeft: 0, paddingRight: 0, paddingTop: (0, av.f)(46), transition: { ease: af.J, duration: .6 } } }, ay = { initial: { opacity: 0, transition: { ease: af.J, duration: .25 } }, exit: { opacity: 0, transition: { ease: af.J, duration: .25 } }, visible: { background: "rgba(252, 252, 247, 1)", opacity: 1, padding: "24px", transition: { ease: af.J, duration: .6 } } }, ax = { initial: { opacity: 0, scale: .8, transition: { ease: af.J, duration: .6 } }, exit: { opacity: 0, scale: .8, transition: { ease: af.J, duration: .6 } }, visible: { opacity: 1, scale: 1, transition: { ease: af.J, duration: .6 } } }, aw = { initial: { opacity: 0, transition: { delay: .5, ease: af.J, duration: .6 } }, exit: { opacity: 0, transition: { delay: .5, ease: af.J, duration: .6 } }, visible: { opacity: 1, transition: { delay: .5, ease: af.J, duration: .6 } } }, a_ = { initial: { background: "rgba(238, 238, 233, 1)", height: "auto", width: "calc(6 * var(--grid-col-width) + 5 * 20px)", opacity: 1, transition: { ease: af.J, duration: .6 } }, exit: { background: "rgba(252, 252, 247, 1)", height: "760px", width: "100%", opacity: 0, transition: { ease: af.J, duration: .6, background: { delay: .3 }, opacity: { delay: .6 } } } }, aj = { initial: { y: -100 }, visible: { y: 0, transition: { delay: .3, ease: af.J, duration: 1 } } }, ak = ({ onDiscoverClick: e }) => { let t = (0, b.f)(960), r = (0, es.f)(), o = (0, a.useRef)([]), n = (0, ah.f)(), [s, d] = (0, a.useState)(!1); (0, a.useEffect)(() => { d(!n) }, [n]); let c = () => { (0, et.f)("Discover More", "Microbiome"), t || r.start("exit") }; return (0, i.jsx)(ai, { children: (0, i.jsxs)(aa, { children: [t ? (0, i.jsx)("span", { style: { justifySelf: "start" }, children: (0, i.jsx)(iH.f, { name: "book", size: "sm" }) }) : (0, i.jsx)(i.Fragment, { children: (0, i.jsxs)(at, { children: ["Auravie【 ", (0, i.jsx)(iH.f, { name: "book", size: "sm" }), " 】"] }) }), (0, i.jsxs)(ar, { children: [(0, i.jsx)(l.H, { as: "h2", color: "primary", children: "Your intimate flora is an entire living ecosystem." }), (0, i.jsx)(l.Z, { color: "primary", children: "Your intimate wellness depends on a delicate balance of beneficial lactobacilli that regulate pH, block unwanted odor, and protect against daily irritation. When nourished from within, your vaginal microbiome becomes your strongest natural shield." }), t ? null : (0, i.jsxs)(am, { animated: !1, onClick: () => { c(), setTimeout(() => { e(!0) }, 600) }, children: ["Discover", " ", (0, i.jsx)(ap, { children: (0, i.jsx)(eB.f, { name: "play", size: "md" }) })] })] }), (0, i.jsxs)(al, { children: [(0, i.jsx)(as, { children: "SCIENCE /" }), (0, i.jsx)(ad, { children: "Feminine Flora 101" })] }), (0, i.jsxs)(ao, { animate: r, initial: "initial", variants: a_, children: [(0, i.jsx)(an, { src: "/microbiome_female_anatomy.jpg", alt: "", loading: "eager" }), !1 && (0, i.jsx)(em.default, { wrapperPosition: "relative", playbackId: t ? "f93ezdDcsqOn02W018Of4DyqRyAk01Zcc800c900Td5NTGEc" : "87tnV011w6GkwNzl7dxntQSNhpcVSJNgSQaqlj3iLTK00", style: { "--controls": "none", "--media-object-fit": "cover", aspectRatio: "1" }, muted: !0, autoPlay: !0, loop: !0, deferUntilNearView: !1, posterWidth: t ? 606 : 1920, videoRefs: o, index: 0 }), t && (0, i.jsxs)(ag, { animated: !1, onClick: () => { c(), setTimeout(() => { e(!0) }, 600) }, children: ["Discover", " ", (0, i.jsx)(ap, { children: (0, i.jsx)(eB.f, { name: "play", size: "md" }) })] })] })] }) }) }, aC = ({ chapters: e, onDiscoverClick: t }) => { let r = (0, a.useRef)(null), o = (0, b.f)(960), n = (0, a.useRef)(null), [d, c] = (0, a.useState)(1), [p, m] = (0, a.useState)(!1), [g, u] = (0, a.useState)(!1), [h, f] = (0, a.useState)(!1), [v, y] = (0, a.useState)(0), x = (0, a.useRef)(null), w = (0, a.useRef)(null), _ = (0, a.useRef)([]), j = (0, a.useRef)(null), [k, C] = (0, a.useState)(!1), $ = () => { p ? (_.current[0]?.pause(), m(!1), C(!1), (0, et.f)(`Pause Video at index ${v}`, "Microbiome")) : (_.current[0]?.play(), k && C(!1), m(!0), (0, et.f)(`Play Video at index ${v}`, "Microbiome")) }; (0, a.useEffect)(() => { let i, a = () => { let t = _.current[0]; if (t && x.current) { let i = e[v]?.duration, a = e[v]?.startTime || 0, r = t.currentTime, o = 0; e[v]?.type === "video" && "number" == typeof i && i > 0 ? o = (r - a) / i : t.duration > 0 && (o = r / t.duration), e[v]?.type === "image" && (o = 0), x.current.style.transform = `scaleX(${Math.max(0, Math.min(1, o))})` } i = requestAnimationFrame(a) }; return a(), () => cancelAnimationFrame(i) }, [v, e]); let [I, S] = (0, a.useState)(""); return (0, a.useEffect)(() => { let i = _.current[0]; if (!i) return; let a = Array.from(i.textTracks).find(e => { let i = e.kind; return "subtitles" === i || "captions" === i }); if (!a) return; a.mode = "hidden"; let t = () => { let t = a.activeCues?.[0]; if (S(t ? t.text : ""), e && e.length && e[v]?.type === "video") { let a = i.currentTime, t = 0; for (let i = 0; i < e.length; i++)"video" === e[i].type && "number" == typeof e[i].startTime && a >= e[i].startTime && (t = i); t !== v && (y(t), c(e[t].chapter ?? null)) } }; return i.addEventListener("timeupdate", t), () => { i.removeEventListener("timeupdate", t) } }, [p, v]), (0, a.useEffect)(() => { n.current && (document.querySelector("header").style.display = "none", requestAnimationFrame(() => { n.current?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" }) })) }, []), (0, a.useEffect)(() => { let e; return e = setInterval(function () { let i = _.current[0]; if (!i) return; let a = Array.from(i.textTracks).find(e => { let i = e.kind; return "subtitles" === i || "captions" === i }); a && (a.mode = "hidden", i.play(), m(!0), e && clearInterval(e)) }, 100), () => { e && clearInterval(e) } }, []), (0, i.jsx)(iZ, { ref: n, children: (0, i.jsxs)(ae, { ref: j, children: [(0, i.jsxs)(iQ, { initial: "initial", animate: "visible", exit: "exit", variants: aj, children: [(0, i.jsxs)(iK, { as: "h2", color: "inverse-primary", children: [(0, i.jsx)(iH.f, { name: "book", size: "sm" }), " ", d ? `Chapter ${d}` : ""] }), (0, i.jsxs)(iJ, { children: [o ? null : (0, i.jsx)(i0, { onClick: () => { h ? (document.exitFullscreen(), (0, et.f)("Exit Fullscreen", "Microbiome")) : (j.current?.requestFullscreen(), (0, et.f)("Enter Fullscreen", "Microbiome")), f(!h) }, children: (0, i.jsx)(eB.f, { name: "fullscreen", size: "md", "aria-label": "Fullscreen" }) }), (0, i.jsx)(i0, { onClick: () => { (0, et.f)("Exit video player", "Microbiome"), t(!1), document.querySelector("header").style.display = "block" }, children: (0, i.jsx)(eB.f, { name: "close", size: "md", "aria-label": "Close" }) })] })] }), (0, i.jsx)(ec.X, { modules: [iU], slidesPerView: 1, grabCursor: !0, onSwiper: e => r.current = e, children: [E, T].map((a, t) => (0, i.jsx)(ec.L, { onClick: $, children: "video" === a.type ? (0, i.jsx)(em.default, { "data-microbiome-player": !0, playbackId: o ? a.mobilePlaybackId : a.playbackId, videoRefs: _, lazy: !1, style: { "--controls": "none", "--media-object-fit": "cover", borderRadius: "var(--radius-xl)" }, muted: g, onPause: () => m(!1), isManuallyControlled: !0, index: t, onEnded: i => { var a; return a = i.target, void (r.current?.slideNext(300, !1), a && a.load(), y(e.length - 1), c(e[e.length - 1]?.chapter), p && (_.current[0]?.pause(), m(!1)), x.current && (x.current.style.transform = "scaleX(0)")) } }) : (0, i.jsx)(i8, { as: "img", src: a.src, alt: a.title }) }, t)) }), (0, i.jsxs)(i1, { layout: !0, children: [(0, i.jsx)(au.f, { children: "video" === e[v].type ? (0, i.jsx)(el.f.div, { layout: "position", variants: aw, initial: "initial", animate: "visible", exit: "exit", children: (0, i.jsx)(l.R, { color: "primary", children: I }) }) : (0, i.jsxs)(el.f.div, { layout: "position", variants: aw, initial: "initial", animate: "visible", exit: "exit", children: [(0, i.jsx)(ac, { as: "h3", color: "primary", children: e[v].heading }), (0, i.jsx)(l.Z, { color: "primary", children: e[v].description })] }) }, e[v].title), (0, i.jsxs)(i2, { layout: !0, style: { borderRadius: "16px" }, transition: { default: { ease: "linear" } }, children: [(0, i.jsx)(s.f, { onClick: () => { let e = g ? "Unmute" : "Mute"; (0, et.f)(`${e} video`, "Microbiome"), u(!g) }, size: "small", color: "seedgreen", children: g ? (0, i.jsx)(eB.f, { name: "volume-off", size: "md", "aria-label": "Unmute" }) : (0, i.jsx)(eB.f, { name: "volume-on", size: "md", "aria-label": "Mute" }) }), (0, i.jsx)(au.f, { children: [...e].map((t, o) => { let n = []; return o > 0 && n.push((0, i.jsx)(i7, {}, `connector-${o}`)), o !== v ? n.push((0, i.jsx)(i9, { type: "button", onClick: () => { r.current && ((0, et.f)(`Micronav navigate to index ${o}`, "Microbiome"), "image" === e[o].type && (_.current[0]?.pause(), m(!1), r.current?.slideToLoop(o, 300, !1)), "video" === e[o].type && (r.current?.slideToLoop(0, 300, !1), _.current[0].pause(), _.current[0] && (_.current[0].currentTime = e[o].startTime)), y(o), c(e[o].chapter ?? null), x.current && (x.current.style.transform = "scaleX(0)"), setTimeout(() => { _.current[0] && "video" === e[o].type && (_.current[0]?.play(), m(!0)) }, 100)) }, "aria-label": t.title }, `button-${o}`)) : n.push((0, i.jsxs)(i3, { layout: !0, initial: "initial", animate: "visible", exit: "exit", variants: ax, children: [(0, i.jsx)(i6, { ref: w }), (0, i.jsx)(i4, { ref: x }), (0, i.jsx)(i5, { onClick: "image" !== e[v].type ? $ : null, layout: !0, children: (0, i.jsxs)(el.f.span, { layout: "position", variants: aw, initial: "initial", animate: "visible", exit: "exit", style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "13px", letterSpacing: "-0.42px" }, children: ["image" !== e[v].type && (p ? (0, i.jsx)(eB.f, { name: "pause", size: "md" }) : (0, i.jsx)(eB.f, { name: "play", size: "md" })), e[v].title] }, `${o}-${e[v].title}`) })] }, `progress-${o}`)), (0, i.jsx)(a.default.Fragment, { children: n }, `fragment-${o}`) }) }, "microbiome-controls-progress")] })] })] }) }) }, a$ = ({ chapters: e }) => { let [t, r] = (0, a.useState)(!1), o = (0, b.f)(960), n = e => { r(e) }; return (0, i.jsx)(i.Fragment, { children: t ? (0, i.jsx)(au.f, { children: (0, i.jsx)(el.f.div, { initial: "initial", animate: "visible", exit: "exit", variants: o ? ab : ay, children: (0, i.jsx)(aC, { chapters: e, onDiscoverClick: n }) }) }, "microbiome-player") : (0, i.jsx)(au.f, { children: (0, i.jsx)(ak, { onDiscoverClick: n }) }, "microbiome-intro") }) }; var aI = e.i(958678), aS = e.i(233017); let aN = ({ button: e, color: a }) => (0, i.jsx)(ep.f, { id: "carousel-button-link", label: e.label, url: e.url, underline: !0, small: !0, transform: "lower", color: "seedgreen" === a ? "snowwhite" : "seedgreen", onClick: () => { (0, et.f)(e.label ?? "", "Product Carousel") } }), az = (0, t.U)(d.f).withConfig({ displayName: "carousel-elements.styled__ProductAction", componentId: "sc-61a9fa7f-0" })`
  --padding: calc(100% - 1440px);
  align-items: center;
  display: flex;
  justify-content: end;
  gap: var(--spacing-8);
  padding-inline: var(--spacing-16);
  width: calc(100% - var(--spacing-16) * 2);

  @media ${c.t} {
    padding-inline: var(--spacing-24);
    width: calc(100% - var(--spacing-24) * 2);
  }

  @media ${c.o} {
    padding-inline: var(--spacing-32);
    width: calc(100% - var(--spacing-32) * 2);
  }

  @media ${c.j} {
    justify-content: ${({ justify: e }) => "end" === e ? "flex-end" : "space-between"};
  }

  @media ${c.i} {
    padding-inline: calc(var(--padding) / 2);
  }
`; t.U.div.withConfig({ displayName: "carousel-elements.styled__CardGroup", componentId: "sc-61a9fa7f-1" })`
  display: flex;
  gap: var(--spacing-16);
`; let aU = t.U.div.withConfig({ displayName: "carousel-elements.styled__DotsPagination", componentId: "sc-61a9fa7f-2" })`
  display: flex;
  margin-left: auto;
  gap: var(--spacing-8);
`, aM = (0, t.U)(el.f.span).withConfig({ displayName: "carousel-elements.styled__Dot", componentId: "sc-61a9fa7f-3" })`
  border-radius: var(--radius-full);
  background: ${e => "seedgreen" === e.$color ? "var(--fill-primary)" : "var(--fill-brand)"};
  display: block;
  height: 8px;
`, aP = t.U.div.withConfig({ displayName: "carousel-elements.styled__ReviewWrapper", componentId: "sc-61a9fa7f-4" })`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--scrim-glass-dark-08, rgba(87, 94, 85, 0.08));
  border-radius: var(--radius-full);
  padding-inline: 12px var(--spacing-24);
  padding-block: 12px;
  min-width: 220px;

  @media ${c.o} {
    margin-inline: auto;
    min-width: 33%;
  }
`, aE = t.U.figure.withConfig({ displayName: "carousel-elements.styled__ReviewThumb", componentId: "sc-61a9fa7f-5" })`
  aspect-ratio: 1 / 1;
  align-items: center;
  border-radius: 100%;
  display: flex;
  overflow: hidden;
  max-width: 30px;

  & > img,
  & > picture,
  & > video {
    block-size: 100%;
    inline-size: 100%;
    object-fit: cover;
  }
`, aT = t.U.div.withConfig({ displayName: "carousel-elements.styled__ReviewThumbsWrapper", componentId: "sc-61a9fa7f-6" })`
  display: flex;
`, aB = ({ button: e, items: a, reviews: t, activeIndex: r, showDot: o = !0, justify: n, visibleItems: s = [], color: d }) => { let c = (0, b.f)(960); return (0, i.jsxs)(az, { justify: n ?? "space-between", children: [t && (0, i.jsxs)(aP, { children: [(0, i.jsx)(aT, { children: t.videos.map((e, a) => (0, i.jsx)(aE, { style: { marginLeft: `-${5 * a}px` }, children: (0, i.jsx)("img", { src: e.thumb, alt: e.title }) }, a)) }), (0, i.jsxs)(l.Z, { color: "primary", children: [t.videos.length, " Reviews"] })] }), e && !t && (0, i.jsx)(aN, { button: e, color: d }), (c || a.length > 4) && a && o && (0, i.jsx)(aU, { children: a.map((e, a) => (0, i.jsx)(aM, { $color: d, animate: s.includes(a) && r == a ? { width: "16px", borderRadius: "99em", opacity: 1 } : { width: "8px", borderRadius: "50%", opacity: .2 }, className: s.includes(a) ? "active" : void 0 }, a)) })] }) }, aD = t.U.section.withConfig({ displayName: "product-carousel.styled__ProductSection", componentId: "sc-609c66ab-0" })`
  background-color: ${e => "seedgreen" === e.$color ? "var(--fill-brand)" : "var(--fill-primary)"};
  padding-block: var(--spacing-56);
`; t.U.div.withConfig({ displayName: "product-carousel.styled__CarouselContainer", componentId: "sc-609c66ab-1" })`
  --padding: calc(100% - 1440px);

  display: flex;
  margin-block-end: var(--spacing-16);
  flex-wrap: nowrap;
  gap: var(--spacing-16);
  padding-inline: var(--spacing-16);
  position: relative;
  // believe me i tried to tokenize this with 24px but it caused vertical overflow
  padding-block: 26px;

  @media ${c.t} {
    padding-inline: var(--spacing-24);
  }

  && .card {
    min-width: 70%;

    @media ${c.o} {
      min-width: 320px;
    }
  }

  &::-webkit-scrollbar {
    display: none;
  }

  & .card {
    cursor: pointer;
    flex: 1;
  }

  @media ${c.o} {
    padding-inline: var(--spacing-32);
    ${e => e.total > 4 ? "justify-content: flex-start;" : "justify-content: center;"}
  }
  @media ${c.j} {
    overflow-x: scroll;
  }

  @media (min-width: 1441px) {
    padding-inline: calc(var(--padding) / 2);
  }

  ${e => e.total > 2 && `
    overflow-x: scroll;

    & .card {
      min-width: 220px;

      @media ${c.o} {
        min-width: 320px;
      }
    }
  `}

  ${e => e.total <= 3 && `
    & .card {
      min-width: 220px;
    }
  `}
`; let aL = t.U.div.withConfig({ displayName: "product-carousel.styled__ProductGridContainer", componentId: "sc-609c66ab-2" })`
  --padding: calc(100% - 1440px);
  display: grid;
  gap: var(--spacing-16);
  grid-template-columns: repeat(2, minmax(10px, 1fr));
  margin-block-end: var(--spacing-16);
  padding-inline: var(--spacing-16);

  @media ${c.t} {
    padding-inline: var(--spacing-24);
  }

  @media ${c.o} {
    grid-template-columns: repeat(4, minmax(10px, 1fr));
    padding-top: 24px;
    padding-inline: var(--spacing-32);
  }

  @media ${c.i} {
    padding-inline: calc(var(--padding) / 2);
  }
`; t.U.div.withConfig({ displayName: "product-carousel.styled__MicroNavInner", componentId: "sc-609c66ab-3" })`
  display: flex;
  background: ${e => "seedgreen" === e.$color ? "var(--scrim-glass-dark-35)" : "#efefea"};
  border-radius: var(--radius-full);
  padding: 12px;
  position: relative;
  margin-inline: auto;
  overflow-x: scroll;
  width: fit-content;
  max-width: 100%;

  &::-webkit-scrollbar {
    display: none;
  }

  &.mobile {
    overflow-x: auto;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }
`, t.U.div.withConfig({ displayName: "product-carousel.styled__MicroNav", componentId: "sc-609c66ab-4" })`
  margin-block-end: var(--spacing-40);
  overflow: hidden;

  @media ${c.j} {
    padding-inline: var(--spacing-16);

    @media ${c.t} {
      padding-inline: var(--spacing-24);
    }
  }
`, t.U.div.withConfig({ displayName: "product-carousel.styled__MicroNavWrapper", componentId: "sc-609c66ab-5" })`
  position: relative;
  border-radius: var(--radius-full);
`, t.U.button.withConfig({ displayName: "product-carousel.styled__MicroNavButton", componentId: "sc-609c66ab-6" })`
  background: transparent;
  border: none;
  padding: 10px;
  color: ${e => "seedgreen" === e.$color ? "var(--text-inverse-primary)" : "var(--text-primary)"};
  cursor: pointer;
  font-family: var(--ff, 'Seed Sans');
  font-size: var(--font-size-350);
  font-weight: 350;
  position: relative;
  align-items: center;
  display: flex;
  z-index: 1;
  gap: var(--spacing-8);
  white-space: nowrap;

  @media ${c.o} {
    padding: 10px 18px;
  }
`, (0, t.U)(el.f.div).withConfig({ displayName: "product-carousel.styled__MicroNavBlobWrapper", componentId: "sc-609c66ab-7" })`
  position: absolute;
  inset: 0;
  height: 100%;
  filter: url(#gooey);
  display: flex;
  overflow-x: scroll;
  padding: 12px;
  width: 100%;

  &::-webkit-scrollbar {
    display: none;
  }

  @media ${c.o} {
    width: fit-content;
  }

  &.mobile {
    overflow-x: auto;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }
`; let aF = t.q`
  10% {
    transform: scale(1.1);
  }
  20% {
    transform: scale(1);
  }
  100% {
    transform: scale(0);
  }
`; t.U.div.withConfig({ displayName: "product-carousel.styled__MicroNavBlob", componentId: "sc-609c66ab-8" })`
  display: flex;
  align-items: center;
  justify-content: center;

  > span {
    aspect-ratio: 1;
    background-color: var(--products-dm-02-dark);
    border-radius: 50%;
    transform: scale(0);
    transition: transform 0.5s;
    width: 32px;
  }

  &.is-visible {
    > span {
      animation: ${aF} 2s cubic-bezier(0.75, 0, 0.25, 1);
    }
  }
`, t.U.div.withConfig({ displayName: "product-carousel.styled__MicroNavBg", componentId: "sc-609c66ab-9" })`
  position: absolute;
  top: 12px;
  left: 0;
  width: var(--bg-width);
  height: calc(100% - 24px);
  border-radius: var(--radius-full);
  background-color: ${e => "seedgreen" === e.$color ? "var(--products-dm-02-dark)" : "var(--fill-primary)"};
  transition: all 0.8s;
`, (0, t.U)(el.f.div).withConfig({ displayName: "product-carousel.styled__MicroNavBgMobile", componentId: "sc-609c66ab-10" })`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: var(--radius-full);
  background-color: ${e => "seedgreen" === e.$color ? "var(--fill-brand)" : "var(--fill-primary)"};
`; var aV = e.i(667758); let aA = t.U.div.withConfig({ displayName: "card.styled__CardFrame", componentId: "sc-b0c4b80b-0" })`
  // the visible background is :before, which bleeds past the frame and rests scaled down
  --bg-bleed: 40px;
  --bg-rest-scale: 0.9;
  background-color: transparent;
  border-radius: var(--radius-lg);
  padding: var(--spacing-56) var(--spacing-16) var(--spacing-16)
    var(--spacing-16);
  @media ${c.o} {
    --bg-bleed: 50px;
    padding: var(--spacing-40);
  }
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-decoration: none;
  color: var(--fill-brand);

  & img {
    aspect-ratio: 5 / 6;
    height: auto;
    transform: scale(1);
    transition: transform 0.3s linear;
  }

  & video {
    transform: scale(1);
    transition: transform 0.3s linear;
  }

  &:before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scaleY(var(--bg-rest-scale));
    width: 100%;
    height: calc(100% + var(--bg-bleed));
    transform-origin: center;
    transition: transform 0.3s;
    background-color: rgba(87, 94, 85, 0.08);
    background-color: ${({ $color: e }) => "snowwhite" === e ? "rgba(229, 240, 226, 0.08)" : "var(--fill-brand-subtle)"};
    border-radius: var(--radius-lg);
  }

  &.in-view {
    position: relative;

    &:before {
      transform: translate(-50%, -50%) scaleY(1);
    }

    & img {
      transform: scale(1.25);
    }

    & video {
      transform: scale(1.25);
    }

    & > span {
      top: calc(var(--spacing-16) - var(--bg-bleed) / 2);
    }

    & > .block-top {
      transform: translateY(-20px);
    }

    & > .block-bottom {
      transform: translateY(20px);
    }
  }

  &:hover .video-overlay {
    opacity: 1 !important;
  }

  // design wants the buttons to behave as if hovered when the card is active
  ${({ $active: e, $color: i }) => e && `
    button, .block-bottom > :first-child {
      background: ${"seedgreen" === i ? "var(--fill-primary)" : "var(--fill-brand)"} !important;
      color: ${"seedgreen" === i ? "var(--fill-brand)" : "var(--fill-primary)"} !important;
    }
  `}
`, aR = t.U.div.withConfig({ displayName: "card.styled__CardBlock", componentId: "sc-b0c4b80b-1" })`
  z-index: 1;
  text-align: center;
  transition: transform 0.3s;
  & > * + * {
    margin-top: ${({ stackSize: e }) => "xSmall" === e ? "var(--spacing-8)" : "var(--spacing-16)"};
  }
  p,
  span {
    *:hover & {
      color: var(${({ hoverColor: e }) => `--text-${e}`});
    }
  }
`, aq = t.U.div.withConfig({ displayName: "card.styled__CardPills", componentId: "sc-b0c4b80b-2" })`
  display: flex;
  justify-content: center;
  gap: var(--spacing-16);
`, aO = (0, t.U)(eT.f).withConfig({ displayName: "card.styled__CardLabel", componentId: "sc-b0c4b80b-3" })`
  position: absolute;
  top: calc(
    (100% - var(--bg-rest-scale) * (100% + var(--bg-bleed))) / 2 +
      var(--spacing-16)
  );
  left: var(--spacing-16);
  transition: all 0.3s;
`, aY = (0, t.U)(l.R).withConfig({ displayName: "card.styled__CardCaption", componentId: "sc-b0c4b80b-4" })`
  opacity: 0.7;
  // i have to override this one prop from typecaption
  @media ${c.t} {
    --fz: var(--font-size-300);
    --lh: 8px;
  }
`, aW = t.U.div.withConfig({ displayName: "card.styled__MediaContainer", componentId: "sc-b0c4b80b-5" })`
  width: 157px;
  height: 157px;
  @media ${c.o} {
    width: 264px;
    height: 264px;
  }
  z-index: 1;
  display: flex;
  justify-content: center;

  // prevents a rough transition from poster to video
  & video {
    background-image: ${({ $posterUrl: e }) => e ? `url(${e})` : "none"};
    background-size: cover;
    background-position: center;
  }
`; var aX = e.i(738496); let aH = (e, i = !0) => { let [t, r] = (0, a.useState)(); return (0, a.useEffect)(() => { i ? r(!(0, aX.f)() && e.webmVideoSrc ? e.webmVideoSrc : e.videoSrc) : r(void 0) }, [i, e.videoSrc, e.webmVideoSrc]), t }; var aG = e.i(41158); let aZ = ({ title: e, label: a, labelColor: t = "seedgreen", pills: r, media: o, primaryButton: n, note: d, desktopNote: c, ref: p, onClick: m, onMouseEnter: g, className: u, videoRefs: h, loadVideo: f = !0, index: v, active: y, color: x, buttonProps: w = {} }) => { let _ = (0, b.f)(960), j = (0, b.f)(450), k = "seedgreen" === x ? "inverse-primary" : "primary", C = aH(o, !!f); return (0, i.jsxs)(aA, { as: n.url ? aG.default : "div", href: n.url, className: `card ${u || ""}`, ref: p, onClick: m, onMouseEnter: g, $color: x, $active: y, children: [a && (0, i.jsx)(aO, { size: "small", color: t, children: a }), (0, i.jsxs)(aR, { className: "block-top", hoverColor: k, stackSize: "xSmall", children: [(0, i.jsx)(aq, { children: r ? r.map((e, a) => (0, i.jsx)(aV.f, { light: "inverse-primary" === k, trademark: e.trademark, registered: e.registered, size: _ ? "xs" : "sm", lineHeight: _ ? "7px" : "8px", fontWeight: 350, children: e.text }, a)) : (0, i.jsx)(aV.f, { visibility: "hidden", light: "inverse-primary" === k, size: _ ? "xs" : "sm", lineHeight: _ ? "7px" : "8px", fontWeight: 350, children: "" }, v) }), _ ? null : (0, i.jsx)(l.t, { color: k, children: e }), _ && !j ? (0, i.jsx)(l.K, { color: k, children: e }) : j ? (0, i.jsx)(l.Z, { color: k, children: e }) : null] }), (0, i.jsx)(aW, { $posterUrl: o.src, children: o.videoSrc ? (0, i.jsx)("video", { src: C, poster: o.src, width: "100%", muted: !0, playsInline: !0, loop: !0, onClick: m, ref: e => { h?.current && (h.current[v] = e) } }) : o.src ? (0, i.jsx)(ei.default, { alt: o.alt, width: o.width, height: o.height, src: o.src || "", style: { width: o.width, height: "100%", objectFit: "contain" } }) : null }), (0, i.jsxs)(aR, { hoverColor: k, className: "block-bottom", children: [(0, i.jsx)(s.f, { label: n.label, showArrow: y, size: _ ? "medium" : "large", hoverColor: "seedgreen" === x ? "snowwhite" : "seedgreen", onClick: () => (0, et.f)(e + n.label, "Card"), as: n.url ? "div" : void 0, ...w }), d && (0, i.jsx)(aY, { color: k, children: !_ && c ? c : d })] })] }) }, aJ = ({ item: e, index: t, color: r, activeIndex: o, containerRef: n, isSmall: l, setVisibleItems: s, onHover: d, onClick: c, itemRefs: p = { current: [] }, videoRefs: m, loadVideo: g }) => { p.current || (p.current = []); let u = (0, a.useRef)(null), h = (0, eY.f)(u, { initial: !1, root: n, amount: l ? .8 : 1 }); return (0, a.useEffect)(() => { s && (h ? s(e => e.includes(t) ? e : [...e, t].sort((e, i) => e - i)) : s(e => e.filter(e => e !== t))) }, [h, t]), (0, i.jsx)(aZ, { index: t, color: r, active: o === t, ref: e => { e && (p.current[t] = e, u.current = e) }, onMouseEnter: () => d(t), onClick: () => c(t, e.label ?? ""), videoRefs: m, loadVideo: g, title: e.title, label: e.label, pills: e.pills, media: e.media, labelColor: e.labelColor, primaryButton: e.primaryButton, note: e.note, desktopNote: e.desktopNote, className: o === t ? "in-view" : "", buttonProps: { animated: !0 } }, t) }, aK = t.U.div.withConfig({ displayName: "product-headline__ProductHeadline", componentId: "sc-444724fe-0" })`
  margin-bottom: var(--spacing-40);
  & > * + * {
    margin-top: var(--spacing-24);
  }

  @media ${c.Q} {
    padding-inline: var(--spacing-16);

    @media ${c.t} {
      padding-inline: var(--spacing-24);
    }

    @media ${c.o} {
      padding-inline: var(--spacing-32);
    }
  }

  & .body {
    max-width: 540px;
  }

  ${e => "center" == e.align && `
    text-align: center;

    & .body {
        margin-inline: auto;
    }
  `}

  ${e => "left" == e.align && `
    max-width: 650px;
  `}
`, aQ = (0, t.U)(d.f).withConfig({ displayName: "product-headline__ProductCarouselDesktopHeader", componentId: "sc-444724fe-1" })`
  padding: 0 var(--spacing-16) var(--spacing-56) var(--spacing-16);
  align-items: end;
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-8);
  padding-inline: var(--spacing-16);
  width: calc(100% - var(--spacing-16) * 2);

  @media ${c.t} {
    padding-inline: var(--spacing-24);
    width: calc(100% - var(--spacing-24) * 2);
  }

  @media ${c.o} {
    padding-inline: var(--spacing-32);
    width: calc(100% - var(--spacing-32) * 2);
  }
`, a0 = t.U.div.withConfig({ displayName: "product-headline__TitleContainer", componentId: "sc-444724fe-2" })`
  width: 570px;
`, a1 = t.U.div.withConfig({ displayName: "product-headline__SubtitleContainer", componentId: "sc-444724fe-3" })`
  width: 450px;
`, a2 = ({ title: e, body: a, textColor: t, align: r, primaryButton: o }) => (0, b.f)(960) ? (0, i.jsx)(d.f, { children: (0, i.jsxs)(aK, { align: r, children: [(0, i.jsx)(l.H, { color: t, children: e }), (0, i.jsx)(l.Z, { color: t, className: "body", children: a })] }) }) : (0, i.jsxs)(aQ, { children: [(0, i.jsx)(a0, { children: (0, i.jsx)(l.H, { color: t, children: e }) }), (0, i.jsx)(a1, { children: (0, i.jsx)(l.Z, { color: t, className: "body", children: a }) }), o || null] }), a3 = ({ id: e, title: t, body: r, items: o, primaryButton: n, align: l = "left", color: s = "seedgreen" }) => { let d = (0, a.useRef)([]), [c, p] = (0, a.useState)(void 0), [m, g] = (0, a.useState)(-1), u = (0, b.f)(960), h = e => { e === c || u || (g(c ?? 0), p(e)) }, f = (e, i) => { h(e), (0, et.f)(i, "Product Carousel") }; (0, a.useEffect)(() => { d.current && (void 0 !== c && d.current[c]?.play(), -1 !== m && d.current[m] && (d.current[m]?.pause(), d.current[m].currentTime = 0)) }, [c, m]), (0, a.useEffect)(() => { u && (d.current.forEach(e => e?.load()), p(void 0)) }, [u]); let v = "seedgreen" === s ? "inverse-primary" : "primary", y = n ? (0, i.jsx)(aN, { button: n, color: s }) : void 0; return (0, i.jsxs)(aD, { id: e, $color: s, children: [(0, i.jsx)(a2, { title: t, body: r, textColor: v, color: s, align: l, primaryButton: y }), (0, i.jsx)(aL, { children: o.map((e, a) => (0, i.jsx)(aJ, { item: e, index: a, color: s, activeIndex: c, isSmall: u, onHover: h, onClick: f, videoRefs: d, loadVideo: !u }, a)) }), u && (n || o) && (0, i.jsx)(aB, { color: s, button: n, items: o, showDot: !1, justify: "end" })] }) }; var a6 = e.i(582732); let a4 = t.U.div.withConfig({ displayName: "highlight.styled__HighlightBackground", componentId: "sc-763dec93-0" })`
  background: var(--fill-brand);
`, a5 = t.U.section.withConfig({ displayName: "highlight.styled__HighlightSection", componentId: "sc-763dec93-1" })`
  background: var(--fill-primary);
  padding-inline: var(--spacing-16);
  padding-block: var(--spacing-16) var(--spacing-64);

  @media ${c.t} {
    padding-inline: var(--spacing-24);
    padding-block: var(--spacing-24) var(--spacing-72);
  }

  @media ${c.o} {
    padding-inline: var(--spacing-32);
    padding-block: var(--spacing-80);
  }
  border-radius: ${({ borderRadius: e }) => e ?? "0"};
`, a8 = (0, t.U)(l.S).withConfig({ displayName: "highlight.styled__HighlightFrameTitle", componentId: "sc-763dec93-2" })`
  left: var(--spacing-16);
  max-width: 18ch;
  position: absolute;
  top: var(--spacing-16);
  z-index: 2;

  @media ${c.t} {
    left: var(--spacing-40);
    top: var(--spacing-40);
  }

  &[data-pill]:before {
    content: attr(data-pill);
    color: var(--fill-brand);
    font-family: var(--ff);
    font-size: var(--font-size-350);
    font-weight: 500;
    height: 30px;
    text-transform: uppercase;
    border-radius: var(--radius-full);
    border: 1.5px solid currentColor;
    padding-inline: 12px;
    display: inline-flex;
    vertical-align: middle;
    align-items: center;
    margin-right: var(--spacing-8);
    margin-bottom: var(--spacing-8);
  }
`, a9 = t.U.div.withConfig({ displayName: "highlight.styled__HighlightFrame", componentId: "sc-763dec93-3" })`
  border-radius: var(--radius-md);
  aspect-ratio: auto;
  align-items: center;
  display: flex;
  position: relative;
  overflow: hidden;

  & > picture,
  & img,
  & > video {
    block-size: ${({ blockSize: e }) => e ?? "120%"};
    inline-size: 120%;
    object-fit: cover;
    object-position: top center;
  }
`, a7 = t.U.div.withConfig({ displayName: "highlight.styled__HighlightHeadline", componentId: "sc-763dec93-4" })`
  align-self: center;
  grid-column: 1 / -1;
  margin-bottom: 38px;
  & > * + * {
    margin-top: var(--spacing-24);
  }

  @media ${c.o} {
    margin-bottom: var(--spacing-56);
  }

  ${({ variant: e }) => "left" === e && `
        @media ${c.o} {
            grid-column: 7 / span 6;
            max-width: 608px;
          }
  `}

  ${({ variant: e }) => "right" === e && `
        @media ${c.o} {
            grid-column: auto / span 6;
            max-width: 608px;            
          }
  `}

  ${({ variant: e }) => ("below" === e || "below-2" === e || "below-3" === e) && `
      max-width: 656px;
    `}
`, te = t.U.div.withConfig({ displayName: "highlight.styled__HighlightWrapper", componentId: "sc-763dec93-5" })`
  grid-column: 1 / -1;

  ${({ variant: e }) => "left" === e && `
          @media ${c.o} {
              grid-column: 1 / span 6;
              grid-row: 1;
            }
    `}

  ${({ variant: e }) => "right" === e && `
          @media ${c.o} {
              grid-column: 7 / span 6;
              grid-row: 1;
            }
    `}
`, ti = t.U.div.withConfig({ displayName: "highlight.styled__HighlightGrid", componentId: "sc-763dec93-6" })`
  --columns: 2;
  --span: ${({ total: e }) => 4 == e ? "2" : "3"};
  display: grid;
  grid-template-columns: repeat(var(--columns), minmax(10px, 1fr));
  gap: var(--spacing-16);

  ${({ total: e, variant: i }) => 4 == e && ("left" === i || "right" === i) && `
        @media ${c.j} {
          --span: 3;
          & .card:last-child {
            display: none;
          }
        }

  `}

  ${({ variant: e }) => ("left" === e || "right" === e) && `
        --columns: 6;

        & .card {
            aspect-ratio: 1 / 1;
            @media ${c.o} {
              aspect-ratio: 16 / 14;
            }
            grid-column: auto / span var(--span);
        }

        & .card:nth-child(1) {
            aspect-ratio: 16 / 9;
            grid-column: 1 / -1;
        }
  `}

  ${({ variant: e }) => "below" === e && `
        --columns: 1;

          & .card {
              aspect-ratio: 1 / 1;
              grid-column: 1 / -1;
              grid-row: 1 / -1;
              justify-content: end;

              @media ${c.o} {
                aspect-ratio: 16 / 7;
              }
          }
    `}

  ${({ variant: e }) => "below-2" === e && `
        & .card:nth-child(1),
        & .card:nth-child(2) {
            grid-column: 1 / -1;

            @media ${c.o} {
              aspect-ratio: 16 / 11;
              grid-column: auto / span 1;
            }
        }
  `}

  ${({ variant: e }) => "below-3" === e && `
        --columns: 6;
        aspect-ratio: 1 / 1;

        @media ${c.o} {
          aspect-ratio: 16 / 6;
        }

        & .card:nth-child(1) {
            grid-column: 1 / -1;

            @media ${c.o} {
              grid-row: 1 / span 2;
              grid-column: 1 / span 5;
            }
        }

        & .card:nth-child(2),
        & .card:nth-child(3) {
            grid-column: auto / span 3;

            @media ${c.o} {
              grid-column: 6 / span 1;
            }
        }

        & .card:nth-child(2) {
          @media ${c.o} {
            grid-row: 1 / span 1;
          }
        }

        & .card:nth-child(3) {
          @media ${c.o} {
            grid-row: auto / span 1;
          }
        }
  `}
`, ta = ({ title: e, body: t, primaryButton: r, variant: o, borderRadius: n, items: c, applyTransform: p = !0, blockSize: m, label: g }) => { let u = (0, a.useRef)(null), { scrollYProgress: h } = (0, eO.f)({ target: u, offset: ["start end", "end start"] }), f = (0, b.f)(960), v = (0, a6.f)(h, [0, 1.2], ["8%", "-10%"]), y = (0, a6.f)(h, [0, 1.2], [1, 1.2]); return (0, i.jsx)(a5, { borderRadius: n, children: (0, i.jsx)(d.f, { children: (0, i.jsxs)(X.f, { noRowGap: !0, children: [(0, i.jsxs)(a7, { variant: o, children: [g ? (0, i.jsx)(eT.f, { size: "small", children: g }) : null, (0, i.jsx)(l.V, { children: e }), (0, i.jsx)(l.Z, { children: t }), r && (0, i.jsx)(s.f, { url: r.url, animated: !0, children: r.label })] }), (0, i.jsx)(te, { variant: o, children: (0, i.jsx)(ti, { variant: o, total: c.length, children: c.map((e, a) => { let t = e.media.src.includes("mp4"); return (0, i.jsxs)(a9, { className: "card", ref: u, blockSize: m, children: [t ? (0, i.jsxs)("video", { muted: !0, autoPlay: !0, playsInline: !0, loop: !0, title: e.media.alt, children: [(0, i.jsx)("source", { src: e.media.src, type: "video/mp4" }), "Your browser does not support the video tag."] }) : (0, i.jsx)(el.f.img, { src: f && e.media.mobileSrc ? e.media.mobileSrc : e.media.src, alt: e.media.alt, loading: "eager", decoding: "sync", style: p ? { y: v, scale: y } : {} }), e.title && (0, i.jsx)(a8, { "data-pill": e?.pill, children: e.title })] }, a) }) }) })] }) }) }) }; var tt = e.i(109587); let tr = [{ media: { src: "/bundle_highlight_hero.jpg", alt: "Feminine Balance Pouch and Bottle Duo" } }, { media: { src: "/bundle_highlight_hand.jpg", alt: "Taking Feminine Balance gummy from bottle" } }, { media: { src: "/bundle_highlight_unboxing.jpg", alt: "Unboxing Feminine Balance Welcome Routine Kit" } }, { media: { src: "/bundle_highlight_shelf.jpg", alt: "Feminine Balance Pouch and Bottle on wooden shelf" } }]; var to = e.i(290801), tn = e.i(245682); let tl = t.U.section.withConfig({ displayName: "styles__Section", componentId: "sc-cd75e4b6-0" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);
  padding: var(--spacing-48) var(--spacing-24);
  background-color: var(--fill-tertiary);

  @media ${c.P} {
    flex-direction: row;
    align-items: center;
    gap: var(--spacing-48);
    padding: var(--spacing-56) var(--spacing-80);
  }
`, ts = t.U.h2.withConfig({ displayName: "styles__Heading", componentId: "sc-cd75e4b6-1" })`
  ${ed.v}
  margin: 0;
  color: var(--text-primary);

  @media ${c.P} {
    ${ed.q}
    flex-shrink: 0;
    width: 376px;
  }
`, td = t.U.ul.withConfig({ displayName: "styles__Cards", componentId: "sc-cd75e4b6-2" })`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-8);
  margin: 0;
  padding: 0;
  list-style: none;

  @media ${c.w} {
    grid-template-columns: repeat(4, 1fr);
  }

  @media ${c.P} {
    flex: 1;
  }
`, tc = t.U.li.withConfig({ displayName: "styles__Card", componentId: "sc-cd75e4b6-3" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
  padding: var(--spacing-16);
  border-radius: var(--radius-md);
  background-color: var(--fill-secondary);

  @media ${c.P} {
    padding: var(--spacing-24);
  }
`, tp = t.U.div.withConfig({ displayName: "styles__CardText", componentId: "sc-cd75e4b6-4" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  color: var(--text-primary);
`, tm = t.U.p.withConfig({ displayName: "styles__Timeframe", componentId: "sc-cd75e4b6-5" })`
  ${ed.a}
  margin: 0;
  color: var(--text-primary);
`, tg = t.U.p.withConfig({ displayName: "styles__Benefit", componentId: "sc-cd75e4b6-6" })`
  ${ed.r}
  margin: 0;
  color: var(--text-primary);
`, tu = t.U.sup.withConfig({ displayName: "footnotes__Footnote", componentId: "sc-7f0a01b7-0" })`
  font-size: 0.645em;
  line-height: 0;
  color: inherit;
`, th = /([®™°*†‡Δ]+)/, tf = e => e.split(th).map((e, t) => th.test(e) ? (0, i.jsx)(tu, { children: e }, t) : (0, i.jsx)(a.Fragment, { children: e }, t)), tv = ({ id: e, heading: a, items: t }) => (0, i.jsxs)(tl, { id: e, children: [(0, i.jsx)(ts, { children: tf(a) }), (0, i.jsx)(td, { children: t.map(({ icon: e, timeframe: a, benefit: t }) => (0, i.jsxs)(tc, { children: [(0, i.jsx)(iH.f, { name: e, size: "md", color: "dark" }), (0, i.jsxs)(tp, { children: [(0, i.jsx)(tm, { children: a }), (0, i.jsx)(tg, { children: tf(t) })] })] }, a)) })] }), tb = {
      xl: t.m`
    ${ed.g}
  `, lg: t.m`
    ${ed.T}
  `, md: t.m`
    ${ed.n}
  `, sm: t.m`
    ${ed.q}
  `, xs: t.m`
    ${ed.v}
  `, xxs: t.m`
    ${ed.l}
  `}, ty = { landscape: { xl: "var(--spacing-16)", lg: "12px", md: "10px", sm: "var(--spacing-8)", xs: "6px", xxs: "6px" }, portrait: { xl: "10px", lg: "10px", md: "6px", sm: "5px", xs: "2px", xxs: "2px" } }, tx = t.U.span.withConfig({ displayName: "styles__LockupWrapper", componentId: "sc-f7b769b6-0" })`
  display: inline-flex;
  flex-direction: ${({ $orientation: e }) => "portrait" === e ? "column" : "row"};
  align-items: ${({ $orientation: e, $centered: i }) => "portrait" !== e || i ? "center" : "flex-start"};
  justify-content: center;
  width: fit-content;
  max-width: 100%;
  color: ${({ $light: e }) => e ? "var(--text-inverse-primary)" : "var(--text-primary)"};

  gap: ${({ $orientation: e, $sizeBase: i }) => ty[e][i]};

  ${({ $orientation: e, $sizeTablet: i }) => i && t.m`
      @media ${c.t} {
        gap: ${ty[e][i]};
      }
    `}

  ${({ $orientation: e, $sizeDesktop: i }) => i && t.m`
      @media ${c.o} {
        gap: ${ty[e][i]};
      }
    `}
`, tw = t.U.span.withConfig({ displayName: "styles__ProductName", componentId: "sc-f7b769b6-1" })`
  color: inherit;

  ${({ $sizeBase: e }) => tb[e]}

  ${({ $sizeTablet: e }) => e && t.m`
      @media ${c.t} {
        ${tb[e]}
      }
    `}

  ${({ $sizeDesktop: e }) => e && t.m`
      @media ${c.o} {
        ${tb[e]}
      }
    `}
`; var t_ = e.i(107647); let tj = ({ sku: e, orientation: a = "landscape", light: t, centered: r, size: o = { base: "sm", desktop: "lg" }, ...n }) => { let { base: l, tablet: s, desktop: d } = "string" == typeof o ? { base: o } : o, { code: c, name: p, trademark: m } = (0, t_.f)(e); return (0, i.jsxs)(tx, { $orientation: a, $light: t, $centered: r, $sizeBase: l, $sizeTablet: s, $sizeDesktop: d, ...n, children: [(0, i.jsx)(aV.f, { size: o, light: t, registered: "registered" === m, trademark: "trademark" === m, "aria-hidden": !0, children: c }), (0, i.jsx)(tw, { $sizeBase: l, $sizeTablet: s, $sizeDesktop: d, children: p })] }) }, tk = t.U.section.withConfig({ displayName: "styles__Section", componentId: "sc-242dfc1b-0" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);
  padding: var(--spacing-56) var(--spacing-16);
  background-color: var(--fill-tertiary);
  color: var(--text-primary);

  @media ${c.o} {
    gap: var(--spacing-48);
    padding: 90px var(--spacing-56) 126px;
  }
`, tC = t.U.div.withConfig({ displayName: "styles__Header", componentId: "sc-242dfc1b-1" })`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);

  @media ${c.o} {
    align-items: center;
    text-align: center;
  }
`, t$ = t.U.h2.withConfig({ displayName: "styles__Heading", componentId: "sc-242dfc1b-2" })`
  ${ed.q}
  margin: 0;
  color: var(--text-primary);

  @media ${c.o} {
    ${ed.n}
  }
`, tI = t.U.p.withConfig({ displayName: "styles__Body", componentId: "sc-242dfc1b-3" })`
  ${ed.w}
  margin: 0;
  color: var(--text-primary);
`, tS = (0, t.U)(aG.default).withConfig({ displayName: "styles__ShopAll", componentId: "sc-242dfc1b-4" })`
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  text-decoration: underline;

  &:hover,
  &:focus {
    color: inherit;
  }
`, tN = t.U.ul.withConfig({ displayName: "styles__Items", componentId: "sc-242dfc1b-5" })`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-32) var(--spacing-16);
  margin: 0;
  padding: 0;
  list-style: none;

  @media ${c.o} {
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
  }
`, tz = t.U.li.withConfig({ displayName: "styles__Item", componentId: "sc-242dfc1b-6" })`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
  cursor: pointer;

  a::after {
    content: '';
    position: absolute;
    inset: 0;
  }
`, tU = t.U.div.withConfig({ displayName: "styles__Media", componentId: "sc-242dfc1b-7" })`
  width: 160px;
  height: 160px;

  @media ${c.o} {
    width: 208px;
    height: 208px;
  }

  video {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`, tM = t.U.div.withConfig({ displayName: "styles__Details", componentId: "sc-242dfc1b-8" })`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-16);

  @media ${c.o} {
    gap: var(--spacing-24);
  }
`, tP = t.U.div.withConfig({ displayName: "styles__Copy", componentId: "sc-242dfc1b-9" })`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
  text-align: center;

  @media ${c.o} {
    gap: var(--spacing-8);
  }
`, tE = t.U.p.withConfig({ displayName: "styles__Benefit", componentId: "sc-242dfc1b-10" })`
  ${ed._}
  margin: 0;
  color: var(--text-primary);
`, tT = () => () => { }, tB = () => window.matchMedia("(hover: hover)").matches, tD = ({ sku: e, benefit: t, url: r, media: o, label: n = "Shop Now", comingSoon: u = !1 }) => { let s = (0, a.useRef)(null), l = aH(o, (0, a.useSyncExternalStore)(tT, tB, () => !1)), d = (0, ah.f)(); return (0, i.jsxs)(tz, { onMouseEnter: () => { d || s.current?.play().catch(() => void 0) }, onMouseLeave: () => { let e = s.current; e && (e.pause(), e.currentTime = 0) }, children: [(0, i.jsx)(tU, { children: (0, i.jsx)("img", { src: o.src, alt: "Product", style: { width: "100%", height: "100%", objectFit: "contain" } }) }), (0, i.jsxs)(tM, { children: [(0, i.jsxs)(tP, { children: [(0, i.jsx)(tj, { sku: e, orientation: "portrait", centered: !0, size: { base: "xxs", desktop: "xs" } }), (0, i.jsx)(tE, { children: tf(t) })] }), (0, i.jsx)(e1.f, { size: { base: "sm", desktop: "md" }, href: u ? "#" : r, className: u ? "lineup-btn-comingsoon" : "lineup-btn-active", onClick: u ? e => e.preventDefault() : () => (0, et.f)(`${(0, t_.f)(e).name}Shop Now`, "Card"), children: n })] })] }) }, tL = ({ id: e, heading: a, body: t, shopAll: r, items: o }) => (0, i.jsxs)(tk, { id: e, children: [(0, i.jsxs)(tC, { children: [(0, i.jsx)(t$, { children: a }), (0, i.jsxs)(tI, { children: [t, " ", (0, i.jsx)(tS, { href: r.url, children: r.label })] })] }), (0, i.jsx)(tN, { children: o.map(e => (0, i.jsx)(tD, { ...e }, e.sku)) })] }), tF = { label: "Shop Routine", url: "#" }, tV = (e, i) => ({ sku: e.sku ?? "", benefit: i, url: e.primaryButton.url, media: e.media }), tA = [{ ...tV(A, "Supports vaginal health*"), media: { src: "/lineup_product_1.png" }, label: "Shop Now", comingSoon: !1 }, { ...tV(R, "Helps fill nutrient gaps*"), media: { src: "/lineup_product_2.png" }, label: "Coming Soon", comingSoon: !0 }, { ...tV(Y, "Combats brain fog*"), media: { src: "/lineup_product_3.png" }, label: "Coming Soon", comingSoon: !0 }, { ...tV(q, "Promotes restful sleep*"), media: { src: "/lineup_product_4.png" }, label: "Coming Soon", comingSoon: !0 }], tR = [{ icon: "bloating", timeframe: "7 Days", benefit: "Rapid freshness & odor relief**°" }, { icon: "regularity-clock", timeframe: "2 Weeks", benefit: "Optimizes vaginal pH balance°††" }, { icon: "skin-health", timeframe: "4 Weeks", benefit: "Reinforces healthy vaginal flora°††" }, { icon: "whole-body-support", timeframe: "3 Months", benefit: "Promotes long-term intimate immunity°" }]; var tq = e.i(245252); let tO = t.Q`
  main {
    overflow: visible !important;
    margin-top: var(--flag-margin);
  }

  /* White-theme nav over the dark hero */
  body {
    --nav-ink: var(--fill-primary);
    --nav-logo: var(--fill-bright);
    --nav-cta-background: var(--fill-primary);
    --nav-cta-ink: var(--fill-brand);
  }
`, tY = t.U.div.withConfig({ displayName: "home__HeroPill", componentId: "sc-a2913569-0" })`
  display: flex;
`, tW = { page_type: "default", page_class: "page-home", page_name: aS.default.page_name, page_title: aS.default.page_title, page_description: aS.default.page_desc }, tX = () => { let e = (0, b.f)(960), t = (0, to.f)(), { getFormattedProductPrice: l } = (0, a.useContext)(r.R), s = (0, tq.g)(), d = W.items.map(e => { let i = e.sku ? l(e.sku) : void 0; return { ...e, ...i && { note: `Starting at ${i}`, desktopNote: `Starting at ${i} per month` }, ...t && "/daily-synbiotic" === e.primaryButton.url && { label: t.saleBadgeText } } }), c = (e, a, t) => (0, i.jsx)(a4, { id: e, children: (0, i.jsx)(ta, { borderRadius: t, label: "Bundle + Save Up to 35%", title: "Daily essentials for complete feminine balance and pH defense.", body: "Our bio-enhanced probiotic gummies paired with pure Hawaiian Pineapple enzymes rapidly restore natural vaginal acidity, eliminate stubborn odor, and reinforce healthy intimate flora day after day.", primaryButton: { label: "Shop Feminine Balance Routine", url: "#" }, items: tr, variant: a, applyTransform: !1, blockSize: "auto" }) }), p = (0, i.jsx)(iS, { eyebrow: y, description: _, background: x, backgroundVideo: w, note: j, footnote: "°Lactobacillus", capsule: e ? C : k }); return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(tO, {}), (0, i.jsx)(tq.w, {}), (0, i.jsxs)(aI.default, { children: [(0, i.jsx)("title", { children: tW.page_title }), (0, tt.f)({ pageDescription: tW.page_description, canonicalUrl: "https://seed.com", pageTitle: tW.page_title, imageUrl: "https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto/v1759517361/structured-data/og-homepage.png", ogImageAlt: tW.page_title })] }), (0, i.jsx)(tq.l, { variant: "control", activeVariant: s, children: (0, i.jsx)(eq, { slides: o, id: "homepage-ds01-hero" }) }), (0, i.jsx)(tq.l, { variant: "variant_1", activeVariant: s, children: (0, i.jsx)(eq, { slides: n, id: "homepage-ds01-hero-variant", config: { backgroundColor: "var(--fill-tertiary)" }, pillAndTitle: (0, i.jsx)(tY, { children: (0, i.jsx)(tn.f, { color: "guidance-primary", size: "lg", children: (0, i.jsx)(eD.I, { children: (0, eD.D)("Clinically Studied Intimate Flora Gummies", !0) }) }) }) }) }), (0, i.jsxs)(tq.l, { variant: "control", activeVariant: s, children: [(0, i.jsx)(a3, { id: "homepage-product-carousel-control", title: W.title, body: W.body, items: d, primaryButton: W.primaryButton, align: "left" }), c("homepage-product-highlight-control", "right", "var(--radius-xl) var(--radius-xl) 0 0"), p] }), (0, i.jsxs)(tq.l, { variant: "variant_1", activeVariant: s, children: [(0, i.jsx)(tv, { id: "homepage-benefits", heading: "Feminine Balance® benefits you can feel in as little as 7 days.°", items: tR }), (0, i.jsx)(iS, { eyebrow: y, description: _, background: x, backgroundVideo: w, note: { ...j, title: tf("Optimizes targeted vaginal flora°*") }, primaryButton: N, layout: "split", capsule: e ? S : I }), (0, i.jsx)(tL, { id: "homepage-product-lineup", heading: "Complete intimate wellness starts from within.", body: "Clinically studied ingredients formulated for your vaginal flora and daily pH balance.", shopAll: tF, items: tA })] }), (0, i.jsx)(a$, { chapters: [...B, T] }), (0, i.jsx)(tq.l, { variant: "variant_1", activeVariant: s, children: c("homepage-product-highlight-variant", "left") }), (0, i.jsx)(iX, { headline: (0, i.jsx)(F, {}), videos: L }), (0, i.jsx)(e0, { headline: (0, i.jsx)(f, {}), items: v, type: "simple" }), (0, i.jsx)(en, { items: "variant_1" === s ? P : M })] }) }; e.s(["__N_SSG", 0, !0, "default", 0, ({ heroSection: e }) => (0, i.jsx)(tX, { ...e })], 543181)
}]);

//# debugId=1fc41be2-64d5-1b4d-97be-cf5f71f90104
//# sourceMappingURL=2db8mdf1b4dsf.js.map