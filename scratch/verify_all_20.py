import os
import re

dir_path = r"c:\Users\user\Documents\antigravity\noble-einstein\repo_extracted\calcdigi101-ctrl-calc-digi-000324d\app\calculators\measurements"

for entry in sorted(os.listdir(dir_path)):
    page_path = os.path.join(dir_path, entry, "page.tsx")
    if not os.path.exists(page_path):
        continue
    with open(page_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Find imported component from @/components/calcs/measurements/
    m_imp = re.search(r'import\s+([A-Za-z0-9]+)\s+from\s+["\']@/components/calcs/measurements/', content)
    if not m_imp:
        print(f"NO IMPORT FOUND: {entry}")
        continue
    comp_name = m_imp.group(1)
    
    # In the file, find <CompName ... />
    # Pattern: <CompName\s*/>
    m_comp = re.search(r'<' + comp_name + r'\s*/>', content)
    if not m_comp:
        print(f"COMPONENT TAG NOT FOUND: {entry} ({comp_name})")
        continue

    comp_pos = m_comp.end()
    calcpage_close = content.rfind("</CalcPage>")
    trailing = content[comp_pos:calcpage_close].strip()
    
    print(f"{entry:35s}: Comp={comp_name:30s} TrailingChars={len(trailing):5d}")
