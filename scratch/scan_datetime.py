import os

dir_path = r"c:\Users\user\Documents\antigravity\noble-einstein\repo_extracted\calcdigi101-ctrl-calc-digi-000324d\app\calculators\datetime"

print("Scanning datetime calculators...")
for entry in sorted(os.listdir(dir_path)):
    page_path = os.path.join(dir_path, entry, "page.tsx")
    if not os.path.exists(page_path):
        continue
    with open(page_path, "r", encoding="utf-8") as f:
        content = f.read()

    is_flagship = "from \"@/components/flagship/CalcPage\"" in content or "from '@/components/flagship/CalcPage'" in content
    words = len(content.split())
    has_script = "Script" in content or "dangerouslySetInnerHTML" in content
    print(f"{entry:30s} | Flagship={is_flagship} | Words={words:5d} | LegacyHTML={has_script}")
