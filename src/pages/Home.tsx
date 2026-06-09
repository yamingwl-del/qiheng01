import { ArrowRight, ChartNoAxesCombined, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

import CapabilitySection from '@/components/CapabilitySection';
import HeroSection from '@/components/HeroSection';
import InquiryPanel from '@/components/InquiryPanel';
import ProductShowcase from '@/components/ProductShowcase';
import SectionHeading from '@/components/SectionHeading';
import { brandStats } from '@/data/siteContent';
import { useSiteStore } from '@/store/siteStore';

const icons = [ShieldCheck, Sparkles, Truck];

export default function Home() {
  const { locale } = useSiteStore();

  return (
    <>
      <HeroSection locale={locale} />
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <SectionHeading
            eyebrow={locale === 'en' ? 'Why buyers stay' : '为什么买家愿意继续合作'}
            title={
              locale === 'en'
                ? 'The website leads with trust, not noise.'
                : '这个网站先建立信任，再推动询盘。'
            }
            description={
              locale === 'en'
                ? 'Instead of generic export claims, we frame the offer around production discipline, finish quality, and packaging readiness.'
                : '不是泛泛而谈“源头工厂”，而是把客户真正关心的产线能力、表面工艺和包装交付清楚展示出来。'
            }
          />
          <div className="grid gap-5 md:grid-cols-3">
            {brandStats.map((stat, index) => {
              const Icon = icons[index % icons.length];

              return (
                <article key={stat.title.en} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                  <Icon className="h-5 w-5 text-[#d6a668]" />
                  <p className="mt-5 font-display text-3xl text-white">{stat.value}</p>
                  <p className="mt-2 text-base font-semibold text-stone-100">{stat.title[locale]}</p>
                  <p className="mt-3 text-sm leading-7 text-stone-300">{stat.description[locale]}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <ProductShowcase locale={locale} />
      <CapabilitySection locale={locale} />
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
          <SectionHeading
            eyebrow={locale === 'en' ? 'Conversion-focused content' : '转化导向内容'}
            title={
              locale === 'en'
                ? 'A homepage that moves from image to action.'
                : '从品牌质感到询盘动作，形成完整转化路径。'
            }
            description={
              locale === 'en'
                ? 'The structure mirrors how overseas buyers evaluate a supplier: first impression, product fit, factory trust, then inquiry confidence.'
                : '页面结构模拟海外买家筛选供应商的思路：先看第一印象，再看产品匹配度、工厂可信度，最后决定是否发起询盘。'
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
              <ChartNoAxesCombined className="h-5 w-5 text-[#d6a668]" />
              <p className="mt-4 text-lg font-semibold text-white">
                {locale === 'en' ? 'Stronger buyer confidence' : '增强买家信任'}
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-300">
                {locale === 'en'
                  ? 'Clear proof of material, certifications, and finish control makes the offer feel stable and credible.'
                  : '把材质、认证与工艺控制讲清楚，更容易让客户觉得供应链稳定可靠。'}
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
              <ArrowRight className="h-5 w-5 text-[#d6a668]" />
              <p className="mt-4 text-lg font-semibold text-white">
                {locale === 'en' ? 'Faster inquiry handoff' : '更快触发询盘'}
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-300">
                {locale === 'en'
                  ? 'Every section reinforces one next step, so buyers never wonder where to contact you.'
                  : '每个关键模块都配有下一步动作，客户不会迷失在页面中找不到联系入口。'}
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#d6a668]/50 hover:bg-white/5"
          >
            {locale === 'en' ? 'Talk to our sourcing team' : '联系采购支持团队'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <InquiryPanel
          locale={locale}
          title={locale === 'en' ? 'Need a fast sample or OEM quotation?' : '想快速拿样或获取 OEM 报价？'}
          description={
            locale === 'en'
              ? 'Share the product type, target market, and packaging preference. We will help shape a buyer-ready proposal.'
              : '告诉我们目标产品、销售市场与包装偏好，我们会尽快整理更适合买家决策的报价方案。'
          }
        />
      </section>
    </>
  );
}
