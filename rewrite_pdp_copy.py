# -*- coding: utf-8 -*-
"""Reescreve a copy da PDP (daily-synbiotic) para o produto real:
Feminine Balance Gummies — Bacillus coagulans 1B CFU, Hawaiian pineapple 100mg,
vitamina C 20mg, base pectina, 60 gummies / 30 dias.
Aplica em HTML renderizado + payload JSON + chunks do bundle.
"""
import os, glob, json

ROOT = 'C:/Users/Gabriel/seed-clone'
ROOT2 = 'C:/Users/Gabriel/seed-clone-auravie'

# (antigo, novo) — texto puro; substitui em todas as fontes
MAP = [
 # ---------- título / avaliação ----------
 ("Feminine Balance® Daily Intimate Flora", "Feminine Balance Gummies"),
 ("FEMININE BALANCE®", "FEMININE BALANCE"),
 ("15871 Reviews", ""),
 ("Score of 4.8 out of 5 stars", ""),
 ("Based on 15948 reviews", ""),

 # ---------- buybox ----------
 ("Clinically studied spore probiotics and pure Hawaiian pineapple enzymes formulated to balance vaginal pH, eliminate odor at the source, and ease daily bloating.*",
  "Two gummies a day: 1 billion CFUs of Bacillus coagulans, 100 mg of Hawaiian pineapple and 20 mg of vitamin C in a pectin-based chew.*"),
 ("30-day risk-free guarantee. Free US shipping.",
  "60 gummies • 30-day supply • Hawaiian pineapple flavor"),

 # ---------- accordion benefits ----------
 ("Restores natural vaginal pH balance and eliminates odor.*", "Supports a balanced daily feminine routine.*"),
 ("1 Billion CFUs of acid-resistant Bacillus coagulans.*", "1 billion CFUs of Bacillus coagulans in every serving.*"),
 ("Hawaiian Pineapple enzymes to ease bloating and promote freshness.*", "100 mg of Hawaiian pineapple fruit powder.*"),
 ("Noticeable intimate comfort in as little as 7 days.*", "20 mg of vitamin C — 22% of your daily value.*"),

 # ---------- essentials ----------
 ("Feel the difference of a balanced feminine ecosystem.",
  "One strain. Two gummies. A habit you will actually keep."),
 ("Targeted Vaginal Flora", "One Billion CFUs"),
 ("1 Billion CFUs of Bacillus coagulans specifically selected to optimize intimate flora and balance pH.",
  "15 mg of Bacillus coagulans delivers 1 billion CFUs per two-gummy serving."),
 ("Survives Stomach Acid", "Pectin, Never Gelatin"),
 ("Bio-Shield pectin matrix safeguards delicate spore probiotics all the way through digestion.",
  "A plant-set pectin chew — no gelatin, colored with fruit and vegetable juice."),
 ("Pure Hawaiian Pineapple", "Hawaiian Pineapple"),
 ("Active bromelain enzymes digest proteins to ease abdominal bloating and promote natural freshness.",
  "100 mg of Hawaiian pineapple fruit powder with natural pineapple flavor."),
 ("Triple-Tested Purity", "20 mg Vitamin C"),
 ("Clean, vegan, non-GMO formula rigorously tested for heavy metals, allergens, and purity.",
  "20 mg of vitamin C per serving, 10 calories and 0 g of sugar."),

 # ---------- delivery ----------
 ("Our Bio-Shield Pectin Matrix is engineered for targeted delivery to survive gastric acid.",
  "The chew is built on pectin — a plant-based setting agent that holds the gummy together."),
 ("Pectin Bio-Matrix Shield", "Pectin Base"),
 ("Shields live spore probiotics from stomach acid without artificial coatings.",
  "Pectin sets the chew in place of gelatin, which keeps the formula plant-friendly."),
 ("Active Flora Delivery", "Two Gummies Daily"),
 ("Releases 1 Billion CFUs to colonize the gut and vaginal microbiome directly.",
  "Chew two gummies a day, with or without food, morning or night."),

 # ---------- benefits timeline ----------
 ("Targeted benefits you can feel in as little as 7 days.*",
  "What two gummies a day actually give you.*"),
 ("Restores natural vaginal pH acidity", "Supports natural pH balance*"),
 ("Eliminates odor at the root cause", "Supports healthy feminine flora*"),
 ("Noticeable daily freshness", "A habit that takes seconds"),
 ("Replenishes beneficial lactobacilli", "1 billion CFUs of Bacillus coagulans"),
 ("Alleviates intimate itching and irritation", "20 mg vitamin C (22% DV)"),
 ("Maintains protective moisture barrier", "10 calories, 0 g sugar per serving"),
 ("Bromelain enzymes ease abdominal bloating", "100 mg Hawaiian pineapple powder"),
 ("Supports smooth, effortless digestion", "Pectin based — no gelatin"),
 ("Light, comfortable feeling after meals", "Naturally pineapple flavored"),
 ("3 Months", "Daily Ritual"),
 ("Continuous protection against recurrent imbalances", "Chew two gummies, any time of day"),
 ("Reinforces natural mucosal immune barrier", "60 gummies — a full 30-day supply"),
 ("Lasting daily confidence and wellbeing", "Reorder when you are ready, or set a recurring delivery"),

 # ---------- formula bloco ----------
 ("24 strain formula for transformative gut benefits*", "One strain, one billion CFUs, two gummies a day.*"),
 ("224 mg / 38.7 Billion AFU", "15 mg / 1 Billion CFU"),
 ("36 mg / 3.34 Billion AFU", "100 mg / Pineapple"),
 ("13 mg / 4.21 Billion AFU", "20 mg / Vitamin C"),
 ("36 mg / 7.32 Billion AFU", "10 cal / 0 g Sugar"),

 # ---------- comparativo ----------
 ("How FEMININE BALANCE® Compares:", "How Feminine Balance compares:"),
 ("Standard Probiotics", "Typical Gummy Supplements"),
 ("Formulated specifically for vaginal flora & pH", "Formulated for a daily feminine routine"),
 ("Generic gut-only strains", "Undisclosed strain blends"),
 ("Spore-forming Bacillus coagulans survival", "Bacillus coagulans with 1 billion CFUs"),
 ("90% die in stomach acid", "CFU counts rarely disclosed"),
 ("Active Hawaiian Pineapple bromelain enzymes", "100 mg Hawaiian pineapple fruit powder"),
 ("Third-party tested for purity, allergens & heavy metals", "Full ingredient list on every label"),
 ("Delicious pectin gummy with zero gelatin or artificial dyes", "Pectin gummy — no gelatin, no artificial dyes"),
 ("Pills with synthetic fillers", "Hard pills and capsules"),

 # ---------- testing ----------
 ("Rigorous testing that sets a higher standard.", "Everything in the gummy, nothing hidden."),
 ("FEMININE BALANCE® is screened as a full formula for allergens, contaminants, and pesticides—because what’s not in your supplement matters, too.",
  "Two gummies carry 15 mg of Bacillus coagulans, 100 mg of Hawaiian pineapple and 20 mg of vitamin C, set in a pectin base and colored with fruit and vegetable juice."),
 ("Tested for heavy metals, glyphosate, and AMPA", "No gelatin and no artificial dyes"),
 ("Formulated to comply with Prop. 65", "10 calories and 0 g of sugar per serving"),

 # ---------- FAQ ----------
 ("Most women notice greater freshness, reduced bloating, and enhanced daily comfort in as little as 7 days. Long-term flora protection and pH resilience build progressively over 2 to 4 weeks of continuous daily use.",
  "Feminine Balance is a daily supplement, not a quick fix. It is designed to be taken every day, two gummies at a time, as part of a routine you can keep. Judge it by how consistently you can stick with it — that is exactly why it comes as a chew you look forward to."),
 ("When will I feel something?", "How long does one order last?"),
 ("Why should I take Feminine Balance®?", "Why gummies instead of a capsule?"),
 ("How do I take Feminine Balance® Gummies?", "How should I take them?"),
 ("Do I have to sign up for a subscription?", "Can I buy once without a subscription?"),
 ("Yes. We believe that probiotics and prebiotics, alongside diet, nutrition, exercise, and lifestyle, are cornerstone tools to building foundational health. Clinical research shows that continuous, daily intake is the best way to get the most out of your synbiotic. By signing up for a subscription, you’ll easily be able to build FEMININE BALANCE® into your routine. But we want you to feel good about what you’re taking. That’s why we want you to try FEMININE BALANCE®, risk-free for 30 days. You may also reschedule or cancel your subscription easily from your account at any time.",
  "No. You can buy a single order and be done with it. Recurring delivery is offered for people who already know they want to keep going — it is a convenience, never a requirement."),
 ("Your monthly subscription includes a 30-day supply of FEMININE BALANCE®. Your first month’s shipment is your Welcome Kit. It includes a reusable glass jar holding your first month’s supply, some Seed reading materials, and a complimentary travel vial that holds a week’s worth of your FEMININE BALANCE®, so you never miss a day on the go.",
  "A recurring plan ships 60 gummies every 30 days — the same two-a-day serving. You can change the cadence, skip a delivery or stop entirely from your account."),
 ("What does my subscription to Feminine Balance® Daily Intimate Flora include?",
  "What does a recurring delivery include?"),
 ("FEMININE BALANCE® is a clinically studied formulation of 24 probiotic strains and a prebiotic, together providing benefits around gastrointestinal function and whole body health by increasing beneficial bacteria in the gut, supporting the gut barrier, and stimulating production of beneficial metabolites.",
  "Feminine Balance is built on one strain: Bacillus coagulans, paired with Hawaiian pineapple fruit powder and vitamin C, in a pectin gummy. Each serving is two gummies."),
 ("What is Feminine Balance® Daily Intimate Flora?", "What is Feminine Balance Gummies?"),
 ("Do I need to refrigerate my Feminine Balance® Daily Intimate Flora", "Do I need to refrigerate it?"),
 ("No refrigeration necessary.", "No. It is a shelf-stable gummy — store it somewhere dry and out of direct sun."),
 ("FEMININE BALANCE® is tested for: Dairy, Gluten, Soy, GMOs, Nuts, Shellfish, Sesame, Glyphosate/AMPA, and 14 classes of allergens defined by European Food and Safety Authority (EFSA) It adheres to the following diets: Vegan • Vegetarian • Ketogenic • Gluten-Free • Intermittent Fasting",
  "The formula is made without gluten, soy and dairy, and it is set with pectin instead of gelatin, so it fits vegan and vegetarian diets."),
 ("If for any reason you are not satisfied with your purchase, you may request a refund within 30 days of delivery of your first order. We’ll refund you for the full cost of the product less shipping, VAT, and duties—no questions asked. Refunds apply to your first order only, not any subsequent shipments. For all subsequent shipments, you may reschedule or cancel at any time in your account. Note that Sustainable Refill Program orders are considered final sale 30 days after delivery.",
  "Return and refund terms are shown at checkout before you pay. If something is wrong with your order, contact support and we will sort it out."),
 ("What is your 30 day risk-free guarantee? Do you accept returns?", "What if I need to return an order?"),
 ("As with any dietary supplement or new health protocol contemplated during pregnancy or lactation, we recommend speaking with your physician or obstetrician before you start consuming Feminine Balance® Daily Intimate Flora.",
  "If you are pregnant, nursing, taking medication or managing a condition, talk to your physician before adding any supplement to your routine."),
 ("Yes—we ship to many countries internationally.", "Shipping options and delivery windows are confirmed at checkout."),

 # ---------- reviews (resíduos de marca de terceiro) ----------
 ("I have never had a healthier belly, In my life since I started taking Seed. Nothing even close. It has been life changing!",
  "I have never had a healthier belly. Nothing even close."),
]

# strings que não devem existir em nenhum lugar da página
BANIDOS = ["Seed", "DS-01", "24 strain", "clinically", "Clinically", "vaginal", "Vaginal",
           "odor", "Odor", "risk-free", "Free US shipping", "®", "synbiotic", "Synbiotic",
           "lactobacilli", "Prop. 65", "glyphosate"]

def alvos(raiz):
    f = [os.path.join(raiz, 'daily-synbiotic.html')]
    f += glob.glob(os.path.join(raiz, '_next/static/chunks/*.js'))
    return f

rel = []
for raiz in (ROOT, ROOT2):
    for path in alvos(raiz):
        try:
            src = open(path, 'r', encoding='utf-8', errors='ignore').read()
        except Exception as e:
            rel.append({'arquivo': path, 'erro': str(e)}); continue
        orig = src
        hits = {}
        for old, new in MAP:
            n = src.count(old)
            if n:
                src = src.replace(old, new)
                hits[old[:60]] = n
        if src != orig:
            open(path, 'w', encoding='utf-8').write(src)
            rel.append({'arquivo': path.replace(ROOT, '').replace(ROOT2, 'AU'),
                        'substituicoes': hits})

print(json.dumps(rel, ensure_ascii=False, indent=1))
PY
