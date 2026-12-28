import Calculator from "@/components/calcs/finance/tax-calculator";
import { CalcPage, calcMetadata } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { FederalTaxBracketProgressiveCurveChart } from "@/components/flagship/finance/editorial-charts";

const PATH = "/calculators/finance/tax-calculator";
const TITLE = "Income Tax Calculator: 2026 Brackets and Take-Home";
const DESCRIPTION =
  "Free income tax calculator, no ads. See 2026 federal tax, your marginal and effective rate, FICA and take-home pay in seconds.";

export const metadata = calcMetadata(PATH, TITLE, DESCRIPTION, { absoluteTitle: true });

export default function Page() {
  return (
    <CalcPage
      path={PATH}
      category={{ href: "/pages/finance", label: "Finance" }}
      title="Income Tax Calculator"
      intro="Calculate your exact federal income tax liability, marginal tax bracket, effective tax rate, and mandatory FICA payroll deductions under current IRS progressive tax schedules."
      callout="A search answer can quote a bracket. Here you enter your own income and see your marginal rate, effective rate and take home pay together."
      description={DESCRIPTION}
      appCategory="FinanceApplication"
      preserveAppCategory={true}
      operatingSystemOverride="Any"
      dateModifiedOverride="2026-12-28"
      exactFaq={true}
      mathExpression="T_{\\text{fed}} = \\sum_{j=1}^{m} \\tau_j \\times \\max\\left(0, \\; \\min(Y_{\\text{taxable}}, U_j) - L_j\\right)"
      article={
        <>
          <h2>Direct Answer: How the US Progressive Income Tax System Works</h2>
          <p>
            The United States utilizes a <strong>graduated progressive income tax system</strong>. Rather than taxing your entire income at a single flat rate, the Internal Revenue Service (IRS) divides taxable income into seven distinct marginal tax brackets: <strong>10%, 12%, 22%, 24%, 32%, 35%, and 37%</strong>. Each tax percentage applies strictly to dollars earned within that specific statutory threshold band.
          </p>
          <p>
            A common misconception is that entering a higher tax bracket reduces net take-home pay. Because brackets are marginal, entering a higher bracket means <em>only the dollars above that threshold are taxed at the higher rate</em>. Your <strong>Effective Tax Rate (ETR)</strong>—the actual percentage of total income paid in taxes—is always significantly lower than your top marginal bracket.
          </p>

          <FederalTaxBracketProgressiveCurveChart />

          <h2>Actuarial Mathematics of Federal Progressive Tax &amp; FICA Withholdings</h2>
          <p>
            Federal income tax is calculated on <strong>Taxable Income (<Formula>{"Y_{\\text{taxable}}"}</Formula>)</strong>, which equals Gross Income minus either the Standard Deduction or Itemized Deductions (Schedule A) and pre-tax adjustments (401k, HSA, health insurance):
          </p>

          <Formula>{"Y_{\\text{taxable}} = \\max\\left(0, \\; Y_{\\text{gross}} - \\text{Pre-Tax Adjustments} - \\max(\\text{Standard Deduction}, \\text{Itemized Deductions})\\right)"}</Formula>
          <p>
            Total federal tax liability <Formula>{"T_{\\text{fed}}"}</Formula> across <em>m</em> statutory brackets with lower limits <Formula>{"L_j"}</Formula>, upper limits <Formula>{"U_j"}</Formula>, and marginal rates <Formula>{"\\tau_j"}</Formula> is:
          </p>
          <Formula>{"T_{\\text{fed}} = \\sum_{j=1}^{m} \\tau_j \\times \\max\\left(0, \\; \\min(Y_{\\text{taxable}}, U_j) - L_j\\right)"}</Formula>
          <p>
            In addition to federal income taxes, W-2 employees pay mandatory <strong>FICA payroll taxes</strong>:
            <br />• <strong>Social Security (OASDI):</strong> 6.2% on wages up to the 2026 wage base cap ($184,500)
            <br />• <strong>Medicare (HI):</strong> 1.45% on all wages without cap, plus an Additional Medicare Tax of 0.9% on earnings exceeding $200,000 (single) or $250,000 (married)
          </p>

          <h3>Step-by-Step Numerical Calculation Walkthrough</h3>
          <p>
            Consider a <strong>Single W-2 filer earning an annual salary of $95,000</strong> claiming the 2026 standard deduction of <strong>$16,100</strong>, contributing <strong>$5,000 pre-tax to a 401(k)</strong>:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-4">
            <li>
              <strong>Step 1: Compute Taxable Income.</strong>
              <Formula>{"Y_{\\text{taxable}} = \\$95{,}000 - \\$5{,}000 \\text{ (401k)} - \\$16{,}100 \\text{ (Standard Deduction)} = \\$73{,}900.00"}</Formula>
            </li>
            <li>
              <strong>Step 2: Calculate Bracket 1 Tax (10% on $0 to $12,400).</strong>
              <Formula>{"T_1 = \\$12{,}400 \\times 0.10 = \\$1{,}240.00"}</Formula>
            </li>
            <li>
              <strong>Step 3: Calculate Bracket 2 Tax (12% on $12,401 to $50,400).</strong>
              <Formula>{"T_2 = (\\$50{,}400 - \\$12{,}400) \\times 0.12 = \\$38{,}000 \\times 0.12 = \\$4{,}560.00"}</Formula>
            </li>
            <li>
              <strong>Step 4: Calculate Bracket 3 Tax (22% on remaining $50,401 to $73,900).</strong>
              <Formula>{"T_3 = (\\$73{,}900 - \\$50{,}400) \\times 0.22 = \\$23{,}500 \\times 0.22 = \\$5{,}170.00"}</Formula>
            </li>
            <li>
              <strong>Step 5: Sum Federal Tax &amp; Effective Tax Rate.</strong> Total federal income tax is:
              <Formula>{"T_{\\text{fed}} = \\$1{,}240 + \\$4{,}560 + \\$5{,}170 = \\$10{,}970.00"}</Formula>
              While in the 22% marginal bracket, the <strong>Effective Federal Tax Rate is only 11.55%</strong> (<Formula>{"\\$10{,}970 / \\$95{,}000"}</Formula>). Adding FICA (<Formula>{"\\$95{,}000 \\times 0.0765 = \\$7{,}267.50"}</Formula>) brings total federal withholdings to <strong>$18,237.50</strong>.
            </li>
          </ol>

          <h2>2026 Federal Marginal Tax Brackets &amp; Thresholds (Single vs. Married)</h2>
          <p>
            The table below itemizes the 2026 marginal tax brackets and cumulative tax thresholds under IRS Rev. Proc. 2025-32 schedules:
          </p>

          <DataTable
            head={["Marginal Tax Rate", "Single Filer Taxable Bracket", "Married Filing Jointly Bracket", "Base Tax for Bracket"]}
            rows={[
              ["10% Bracket", "$0 to $12,400", "$0 to $24,800", "$0.00"],
              ["12% Bracket", "$12,401 to $50,400", "$24,801 to $100,800", "$1,240.00 (Single) / $2,480.00 (MFJ)"],
              ["22% Bracket", "$50,401 to $105,700", "$100,801 to $211,400", "$5,800.00 (Single) / $11,600.00 (MFJ)"],
              ["24% Bracket", "$105,701 to $201,775", "$211,401 to $403,550", "$17,966.00 (Single) / $35,932.00 (MFJ)"],
              ["32% Bracket", "$201,776 to $256,225", "$403,551 to $512,450", "$41,024.00 (Single) / $82,048.00 (MFJ)"],
              ["35% Bracket", "$256,226 to $640,600", "$512,451 to $768,700", "$58,448.00 (Single) / $116,896.00 (MFJ)"],
              ["37% Top Bracket", "Over $640,600", "Over $768,700", "$192,979.25 (Single) / $206,583.50 (MFJ)"],
            ]}
          />

          <h2>Year-End Tax Planning Strategies: Harvesting &amp; Bunching</h2>
          <p>
            Proactive year-end financial management legally curtails federal tax liabilities:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 mb-4">
            <li><strong>Tax-Loss Harvesting:</strong> Realizing capital losses on depreciated investments offsets 100% of capital gains plus up to $3,000 of ordinary income annually, with unused losses carrying forward indefinitely.</li>
            <li><strong>Charitable Bunching Strategy:</strong> Concentrating two or three years of charitable giving into a single tax year (utilizing a Donor-Advised Fund) pushes deductions above the standard deduction threshold, enabling itemization.</li>
            <li><strong>Maximizing HSA Triple-Tax Advantage:</strong> Health Savings Account contributions are 100% tax-deductible going in, grow tax-free, and withdraw tax-free for qualified medical expenses.</li>
          </ul>

          <h2>Standard Deduction vs. Itemized Deductions (Schedule A)</h2>
          <p>
            Taxpayers must choose between claiming the standard deduction or itemizing eligible deductions:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 mb-4">
            <li><strong>2026 Standard Deductions:</strong> $16,100 for Single filers, $32,200 for Married Filing Jointly, and $24,150 for Head of Household.</li>
            <li><strong>When to Itemize:</strong> Itemizing is only advantageous when qualifying expenses—including mortgage interest on up to $750,000 of debt, state and local taxes (SALT capped at $10,000), and charitable gifts—exceed your standard deduction. Over 90% of U.S. taxpayers claim the standard deduction.</li>
          </ul>

          <h2>Tax Credits vs. Tax Deductions: The Mathematical Multiplier</h2>
          <p>
            Understanding the distinction between deductions and credits is vital for effective tax planning:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 mb-4">
            <li><strong>Tax Deductions:</strong> Reduce your taxable income by a dollar amount. In the 22% bracket, a $1,000 deduction saves you $220 in cash taxes.</li>
            <li><strong>Tax Credits:</strong> Reduce your tax bill dollar-for-dollar. A $1,000 tax credit (e.g. Child Tax Credit or EV Clean Vehicle Credit) saves you a full $1,000 in cash taxes, making credits far more valuable than deductions.</li>
          </ul>

          <h2>Essential Tax Terminology</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300 mb-4">
            <li><strong>Adjusted Gross Income (AGI):</strong> Total gross income minus specific above-the-line adjustments (student loan interest, educator expenses, HSA contributions).</li>
            <li><strong>Marginal Tax Rate:</strong> The tax rate assessed on the very last dollar of income earned.</li>
            <li><strong>Effective Tax Rate:</strong> Total tax paid divided by total gross income, representing the true average tax burden.</li>
            <li><strong>W-4 Form:</strong> The IRS employee withholding certificate telling employers how much federal tax to deduct from each paycheck.</li>
          </ul>

          <div className="space-y-3 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
            <h3>Related Payroll &amp; Income Solvers</h3>
            <p>
              Calculate your net paycheck via the <a href="/calculators/finance/take-home-pay-calculator">Take-Home Pay Calculator</a>, evaluate gross earnings using the <a href="/calculators/finance/salary-calculator">Salary Calculator</a>, plan pre-tax savings with our <a href="/calculators/finance/401k-calculator">401(k) calculator</a>, model long-term nest eggs on the <a href="/calculators/finance/retirement-calculator">retirement calculator</a>, and model self-employment taxes with the <a href="/calculators/finance/freelancer-tax-calculator">Freelancer Tax Calculator</a>.
            </p>
          </div>
        </>
      }
      faq={[
        {
          q: "What is the difference between marginal and effective tax rate?",
          a: "Marginal is the rate on your next dollar. Effective is total tax divided by total income, and it is almost always lower. Enter your income here to see both.",
        },
        {
          q: "Does a raise ever lower my take home pay?",
          a: "No. Only the income inside the higher bracket is taxed at the higher rate, not all of it. A raise still leaves you with more after tax.",
        },
        {
          q: "What is FICA tax?",
          a: "FICA covers Social Security and Medicare payroll tax, withheld from wages on top of federal income tax. This calculator shows it separately so take home pay is clear.",
        },
        {
          q: "How does the standard deduction help?",
          a: "It lowers the income that gets taxed at all. Enter your income here and the deduction is applied before brackets are worked out.",
        },
        {
          q: "Is this calculator exact for filing?",
          a: "It is a close estimate for planning, not a tax return. Credits, state tax and special income can change the final bill, so confirm before filing.",
        },
      ]}
      related={[
        { href: "https://www.calcdigi.com/calculators/finance/take-home-pay-calculator", icon: "💵", name: "Take-Home Pay Calculator" },
        { href: "https://www.calcdigi.com/calculators/finance/salary-calculator", icon: "💼", name: "Salary & Take-Home Pay Calculator" },
        { href: "https://www.calcdigi.com/calculators/finance/freelancer-tax-calculator", icon: "💻", name: "Freelancer Tax Calculator" },
        { href: "https://www.calcdigi.com/calculators/finance/401k-calculator", icon: "🏛️", name: "401(k) Calculator" },
      ]}
    >
      <Calculator />
    </CalcPage>
  );
}
