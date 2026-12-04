// Neutral, non-advisory copy for Right Issue results. Formulas live in riMath / ScenarioComparison.
export type PriceComparison = 'below' | 'equal' | 'above';
type Lang = 'id' | 'en';

const rp = (n: number) => `Rp ${new Intl.NumberFormat('id-ID').format(Math.round(n))}`;

export const priceComparison = (avg: number, terp: number): PriceComparison =>
  avg < terp ? 'below' : avg > terp ? 'above' : 'equal';

/** Legacy history stores 'positive' when avg < TERP; we only use it to pick the comparison direction. */
export const comparisonFromLegacy = (rec: 'positive' | 'negative' | null, avg: number, terp: number): PriceComparison =>
  avg > 0 && terp > 0 ? priceComparison(avg, terp) : rec === 'positive' ? 'below' : 'above';

/** Short label for compact surfaces (mobile bar). */
export const priceComparisonShort = (c: PriceComparison): string =>
  c === 'below' ? 'Avg < TERP' : c === 'equal' ? 'Avg = TERP' : 'Avg > TERP';

/** Uppercase label for PDF headings. */
export const priceComparisonUpper = (c: PriceComparison, lang: Lang): string => priceComparisonTitle(c, lang).toUpperCase();

export const priceComparisonTitle = (c: PriceComparison, lang: Lang): string => {
  if (lang === 'id') return c === 'below' ? 'Rata-rata baru di bawah TERP' : c === 'equal' ? 'Rata-rata baru sama dengan TERP' : 'Rata-rata baru di atas TERP';
  return c === 'below' ? 'New average below TERP' : c === 'equal' ? 'New average equal to TERP' : 'New average above TERP';
};

export const priceComparisonText = (avg: number, terp: number, lang: Lang): string => {
  const c = priceComparison(avg, terp);
  const diff = Math.abs(terp - avg);
  // Percentage of TERP (denominator = TERP).
  const pct = terp > 0 ? ((diff / terp) * 100).toFixed(2) : '0';
  const note = lang === 'id'
    ? ' TERP adalah harga acuan teoritis setelah RI, bukan prediksi harga pasar. Hasil ini perbandingan harga, bukan saran tebus atau jual.'
    : ' TERP is a theoretical post-rights reference price, not a market forecast. This is a price comparison, not exercise or sell advice.';
  if (lang === 'id') {
    if (c === 'equal') return `Harga rata-rata baru Anda (${rp(avg)}) sama dengan TERP (${rp(terp)}).${note}`;
    return `Harga rata-rata baru Anda (${rp(avg)}) berada Rp ${new Intl.NumberFormat('id-ID').format(Math.round(diff))} (${pct}%) ${c === 'below' ? 'di bawah' : 'di atas'} TERP (${rp(terp)}).${note}`;
  }
  if (c === 'equal') return `Your new average price (${rp(avg)}) equals TERP (${rp(terp)}).${note}`;
  return `Your new average price (${rp(avg)}) is ${rp(diff)} (${pct}%) ${c === 'below' ? 'below' : 'above'} TERP (${rp(terp)}).${note}`;
};

/** Note shown under the highest scenario estimate; null when at least one estimate is positive. */
export const scenarioOutcomeNote = (profits: number[], lang: Lang): string | null => {
  if (profits.length === 0) return null;
  const max = Math.max(...profits);
  if (max > 0) return null;
  if (max < 0) return lang === 'id'
    ? 'Semua estimasi menunjukkan rugi; estimasi tertinggi pun masih menunjukkan rugi.'
    : 'All estimates are negative; even the highest estimate still shows a loss.';
  return lang === 'id' ? 'Estimasi tertinggi impas (break-even), tidak ada estimasi untung.' : 'The highest estimate is break-even; no estimate shows a gain.';
};
