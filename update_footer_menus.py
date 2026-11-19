import os, re

def update_footer_menus():
    target_chunks = [
        'C:/Users/Gabriel/seed-clone/_next/static/chunks/1yykrvbljjd6e.js',
        'C:/Users/Gabriel/seed-clone-auravie/_next/static/chunks/1yykrvbljjd6e.js'
    ]

    old_menu = '[{id:"products",label:"Products",subNavLists:[{label:"Shop All",url:"/products"}]},{id:"about",label:"About",subNavLists:[{label:"Science",url:"/approach"},{label:"Sustainability",url:"/sustainability"},{label:"SeedLabs",url:"/seedlabs"}]},{id:"inquire",label:"Inquire",subNavLists:[{label:"Superfiliate",url:"https://seed.superfiliate.com/portal/sign-up"},{label:"Partner",url:"https://app.impact.com/campaign-promo-signup/Seed-Health-Inc.brand?execution=e1s1#/?viewkey=signUpPreStart"},{label:"Practitioners",url:"/practitioners"},{label:"Press",url:"/press"},{label:"Careers",url:"/join-us"}]},{id:"help",label:"Help",subNavLists:[{label:"Help",url:"https://help.seed.com/"},{label:"Contact",url:"https://help.seed.com/en-US/contact"},{label:"My Account",url:"/account/home"},{label:"International",url:"/entire-world"}]},{id:"social",label:"Social",subNavLists:[{label:"Instagram",url:"https://www.instagram.com/seed"},{label:"Twitter",url:"https://twitter.com/seedhealth"},{label:"Linkedin",url:"https://www.linkedin.com/company/seedhealth"},{label:"Refer",url:"/account/refer?traffic_source=footer_referafriend"}]},{id:"legal",label:"Legal",subNavLists:[{label:"Terms + Conditions",url:"/terms-conditions"},{label:"Privacy Policy",url:"/privacy-policy"},{label:"Accessibility",url:"/accessibility"},{label:"Consent Preferences",url:"#",action:()=>{(0,R.b)()}}]}]'

    new_menu = '[{id:"products",label:"Products",subNavLists:[{label:"Shop Routine",url:"/products"},{label:"Feminine Balance®",url:"/daily-synbiotic"}]},{id:"about",label:"About",subNavLists:[{label:"Science",url:"/science"},{label:"Clinical Standards",url:"/standards"}]},{id:"help",label:"Help",subNavLists:[{label:"FAQ",url:"/faq"},{label:"Contact Support",url:"/contact"},{label:"Track Order",url:"/track"}]},{id:"legal",label:"Legal",subNavLists:[{label:"Terms of Service",url:"/terms"},{label:"Privacy Policy",url:"/privacy"},{label:"Accessibility",url:"/accessibility"}]}]'

    for p in target_chunks:
        if not os.path.exists(p):
            continue
        with open(p, 'r', encoding='utf-8', errors='ignore') as f:
            c = f.read()

        c = c.replace(old_menu, new_menu)
        with open(p, 'w', encoding='utf-8') as f:
            f.write(c)
        print("Updated menu in chunk:", p)

    # HTML replacement
    html_files = [
        'C:/Users/Gabriel/seed-clone/index.html',
        'C:/Users/Gabriel/seed-clone-auravie/index.html',
        'C:/Users/Gabriel/seed-clone/daily-synbiotic.html',
        'C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html'
    ]

    new_html_nav = '''<nav aria-label="Footer" class="navigation-styled__FooterNavWrapper-sc-d56efc96-0 bixaie"><ul class="navigation-styled__FooterGridList-sc-d56efc96-1 betGvp"><li class="navigation-styled__FooterHeading-sc-d56efc96-2 fxTaHg"><p class="Typography__TypeEyebrow-sc-6c831aba-10 navigation-styled__FooterEyebrow-sc-d56efc96-5 eGPbZc dzsgry">Products</p><ul class="navigation-styled__FooterList-sc-d56efc96-3 kbDkYO"><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/products">Shop Routine</a></li><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/daily-synbiotic">Feminine Balance®</a></li></ul></li><li class="navigation-styled__FooterHeading-sc-d56efc96-2 fxTaHg"><p class="Typography__TypeEyebrow-sc-6c831aba-10 navigation-styled__FooterEyebrow-sc-d56efc96-5 eGPbZc dzsgry">About</p><ul class="navigation-styled__FooterList-sc-d56efc96-3 kbDkYO"><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/science">Science</a></li><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/standards">Clinical Standards</a></li></ul></li><li class="navigation-styled__FooterHeading-sc-d56efc96-2 fxTaHg"><p class="Typography__TypeEyebrow-sc-6c831aba-10 navigation-styled__FooterEyebrow-sc-d56efc96-5 eGPbZc dzsgry">Help</p><ul class="navigation-styled__FooterList-sc-d56efc96-3 kbDkYO"><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/faq">FAQ</a></li><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/contact">Contact Support</a></li><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/track">Track Order</a></li></ul></li><li class="navigation-styled__FooterHeading-sc-d56efc96-2 fxTaHg"><p class="Typography__TypeEyebrow-sc-6c831aba-10 navigation-styled__FooterEyebrow-sc-d56efc96-5 eGPbZc dzsgry">Legal</p><ul class="navigation-styled__FooterList-sc-d56efc96-3 kbDkYO"><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/terms">Terms of Service</a></li><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/privacy">Privacy Policy</a></li><li class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 gsozMB ebXfNL"><a class="Typography__TypographyBase-sc-6c831aba-0 Typography__TypeCaption-sc-6c831aba-12 navigation-styled__FooterLink-sc-d56efc96-4 gsozMB ebXfNL liApCZ" href="/accessibility">Accessibility</a></li></ul></li></ul></nav>'''

    for p in html_files:
        if not os.path.exists(p):
            continue
        with open(p, 'r', encoding='utf-8') as f:
            h = f.read()

        h = re.sub(
            r'<nav aria-label="Footer" class="navigation-styled__FooterNavWrapper-sc-d56efc96-0 bixaie">.*?</nav>',
            new_html_nav,
            h,
            flags=re.DOTALL
        )
        with open(p, 'w', encoding='utf-8') as f:
            f.write(h)
        print("Updated HTML nav:", p)

if __name__ == '__main__':
    update_footer_menus()
