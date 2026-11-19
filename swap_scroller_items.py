files = [
    'C:/Users/Gabriel/seed-clone/index.html',
    'C:/Users/Gabriel/seed-clone-auravie/index.html'
]

item_woman = '<div class="scroller-styled__Frame-sc-8dc22021-1 gVgeol" shape="vertical" style="--ratio:9/14;--width:276px" target="_blank" type="simple"><img alt="woman taking Feminine Balance gummy" data-nimg="1" decoding="async" height="860" loading="lazy" src="/social_woman_eating_gummy.webp" srcset="/social_woman_eating_gummy.webp 1x, /social_woman_eating_gummy.webp 2x" style="color:transparent" width="552"/></div>'

item_video = '<div class="scroller-styled__Frame-sc-8dc22021-1 gVgeol" shape="vertical" style="--ratio:9/14;--width:276px" target="_blank" type="simple"><button aria-label="Play or pause video" class="Button__ButtonWrapper-sc-4eee48fe-1 lkkohA scroller-styled__ScrollerButton-sc-8dc22021-0 fTjhEe" color="seedgreen" type="button"><svg fill="none" height="16" width="16" xmlns="http://www.w3.org/2000/svg"><path d="M12.4231 8 5.5 12.5v-9L12.4231 8Z" fill="#fcfcf7"></path></svg></button><video src="/social_orange_gummy_video.mp4" playsinline autoplay loop muted style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-md);display:block;"></video></div>'

for p in files:
    with open(p, 'r', encoding='utf-8') as f:
        t = f.read()

    pair = item_woman + item_video
    swapped = item_video + item_woman

    if pair in t:
        t = t.replace(pair, swapped, 1)
        with open(p, 'w', encoding='utf-8') as f:
            f.write(t)
        print(f"Successfully swapped items in {p}")
    else:
        print(f"Target sequence not found in {p}")
