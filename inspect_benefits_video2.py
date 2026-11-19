import re
import struct

html_path = r"C:\Users\Gabriel\seed-clone\daily-synbiotic.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

# Find where gjycoG is used in HTML
for m in re.finditer(r'class="[^"]*gjycoG[^"]*"', html):
    start = m.start()
    print(f"Found gjycoG at {start}:")
    print(html[start:start+4000])
    print("="*60)

# Also find all <video tags in HTML
for m in re.finditer(r'<video[^>]*>.*?</video>', html, re.DOTALL):
    print(f"VIDEO TAG at {m.start()}:")
    print(html[max(0, m.start()-300):m.end()+200])
    print("-"*40)

# Check MP4 avc1/hev1/mp4v width/height
mp4_path = r"C:\Users\Gabriel\seed-clone\benefits_feminine_balance.mp4"
with open(mp4_path, "rb") as f:
    data = f.read()
for codec in [b"avc1", b"hvc1", b"hev1", b"mp4v"]:
    idx = data.find(codec)
    if idx != -1:
        # In VisualSampleEntry: 4(type) + 6(reserved) + 2(data_ref_idx) + 16(predefined+reserved) + 2(width) + 2(height)
        w, h = struct.unpack(">HH", data[idx+28:idx+32])
        print(f"Codec {codec.decode()} dimensions: {w} x {h}")
