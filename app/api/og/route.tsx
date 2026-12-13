import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { getArticleBySlug } from "@/lib/articles";
import { ALL_CALCULATORS, getCategory } from "@/lib/calculators";
import { resolveBlogOgSpec, resolveCalcOgSpec } from "@/lib/og";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") === "blog" ? "blog" : "calc";
  const slug = (searchParams.get("slug") || "mortgage-calculator").slice(0, 120);

  if (type === "blog") {
    let titleParam = searchParams.get("title") || undefined;
    let categoryParam = searchParams.get("category") || undefined;
    if (!titleParam) {
      try {
        const article = await getArticleBySlug(slug);
        if (article) {
          titleParam = article.title;
          categoryParam = article.category;
        }
      } catch {
        // Ignore DB lookup fallback errors in OG image route
      }
    }
    const spec = resolveBlogOgSpec(slug, titleParam, categoryParam);

    return new ImageResponse(
      (
        <div
          style={{
            width: "1200px",
            height: "630px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#f8fafc",
            padding: "48px 56px",
            fontFamily: "sans-serif",
            color: "#0f172a",
          }}
        >
          {/* Top Brand + Category Row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  backgroundColor: "#18533b",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  fontWeight: 800,
                  marginRight: "14px",
                }}
              >
                Σ
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a" }}>CalcDigi Guide</span>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#059669" }}>calcdigi.com/pages/blog</span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: "999px",
                backgroundColor: "#ecfdf5",
                border: "1px solid #a7f3d0",
                color: "#065f46",
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              {spec.category}
            </div>
          </div>

          {/* Main Split Content */}
          <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", width: "100%", marginTop: "24px", marginBottom: "24px" }}>
            {/* Left Title + Key Takeaway */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "54%", paddingRight: "32px" }}>
              <div
                style={{
                  fontSize: spec.title.length > 42 ? "38px" : "44px",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: "#0f172a",
                  marginBottom: "20px",
                }}
              >
                {spec.title}
              </div>
              <div
                style={{
                  display: "flex",
                  padding: "16px 20px",
                  borderRadius: "16px",
                  backgroundColor: "#18533b",
                  color: "#ffffff",
                  fontSize: "18px",
                  fontWeight: 700,
                  lineHeight: 1.35,
                }}
              >
                {spec.highlight}
              </div>
            </div>

            {/* Right Visual Benchmark Chart Card */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                width: "46%",
                backgroundColor: "#ffffff",
                borderRadius: "24px",
                border: "1px solid #cbd5e1",
                padding: "28px 30px",
              }}
            >
              <div style={{ display: "flex", fontSize: "15px", fontWeight: 700, color: "#475569", marginBottom: "18px" }}>
                {spec.chartTitle}
              </div>

              <div style={{ display: "flex", flexDirection: "column" }}>
                {spec.bars.map((bar, idx) => (
                  <div
                    key={bar.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      marginBottom: idx < spec.bars.length - 1 ? "18px" : "0px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                      <span style={{ fontSize: "15px", fontWeight: 600, color: "#1e293b" }}>{bar.label}</span>
                      <span style={{ fontSize: "16px", fontWeight: 800, color: "#065f46" }}>{bar.display}</span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        width: "100%",
                        height: "14px",
                        borderRadius: "999px",
                        backgroundColor: "#e2e8f0",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          width: `${Math.max(12, Math.min(100, bar.value))}%`,
                          height: "14px",
                          borderRadius: "999px",
                          backgroundColor: idx === 0 ? "#059669" : idx === 1 ? "#0284c7" : "#4f46e5",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Trust Footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              borderTop: "1px solid #e2e8f0",
              paddingTop: "18px",
              fontSize: "16px",
              color: "#475569",
            }}
          >
            <span style={{ fontWeight: 600 }}>Reviewed by Ali Zain &amp; Tassawar Hussain</span>
            <span style={{ fontWeight: 700, color: "#065f46" }}>Primary-Source Verified Methodology</span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
        },
      }
    );
  }

  const calc = resolveCalcOgSpec(slug, ALL_CALCULATORS, getCategory);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f172a",
          padding: "52px 58px",
          fontFamily: "sans-serif",
          color: "#ffffff",
        }}
      >
        {/* Top Bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                backgroundColor: calc.accentHex,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                marginRight: "14px",
              }}
            >
              Σ
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 800, color: "#ffffff" }}>CalcDigi</span>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "#6ee7b7" }}>325+ Free Precision Tools</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#a7f3d0",
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            {calc.category}
          </div>
        </div>

        {/* Center Calculator Card */}
        <div style={{ display: "flex", flexDirection: "column", width: "100%", marginTop: "20px", marginBottom: "20px" }}>
          <div
            style={{
              fontSize: calc.title.length > 32 ? "50px" : "60px",
              fontWeight: 800,
              lineHeight: 1.12,
              color: "#ffffff",
              marginBottom: "22px",
            }}
          >
            {calc.title}
          </div>

          <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", width: "100%" }}>
            {/* Formula Pill */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                width: "63%",
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "20px",
                padding: "22px 26px",
                marginRight: "20px",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", marginBottom: "8px" }}>
                Verified Formula
              </span>
              <span style={{ fontSize: "23px", fontWeight: 700, color: "#6ee7b7" }}>
                {calc.formula}
              </span>
            </div>

            {/* Benchmark Badge */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                width: "35%",
                backgroundColor: calc.accentHex,
                borderRadius: "20px",
                padding: "22px 26px",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#ecfdf5", textTransform: "uppercase", marginBottom: "8px" }}>
                {calc.metricLabel}
              </span>
              <span style={{ fontSize: "22px", fontWeight: 800, color: "#ffffff", lineHeight: 1.25 }}>
                {calc.metricValue}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #334155",
            paddingTop: "18px",
            fontSize: "17px",
            color: "#cbd5e1",
          }}
        >
          <span>Instant Browser Execution · 100% Private Inputs · Ad-Free</span>
          <span style={{ fontWeight: 700, color: "#ffffff" }}>www.calcdigi.com</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      },
    }
  );
}
