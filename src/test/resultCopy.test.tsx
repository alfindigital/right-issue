import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ResultsDashboard from "@/components/RightIssueCalculator/ResultsDashboard";
import { priceComparison, priceComparisonText, scenarioOutcomeNote, comparisonFromLegacy, priceComparisonShort, priceComparisonTitle } from "@/lib/resultCopy";

const renderDash = (recommendation: "positive" | "negative", avg: string, terp: string) =>
  render(
    <LanguageProvider>
      <ResultsDashboard isCalculated finalAvgPrice={avg} theoreticalPrice={terp} finalLots="1" finalTotalValue="Rp 1"
        newLotsCount="1" newTotalValue="Rp 1" recommendation={recommendation} recommendationText="legacy saved text" />
    </LanguageProvider>,
  );

describe("neutral RI result copy", () => {
  it("ELPI: new avg Rp856 below TERP Rp1.011 shows a neutral comparison, not a profit promise", () => {
    renderDash("positive", "Rp 856", "Rp 1.011");
    expect(screen.queryByText(/menguntungkan|keuntungan|profitable|rekomendasi/i)).toBeNull();
    expect(screen.getAllByText(/di bawah TERP/i).length).toBeGreaterThan(0);
  });

  it("classifies below / equal / above", () => {
    expect(priceComparison(856, 1011)).toBe("below");
    expect(priceComparison(1011, 1011)).toBe("equal");
    expect(priceComparison(1200, 1011)).toBe("above");
  });

  it("explains TERP is theoretical in both languages, without advice", () => {
    const id = priceComparisonText(856, 1011, "id");
    const en = priceComparisonText(1200, 1011, "en");
    expect(id).toMatch(/teoritis/);
    expect(en).toMatch(/theoretical/);
    for (const s of [id, en, priceComparisonText(1011, 1011, "id")]) {
      expect(s).not.toMatch(/menguntungkan|keuntungan|profitable|pertimbangkan|consider|sebaiknya|should/i);
    }
  });

  it("scenario note: says highest estimate is still a loss when all negative", () => {
    expect(scenarioOutcomeNote([-1230, -5000, -2000], "id")).toMatch(/masih menunjukkan rugi/);
    expect(scenarioOutcomeNote([-1230, -5000], "en")).toMatch(/still shows a loss/);
    expect(scenarioOutcomeNote([0, -10], "en")).toMatch(/break-even/);
    expect(scenarioOutcomeNote([500, -10], "en")).toBeNull();
  });

  it("premium RI: legacy flag negative but avg below TERP still displays below", () => {
    const c = comparisonFromLegacy("negative", 900, 1000);
    expect(c).toBe("below");
    expect(priceComparisonShort(c)).toBe("Avg < TERP");
    renderDash("negative", "Rp 900", "Rp 1.000");
    expect(screen.getAllByText(/di bawah TERP/i).length).toBeGreaterThan(0);
  });

  it("equal reads equal, not at/above", () => {
    const c = comparisonFromLegacy("negative", 1000, 1000);
    expect(priceComparisonShort(c)).toBe("Avg = TERP");
    expect(priceComparisonTitle(c, "en")).toBe("New average equal to TERP");
  });

  it("percentage below TERP uses TERP as denominator", () => {
    // 1000 vs TERP 800: diff 200 → 25% of TERP (not 20% of avg)
    expect(priceComparisonText(1000, 800, "en")).toMatch(/\(25\.00%\) above TERP/);
  });
});
