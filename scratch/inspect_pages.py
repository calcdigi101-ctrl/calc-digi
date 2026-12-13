import re

slugs = ['length-converter', 'angle-converter', 'temperature-converter', 'weight-converter', 'torque-converter']
for slug in slugs:
    p = f"app/calculators/measurements/{slug}/page.tsx"
    with open(p, "r", encoding="utf-8") as f:
        txt = f.read()
    idx = txt.rfind("</CalcPage>")
    sub = txt[max(0, idx-600):idx]
    print(f"=== {slug} ===")
    print(sub.encode("ascii", "replace").decode("ascii"))
