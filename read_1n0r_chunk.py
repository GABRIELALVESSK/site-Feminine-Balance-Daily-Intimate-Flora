p = r"C:\Users\Gabriel\seed-clone\_next\static\chunks\1n0rllqblbp5s.js"
with open(p, "r", encoding="utf-8", errors="ignore") as f:
    txt = f.read()
idx = txt.find("Y=({transformativeModule:e")
print(txt[idx:idx+2500])
