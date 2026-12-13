import { JsonLd } from "@/components/flagship/shell";
import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Privacy Policy",
  "description": "CalcDigi Privacy Policy: learn how we protect your calculator inputs and handle aggregate analytics.",
  "openGraph": {
    "title": "Privacy Policy",
    "description": "CalcDigi Privacy Policy: learn how we protect your calculator inputs and handle aggregate analytics.",
    "type": "website",
    "url": `${SITE_URL}/pages/privacy-policy`,
    "siteName": "CalcDigi",
    "images": [{ "url": `${SITE_URL}/og-image.png`, "width": 1200, "height": 630, "alt": "CalcDigi Privacy Policy" }]
  },
  "alternates": {
    "canonical": "/pages/privacy-policy"
  }
};


const SCHEMA_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE_URL}/pages/privacy-policy` }
      ]
    },
    {
      "@type": "WebPage",
      name: "Privacy Policy",
      url: `${SITE_URL}/pages/privacy-policy`,
      description: "CalcDigi Privacy Policy: learn how we protect your calculator inputs and handle aggregate analytics.",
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
      <div dangerouslySetInnerHTML={{ __html: "<main style=\"padding:60px 0 80px;\">\n<div class=\"container\" style=\"max-width:820px;\">\n<h1 style=\"font-family:var(--font-serif);margin-bottom:8px;\">Privacy Policy</h1>\n<p style=\"color:var(--c-ink3);margin-bottom:40px;font-size:.9rem;\">Last updated: December 13, 2026</p>\n\n<div class=\"content-section\">\n<h2>1. Introduction</h2>\n<p>Welcome to CalcDigi (\"we,\" \"our,\" or \"us\"). We operate the website located at calcdigi.com (the \"Site\"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our Site. Please read this policy carefully. If you disagree with its terms, please discontinue use of the Site.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>2. Information We Collect</h2>\n<p><strong>Calculator Inputs (100% Private Inputs):</strong> All calculations on CalcDigi are performed locally in your browser. We do not transmit, store, or collect any personal figures (such as weight, age, height, income, or financial inputs) that you enter into our calculators. Your inputs never leave your device.</p>\n<p><strong>Automatically Collected Information:</strong> When you visit our Site, standard technical request metadata (such as browser type, operating system, referring URL, approximate region, and pages visited) may be processed by our hosting infrastructure and analytics tools.</p>\n<p><strong>Cookies and Local Storage:</strong> We use Google Analytics 4 (GA4) via Google Tag Manager (GTM), which sets standard first-party analytics cookies (such as _ga) to measure aggregate site traffic and page performance. If you switch on dark mode or select a preferred currency, that preference is saved in your browser's local storage and never leaves your device.</p>\n<p><strong>Analytics and Advertising:</strong> CalcDigi is 100% ad-free. We do not run third-party advertising networks, behavioral ad retargeting, or cross-site ad tracking. We use Google Analytics 4 (G-CKV8968HQK) and Google Tag Manager (GTM-KHVKZFRV) solely to understand aggregate traffic and tool usage so we can improve reliability and content. Calculator inputs are never included in analytics events. You can limit or block analytics cookies via your browser settings or the Google Analytics Opt-out Browser Add-on.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>3. How We Use Your Information</h2>\n<p><strong>Contact form:</strong> If you send us a message, we receive your name, email address and message by email (delivered through our email provider, Resend) and use them only to reply.</p>\n<p>We use the information we collect to:</p>\n<ul style=\"padding-left:1.5rem;line-height:2;\">\n<li>Operate and maintain our Site</li>\n<li>Monitor and analyze usage and trends to improve your experience</li>\n<li>Detect and prevent technical issues</li>\n<li>Comply with legal obligations</li>\n</ul>\n</div>\n\n<div class=\"content-section\">\n<h2>4. AI Assistant</h2>\n<p>The optional AI assistant (the &quot;AI&quot; button in the header) sends the questions you type, and the replies in that conversation, through our server to Anthropic, which generates the answer. Calculator inputs are not sent unless you type them into the assistant, so please don&apos;t include personal or sensitive information. To limit abuse, our server briefly keeps your IP address in memory to rate-limit requests; it is not stored. See <a href=\"https://www.anthropic.com/privacy\" target=\"_blank\" rel=\"noopener\">Anthropic&apos;s Privacy Policy</a> for how Anthropic handles API data.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>5. Third-Party Services</h2>\n<p>Our Site may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies. We do not sell, trade, or rent your personal information to third parties.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>6. Data Security</h2>\n<p>We implement reasonable administrative, technical, and physical security measures to protect any information processed through our Site. However, no internet transmission is ever fully secure, and we cannot guarantee absolute security.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>7. Children's Privacy</h2>\n<p>Our Site is not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe a child has provided personal information to us, please contact us immediately.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>8. Your Rights (CCPA / US State Privacy Laws)</h2>\n<p>If you are a California resident, you may have the right to request access to personal information we hold about you and request deletion of that information. Since we do not collect personally identifiable information beyond standard server logs, we typically have no personal data to provide or delete. For any requests, contact us using the details below.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>9. Changes to This Policy</h2>\n<p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated date. Your continued use of the Site after any changes constitutes acceptance of the new policy.</p>\n</div>\n\n<div class=\"content-section\">\n<h2>10. Contact Us</h2>\n<p>If you have questions about this Privacy Policy, please contact us:</p>\n<p><strong>CalcDigi</strong><br>Contact form: <a href=\"/pages/contact\">calcdigi.com/pages/contact</a> (choose &quot;Privacy Question&quot;)<br>Website: <a href=\"/\">calcdigi.com</a></p>\n</div>\n</div>\n</main>" }} />
    </>
  );
}
