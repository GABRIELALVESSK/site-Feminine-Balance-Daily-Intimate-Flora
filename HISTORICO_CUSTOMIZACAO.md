# Registro de Execução e Customização — Seed.com para AURAVIE Feminine Balance

**Data do registro:** Domingo, 08 de Novembro de 2026  
**Projeto:** Clone e reconstrução visual 1:1 de `https://seed.com/` para a marca **AURAVIE** (Produto: **Premium Feminine Balance Gummies** — Vital Source Nutrition).  
**Diretório do projeto:** `C:/Users/Gabriel/seed-clone` (e espelho `C:/Users/Gabriel/seed-clone-auravie`)  
**Servidor local ativo:** `http://localhost:3001` (executado via `server_nocache.py` com cabeçalhos anti-cache)

---

## 1. Hero Section (Dobra 1)
- **Substituição de Imagens (Desktop e Mobile):**
  - **Desktop:** `hero_feminine_balance.jpg` (2752x1536) integrado no `<picture>` via `<source media="(min-width: 60em)">`. Apresenta sachê rosa claro em pé sobre mesa de estúdio rosa, rótulo verde-escuro, fatias de abacaxi fresco, 4 gomas translúcidas cor âmbar e folhagens tropicais.
  - **Mobile:** `hero_feminine_balance_mobile.jpg` (1536x2752) integrado na tag `<img>` padrão para telas móveis.
  - **Remoção de referências legadas da Seed:** Substituídos em todos os arquivos (`index.html` e chunks do Next.js `_next/static/chunks/0ye-emzjd0i_y.js`) os links externos do Cloudinary referentes ao pote verde da Seed (`ds01_d_2.png` e `ds01_m_2.png`).
- **Ajuste de Tipografia Sobreposta:**
  - Injetada regra `#slide-text-container { display: none !important; }` no CSS do cabeçalho para evitar textos duplicados sobre a imagem renderizada que já possui tipografia integrada.
  - Preservados 100% dos controles do tema: menu hambúrguer mobile, navegação superior, logotipo e setas/paginação do carrossel Swiper.

---

## 2. Seção de Benefícios e Linha do Tempo (`#homepage-benefits`)
- **Cor de Fundo da Seção:**
  - Substituída a cor verde original da Seed pela cor solicitada: `#f4eef6` (lilás/lavanda neutro suave), aplicada via CSS com override em `#homepage-benefits, .bLKPoe`.
- **Textos dos Benefícios (100% em Inglês e alinhados à Ficha Técnica do Produto):**
  - **Título Principal:** `Feminine Balance® benefits you can feel in as little as 7 days.°`
  - **Card 1 (7 Days):** `Rapid freshness & odor relief**°`
  - **Card 2 (2 Weeks):** `Optimizes vaginal pH balance°††`
  - **Card 3 (4 Weeks):** `Reinforces healthy vaginal flora°††`
  - **Card 4 (3 Months):** `Promotes long-term intimate immunity°`
  - *Sincronização:* Alterações aplicadas tanto no HTML estático (`index.html`) quanto no chunk React hidratador (`_next/static/chunks/0ye-emzjd0i_y.js`) para impedir que o React reverta os textos durante a navegação interativa.
- **Ícones da Seção de Benefícios:**
  - Revertidos para a versão clássica monoline contínua (estômago, relógio, caule botânico, anel de cápsulas), mantendo a integridade visual original solicitada.

---

## 3. Seção de Tecnologia / Mecanismo de Ação (ViaCap)
- **Substituição do Fundo Visual:**
  - Substituído o fundo verde antigo com vídeo da cápsula da Seed pelo render 3D em tons rosa/salmão com vilosidades e bactérias benéficas (`viacap_microbial_pink.jpg` originado de `Gemini_Generated_Image_wzvwwlwzvwwlwzvw_13d004.jpg`).
  - Ocultado o player de vídeo Mux de baixa resolução via CSS (`.via-cap-styled__ViaCapBackgroundVideo-sc-d417921c-1, .bgHuoB { display: none !important; }`) para que a imagem 3D em alta resolução cubra perfeitamente a seção com efeito de transparência sobre o card de leitura.
  - Sincronizado no HTML estático e no chunk `0ye-emzjd0i_y.js`.

---

