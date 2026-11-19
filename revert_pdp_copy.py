# -*- coding: utf-8 -*-
"""Reverte as 3 passadas de reescrita da copy da PDP (desfazer).
Ordem LIFO: passada 3 -> 2 -> 1.
"""
import json, os, glob

ROOTS = ['C:/Users/Gabriel/seed-clone', 'C:/Users/Gabriel/seed-clone-auravie']

# ---- passada 3 (invertida) ----
P3 = [
 ("One Named Strain", "Diverse Probiotic Strains"),
 ("15 mg of Bacillus coagulans per serving - a single strain, named on the label.",
  "24 strains support microbial diversity, the foundation of a healthy gut."),
 ("Pectin, Not Gelatin", "Engineered to Survive"),
 ("A pectin-set chew that carries the strain without any gelatin.",
  "ViaCap\u00ae delivery system safeguards probiotics all the way to the colon."),
 ("Hawaiian Pineapple", "Feeds Good Gut Microbes"),
 ("100 mg of Hawaiian pineapple fruit powder and 20 mg of vitamin C per serving.",
  "Non-fiber prebiotic feeds beneficial gut microbes."),
 ("Two Gummies a Day", "Clinically Tested Formulation"),
 ("Chew two gummies daily, with or without food, morning or night.",
  "Clinically tested in full formulation, randomized, placebo-controlled clinical trials."),
 ("A pectin chew that carries one strain, in a dose you can read on the label.",
  "Unlike many probiotics, DS-01\u00ae makes it to the gut alive."),
 ("<sup>**</sup>for adults building a simple daily feminine wellness habit",
  "<sup>**</sup>for women seeking daily vaginal pH balance, odor defense, and digestive comfort"),
 ("<h3>Review summary</h3>", "<h3>AI Generated Review Summary</h3>"),
 ("/daily-synbiotic", "https://seed.com/daily-synbiotic"),
]

# ---- passada 2 (invertida) ----
P2 = [
 ("One order, or every month. You decide.", "One order. Nothing left to arrange."),
 ("Buy It Once", "The Complete Set"),
 ("One payment, 60 gummies, 30 days. Nothing renews, nothing to cancel later.",
  "Your ritual arrives whole \u2014 the jar you refill, the vial you carry, thirty days of Feminine Balance\u00ae."),
 ("60 Gummies", "Refillable Glass Jar"),
 ("Two a day, 30 days", "Kept on your counter, refilled for good"),
 ("Glass Travel Vial", "Glass Travel Vial"),
 ("Natural fruit flavor", "For the days you're away"),
 ("Pectin chew, no gelatin", "30-day supply \u2022 60 capsules"),
 ("Recurring Delivery", "Your Supply, Your Terms"),
 ("Only if you want it. Same two-a-day serving, shipped every 30 days, stop whenever.",
  "Purchase once. Nothing renews on your behalf \u2014 choose the span that suits you."),
 ("Every 30 Days", "One Month"),
 ("Pause Anytime", "Three Months"),
 ("No Lock-In", "Six Months"),
 ("From your account", "90-day supply \u2022 180 capsules"),
 ("Cancel whenever", "180-day supply \u2022 360 capsules"),
 ("/bundle_upsell_pouch.png", "/sustain_welcome_kit.jpg"),
 ("/auravie_pdp_pouch_rotates.gif", "/sustain_refill_pouch.jpg"),
]

