import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

import { heroContent, type Locale } from '@/data/siteContent';

interface HeroSectionProps {
  locale: Locale;
}

export default function HeroSection({ locale }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(214,166,104,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(124,140,111,0.18),_transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-28">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#d6a668]/25 bg-[#d6a668]/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#f2d6a9]">
            <ShieldCheck className="h-4 w-4" />
            {heroContent.eyebrow[locale]}
          </div>
          <div className="space-y-5">
            <h1 className="max-w-4xl font-display text-5xl leading-tight text-white md:text-7xl md:leading-[1.02]">
              {heroContent.title[locale]}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-stone-300 md:text-lg">
              {heroContent.description[locale]}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#d6a668] px-6 py-3 text-sm font-bold text-[#161616] transition hover:-translate-y-0.5 hover:bg-[#e1b77f]"
            >
              {heroContent.primaryCta[locale]}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#d6a668]/60 hover:bg-white/5"
            >
              {heroContent.secondaryCta[locale]}
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {heroContent.metrics.map((metric) => (
              <div key={metric.value} className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
                <p className="font-display text-3xl text-white">{metric.value}</p>
                <p className="mt-2 text-sm text-stone-300">{metric.label[locale]}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[36px] border border-[#d6a668]/20 bg-[#d6a668]/8 blur-2xl" />
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#111111] shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
            <img
              src={heroContent.image}
              alt={locale === 'en' ? 'Stainless steel cutlery hero display' : '不锈钢餐具主视觉展示'}
              className="h-full min-h-[420px] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-6 md:p-8">
              <div className="grid gap-3 rounded-[28px] border border-white/10 bg-black/40 p-5 backdrop-blur-sm md:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#d6a668]">
                    {locale === 'en' ? 'Flagship capability' : '核心制造能力'}
                  </p>
                  <p className="mt-2 text-sm text-stone-200">
                    {locale === 'en'
                      ? 'Mirror polish, stone wash, satin, and PVD finishes aligned with export packaging.'
                      : '镜面、石洗、拉丝与 PVD 镀层可配合出口包装一体落地。'}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#d6a668]">
                    {locale === 'en' ? 'Buyer-ready offer' : '买家友好方案'}
                  </p>
                  <p className="mt-2 text-sm text-stone-200">
                    {locale === 'en'
                      ? 'Built for importers needing quick catalogs, stable MOQ, and polished brand presentation.'
                      : '适合需要快速目录、稳定 MOQ 与品牌化展示的进口采购商。'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
