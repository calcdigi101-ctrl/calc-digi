import fs from 'fs';

const path = 'c:/Users/user/Documents/antigravity/noble-einstein/repo_extracted/calcdigi101-ctrl-calc-digi-000324d/app/calculators/baby';

for (const sub of fs.readdirSync(path)) {
  const p = `${path}/${sub}/page.tsx`;
  if (fs.existsSync(p)) {
    const content = fs.readFileSync(p, 'utf8');
    const totalWords = content.split(/\s+/).length;
    // Count total internal hrefs
    const totalHrefs = (content.match(/href="\/calculators\//g) || []).length;
    // Count related items
    const relMatch = content.match(/RELATED_CALCULATORS\s*=\s*\[([\s\S]*?)\];/);
    const relCount = relMatch ? (relMatch[1].match(/href:/g) || []).length : 0;
    const inTextLinks = totalHrefs; // total in-text <a href="...">
    // Find chart
    const chartMatch = content.match(/<div className="not-prose my-8">\s*<([A-Z]\w+)/);
    const chartName = chartMatch ? chartMatch[1] : 'none';
    console.log(`${sub.padEnd(35)} | total words: ${totalWords} | in-text backlinks: ${inTextLinks} | related tools: ${relCount} | chart: ${chartName}`);
  }
}
