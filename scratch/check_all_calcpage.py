import os
import re

base_dir = r"c:\Users\user\Documents\antigravity\noble-einstein\repo_extracted\calcdigi101-ctrl-calc-digi-000324d\app"
files_with_calcpage = []

for root, dirs, files in os.walk(base_dir):
    for f in files:
        if f.endswith(".tsx"):
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8") as fl:
                content = fl.read()
            if "CalcPage" in content:
                files_with_calcpage.append(p)

print(f"Total files with CalcPage: {len(files_with_calcpage)}")

issues = []
for p in files_with_calcpage:
    with open(p, "r", encoding="utf-8") as fl:
        content = fl.read()
    idx = content.rfind("</CalcPage>")
    if idx == -1:
        continue
    stripped_before = content[:idx].rstrip()
    if re.search(r'</(p|h[1-6]|ul|ol|div|span|section|article)>\s*$', stripped_before):
        rel = os.path.relpath(p, base_dir)
        issues.append(rel)

print(f"Files with stray content before </CalcPage>: {len(issues)}")
for iss in issues:
    print(" -", iss)
