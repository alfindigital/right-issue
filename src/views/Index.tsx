import { Helmet } from '@/components/Head';
import RightIssueCalculator from '@/components/RightIssueCalculator';
import { SITE_URL, OG_IMAGE } from '@/lib/siteUrl';

export const webAppJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Kalkulator Right Issue IDX',
  url: `${SITE_URL}/`,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Any',
  inLanguage: ['id', 'en'],
  description:
    'Kalkulator Right Issue (HMETD) saham IDX: hitung jatah lot, biaya tebus, TERP, dilusi, dan warrant.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
  publisher: { '@type': 'Organization', name: 'lotmetrik' },
};

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Apa itu Right Issue (HMETD)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Right Issue atau HMETD (Hak Memesan Efek Terlebih Dahulu) adalah hak yang diberikan emiten kepada pemegang saham lama untuk membeli saham baru pada harga tertentu sesuai rasio yang ditetapkan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana cara menghitung TERP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'TERP (Theoretical Ex-Rights Price) dihitung dengan rumus: ((harga cum-rights × jumlah saham lama) + (harga tebus × jumlah saham baru)) ÷ (jumlah saham lama + jumlah saham baru).',
      },
    },
    {
      '@type': 'Question',
      name: 'Apa dampak dilusi jika tidak menebus Right Issue?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jika tidak menebus, persentase kepemilikan akan berkurang (terdilusi) karena jumlah saham beredar bertambah, sementara jumlah saham yang dimiliki tetap.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah wajib menebus Right Issue?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tidak wajib. Pemegang saham bisa menebus seluruh, sebagian, atau menjual hak HMETD-nya di pasar selama periode perdagangan rights. Kalkulator ini menghitung angka tiap pilihan; keputusan sepenuhnya di tangan investor.',
      },
    },
  ],
};

export const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Beranda',
      item: `${SITE_URL}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Kalkulator Right Issue',
      item: `${SITE_URL}/`,
    },
  ],
};

export const pageMeta = {
  path: '/',
  title: 'Rumus Right Issue & Kalkulator TERP Saham IDX | Lotmetrik',
  description:
    'Hitung rumus right issue otomatis: jatah HMETD, TERP, dilusi & warrant saham IDX. Kalkulator gratis berbahasa Indonesia untuk investor pasar modal.',
  ogTitle: 'Rumus Right Issue & Kalkulator TERP Saham IDX',
  ogDescription: 'Hitung rumus right issue otomatis: jatah HMETD, TERP, dilusi & warrant. Gratis, berbahasa Indonesia.',
  ogImage: OG_IMAGE,
  ogImageAlt: 'Kalkulator Right Issue Saham IDX',
};

const Index = () => {
  return (
    <>
      <Helmet>
        <title>{pageMeta.title}</title>
        <meta name="description" content={pageMeta.description} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:title" content={pageMeta.ogTitle} />
        <meta property="og:description" content={pageMeta.ogDescription} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta name="twitter:title" content={pageMeta.ogTitle} />
        <meta name="twitter:description" content={pageMeta.ogDescription} />
      </Helmet>
      <RightIssueCalculator />
    </>
  );
};

export default Index;