## 4. Infraestrutura de Teste e Prevenção de Cache
- Criado script `server_nocache.py` em Python servindo na porta `3001` com envio forçado de headers:
  - `Cache-Control: no-store, no-cache, must-revalidate, max-age=0`
  - `Pragma: no-cache`
  - `Expires: 0`
- Suporte a rotas limpas adicionado: `/daily-synbiotic` servindo diretamente `daily-synbiotic.html` com status 200.
- Garante que toda alteração em imagens, CSS e scripts apareça instantaneamente ao usuário sem retenção por cache antigo do navegador.

---

## 5. Seção Bio-Shield (Goma Translúcida e Mecanismo)
- Substituída a cápsula verde 3D de duas partes por render com canal alfa transparente da goma translúcida âmbar (`/gummy_translucent.png`).
- Injetadas regras responsivas mobile para garantir exibição nítida com `310px` e largura máxima de `100vw`.
- Copy aplicada:
  - Eyebrow: `● BIO-SHIELD ABSORPTION™`
  - Heading: `Most probiotics never reach your flora—our Bio-Shield does.`
  - CTA: `Shop Feminine Balance®`
  - Stat card: `FEMININE BALANCE® — Optimizes targeted vaginal flora°* ↑ 10x`
  - Feature 1: `Pectin Bio-Matrix Shield`
  - Feature 2: `Targeted Microbiome Delivery`

---

## 6. Seção de Ecossistema Íntimo e Bundle Highlight
- **Anatomia 3D:** Substituído o card da Seed pela renderização anatômica feminina translúcida (`/anatomy_feminine_wellness.jpg`).
- **Copy:**
  - `Your intimate flora is an entire living ecosystem.`
  - `SCIENCE / Feminine Flora 101`
  - `Bundle + Save Up to 35%`
  - `Daily essentials for complete feminine balance and pH defense.`
  - `Shop Feminine Balance Routine`
- **Carrossel do Bundle (4 fotos aplicadas em ordem):**
  1. `/bundle_highlight_hero.jpg` (Pouch e Bottle Duo)
  2. `/bundle_highlight_hand.jpg` (Goma sendo retirada do frasco)
  3. `/bundle_highlight_unboxing.jpg` (Kit de boas-vindas na caixa)
  4. `/bundle_highlight_shelf.jpg` (Duo em prateleira de madeira)

---

## 7. Catálogo de Produtos (Lineup)
- **Heading:** `Complete intimate wellness starts from within.`
- **Subtítulo:** `Clinically studied ingredients formulated for your vaginal flora and daily pH balance.`
- **Links e Botões:**
  - Card 1 (Daily Feminine Balance): ativo, com botão rosa `Shop Now` apontando para `/daily-synbiotic`.
  - Cards 2, 3 e 4 (Daily Multi, Energy + Focus, Sleep + Restore): configurados como `Coming Soon` com botões desabilitados.

---

## 8. Seção de Depoimentos e Carrossel Social dos Membros
- **Título de Avaliações em Vídeo:** `Over 100,000 intimate wellness transformations (and counting).`
- **Subtítulo:** `See how women everywhere are reclaiming daily comfort and flora balance with Auravie.`
- **Título do Carrossel Social:** `Real experiences from women, clinicians, and our daily community.`
- **Fotos da Galeria Social Substituídas:**
  1. Card Circular: Frasco rosa *Daily Multivitamin* na bancada da pia branca (`/social_circle_bathroom.jpg`).
  2. Card Vertical: Pessoa segurando o sachê rosa de *Feminine Balance Gummies* com gomas na mão (`/social_hand_gummies.jpg`).
  3. Card Oval Horizontal: Frasco rosa em nicho de banheiro com sabonetes e frascos âmbar (`/social_pill_shelf.jpg`).
  4. Card Oval Horizontal Inferior: Render 3D microscópico rosa de células epiteliais e flora microbiana (`/social_pill_microbiome.jpg`).
  5. Card Vertical Boné: Mulher usando boné bege com bordados `CONTAIN MULTITUDES` e `AURAVIE` (`/social_woman_hat_auravie.jpg`).

---

## 9. Seção Bookend Final
- Substituído o card final direito pela arte de estúdio com as duas gomas e tipografia (`/bookend_feminine_balance.jpg`).
- Ocultado o texto SSR sobreposto via CSS direcionado para preservar a nitidez da arte gráfica com botão `Shop Now` operacional.
