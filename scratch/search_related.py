import os

base_dir = r"c:\Users\user\Documents\antigravity\noble-einstein\repo_extracted\calcdigi101-ctrl-calc-digi-000324d"
found = []

for root, dirs, files in os.walk(base_dir):
    dirs[:] = [d for d in dirs if d not in ("node_modules", ".next", ".git", "graphify-extracted")]
    for f in files:
        if f.endswith((".tsx", ".ts")):
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8", errors="ignore") as fl:
                c = fl.read()
            if "Related Calculators" in c or "RelatedLinks" in c:
                rel = os.path.relpath(p, base_dir)
                found.append(rel)

print(f"Total files with Related: {len(found)}")
for x in found:
    print(" -", x)
