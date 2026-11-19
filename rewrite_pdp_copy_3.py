# -*- coding: utf-8 -*-
"""Pass 3 — limpa residuos de terceiro na PDP e fecha a copy do produto real.
Reescreve tambem as variantes escapadas (payload duplo-codificado) do JSON.
"""
import json, os, glob, re

ROOTS = ['C:/Users/Gabriel/seed-clone', 'C:/Users/Gabriel/seed-clone-auravie']

MAP = [
 # ---- 4 cards extra de proposicao (Seed) ----
 ("Diverse Probiotic Strains", "One Named Strain"),
 ("24 strains support microbial diversity, the foundation of a healthy gut.",
  "15 mg of Bacillus coagulans per serving - a single strain, named on the label."),
 ("Engineered to Survive", "Pectin, Not Gelatin"),
 ("ViaCap® delivery system safeguards probiotics all the way to the colon.",
  "A pectin-set chew that carries the strain without any gelatin."),
 ("Feeds Good Gut Microbes", "Hawaiian Pineapple"),
 ("Non-fiber prebiotic feeds beneficial gut microbes.",
  "100 mg of Hawaiian pineapple fruit powder and 20 mg of vitamin C per serving."),
 ("Clinically Tested Formulation", "Two Gummies a Day"),
 ("Clinically tested in full formulation, randomized, placebo-controlled clinical trials.",
  "Chew two gummies daily, with or without food, morning or night."),
 # ---- h2 do bloco de entrega ----
 ("Unlike many probiotics, DS-01® makes it to the gut alive.",
  "A pectin chew that carries one strain, in a dose you can read on the label."),
 ("Unlike many probiotics, DS-01<sup>®</sup> makes it to the gut alive.",
  "A pectin chew that carries one strain, in a dose you can read on the label."),
 # ---- rodape / disclaimer ----
 ("<sup>**</sup>for women seeking daily vaginal pH balance, odor defense, and digestive comfort",
  "<sup>**</sup>for adults building a simple daily feminine wellness habit"),
 # ---- resumo de reviews gerado por IA (fake) ----
 ("<h3>AI Generated Review Summary</h3>", "<h3>Review summary</h3>"),
 # ---- JSON-LD FAQ residual ----
 ("Adults—take 2 capsules daily, all at once. You can take DS-01 with or without food and maintain the efficacy of the product.",
  "Chew two gummies daily, with or without food, morning or night."),
 ("Adults\u2014take 2 capsules daily, all at once. You can take DS-01 with or without food and maintain the efficacy of the product.",
  "Chew two gummies daily, with or without food, morning or night."),
]

# remove atributos/meta com dominio de terceiro
URL_SUBS = [
 ('https://seed.com/daily-synbiotic', '/daily-synbiotic'),
 ('https://seed.com/', '/'),
 ('https://www.seed.com/', '/'),
]

def variantes(s):
    out = {s}
    e1 = json.dumps(s)[1:-1]              # \" e \u
    out.add(e1)
    out.add(json.dumps(e1)[1:-1])         # duplo
    return [v for v in out if v]


def aplicar(texto):
    total = 0
    for old, new in MAP:
        for vo in variantes(old):
            n = texto.count(vo)
            if n:
                texto = texto.replace(vo, new)
                total += n
    for a, b in URL_SUBS:
        total += texto.count(a)
        texto = texto.replace(a, b)
    return texto, total


rel = {}
for raiz in ROOTS:
    for path in [os.path.join(raiz, 'daily-synbiotic.html')] + glob.glob(os.path.join(raiz, '_next/static/chunks/*.js')):
        src = open(path, 'r', encoding='utf-8', errors='ignore').read()
        novo, n = aplicar(src)
        if n:
            open(path, 'w', encoding='utf-8').write(novo)
            rel[path.replace('C:/Users/Gabriel/', '')] = n

print(json.dumps(rel, ensure_ascii=False, indent=1))
