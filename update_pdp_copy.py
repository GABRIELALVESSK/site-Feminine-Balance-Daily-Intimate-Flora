import re, json

def update_pdp(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        h = f.read()

    m = re.search(r'id="__NEXT_DATA__"[^>]*>(.*?)</script>', h)
    if not m:
        print("No __NEXT_DATA__ found in", file_path)
        return

    data = json.loads(m.group(1))
    p = data['props']['pageProps']

    # 1. ProductInfo
    prod = p['productInfo']
    prod['title'] = 'Feminine Balance® Daily Intimate Flora'
    prod['shortTitle'] = 'FEMININE BALANCE®'
    prod['name'] = 'Feminine Balance® Daily Intimate Flora Gummies'
    prod['description'] = 'Clinically studied spore probiotics and pure Hawaiian pineapple enzymes formulated to balance vaginal pH, eliminate odor at the source, and ease daily bloating.*'

    # 2. Modules
    mods = p['modules']

    # Essentials
    ess = mods.get('essentialsModule', {})
    ess['title'] = 'Feel the difference of a balanced feminine ecosystem.'
    props = ess.get('propositions', [])
    if len(props) >= 4:
        props[0]['title'] = 'Targeted Vaginal Flora'
        props[0]['text'] = '1 Billion CFUs of Bacillus coagulans specifically selected to optimize intimate flora and balance pH.'
        props[1]['title'] = 'Survives Stomach Acid'
        props[1]['text'] = 'Bio-Shield pectin matrix safeguards delicate spore probiotics all the way through digestion.'
        props[2]['title'] = 'Pure Hawaiian Pineapple'
        props[2]['text'] = 'Active bromelain enzymes digest proteins to ease abdominal bloating and promote natural freshness.'
        props[3]['title'] = 'Triple-Tested Purity'
        props[3]['text'] = 'Clean, vegan, non-GMO formula rigorously tested for heavy metals, allergens, and purity.'

    # Delivery (Bio-Shield)
    deliv = ess.get('delivery', {})
    deliv['title'] = 'Unlike standard probiotics, Feminine Balance® reaches your flora alive.'
    deliv['content'] = 'Our Bio-Shield Pectin Matrix is engineered for targeted delivery to survive gastric acid.'
    deliv['pillVideoUrl'] = '/gummy_delivery_video.mp4'
    if 'pillVideo' in deliv and isinstance(deliv['pillVideo'], dict):
        deliv['pillVideo']['sources'] = [{'url': '/gummy_delivery_video.mp4', 'width': 720, 'height': 1280}]
        deliv['pillVideo']['previewImageUrl'] = ''
    pills = deliv.get('pills', [])
    if len(pills) >= 2:
        pills[0]['title'] = 'Pectin Bio-Matrix Shield'
        pills[0]['content'] = 'Shields live spore probiotics from stomach acid without artificial coatings.'
        pills[1]['title'] = 'Active Flora Delivery'
        pills[1]['content'] = 'Releases 1 Billion CFUs to colonize the gut and vaginal microbiome directly.'

    # Benefits Module
    ben = mods.get('benefitsModule', {})
    ben['introContent'] = 'Targeted benefits you can feel in as little as 7 days.*'
    steps = ben.get('steps', [])
    if len(steps) >= 4:
        steps[0]['overview'] = 'Rapid Freshness & Odor Relief*'
        steps[0]['bullets'] = ['Restores natural vaginal pH acidity', 'Eliminates odor at the root cause', 'Noticeable daily freshness']
        steps[1]['overview'] = 'Sustained Flora & pH Balance*'
        steps[1]['bullets'] = ['Replenishes beneficial lactobacilli', 'Alleviates intimate itching and irritation', 'Maintains protective moisture barrier']
        steps[2]['overview'] = 'Digestive Comfort & De-Bloat*'
        steps[2]['bullets'] = ['Bromelain enzymes ease abdominal bloating', 'Supports smooth, effortless digestion', 'Light, comfortable feeling after meals']
        steps[3]['overview'] = 'Long-Term Intimate Defense*'
        steps[3]['bullets'] = ['Continuous protection against recurrent imbalances', 'Reinforces natural mucosal immune barrier', 'Lasting daily confidence and wellbeing']

    ben['howToUseText'] = 'Chew 2 delicious gummies daily, with or without food, morning or night.'

    # Compare Chart
    comp = mods.get('compareChartModule', {})
    comp['productColumnTitle'] = 'Feminine Balance®'
    comp['competitorOneTitle'] = 'Standard Probiotics'
    comp['backgroundImage'] = {
        'alt': 'Feminine Balance Pineapple Gummies',
        'kind': 'image',
        'url': '/compare_chart_bg.jpg',
        'largeUrl': '/compare_chart_bg.jpg',
        'mediumUrl': '/compare_chart_bg.jpg',
        'thumbnailUrl': '/compare_chart_bg.jpg'
    }
    comp_rows = comp.get('rows', [])
    if len(comp_rows) >= 5:
        comp_rows[0]['label'] = 'Formulated specifically for vaginal flora & pH'
        comp_rows[0]['competitorOneText'] = 'Generic gut-only strains'
        comp_rows[1]['label'] = 'Spore-forming Bacillus coagulans survival'
        comp_rows[1]['competitorOneText'] = '90% die in stomach acid'
        comp_rows[2]['label'] = 'Active Hawaiian Pineapple bromelain enzymes'
        comp_rows[2]['competitorOneText'] = 'None'
        comp_rows[3]['label'] = 'Third-party tested for purity, allergens & heavy metals'
        comp_rows[3]['competitorOneText'] = 'Rare'
        comp_rows[4]['label'] = 'Delicious pectin gummy with zero gelatin or artificial dyes'
        comp_rows[4]['competitorOneText'] = 'Pills with synthetic fillers'

    # BuyBox
    buyBox = mods.get('buyBox', {})
    buyBox['benefits'] = [
        'Restores natural vaginal pH balance and eliminates odor.*',
        '1 Billion CFUs of acid-resistant Bacillus coagulans.*',
        'Hawaiian Pineapple enzymes to ease bloating and promote freshness.*',
        'Noticeable intimate comfort in as little as 7 days.*'
    ]
    buyBox['ingredients'] = [
        'Bacillus coagulans (1 Billion CFUs), Hawaiian Pineapple Fruit Powder (100mg), Vitamin C (20mg)',
        '100% Vegan, Pectin-Based, Non-GMO, Gluten-Free, Gelatin-Free',
        'Third-party lab tested for purity, potency, and safety',
        'No refrigeration required • Shelf-stable spore technology'
    ]

    # FAQs
    faqs = mods.get('faqModule', {}).get('items', [])
    for item in faqs:
        q = item.get('question', '')
        if 'When will I feel' in q:
            item['answer'][0]['children'][0]['text'] = 'Most women notice greater freshness, reduced bloating, and enhanced daily comfort in as little as 7 days. Long-term flora protection and pH resilience build progressively over 2 to 4 weeks of continuous daily use.'
        elif 'How do I take' in q:
            item['question'] = 'How do I take Feminine Balance® Gummies?'
            item['answer'][0]['children'][0]['text'] = 'Simply chew 2 gummies daily, all at once. You can take them with or without food at any time of day that fits your wellness routine best.'
        elif 'Why should I take' in q:
            item['question'] = 'Why should I take Feminine Balance®?'
            item['answer'][0]['children'][0]['text'] = 'Your vaginal microbiome is a delicate ecosystem governed by pH and beneficial bacteria. Stress, antibiotics, hormonal shifts, and diet can disrupt this balance. Feminine Balance® delivers targeted spore probiotics and pineapple enzymes to defend against unwanted odor and maintain ideal acidic pH from within.'
        elif 'What does' in q and 'do' in q:
            item['question'] = 'What does Feminine Balance® do?'
            item['answer'][0]['children'][0]['text'] = 'Feminine Balance® works from the inside out to replenish beneficial bacteria, regulate intimate pH, break down bloat-causing proteins, and establish a protective barrier against recurrent discomfort.'
        elif 'refrigerate' in q:
            item['question'] = 'Do I need to refrigerate Feminine Balance® Gummies?'
            item['answer'][0]['children'][0]['text'] = 'No refrigeration is required! Our spore-forming Bacillus coagulans is naturally shelf-stable, making it easy to keep on your vanity or take on the go.'

    # Sustainability Module
    sust = mods.get('sustainabilityModule', {})
    for card in sust.get('cards', []):
        if card.get('_key') == 'sustainable-refills':
            for k in ['image', 'mobileImage']:
                if k in card and isinstance(card[k], dict):
                    card[k]['url'] = '/sustain_refill_pouch.jpg'
                    card[k]['largeUrl'] = '/sustain_refill_pouch.jpg'
                    card[k]['mediumUrl'] = '/sustain_refill_pouch.jpg'
                    card[k]['thumbnailUrl'] = '/sustain_refill_pouch.jpg'
        elif card.get('_key') == 'ds-01-welcome-kit':
            for k in ['image', 'mobileImage']:
                if k in card and isinstance(card[k], dict):
                    card[k]['url'] = '/sustain_welcome_kit.jpg'
                    card[k]['largeUrl'] = '/sustain_welcome_kit.jpg'
                    card[k]['mediumUrl'] = '/sustain_welcome_kit.jpg'
                    card[k]['thumbnailUrl'] = '/sustain_welcome_kit.jpg'
                    card[k]['alt'] = 'FEMININE BALANCE® Welcome Kit'

    # Re-serialize JSON
    new_json = json.dumps(data, ensure_ascii=False)
    h = h[:m.start(1)] + new_json + h[m.end(1):]

    # Replace static SSR strings
    h = h.replace('DS-01® Daily Synbiotic', 'Feminine Balance® Daily Intimate Flora')
    h = h.replace('DS-01®', 'FEMININE BALANCE®')
    h = h.replace('Daily Synbiotic', 'Daily Intimate Flora')
    h = h.replace('Daily probiotic + prebiotic clinically validated to relieve bloating, gas, and irregularity—formulated with 24 strains to promote whole body health.*',
                  'Clinically studied spore probiotics and pure Hawaiian pineapple enzymes formulated to balance vaginal pH, eliminate odor at the source, and ease daily bloating.*')
    h = h.replace('Feel the difference of a truly healthy gut.',
                  'Feel the difference of a balanced feminine ecosystem.')
    h = h.replace('Unlike many probiotics, DS-01® makes it to the gut alive.',
                  'Unlike standard probiotics, Feminine Balance® reaches your flora alive.')
    h = h.replace('24 strain formula for transformative gut benefits*',
                  'Targeted dual-action formula for feminine flora and de-bloat*')

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(h)
    print("Updated PDP file:", file_path)

if __name__ == '__main__':
    update_pdp('C:/Users/Gabriel/seed-clone/daily-synbiotic.html')
    update_pdp('C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html')
