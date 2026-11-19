import os

content = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>AURAVIE • The Science Behind Feminine Balance®</title>
  <meta name="description" content="Discover the clinical science, biofermentation, strain taxonomy, and bio-shield delivery behind AURAVIE Feminine Balance®." />
  <link rel="preload" href="/fonts/SeedSans-Light-subset.woff2" as="font" crossorigin="anonymous" />
  <link rel="preload" href="/fonts/SeedSans-Regular-subset.woff2" as="font" crossorigin="anonymous" />
  <link rel="preload" href="/fonts/SeedSans-Medium-subset.woff2" as="font" crossorigin="anonymous" />
  <link rel="stylesheet" href="/_next/static/chunks/0oud8amkle5q_.css" />
  <link rel="stylesheet" href="/_next/static/chunks/1xtg3qe9tm503.css" />

  <style>
    :root {
      --color-primary-seed-green: #162E25;
      --text-primary: #162E25;
      --bg-cream: #FBF9F6;
      --bg-blush: #F7EDF2;
      --rose-accent: #B24A72;
      --rose-deep: #6B2040;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Seed Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--bg-cream);
      color: #2D3330;
      -webkit-font-smoothing: antialiased;
    }
    * { box-sizing: border-box; }

    /* Top Sticky Navigation */
    header.science-header {
      position: sticky;
      top: 0;
      background: rgba(251, 249, 246, 0.95);
      backdrop-filter: blur(12px);
      z-index: 100;
      border-bottom: 1px solid rgba(22, 46, 37, 0.08);
      padding: 1.25rem 2.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .header-logo {
      font-size: 1.5rem;
      font-weight: 500;
      color: var(--color-primary-seed-green);
      text-decoration: none;
      letter-spacing: -0.03em;
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
    .header-logo span.dot {
      width: 8px;
      height: 8px;
      background-color: var(--rose-accent);
      border-radius: 50%;
      display: inline-block;
    }
    nav.header-nav {
      display: flex;
      align-items: center;
      gap: 2rem;
    }
    nav.header-nav a {
      color: var(--color-primary-seed-green);
      text-decoration: none;
      font-size: 0.95rem;
      font-weight: 400;
      transition: color 0.2s;
    }
    nav.header-nav a:hover {
      color: var(--rose-accent);
    }
    .btn-header-shop {
      background-color: var(--color-primary-seed-green);
      color: #fff !important;
      padding: 0.6rem 1.4rem;
      border-radius: 2rem;
      font-weight: 450;
      transition: all 0.2s;
    }
    .btn-header-shop:hover {
      background-color: var(--rose-accent) !important;
      transform: translateY(-1px);
    }

    /* Sub-nav Secondary Bar (Like Seed's Chapter Bar) */
    .chapters-subnav {
      background: #fff;
      border-bottom: 1px solid rgba(22, 46, 37, 0.08);
      padding: 0.85rem 2rem;
      display: flex;
      justify-content: center;
      gap: 2.5rem;
      position: sticky;
      top: 69px;
      z-index: 90;
      overflow-x: auto;
    }
    .chapters-subnav a {
      color: #6C7A74;
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      white-space: nowrap;
      transition: color 0.2s;
    }
    .chapters-subnav a:hover, .chapters-subnav a.active {
      color: var(--color-primary-seed-green);
      border-bottom: 2px solid var(--rose-accent);
      padding-bottom: 0.2rem;
    }

    /* Hero Section */
    section.science-hero {
      padding: 6rem 2rem 5rem;
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }
    .hero-eyebrow {
      font-size: 0.85rem;
      font-weight: 550;
      color: var(--rose-accent);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }
    h1.hero-title {
      font-size: clamp(2.8rem, 5.5vw, 4.8rem);
      color: var(--color-primary-seed-green);
      line-height: 1.08;
      letter-spacing: -0.035em;
      margin: 0 auto 1.75rem;
      max-width: 960px;
      font-weight: 350;
    }
    p.hero-subtitle {
      font-size: clamp(1.15rem, 2vw, 1.4rem);
      color: #4A5450;
      max-width: 780px;
      margin: 0 auto 3rem;
      line-height: 1.55;
    }

    /* Chapter Layout (1:1 with Seed.com) */
    .chapter-section {
      padding: 6rem 2rem;
      max-width: 1240px;
      margin: 0 auto;
      border-top: 1px solid rgba(22, 46, 37, 0.1);
    }
    .chapter-grid {
      display: grid;
      grid-template-columns: 120px 1fr 1fr;
      gap: 3.5rem;
      align-items: flex-start;
    }
    @media (max-width: 960px) {
      .chapter-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
    .chapter-number {
      font-size: 2.2rem;
      font-weight: 350;
      color: var(--rose-accent);
      letter-spacing: -0.02em;
    }
    .chapter-heading-area h2 {
      font-size: clamp(2.2rem, 3.5vw, 3.2rem);
      color: var(--color-primary-seed-green);
      letter-spacing: -0.03em;
      line-height: 1.15;
      margin: 0 0 1.5rem;
      font-weight: 350;
    }
    .chapter-heading-area p.lead {
      font-size: 1.15rem;
      line-height: 1.6;
      color: #4A5450;
    }
    .chapter-content-box {
      background: #fff;
      border-radius: 2rem;
      padding: 2.75rem;
      border: 1px solid rgba(22, 46, 37, 0.08);
      box-shadow: 0 10px 30px rgba(22, 46, 37, 0.03);
    }
    .chapter-content-box h3 {
      font-size: 1.4rem;
      color: var(--color-primary-seed-green);
      margin: 0 0 1rem;
      font-weight: 450;
    }
    .chapter-content-box p {
      font-size: 1rem;
      line-height: 1.65;
      color: #4A5450;
      margin: 0 0 1.5rem;
    }
    .figure-caption {
      font-size: 0.85rem;
      color: #7A8782;
      font-style: italic;
      margin-top: 0.75rem;
      line-height: 1.4;
    }

    /* Scientific Visual Cards */
    .media-card-rounded {
      border-radius: 2rem;
      overflow: hidden;
      border: 1px solid rgba(22, 46, 37, 0.08);
      box-shadow: 0 15px 35px rgba(22, 46, 37, 0.06);
      margin-bottom: 2rem;
      background: #000;
    }
    .media-card-rounded img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
    }

    /* Taxonomy Table */
    .taxonomy-card {
      background: var(--bg-blush);
      border-radius: 1.5rem;
      padding: 1.75rem 2rem;
      margin-top: 2rem;
      border: 1px solid rgba(178, 74, 114, 0.2);
    }
    .taxonomy-header {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--rose-accent);
      font-weight: 600;
      margin-bottom: 1rem;
    }
    .taxonomy-row {
      display: flex;
      justify-content: space-between;
      padding: 0.6rem 0;
      border-bottom: 1px solid rgba(178, 74, 114, 0.12);
      font-size: 0.95rem;
    }
    .taxonomy-row:last-child {
      border-bottom: none;
    }
    .taxonomy-row span.label {
      color: #6C7A74;
    }
    .taxonomy-row span.val {
      color: var(--color-primary-seed-green);
      font-weight: 500;
      font-family: monospace;
    }

    /* Advisory Board Section */
    section.advisory-section {
      background: #fff;
      padding: 7rem 2rem;
      border-top: 1px solid rgba(22, 46, 37, 0.1);
    }
    .advisory-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .advisory-header {
      text-align: center;
      max-width: 800px;
      margin: 0 auto 5rem;
    }
    .advisory-header h2 {
      font-size: clamp(2.2rem, 3.8vw, 3.4rem);
      color: var(--color-primary-seed-green);
      letter-spacing: -0.03em;
      margin: 0 0 1.25rem;
      font-weight: 350;
    }
    .advisory-header p {
      font-size: 1.15rem;
      color: #4A5450;
      line-height: 1.6;
    }
    .advisors-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 2.5rem;
    }
    .advisor-card {
      text-align: left;
    }
    .advisor-photo {
      border-radius: 1.75rem;
      overflow: hidden;
      aspect-ratio: 4 / 5;
      background-color: var(--bg-blush);
      margin-bottom: 1.25rem;
      border: 1px solid rgba(22, 46, 37, 0.08);
    }
    .advisor-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .advisor-name {
      font-size: 1.2rem;
      color: var(--color-primary-seed-green);
      margin: 0 0 0.35rem;
      font-weight: 500;
    }
    .advisor-role {
      font-size: 0.85rem;
      color: var(--rose-accent);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }
    .advisor-bio {
      font-size: 0.9rem;
      color: #6C7A74;
      line-height: 1.5;
    }

    /* Final CTA */
    section.science-cta {
      background: #162E25;
      color: #fff;
      padding: 7rem 2rem;
      text-align: center;
    }
    section.science-cta h2 {
      font-size: clamp(2.4rem, 4vw, 3.6rem);
      letter-spacing: -0.03em;
      margin: 0 0 1.25rem;
      font-weight: 350;
      color: #fff;
    }
    section.science-cta p {
      font-size: 1.2rem;
      color: rgba(255, 255, 255, 0.85);
      max-width: 680px;
      margin: 0 auto 2.75rem;
      line-height: 1.6;
    }
    .btn-large-cta {
      display: inline-block;
      background: linear-gradient(135deg, #B24A72 0%, #8C244E 100%);
      color: #fff;
      text-decoration: none;
      padding: 1.2rem 3.2rem;
      border-radius: 3rem;
      font-size: 1.15rem;
      font-weight: 500;
      box-shadow: 0 10px 30px rgba(178, 74, 114, 0.4);
      transition: all 0.25s ease;
    }
    .btn-large-cta:hover {
      transform: translateY(-2px);
      box-shadow: 0 16px 40px rgba(178, 74, 114, 0.55);
    }

    /* Footer Cleaned */
    footer.science-footer {
      background-color: #0F201A;
      color: #fff;
      padding: 4.5rem 2rem 3rem;
    }
    .footer-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 3.5rem;
      padding-bottom: 3.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .footer-brand {
      max-width: 380px;
    }
    .footer-brand .logo {
      font-size: 1.4rem;
      font-weight: 500;
      margin-bottom: 1rem;
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
    .footer-brand .logo span.dot {
      width: 7px;
      height: 7px;
      background: var(--rose-accent);
      border-radius: 50%;
    }
    .footer-brand p {
      font-size: 0.95rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.65);
    }
    .footer-links-group {
      display: flex;
      gap: 4.5rem;
      flex-wrap: wrap;
    }
    .footer-col h4 {
      font-size: 0.85rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.45);
      margin: 0 0 1.25rem;
    }
    .footer-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .footer-col li {
      margin-bottom: 0.75rem;
    }
    .footer-col a {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      font-size: 0.92rem;
      transition: color 0.2s;
    }
    .footer-col a:hover {
      color: #fff;
    }
    .footer-bottom {
      max-width: 1200px;
      margin: 2rem auto 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      font-size: 0.82rem;
      color: rgba(255, 255, 255, 0.45);
    }
  </style>
