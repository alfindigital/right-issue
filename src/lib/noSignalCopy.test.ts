// Aturan Lotmetrik: alat ini peta data, bukan sinyal beli/jual. Teks yang tampil ke pengguna,
// bot pencari, dan AI tidak boleh menyarankan tebus/jual atau menjanjikan untung.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const BANNED = [
  /berpotensi\s+(untung|menguntungkan)/i,
  /potential(ly)?\s+profit/i,
  /lebih baik (tebus|jual|tidak menebus)/i,
  /keputusan:\s*tebus atau jual/i,
  /decision:\s*exercise or sell/i,
  /rekomendasi (lot|tebus|jual)/i,
  /sebaiknya (tebus|menebus|jual|menjual|berdasarkan)/i,
  /menebus bisa menguntungkan/i,
  /can be profitable/i,
];

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(tsx?|astro|txt|json|xml|html)$/.test(n) && !/\.test\./.test(n) ? [p] : [];
  });

describe('teks tanpa sinyal beli/jual', () => {
  const targets = [...files('src'), ...files('public')];
  it('memindai berkas sumber', () => expect(targets.length).toBeGreaterThan(20));
  for (const re of BANNED) {
    it(`tidak ada frasa ${re}`, () => {
      const hits = targets.filter((f) => re.test(readFileSync(f, 'utf8')));
      expect(hits).toEqual([]);
    });
  }
});
