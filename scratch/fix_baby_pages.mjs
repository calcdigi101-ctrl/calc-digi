import fs from 'fs';

const basePath = 'c:/Users/user/Documents/antigravity/noble-einstein/repo_extracted/calcdigi101-ctrl-calc-digi-000324d/app/calculators/baby';

const map = {
  'due-date-calculator': 'DueDateCalculator',
  'baby-feeding-calculator': 'BabyFeedingCalculator',
  'baby-weight-percentile-calculator': 'BabyWeightPercentileCalculator',
  'child-height-predictor-calculator': 'ChildHeightPredictorCalculator',
  'baby-sleep-calculator': 'BabySleepCalculator',
  'diaper-cost-calculator': 'DiaperCostCalculator',
  'childcare-cost-calculator': 'ChildcareCostCalculator',
  'baby-name-popularity-calculator': 'BabyNamePopularityCalculator',
};

for (const [slug, name] of Object.entries(map)) {
  const filePath = `${basePath}/${slug}/page.tsx`;
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix Formula usage so formula string is inside a JS string expression in JSX
  content = content.replace(/<Formula>([\s\S]*?)<\/Formula>/g, (m, inner) => {
    // Find the formula line
    return m.replace(/<div className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400 mb-1">([\s\S]*?)<\/div>/, (dm, formulaText) => {
      // If it's already wrapped in { "..." }, keep it
      if (formulaText.startsWith('{') && formulaText.endsWith('}')) return dm;
      return `<div className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400 mb-1">{${JSON.stringify(formulaText.trim())}}</div>`;
    });
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Processed formulas in:', slug);
}
