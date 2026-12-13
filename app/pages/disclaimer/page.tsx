import { JsonLd } from "@/components/flagship/shell";
import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Disclaimer",
  "description": "CalcDigi Disclaimer — important information about the accuracy and limitations of our online calculators.",
  "openGraph": {
    "title": "Disclaimer",
    "description": "CalcDigi Disclaimer — important information about the accuracy and limitations of our online calculators.",
    "type": "website",
    "url": `${SITE_URL}/pages/disclaimer`,
    "siteName": "CalcDigi",
    "images": [{ "url": `${SITE_URL}/og-image.png`, "width": 1200, "height": 630, "alt": "CalcDigi Disclaimer" }]
  },
  "alternates": {
    "canonical": "/pages/disclaimer"
  }
};


const SCHEMA_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Medical & Financial Disclaimer", item: `${SITE_URL}/pages/disclaimer` }
      ]
    },
    {
      "@type": "WebPage",
      name: "Medical & Financial Disclaimer",
      url: `${SITE_URL}/pages/disclaimer`,
      description: "CalcDigi general medical, health, and financial calculation disclaimer and limitations.",
      inLanguage: "en-US",
      publisher: {
        "@type": "Organization",
        name: "CalcDigi",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.svg`
        }
      }
    }
  ]
};

export default function Page() {
  return (
    <>
      <JsonLd data={SCHEMA_DATA} />
      <div dangerouslySetInnerHTML={{ __html: "<main style=\"padding:60px 0 80px;\">\n<div class=\"container\" style=\"max-width:820px;\">\n<h1 style=\"font-family:var(--font-serif);margin-bottom:8px;\">Disclaimer</h1>\n<p style=\"color:var(--c-ink3);margin-bottom:40px;font-size:.9rem;\">Last updated: October 10, 2026</p>\n\n<div style=\"background:linear-gradient(135deg,var(--c-accent2-lt),var(--c-bg));border:1.5px solid var(--c-accent2);border-radius:12px;padding:24px;margin-bottom:32px;\">\n<p style=\"margin:0;font-weight:600;color:var(--c-accent2);\">⚠️ Important Notice</p>\n<p style=\"margin:8px 0 0;font-size:.95rem;\">All calculators on CalcDigi are for informational and educational purposes only. They do not constitute professional medical, financial, legal, or any other form of advice.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>General Disclaimer</h2>\n<p>The information and results provided by CalcDigi are intended for general informational and educational purposes only. While we strive to provide accurate, up-to-date, and reliable information, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information, products, services, or related graphics contained on the Site for any purpose.</p>\n<p>Any reliance you place on such information is therefore strictly at your own risk. CalcDigi, its owners, employees, and contributors shall not be held responsible or liable for any loss or damage arising directly or indirectly from the use of this website.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>Medical &amp; Health Disclaimer</h2>\n<p>The health calculators on this Site — including but not limited to BMI, BMR, TDEE, calorie, body fat, ideal weight, water intake, protein intake, and all other health-related calculators — are for informational and educational purposes only.</p>\n<ul style=\"padding-left:1.5rem;line-height:2.2;\">\n<li>Results are statistical estimates based on population-level research formulas and may not apply to your specific situation.</li>\n<li>Results do not account for your personal medical history, conditions, medications, or individual biology.</li>\n<li>Nothing on this Site constitutes medical advice, diagnosis, treatment, or a substitute for professional medical judgment.</li>\n<li>Always consult a qualified, licensed healthcare professional before making any health, diet, exercise, or medical decisions.</li>\n<li>In the event of a medical emergency, call 911 or your local emergency services immediately.</li>\n</ul>\n</div>\n\n<div class=\"content-section\">\n<h2>Financial Disclaimer</h2>\n<p>Financial calculators on this Site — including mortgage, loan, compound interest, retirement, tax, and savings calculators — provide estimates for general illustrative purposes only.</p>\n<ul style=\"padding-left:1.5rem;line-height:2.2;\">\n<li>Results are based on assumptions and simplified models that may not reflect your actual financial situation.</li>\n<li>Tax calculations are based on standard IRS brackets and do not account for deductions, credits, state taxes, or other individual factors.</li>\n<li>Nothing on this Site constitutes financial, investment, tax, or legal advice.</li>\n<li>Always consult a licensed financial advisor, CPA, or attorney for decisions affecting your finances.</li>\n</ul>\n</div>\n\n<div class=\"content-section\">\n<h2>AI-Generated Content Disclaimer</h2>\n<p>The optional AI assistant provides answers generated by a third-party language model (Anthropic's Claude). These answers are generated automatically and:</p>\n<ul style=\"padding-left:1.5rem;line-height:2.2;\">\n<li>Are for general informational purposes only</li>\n<li>May contain errors, outdated information, or inaccuracies</li>\n<li>Do not constitute professional advice of any kind</li>\n<li>Should not be used as the sole basis for any decision</li>\n</ul>\n</div>\n\n<div class=\"content-section\">\n<h2>External Links Disclaimer</h2>\n<p>Our Site may contain links to external websites. These links are provided for convenience and informational purposes only. We have no control over the content, accuracy, or availability of external sites and do not endorse them. Clicking external links is at your own risk.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>Accuracy of Formulas</h2>\n<p>We use widely accepted and published scientific and mathematical formulas for all calculators. However, formulas are continuously updated by the scientific community. We cannot guarantee that our implementations reflect the latest research at all times. If you notice an inaccuracy, please contact us at /pages/contact.</p>\n</div>\n</div>\n</main>" }} />
    </>
  );
}
