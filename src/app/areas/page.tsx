// src/app/areas/page.tsx
// /areas — master page listing all Mumbai service areas
// Redesigned with premium aesthetics

import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { locations } from '@/data/locations';
import ModernCTA from '@/components/ui/ModernCTA';

// Pure Static SSG: 0 ISR Reads, 0 ISR Writes
export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: 'Civil Contractor Service Areas in Mumbai MMR & Maharashtra | AMS Civil',
  description:
    `AMS Civil Construction provides premium civil work across 695+ localities in Mumbai City, Western Suburbs, Central Line, Thane, Navi Mumbai, Palghar, Alibaug & Pune. Search for the top-rated civil contractor near you.`,
  keywords: [
    'civil contractor service areas Mumbai', 'construction company Mumbai MMR', 'best builder in Mumbai', 
    'civil work Thane', 'construction company Navi Mumbai', 'bungalow construction Pune',
    'renovation services Mumbai', 'top civil contractor near me'
  ],
  alternates: { canonical: 'https://www.amscivilwork.in/areas' },
  openGraph: {
    title: 'Civil Contractor Service Areas in Mumbai MMR & Pune | AMS Civil',
    description:
      'AMS Civil Construction provides premium civil work across 695+ localities in Mumbai City, Western Suburbs, Central Line, Thane, Navi Mumbai, Alibaug & Pune.',
    url: 'https://www.amscivilwork.in/areas',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'AMS Civil Construction Service Areas Mumbai & Pune' }],
  },
};

// Dynamically extract unique zones from locations data
const zones = Array.from(new Set(locations.map(l => l.zone)));

export default function AreasPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'AMS Civil Construction Service Areas',
        description: 'Comprehensive network of construction service areas covered across Mumbai and India.',
        itemListElement: locations.slice(0, 30).map((loc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${loc.name}, ${loc.district}`,
          url: `https://www.amscivilwork.in/areas/${loc.slug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.amscivilwork.in' },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://www.amscivilwork.in/areas' },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-[#080D1A]">
      {/* ── Hero Section ─────────────────────────────────── */}
      <section className="relative pt-28 sm:pt-32 md:pt-36 pb-16 overflow-hidden border-b border-white/5">
        {/* Background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.03]" 
               style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
        </div>

        <div className="relative z-10 container-custom">

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-mono font-semibold uppercase tracking-widest mb-6 animate-fadeUp">
              <Sparkles size={14} /> Full Mumbai MMR &amp; Pune Coverage
            </div>
            <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-7xl leading-[1.1] mb-6 animate-fadeUp">
              Mumbai MMR &amp; Pune <span className="text-gradient">Service Network</span>
            </h1>
            <p className="text-slate-400 text-lg sm:text-xl leading-relaxed max-w-2xl animate-fadeUp" style={{ animationDelay: '100ms' }}>
              From South Mumbai luxury estates to Western Suburbs, Central Line, Thane, Navi Mumbai, Palghar and Pune — we deliver certified civil construction 
              and premium renovations across <strong className="text-white">{locations.length}+ hyperlocal pockets</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ── Areas List ───────────────────────────────────── */}
      <section className="section-y bg-[#0B1120]">
        <div className="container-custom">
          {zones.map((zone, idx) => {
            const zoneLocations = locations.filter(l => l.zone === zone);
            return (
              <div key={zone} className="mb-20 animate-fadeIn" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-display text-2xl lg:text-3xl text-white font-bold whitespace-nowrap">{zone}</h2>
                  <div className="h-[1px] w-full bg-gradient-to-r from-orange-500/50 to-transparent" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {zoneLocations.map(loc => (
                    <Link key={loc.slug} href={`/areas/${loc.slug}`} prefetch={false}
                      className="group p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-orange-500/30 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                          <MapPin size={14} className={idx % 2 === 0 ? "text-orange-400 group-hover:text-white" : "text-blue-400 group-hover:text-white"} />
                        </div>
                        <span className="text-slate-300 group-hover:text-white font-medium text-sm transition-colors leading-tight">
                          {loc.name}
                        </span>
                        <ArrowRight size={12} className="ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-orange-400" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────── */}
      <ModernCTA 
        title="Ready to Start Your Project in Mumbai or Pune?"
        subtitle="From South Mumbai to Pune & Alibaug, we bring premium construction to your doorstep."
        description="AMS Civil Construction serves 695+ micro-locations across Mumbai MMR, Thane, Navi Mumbai, Palghar, Alibaug, and Pune. Whether you need a luxury bungalow in Bandra or Lonavala, a complete flat renovation in Dadar or Kothrud, or corporate civil work in BKC or Kharadi, our senior engineers handle everything from site inspection to final handover."
      />
    </main>
    </>
  );
}

