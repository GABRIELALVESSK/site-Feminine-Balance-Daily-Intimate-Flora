files = [
    'C:/Users/Gabriel/seed-clone/index.html',
    'C:/Users/Gabriel/seed-clone-auravie/index.html'
]

for p in files:
    with open(p, 'r', encoding='utf-8') as f:
        t = f.read()

    # 1. Update inline style of quote in bookend
    old_str = 'style="font-size:20px;line-height:1.4;text-align:center;color:#162E25;margin:0 0 16px;"'
    new_str = 'style="font-size:20px;line-height:1.4;text-align:center;color:#ffffff;text-shadow:0 2px 14px rgba(0,0,0,0.55);margin:0 0 16px;"'
    if old_str in t:
        t = t.replace(old_str, new_str)
        print(f"Replaced inline style in {p}")
    else:
        print(f"Old inline style not found in {p}")

    # 2. Update CSS in #bookend-pink-card
    old_css = """.bookend-item__StyledFrame-sc-1a472bd0-0:first-child,
  .bfvBqh:first-child {
    background-image: url('/bookend_pure_origin_full.jpg') !important;
    background-size: cover !important;
    background-position: center 35% !important;
    background-color: transparent !important;
  }"""

    new_css = """.bookend-item__StyledFrame-sc-1a472bd0-0:first-child,
  .bfvBqh:first-child {
    background-image: url('/bookend_pure_origin_full.jpg') !important;
    background-size: cover !important;
    background-position: center 35% !important;
    background-color: transparent !important;
  }
  .bookend-item__StyledFrame-sc-1a472bd0-0:first-child p,
  .bfvBqh:first-child p,
  .bookend-item__StyledFrame-sc-1a472bd0-0:first-child .bookend-styled__BookendTitle-sc-98d93319-6,
  .bfvBqh:first-child .bookend-styled__BookendTitle-sc-98d93319-6 {
    color: #ffffff !important;
    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.55) !important;
  }"""

    if old_css in t:
        t = t.replace(old_css, new_css)
        print(f"Replaced CSS in {p}")
    else:
        print(f"Old CSS not found in {p}")

    with open(p, 'w', encoding='utf-8') as f:
        f.write(t)
    print(f"Successfully saved {p}")
