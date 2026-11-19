# Arquitetura do Site: Seed.com

## 1. Visão Geral do Clone
- **Destino Local:** `C:/Users/Gabriel/seed-clone`
- **Total de Arquivos Baixados:** 234 arquivos (HTML, CSS, JS Chunks, Imagens locais e externas, Fontes Woff2)
- **Framework:** Next.js (SSG / ISR / Headless)
- **E-commerce Engine:** Shopify Headless Storefront
- **Mídia & CDN:** Cloudinary (Imagens), Mux (Vídeos), Shopify CDN
- **Rastreamento & Testes A/B:** Segment, Amplitude, Optimizely

## 2. Diagrama de Arquitetura (Mermaid)

```mermaid
graph TD
  Client([Navegador / Cliente])
  subgraph Frontend [Next.js App (seed.com)]
    Landing[Página Inicial /]
    Quiz[/is-ds01-right-for-you]
    Product[/daily-synbiotic DS-01]
    Account[/account/* Dashboard]
  end
  subgraph Backend & Headless Services
    Shopify[Shopify Headless Storefront API]
    Cloudinary[Cloudinary Media CDN]
    Mux[Mux Video Streaming]
    Optimizely[Optimizely A/B Testing]
    Amplitude[Amplitude & Segment Analytics]
  end
  Client --> Frontend
  Landing --> Shopify
  Landing --> Cloudinary
  Landing --> Mux
  Frontend --> Optimizely
  Frontend --> Amplitude
```

## 3. Inventário Completo de Rotas (87 rotas extraídas)