</head>
<body>

  <!-- Top Navigation -->
  <header class="science-header">
    <a href="/" class="header-logo">AURAVIE <span class="dot"></span></a>
    <nav class="header-nav">
      <a href="/products">Shop Routine</a>
      <a href="/science" style="font-weight:500; color:var(--rose-accent);">Science</a>
      <a href="/daily-synbiotic">Feminine Balance®</a>
      <a href="/daily-synbiotic" class="btn-header-shop">Get Started</a>
    </nav>
  </header>

  <!-- Secondary Chapters Sub-navigation (Seed.com style) -->
  <div class="chapters-subnav">
    <a href="#overview" class="active">Overview</a>
    <a href="#strains">01 Strains</a>
    <a href="#biofermentation">02 Biofermentation</a>
    <a href="#validation">03 Validation</a>
    <a href="#shime">04 SHIME® Gastro-Model</a>
    <a href="#testing">05 Testing Standards</a>
    <a href="#scientists">Advisory Board</a>
  </div>

  <!-- Hero Section -->
  <section class="science-hero" id="overview">
    <div class="hero-eyebrow">The Science of Feminine Microecology</div>
    <h1 class="hero-title">For women’s wellness, by precision science.</h1>
    <p class="hero-subtitle">
      Our process starts with microbial strain validation through targeted biofermentation, spore stabilization, gastrointestinal transit testing, and human clinical research.
    </p>

    <!-- Main Visual Hero -->
    <div class="media-card-rounded">
      <img src="/viacap_microbial_pink.jpg" alt="Vaginal Microbiome Metagenomic Sequencing" />
    </div>
    <div class="figure-caption">Fig. 1 — Confocal microscopy of active spore-forming microbial flora colonizing the mucosal barrier in the presence of natural Hawaiian pineapple enzymes.</div>
  </section>

  <!-- Chapter 01: Strains -->
  <section class="chapter-section" id="strains">
    <div class="chapter-grid">
      <div class="chapter-number">01</div>
      <div class="chapter-heading-area">
        <h2>Strains & Bio-Abundance</h2>
        <p class="lead">
          We identify, characterize, and isolate targeted spore-forming probiotics based on clinical and mechanistic data validated at research institutions across the globe.
        </p>

        <div class="taxonomy-card">
          <div class="taxonomy-header">Strain Taxonomy & Specification</div>
          <div class="taxonomy-row">
            <span class="label">Genus</span>
            <span class="val">Bacillus</span>
          </div>
          <div class="taxonomy-row">
            <span class="label">Species</span>
            <span class="val">coagulans</span>
          </div>
          <div class="taxonomy-row">
            <span class="label">Active CFU Count</span>
            <span class="val">1 Billion CFUs / dose</span>
          </div>
          <div class="taxonomy-row">
            <span class="label">Natural Enzyme</span>
            <span class="val">Hawaiian Pineapple (Ananas comosus) 100mg</span>
          </div>
          <div class="taxonomy-row">
            <span class="label">Antioxidant Cofactor</span>
            <span class="val">Ascorbic Acid (Vitamin C) 20mg</span>
          </div>
        </div>
      </div>

      <div class="chapter-content-box">
        <h3>Research-Derived Dosage</h3>
        <p>
          We select our strains based on robust clinical and mechanistic research, preserving the biologically active dose of 1 Billion CFUs in every serving. Furthermore, our spore technology ensures that the full potency of live and active bacteria is delivered at or above label claim throughout the entire shelf life, without needing refrigeration or special storage.
        </p>

        <h3>Vaginal pH Acidification</h3>
        <p>
          Unlike generic probiotics that degrade in the stomach, our strain bank consists of spore-forming bacteria that actively synthesize L(+) lactic acid upon arrival in the intestinal and intimate tracts. This acidifies the local microenvironment into the optimal pH range of 3.8 to 4.5, effectively neutralizing odor-causing compounds at the root.
        </p>

        <div class="media-card-rounded" style="margin-top: 1.5rem; background: #fff; text-align: center; padding: 1.5rem;">
          <img src="/science_strain_density_plot.png" alt="Microbial density plot" style="max-height: 280px; width: auto; margin: 0 auto;" />
        </div>
        <div class="figure-caption">Fig. 2 — 2D kernel density plot of viable <em>Bacillus coagulans</em> cellular clusters showing high-abundance replication zones.</div>
      </div>
    </div>
  </section>

  <!-- Chapter 02: Biofermentation -->
  <section class="chapter-section" id="biofermentation">
    <div class="chapter-grid">
      <div class="chapter-number">02</div>
      <div class="chapter-heading-area">
        <h2>Biofermentation & Purity</h2>
        <p class="lead">
          This metabolic process—used by beneficial bacteria to generate energy for cell growth and multiplication—is how we culture our probiotic strains with exacting precision.
        </p>
      </div>

      <div class="chapter-content-box" style="grid-column: span 2;">
        <h3>Precision Temperature & pH Culturing</h3>
        <p>
          Bacteria are sensitive biological entities. They must be cultured with utmost care to ensure viability. We optimize biofermentation conditions for pH, strain purity, temperature, oxygenation, and 28 other proprietary parameters. 
        </p>
        <p>
          Our fermentation culture media are 100% free from animal tissue, dairy, soy, and synthetic binders, ensuring a hypoallergenic, vegan formulation that meets the highest pharmacological standards.
        </p>
        
        <div class="media-card-rounded">
          <img src="/science_biofermentation_liquid.png" alt="Microscopic biofermentation droplets" />
        </div>
        <div class="figure-caption">Fig. 3 — Microscopic imaging of biofermentation micro-droplets optimizing sterile oxygenation, pH stability, and spore viability.</div>
      </div>
    </div>
  </section>

  <!-- Chapter 03: Validation -->
  <section class="chapter-section" id="validation">
    <div class="chapter-grid">
      <div class="chapter-number">03</div>
      <div class="chapter-heading-area">
        <h2>Validation & Metagenomics</h2>
        <p class="lead">
          We utilize high-resolution laser flow cytometry and whole-genome metagenomic sequencing to verify cellular viability down to individual microbial units.
        </p>
      </div>

      <div style="grid-column: span 2; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
        <div class="chapter-content-box">
          <h3>Laser Flow Cytometry (AFU Counting)</h3>
          <p>
            During this process, cells are selectively tagged with fluorescent markers and counted individually by a laser as they pass through a calibrated micro-capillary tube. This provides an exact measurement of viable, active probiotic cells—far surpassing archaic colony-forming unit (CFU) petri dish approximations.
          </p>
          <div class="media-card-rounded" style="margin-top: 1.25rem;">
            <img src="/science_flow_cytometry.png" alt="2D Flow Cytometry Density Plot" />
          </div>
          <div class="figure-caption">Fig. 4 — High-resolution 2D flow cytometry scatter density plot differentiating live viable cells (red high-density clusters) from cellular debris.</div>
        </div>

        <div class="chapter-content-box">
          <h3>Whole-Genome Sequencing</h3>
          <p>
            Every production lot of AURAVIE Feminine Balance® undergoes end-to-end whole-genome testing—applying nanopore and shotgun sequencing of microbial DNA to genetically validate strain purity and rule out genetic drift or unwanted bacterial contamination.
          </p>
          <div class="media-card-rounded" style="margin-top: 1.25rem; background: #fff; padding: 1.25rem; text-align: center;">
            <img src="/science_whole_genome_circos.png" alt="Circos Plot Chromosome Map" style="max-height: 280px; width: auto; margin: 0 auto;" />
          </div>
          <div class="figure-caption">Fig. 5 — Circular Circos genomic map (~2.42 Mb) demonstrating intact genetic stability, GC-skew balance, and complete absence of antibiotic-resistance transfer genes.</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Chapter 04: SHIME Gastro-Simulation Model -->
  <section class="chapter-section" id="shime">
    <div class="chapter-grid">
      <div class="chapter-number">04</div>
      <div class="chapter-heading-area">
        <h2>SHIME® Digestive Transit Simulation</h2>
        <p class="lead">
          To evaluate real-world survival, our formulation is subjected to the Simulator of the Human Intestinal Microbial Ecosystem (SHIME®)—the gold standard in digestive modeling.
        </p>
      </div>

      <div class="chapter-content-box" style="grid-column: span 2;">
        <h3>Surviving the Gastric Barrier</h3>
        <p>
          The human stomach presents a severe biochemical barrier with pH values as low as 1.5. In SHIME® validation trials simulating food uptake, peristalsis, and aggressive bile acid exposure, AURAVIE’s Bio-Shield Pectin Matrix demonstrated near 100% cell viability:
        </p>
        <ul style="line-height: 1.8; color: #4A5450; padding-left: 1.25rem;">
          <li><strong>0 to 90 Minutes (Stomach):</strong> Spore shell remains completely intact through simulated gastric acid (pH 1.8).</li>
          <li><strong>90 to 180 Minutes (Small Intestine):</strong> Pectin matrix buffers bile salts and pancreatic enzymes without premature degradation.</li>
          <li><strong>Post-180 Minutes (Intimate Colonization):</strong> Maximal release of viable probiotics, maintaining starting potency (100% survival rate).</li>
        </ul>

        <div class="media-card-rounded" style="margin-top: 2rem;">
          <img src="/science_study_pineapple.jpg" alt="Pineapple Bromelain & Pectin Matrix" />
        </div>
        <div class="figure-caption">Fig. 6 — Dual-action synergy: pure Hawaiian pineapple extract paired with fruit pectin matrix for proteolytic de-bloat and flora delivery.</div>
      </div>
    </div>
  </section>

  <!-- Chapter 05: Testing Standards -->
  <section class="chapter-section" id="testing">
    <div class="chapter-grid">
      <div class="chapter-number">05</div>
      <div class="chapter-heading-area">
        <h2>Testing & Quality Standards</h2>
        <p class="lead">
          Screened as a full finished formula for allergens, heavy metals, glyphosate, and contaminants. Because what’s not in your supplement matters just as much.
        </p>
      </div>

      <div class="chapter-content-box">
        <h3>14 Major Allergens Excluded</h3>
        <p>Tested and certified free of dairy, gluten, soy, nuts, shellfish, sesame, corn, eggs, and synthetic preservatives according to strict EFSA guidelines.</p>
      </div>

      <div class="chapter-content-box">
        <h3>Heavy Metals & Pesticides</h3>
        <p>Full-spectrum screening for lead, arsenic, cadmium, mercury, glyphosate, and AMPA, fully compliant with California Proposition 65 standards.</p>
      </div>
    </div>
  </section>

  <!-- Scientific & Clinical Advisory Board (1:1 with Seed's format) -->
  <section class="advisory-section" id="scientists">
    <div class="advisory-container">
      <div class="advisory-header">
        <h2>Our Scientific & Clinical Advisory Board</h2>
        <p>
          Our board consists of world-renowned clinicians and researchers in microbiology, host-microbe interactions, gastroenterology, and women’s reproductive health.
        </p>
      </div>

      <div class="advisors-grid">
        <div class="advisor-card">
          <div class="advisor-photo">
            <img src="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,c_fill,g_face,w_400,ar_4:6/v1602832821/we/jacques-ravel_d7fnc7.png" alt="Jacques Ravel, PhD" />
          </div>
          <h3 class="advisor-name">Jacques Ravel, PhD</h3>
          <div class="advisor-role">Microbiology & Vaginal Flora Lead</div>
          <p class="advisor-bio">Professor of Microbiology and Immunology, pioneer in vaginal microbiome metagenomics and intimate host-microbe ecology.</p>
        </div>

        <div class="advisor-card">
          <div class="advisor-photo">
            <img src="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,c_fill,g_face,w_400,ar_4:6/v1770746695/Jane_van_Dis.webp" alt="Jane van Dis, MD" />
          </div>
          <h3 class="advisor-name">Jane van Dis, MD</h3>
          <div class="advisor-role">Clinical Advisory Board • OB/GYN</div>
          <p class="advisor-bio">Obstetrician-gynecologist, clinical leader in women’s reproductive health and evidence-based intimate wellness.</p>
        </div>

        <div class="advisor-card">
          <div class="advisor-photo">
            <img src="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,c_fill,g_face,w_400,ar_4:6/v1770746446/Susan_Kellogg_Option_1.jpg" alt="Susan Kellogg-Spadt, PhD" />
          </div>
          <h3 class="advisor-name">Susan Kellogg-Spadt, PhD, CRNP</h3>
          <div class="advisor-role">Director of Clinical Medicine</div>
          <p class="advisor-bio">Specialist in vulvovaginal disorders, clinical researcher on intimate pH balance and mucosal membrane defense.</p>
        </div>

        <div class="advisor-card">
          <div class="advisor-photo">
            <img src="https://res.cloudinary.com/dljz0lko8/image/upload/f_auto,q_auto,c_fill,g_face,w_400,ar_4:6/v1602832826/we/gregor-reid_eg6rdi.png" alt="Gregor Reid, PhD, MBA" />
          </div>
          <h3 class="advisor-name">Gregor Reid, PhD, MBA</h3>
          <div class="advisor-role">Probiotic Science Advisor</div>
          <p class="advisor-bio">Former President of the International Scientific Association for Probiotics and Prebiotics (ISAPP), leader in lactobacilli therapy.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Final Call to Action -->
  <section class="science-cta">
    <h2>Experience precision science in your daily routine.</h2>
    <p>Join over 100,000 women who restored balance, confidence, and comfort with AURAVIE Feminine Balance®.</p>
    <a href="/daily-synbiotic" class="btn-large-cta">Shop Feminine Balance® Routine</a>
  </section>

  <!-- Cleaned Footer -->
  <footer class="science-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="logo">AURAVIE <span class="dot"></span></div>
        <p>Pioneering intimate microbiome science for women’s daily flora and intimate harmony since 2024.</p>
      </div>

      <div class="footer-links-group">
        <div class="footer-col">
          <h4>Products</h4>
          <ul>
            <li><a href="/products">Shop Routine</a></li>
            <li><a href="/daily-synbiotic">Feminine Balance®</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>About</h4>
          <ul>
            <li><a href="/science">Science</a></li>
            <li><a href="/standards">Clinical Standards</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Help</h4>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/contact">Contact Support</a></li>
            <li><a href="/track">Track Order</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="/terms">Terms of Service</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/accessibility">Accessibility</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div>© 2026 Auravie (Auravie Health, Inc.) All rights reserved.</div>
      <div>*These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure or prevent any disease.</div>
    </div>
  </footer>

</body>
</html>
'''

for target_dir in ['C:/Users/Gabriel/seed-clone', 'C:/Users/Gabriel/seed-clone-auravie']:
    target_path = os.path.join(target_dir, 'science.html')
    with open(target_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Written {len(content)} bytes to {target_path}")
