with open(r"c:\Users\user\Documents\antigravity\noble-einstein\repo_extracted\calcdigi101-ctrl-calc-digi-000324d\app\calculators\measurements\length-converter\page.tsx", "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "article={" in line or "<LengthConverterComponent" in line or "</CalcPage>" in line:
        print(f"Line {i+1}: {line.strip()}")