| Rota | Chunk Principal |
|---|---|
| `/` | `static/chunks/4357pu0ih5oj1.js` |
| `/404` | `static/chunks/3_5ntmtuf47f2.js` |
| `/_error` | `static/chunks/3_3d0vsfc5y-k.js` |
| `/accessibility` | `static/chunks/2yi0p7lrhrjna.js` |
| `/account` | `static/chunks/2o2tl1gnsqiqp.js` |
| `/account/home` | `static/chunks/1my4aiwgbpzvf.js` |
| `/account/journey` | `static/chunks/1zg5pd-dg7inp.js` |
| `/account/journey/[product]/[chapter]` | `static/chunks/2owx_jt8nr1tl.js` |
| `/account/orders` | `static/chunks/00ytyr5txm8b8.js` |
| `/account/refer` | `static/chunks/0el8xy_7ukzrc.js` |
| `/account/referral-giveaway` | `static/chunks/3-vhlnszolx4s.js` |
| `/account/styles` | `static/chunks/1c0g98t0wck9-.js` |
| `/account/subscriptions` | `static/chunks/41m2xnht-kijl.js` |
| `/account/subscriptions/[subscription_id]/cancel` | `static/chunks/3h09qdk6caiue.js` |
| `/account/subscriptions/[subscription_id]/reactivate` | `static/chunks/413uuw9ea8yi5.js` |
| `/account/subscriptions/[subscription_id]/srp` | `static/chunks/1urdzw_9t2an3.js` |
| `/account/subscriptions/reactivate` | `static/chunks/2tf6jzxdfhgk1.js` |
| `/account/subscriptions/srp-enroll` | `static/chunks/1izzuv-5d5du4.js` |
| `/account/subscriptions/styles` | `static/chunks/3bjldv7gzig1w.js` |
| `/account/subscriptions/subscription-cancellation-select` | `static/chunks/3tiedbucb22gs.js` |
| `/amazon` | `static/chunks/3x5fa65fckm3t.js` |
| `/approach` | `static/chunks/1wzdv_ztlpw_k.js` |
| `/ccpa-notice-applicants` | `static/chunks/0hgr8mn2wl44_.js` |
| `/ccpa-notice-independent-contractors` | `static/chunks/1son1_b3929ve.js` |
| `/consumer-health-data` | `static/chunks/0qy39e_6jn8jn.js` |
| `/contact` | `static/chunks/00dlj49toaik1.js` |
| `/content-agreement` | `static/chunks/3b3qvr_qtxmhr.js` |
| `/continue` | `static/chunks/2hzu0t8vxvm-a.js` |
| `/earth` | `static/chunks/0wvf-xxtp4wsd.js` |
| `/editorial-clinical-standards` | `static/chunks/2lb9fm0uoqf_q.js` |
| `/entire-world` | `static/chunks/1ha4oys_jo8db.js` |
| `/final-exam` | `static/chunks/06ygtqzqeoqtl.js` |
| `/find-your-routine` | `static/chunks/09a9mt7ws3ego.js` |
| `/join-us` | `static/chunks/1o1od7zeuy1ih.js` |
| `/login` | `static/chunks/3846hxtarvu-s.js` |
| `/lp-cart` | `static/chunks/0_olwwyvc1fl6.js` |
| `/lp/[lp-slug]` | `static/chunks/2gzhivg7kmii5.js` |
| `/onboarding` | `static/chunks/1jbi71i3l60th.js` |
| `/partner/[id]` | `static/chunks/1wj4ffnt8hmpd.js` |
| `/pdp/components/ProductHead` | `static/chunks/1xe241k4e-jvq.js` |
| `/pdp/daily-essentials-duo` | `static/chunks/224sy47zydclp.js` |
| `/pdp/daily-multivitamin` | `static/chunks/2wxfoafskgs_u.js` |
| `/pdp/daily-synbiotic` | `static/chunks/03dkqtdcsmukt.js` |
| `/pdp/daily-synbiotic-refill` | `static/chunks/1csn_sb78y03i.js` |
| `/pdp/energy-focus` | `static/chunks/2rc148v9nj4ck.js` |
| `/pdp/gut-reset` | `static/chunks/3nswb8tj6fbt8.js` |
| `/pdp/holiday-2025` | `static/chunks/01klh08zn_68m.js` |
| `/pdp/how-vs01-works` | `static/chunks/1r40hhum32sv2.js` |
| `/pdp/membernewyears` | `static/chunks/0e8qg5x6cnhgm.js` |
| `/pdp/new-products` | `static/chunks/40bji_5bmloqx.js` |
| `/pdp/pds08-daily-kids-probiotic` | `static/chunks/2axsiiyzlhfmy.js` |
| `/pdp/pds08-daily-kids-probiotic-refill` | `static/chunks/32u7aqn1hws4u.js` |
| `/pdp/products` | `static/chunks/1uca6ctehd_8e.js` |
| `/pdp/sleep-restore` | `static/chunks/0f6hl4yshu4kf.js` |
| `/pdp/vaginal-synbiotic` | `static/chunks/2xi7d4kcxzx9e.js` |
| `/pdp/vaginal-synbiotic-sustain` | `static/chunks/3n9mn64w5qinp.js` |
| `/practitioners` | `static/chunks/2_uv7ri2jhpzm.js` |
| `/privacy-policy` | `static/chunks/2ihzxlqci-azb.js` |
| `/privacy-policy-supplement` | `static/chunks/1_wxsrue45tfj.js` |
| `/recover` | `static/chunks/2olgpvy9yvnv6.js` |
| `/refer` | `static/chunks/04l06npi1hwyv.js` |
| `/reference/am-wk` | `static/chunks/40h6m17bfwi9_.js` |
| `/reference/dm-wk` | `static/chunks/3-xhj53l9zr_o.js` |
| `/reference/pds-wk` | `static/chunks/0yphfwln9le2s.js` |
| `/reference/pm-wk` | `static/chunks/1k1rhxhvnayp2.js` |
| `/reference/syn-wk` | `static/chunks/1srkj51bu34-1.js` |
| `/reference/vs-wk` | `static/chunks/31nffii3k4lso.js` |
| `/reset-password` | `static/chunks/07c0avqkbo0hh.js` |
| `/reviews` | `static/chunks/3srsbgwdxiq1e.js` |
| `/seedlabs` | `static/chunks/41f7m_c01maqz.js` |
| `/seeduniversity` | `static/chunks/09a0mgg9in6ef.js` |
| `/seeduniversitytypeform` | `static/chunks/0rw9__eujhyfl.js` |
| `/social-signon` | `static/chunks/2_u3r6w5ixp3y.js` |
| `/subscription-benefits` | `static/chunks/06s0conocul-g.js` |
| `/subscription-terms` | `static/chunks/3tdeuzyi7z60w.js` |
| `/surveys/ds01-gas-and-bloating` | `static/chunks/2kf5f6y6v5ucf.js` |
| `/surveys/is-am02-right-for-you` | `static/chunks/3qpuo2ooqzlcw.js` |
| `/surveys/is-dm02-right-for-you` | `static/chunks/3ufkmvxuupzmo.js` |
| `/surveys/is-ds01-right-for-you` | `static/chunks/0gvi5xuy--022.js` |
| `/surveys/is-ds01-right-for-you-glp1` | `static/chunks/299_2z40ds9jp.js` |
| `/surveys/is-pm02-right-for-you` | `static/chunks/3gvmfafouseo0.js` |
| `/sustainability` | `static/chunks/25esz_i6qf7mt.js` |
| `/target` | `static/chunks/2agw3822i8ghu.js` |
| `/terms-conditions` | `static/chunks/3kwfvn75-_s48.js` |
| `/testspeed` | `static/chunks/2qfevekswejo1.js` |
| `/verify-account` | `static/chunks/1himz2scv1b1t.js` |
| `sortedPages` | `/, /404, /_app, /_error, /accessibility, /account, /account/home, /account/journey, /account/journey/[product]/[chapter], /account/orders, /account/refer, /account/referral-giveaway, /account/styles, /account/subscriptions, /account/subscriptions/reactivate, /account/subscriptions/srp-enroll, /account/subscriptions/styles, /account/subscriptions/subscription-cancellation-select, /account/subscriptions/[subscription_id]/cancel, /account/subscriptions/[subscription_id]/reactivate, /account/subscriptions/[subscription_id]/srp, /amazon, /api/draft-mode/disable, /api/draft-mode/enable, /api/revalidate, /approach, /ccpa-notice-applicants, /ccpa-notice-independent-contractors, /consumer-health-data, /contact, /content-agreement, /continue, /earth, /editorial-clinical-standards, /entire-world, /final-exam, /find-your-routine, /join-us, /login, /lp/[lp-slug], /lp-cart, /onboarding, /partner/[id], /pdp/components/ProductHead, /pdp/daily-essentials-duo, /pdp/daily-multivitamin, /pdp/daily-synbiotic, /pdp/daily-synbiotic-refill, /pdp/energy-focus, /pdp/gut-reset, /pdp/holiday-2025, /pdp/how-vs01-works, /pdp/membernewyears, /pdp/new-products, /pdp/pds08-daily-kids-probiotic, /pdp/pds08-daily-kids-probiotic-refill, /pdp/products, /pdp/sleep-restore, /pdp/vaginal-synbiotic, /pdp/vaginal-synbiotic-sustain, /practitioners, /privacy-policy, /privacy-policy-supplement, /recover, /refer, /reference/am-wk, /reference/dm-wk, /reference/pds-wk, /reference/pm-wk, /reference/syn-wk, /reference/vs-wk, /reset-password, /reviews, /seedlabs, /seeduniversity, /seeduniversitytypeform, /social-signon, /subscription-benefits, /subscription-terms, /surveys/ds01-gas-and-bloating, /surveys/is-am02-right-for-you, /surveys/is-dm02-right-for-you, /surveys/is-ds01-right-for-you, /surveys/is-ds01-right-for-you-glp1, /surveys/is-pm02-right-for-you, /sustainability, /target, /terms-conditions, /testspeed, /verify-account` |
