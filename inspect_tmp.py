with open(r"C:/Users/Gabriel/seed-clone/_next/static/chunks/1p0gi1g1rt_te.js", "r", encoding="utf-8") as f:
    t = f.read()

idx = t.find("tb=")
print("tb:", t[max(0,idx-100):idx+500])
print("="*40)
idx2 = t.find("e$=")
print("e$:", t[idx2:idx2+1500])
