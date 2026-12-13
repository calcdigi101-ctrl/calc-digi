import os
import re

dir_path = r"c:\Users\user\Documents\antigravity\noble-einstein\repo_extracted\calcdigi101-ctrl-calc-digi-000324d\app\calculators\measurements"

pattern = re.compile(
    r'(?P<pre_article>article\s*=\s*\{\s*<>\s*.*?)'
    r'(?P<article_close>\s*</>\s*\})'
    r'(?P<calcpage_tag>\s*>\s*)'
    r'(?P<comp_tag><[A-Za-z0-9]+(?:Component)?\s*/>)'
    r'(?P<trailing>.*?)'
    r'(?P<calcpage_close>\s*</CalcPage>)',
    re.DOTALL
)

def get_word_count(text):
    # Strip HTML tags
    clean = re.sub(r'<[^>]+>', ' ', text)
    # Strip imports / metadata / code syntax
    words = clean.split()
    return len(words)

for entry in sorted(os.listdir(dir_path)):
    page_path = os.path.join(dir_path, entry, "page.tsx")
    if not os.path.exists(page_path):
        continue
    with open(page_path, "r", encoding="utf-8") as f:
        content = f.read()

    words_before = get_word_count(content)
    m = pattern.search(content)
    if not m:
        print(f"FAILED TO MATCH: {entry}")
        continue

    pre_article = m.group("pre_article")
    comp_tag = m.group("comp_tag")
    trailing = m.group("trailing").strip()

    # Reconstruct:
    # pre_article + "\n\n          " + trailing + "\n        </>\n      }\n    >\n      " + comp_tag + "\n    </CalcPage>"
    replacement = (
        pre_article + "\n\n          " + trailing +
        "\n        </>\n      }\n    >\n      " + comp_tag + "\n    </CalcPage>"
    )
    
    new_content = content[:m.start()] + replacement + content[m.end():]
    words_after = get_word_count(new_content)
    print(f"{entry:30s}: Words Before={words_before:4d} | Words After={words_after:4d} | Diff={words_after - words_before}")