# ---- passada 1 (invertida) ----
P1 = [
 ("Feminine Balance Gummies", "Feminine Balance\u00ae Daily Intimate Flora"),
 ("FEMININE BALANCE", "FEMININE BALANCE\u00ae"),
 ("Two gummies a day: 1 billion CFUs of Bacillus coagulans, 100 mg of Hawaiian pineapple and 20 mg of vitamin C in a pectin-based chew.*",
  "Clinically studied spore probiotics and pure Hawaiian pineapple enzymes formulated to balance vaginal pH, eliminate odor at the source, and ease daily bloating.*"),
 ("60 gummies \u2022 30-day supply \u2022 Hawaiian pineapple flavor",
  "30-day risk-free guarantee. Free US shipping."),
 ("Supports a balanced daily feminine routine.*", "Restores natural vaginal pH balance and eliminates odor.*"),
 ("1 billion CFUs of Bacillus coagulans in every serving.*", "1 Billion CFUs of acid-resistant Bacillus coagulans.*"),
 ("100 mg of Hawaiian pineapple fruit powder.*", "Hawaiian Pineapple enzymes to ease bloating and promote freshness.*"),
 ("20 mg of vitamin C \u2014 22% of your daily value.*", "Noticeable intimate comfort in as little as 7 days.*"),
 ("One strain. Two gummies. A habit you will actually keep.",
  "Feel the difference of a balanced feminine ecosystem."),
 ("One Billion CFUs", "Targeted Vaginal Flora"),
 ("15 mg of Bacillus coagulans delivers 1 billion CFUs per two-gummy serving.",
  "1 Billion CFUs of Bacillus coagulans specifically selected to optimize intimate flora and balance pH."),
 ("Pectin, Never Gelatin", "Survives Stomach Acid"),
 ("A plant-set pectin chew \u2014 no gelatin, colored with fruit and vegetable juice.",
  "Bio-Shield pectin matrix safeguards delicate spore probiotics all the way through digestion."),
 ("Pure Hawaiian Pineapple", "Pure Hawaiian Pineapple"),
 ("100 mg of Hawaiian pineapple fruit powder with natural pineapple flavor.",
  "Active bromelain enzymes digest proteins to ease abdominal bloating and promote natural freshness."),
 ("20 mg Vitamin C", "Triple-Tested Purity"),
 ("20 mg of vitamin C per serving, 10 calories and 0 g of sugar.",
  "Clean, vegan, non-GMO formula rigorously tested for heavy metals, allergens, and purity."),
 ("The chew is built on pectin \u2014 a plant-based setting agent that holds the gummy together.",
  "Our Bio-Shield Pectin Matrix is engineered for targeted delivery to survive gastric acid."),
 ("Pectin Base", "Pectin Bio-Matrix Shield"),
 ("Pectin sets the chew in place of gelatin, which keeps the formula plant-friendly.",
  "Shields live spore probiotics from stomach acid without artificial coatings."),
 ("Two Gummies Daily", "Active Flora Delivery"),
 ("Chew two gummies a day, with or without food, morning or night.",
  "Releases 1 Billion CFUs to colonize the gut and vaginal microbiome directly."),
 ("What two gummies a day actually give you.*", "Targeted benefits you can feel in as little as 7 days.*"),
 ("Supports natural pH balance*", "Restores natural vaginal pH acidity"),
 ("Supports healthy feminine flora*", "Eliminates odor at the root cause"),
 ("A habit that takes seconds", "Noticeable daily freshness"),
 ("1 billion CFUs of Bacillus coagulans", "Replenishes beneficial lactobacilli"),
 ("20 mg vitamin C (22% DV)", "Alleviates intimate itching and irritation"),
 ("10 calories, 0 g sugar per serving", "Maintains protective moisture barrier"),
 ("100 mg Hawaiian pineapple powder", "Bromelain enzymes ease abdominal bloating"),
 ("Pectin based \u2014 no gelatin", "Supports smooth, effortless digestion"),
 ("Naturally pineapple flavored", "Light, comfortable feeling after meals"),
 ("Daily Ritual", "3 Months"),
 ("Chew two gummies, any time of day", "Continuous protection against recurrent imbalances"),
 ("60 gummies \u2014 a full 30-day supply", "Reinforces natural mucosal immune barrier"),
 ("Reorder when you are ready, or set a recurring delivery", "Lasting daily confidence and wellbeing"),
 ("One strain, one billion CFUs, two gummies a day.*", "24 strain formula for transformative gut benefits*"),
 ("15 mg / 1 Billion CFU", "224 mg / 38.7 Billion AFU"),
 ("100 mg / Pineapple", "36 mg / 3.34 Billion AFU"),
 ("20 mg / Vitamin C", "13 mg / 4.21 Billion AFU"),
 ("10 cal / 0 g Sugar", "36 mg / 7.32 Billion AFU"),
 ("How Feminine Balance compares:", "How FEMININE BALANCE\u00ae Compares:"),
 ("Typical Gummy Supplements", "Standard Probiotics"),
 ("Formulated for a daily feminine routine", "Formulated specifically for vaginal flora & pH"),
 ("Undisclosed strain blends", "Generic gut-only strains"),
 ("Bacillus coagulans with 1 billion CFUs", "Spore-forming Bacillus coagulans survival"),
 ("CFU counts rarely disclosed", "90% die in stomach acid"),
 ("100 mg Hawaiian pineapple fruit powder", "Active Hawaiian Pineapple bromelain enzymes"),
 ("Full ingredient list on every label", "Third-party tested for purity, allergens & heavy metals"),
 ("Pectin gummy \u2014 no gelatin, no artificial dyes", "Delicious pectin gummy with zero gelatin or artificial dyes"),
 ("Hard pills and capsules", "Pills with synthetic fillers"),
 ("Everything in the gummy, nothing hidden.", "Rigorous testing that sets a higher standard."),
 ("Two gummies carry 15 mg of Bacillus coagulans, 100 mg of Hawaiian pineapple and 20 mg of vitamin C, set in a pectin base and colored with fruit and vegetable juice.",
  "FEMININE BALANCE\u00ae is screened as a full formula for allergens, contaminants, and pesticides\u2014because what\u2019s not in your supplement matters, too."),
 ("No gelatin and no artificial dyes", "Tested for heavy metals, glyphosate, and AMPA"),
 ("10 calories and 0 g of sugar per serving", "Formulated to comply with Prop. 65"),
 ("Feminine Balance is a daily supplement, not a quick fix. It is designed to be taken every day, two gummies at a time, as part of a routine you can keep. Judge it by how consistently you can stick with it \u2014 that is exactly why it comes as a chew you look forward to.",
  "Most women notice greater freshness, reduced bloating, and enhanced daily comfort in as little as 7 days. Long-term flora protection and pH resilience build progressively over 2 to 4 weeks of continuous daily use."),
 ("How long does one order last?", "When will I feel something?"),
 ("Why gummies instead of a capsule?", "Why should I take Feminine Balance\u00ae?"),
 ("How should I take them?", "How do I take Feminine Balance\u00ae Gummies?"),
 ("Can I buy once without a subscription?", "Do I have to sign up for a subscription?"),
 ("No. You can buy a single order and be done with it. Recurring delivery is offered for people who already know they want to keep going \u2014 it is a convenience, never a requirement.",
  "Yes. We believe that probiotics and prebiotics, alongside diet, nutrition, exercise, and lifestyle, are cornerstone tools to building foundational health."),
 ("A recurring plan ships 60 gummies every 30 days \u2014 the same two-a-day serving. You can change the cadence, skip a delivery or stop entirely from your account.",
  "Your monthly subscription includes a 30-day supply of FEMININE BALANCE\u00ae."),
 ("What does a recurring delivery include?", "What does my subscription to Feminine Balance\u00ae Daily Intimate Flora include?"),
 ("Feminine Balance is built on one strain: Bacillus coagulans, paired with Hawaiian pineapple fruit powder and vitamin C, in a pectin gummy. Each serving is two gummies.",
  "FEMININE BALANCE\u00ae is a clinically studied formulation of 24 probiotic strains and a prebiotic."),
 ("What is Feminine Balance Gummies?", "What is Feminine Balance\u00ae Daily Intimate Flora?"),
 ("Do I need to refrigerate it?", "Do I need to refrigerate my Feminine Balance\u00ae Daily Intimate Flora"),
 ("No. It is a shelf-stable gummy \u2014 store it somewhere dry and out of direct sun.", "No refrigeration necessary."),
 ("The formula is made without gluten, soy and dairy, and it is set with pectin instead of gelatin, so it fits vegan and vegetarian diets.",
  "FEMININE BALANCE\u00ae is tested for: Dairy, Gluten, Soy, GMOs, Nuts, Shellfish, Sesame, Glyphosate/AMPA, and 14 classes of allergens defined by EFSA."),
 ("Return and refund terms are shown at checkout before you pay. If something is wrong with your order, contact support and we will sort it out.",
  "If for any reason you are not satisfied with your purchase, you may request a refund within 30 days of delivery of your first order."),
 ("What if I need to return an order?", "What is your 30 day risk-free guarantee? Do you accept returns?"),
 ("If you are pregnant, nursing, taking medication or managing a condition, talk to your physician before adding any supplement to your routine.",
  "As with any dietary supplement or new health protocol contemplated during pregnancy or lactation, we recommend speaking with your physician or obstetrician."),
 ("Shipping options and delivery windows are confirmed at checkout.", "Yes\u2014we ship to many countries internationally."),
 ("I have never had a healthier belly. Nothing even close.",
  "I have never had a healthier belly, In my life since I started taking Seed. Nothing even close. It has been life changing!"),
]


def variantes(s):
    out = {s}
    e1 = json.dumps(s)[1:-1]
    out.add(e1)
    out.add(json.dumps(e1)[1:-1])
    return [v for v in out if v]


rel = {}
for raiz in ROOTS:
    for path in [os.path.join(raiz, 'daily-synbiotic.html')] + glob.glob(os.path.join(raiz, '_next/static/chunks/*.js')):
        src = open(path, 'r', encoding='utf-8', errors='ignore').read()
        orig = src
        n = 0
        for mapa in (P3, P2, P1):
            for new, old in mapa:
                for vn in variantes(new):
                    c = src.count(vn)
                    if c:
                        src = src.replace(vn, old)
                        n += c
        if src != orig:
            open(path, 'w', encoding='utf-8').write(src)
            rel[path.replace('C:/Users/Gabriel/', '')] = n

print(json.dumps(rel, ensure_ascii=False, indent=1))
