import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@/components/Head';
import { ArrowLeft, Calculator } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { SITE_URL, absUrl, OG_IMAGE } from '@/lib/siteUrl';

import EducationSection from '@/components/RightIssueCalculator/EducationSection';

const CANONICAL = absUrl('/edukasi');

export const TITLE = 'Edukasi Right Issue & HMETD Saham IDX — Panduan Lengkap';
export const DESCRIPTION =
  'Panduan lengkap right issue (HMETD) saham IDX: mekanisme, jadwal cum/ex-date, rumus TERP, dilusi, warrant, dan glosarium istilah pasar modal.';

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Apa itu HMETD dalam right issue?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'HMETD (Hak Memesan Efek Terlebih Dahulu) adalah hak yang diberikan emiten kepada pemegang saham lama untuk membeli saham baru pada harga pelaksanaan sesuai rasio yang ditetapkan. HMETD dapat ditebus atau dijual di pasar selama periode perdagangan rights.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apa beda cum-date dan ex-date pada right issue?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cum-date adalah hari terakhir pembelian saham masih mendapat hak HMETD. Mulai ex-date, pembeli saham tidak lagi memperoleh hak tersebut dan harga saham biasanya menyesuaikan ke arah TERP.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana rumus menghitung TERP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'TERP = ((harga cum-date × rasio lama) + (harga pelaksanaan × rasio baru)) ÷ (rasio lama + rasio baru).',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana menghitung dilusi jika HMETD tidak ditebus?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dilusi terjadi karena jumlah saham beredar bertambah sementara jumlah saham yang dimiliki tetap. Persentase kepemilikan baru = saham dimiliki ÷ (saham beredar lama + saham baru hasil right issue).',
      },
    },
  ],
};

export const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Edukasi Right Issue', item: CANONICAL },
  ],
};

export const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  inLanguage: 'id',
  mainEntityOfPage: CANONICAL,
  author: { '@type': 'Organization', name: 'lotmetrik' },
  publisher: { '@type': 'Organization', name: 'lotmetrik' },
};

const Education: React.FC = () => {
  const { language } = useLanguage();
  const id = language === 'id';

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={CANONICAL} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Helmet>

      <div className="min-h-dvh bg-background">
        <div className="max-w-2xl mx-auto w-full px-3 py-4 md:px-4">
          <nav aria-label="Breadcrumb" className="mb-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {id ? 'Kembali ke kalkulator' : 'Back to calculator'}
            </Link>
          </nav>

          <header className="mb-4">
            <h1 className="text-lg md:text-xl font-bold text-foreground">
              {id ? 'Edukasi Right Issue & HMETD Saham IDX' : 'Right Issue & HMETD Guide (IDX)'}
            </h1>
            <p className="mt-1 text-xs md:text-sm text-muted-foreground leading-relaxed">
              {id
                ? 'Pahami mekanisme right issue di Bursa Efek Indonesia: jadwal cum/ex-date, rumus TERP, efek dilusi, warrant, sampai glosarium istilahnya.'
                : 'Understand right issues on the Indonesia Stock Exchange: cum/ex-date timeline, the TERP formula, dilution effects, warrants, and a glossary.'}
            </p>
          </header>

          <EducationSection expanded />

          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Calculator className="w-4 h-4" />
              {id ? 'Coba kalkulator right issue' : 'Try the right issue calculator'}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Education;
