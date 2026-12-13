import os
import re

base_dir = r"c:\Users\user\Documents\antigravity\noble-einstein\repo_extracted\calcdigi101-ctrl-calc-digi-000324d\app\calculators"
all_pages = []

for root, dirs, files in os.walk(base_dir):
    for f in files:
        if f == "page.tsx":
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8") as fl:
                content = fl.read()

            idx = content.rfind("</CalcPage>")
            if idx == -1:
                continue

            # In CalcPage:
            # article={<> ... </>}
            # >
            #   <Component />
            # </CalcPage>
            
            # Find the closing `>` of the opening <CalcPage ...> tag
            # How to find it: find the article={...} or the last prop before children
            # Or find the last component tag <... /> before </CalcPage>
            # Let's inspect the text between the last <... /> and </CalcPage>
            # But wait! If there are <p>...</p> tags, those are NOT self-closing.
            
            # Let's search backwards from idx:
            # Let's find `<` before `</CalcPage>`
            # If the tag immediately preceding `</CalcPage>` is NOT a component tag (like `<... />`):
            # i.e., it ends with `</p>`, `</h2>`, `</ul>`, `</div>` etc.
            stripped_before = content[:idx].rstrip()
            if re.search(r'</(p|h[1-6]|ul|ol|div|span|section|article)>\s*$', stripped_before):
                rel = os.path.relpath(p, base_dir)
                all_pages.append((rel, stripped_before[-100:]))

print(f"Total pages ending with standard HTML tags before </CalcPage>: {len(all_pages)}")
for rel, end_str in all_pages:
    print(f"{rel}")
