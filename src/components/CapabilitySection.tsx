import { BadgeCheck, Boxes, Factory, ShieldCheck } from 'lucide-react';

import { applications, capabilities, certifications, type Locale } from '@/data/siteContent';
import SectionHeading from '@/components/SectionHeading';

const icons = [Factory, ShieldCheck, BadgeCheck, Boxes];

interface CapabilitySectionProps {
  locale: Locale;
}

export default function CapabilitySection({ locale }: CapabilitySectionProps) {
  return (
    <section className="border-y border-white/10 bg-black/20">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <SectionHeading
          eyebrow={locale === 'en' ? 'Factory strengths' : '工厂实力'}
          title={locale === 'en' ? 'Manufacturing depth without looking generic.' : '把制造能力做成更有品牌感的展示。'}
          description={
            locale === 'en'
              ? 'The experience should feel premium, but it still answers what import buyers care about most: material trust, production stability, and delivery control.'
              : '页面体验保持高级感，同时直接回答进口买家最关心的材质可信度、生产稳定性与交付控制能力。'
          }
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {capabilities.map((capability, index) => {
            const Icon = icons[index % icons.length];

            return (
              <article key={capability.title.en} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <div className="inline-flex rounded-2xl bg-[#d6a668]/12 p-3 text-[#d6a668]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-3xl text-white">{capability.title[locale]}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-300">{capability.description[locale]}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] border border-white/10 bg-[#101010] p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#d6a668]">
              {locale === 'en' ? 'Target industries' : '适配行业'}
            </p>
            <div className="mt-6 space-y-5">
              {applications.map((application) => (
                <div key={application.title.en} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <h3 className="text-lg font-semibold text-white">{application.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-7 text-stone-300">{application.description[locale]}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#d6a668]">
              {locale === 'en' ? 'Trust signals' : '信任背书'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {certifications.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#d6a668]/25 bg-[#d6a668]/10 px-4 py-2 text-sm font-medium text-[#f2d6a9]"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 overflow-hidden rounded-[28px] border border-white/10">
              <img
                src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=industrial%20factory%20production%20line%20for%20stainless%20steel%20cutlery%2C%20workers%20inspecting%20spoons%20and%20forks%2C%20premium%20clean%20manufacturing%20environment%2C%20editorial%20realistic%20photo&image_size=landscape_16_9"
                alt={locale === 'en' ? 'Factory inspection process' : '工厂检验流程'}
                className="h-72 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
