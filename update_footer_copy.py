import os

def update_footer_chunk():
    chunk_paths = [
        'C:/Users/Gabriel/seed-clone/_next/static/chunks/1yykrvbljjd6e.js',
        'C:/Users/Gabriel/seed-clone-auravie/_next/static/chunks/1yykrvbljjd6e.js'
    ]

    for p in chunk_paths:
        if not os.path.exists(p):
            continue
        with open(p, 'r', encoding='utf-8', errors='ignore') as f:
            c = f.read()

        # Manifesto: clean string without [R+D]
        c = c.replace(
            'microbiome science [R+D] ',
            'microbiome science '
        )
        c = c.replace(
            '"for human and planetary health "',
            '"for women’s daily flora and intimate harmony "'
        )
        c = c.replace(
            '"since 2016."',
            '"since 2024."'
        )

        # Update newsletter label
        c = c.replace(
            '"Science with Seed—nerdy reads for your inbox."',
            '"The Intimate Flora Journal—weekly science & wellness in your inbox."'
        )
        # Update consent
        c = c.replace(
            '"By signing up you consent to receive Seed emails."',
            '"By signing up you consent to receive Auravie emails."'
        )

        # Update copyright
        c = c.replace(
            '" Seed (Seed Health, Inc.)"',
            '" Auravie (Auravie Health, Inc.)"'
        )

        with open(p, 'w', encoding='utf-8') as f:
            f.write(c)
        print("Updated chunk:", p)

def update_footer_html():
    html_paths = [
        'C:/Users/Gabriel/seed-clone/index.html',
        'C:/Users/Gabriel/seed-clone-auravie/index.html',
        'C:/Users/Gabriel/seed-clone/daily-synbiotic.html',
        'C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html'
    ]

    for p in html_paths:
        if not os.path.exists(p):
            continue
        with open(p, 'r', encoding='utf-8') as f:
            h = f.read()

        # Manifesto: clean string without [R+D]
        h = h.replace(
            'microbiome science [R+D] ',
            'microbiome science '
        )
        h = h.replace(
            'for human and planetary health ',
            'for women’s daily flora and intimate harmony '
        )
        h = h.replace(
            'since 2016.',
            'since 2024.'
        )

        # Newsletter
        h = h.replace(
            'Science with Seed—nerdy reads for your inbox.',
            'The Intimate Flora Journal—weekly science & wellness in your inbox.'
        )
        h = h.replace(
            'Science with Seed—nerdy reads for your Inbox.',
            'The Intimate Flora Journal—weekly science & wellness in your inbox.'
        )
        h = h.replace(
            'By signing up you consent to receive Seed emails.',
            'By signing up you consent to receive Auravie emails.'
        )

        # Disclaimers
        h = h.replace(
            '<sup>††</sup>Data derived from ingredient-level clinical research',
            '<sup>††</sup>Data derived from clinical research on Bacillus coagulans & Hawaiian pineapple bromelain'
        )
        h = h.replace(
            '<sup>**</sup>for individuals with mild to moderately bothersome bloating',
            '<sup>**</sup>for women seeking daily vaginal pH balance, odor defense, and digestive comfort'
        )

        # Copyright
        h = h.replace(
            'Seed (Seed Health, Inc.)',
            'Auravie (Auravie Health, Inc.)'
        )

        with open(p, 'w', encoding='utf-8') as f:
            f.write(h)
        print("Updated HTML:", p)

if __name__ == '__main__':
    update_footer_chunk()
    update_footer_html()
