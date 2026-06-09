import { Building2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

import ContactForm from '@/components/ContactForm';
import SectionHeading from '@/components/SectionHeading';
import { contactHighlights, faqItems } from '@/data/siteContent';
import { useSiteStore } from '@/store/siteStore';

const detailIcons = [Mail, Phone, MessageCircle, MapPin];

export default function Contact() {
  const { locale } = useSiteStore();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
      <SectionHeading
        eyebrow={locale === 'en' ? 'Contact us' : '联系我们'}
        title={locale === 'en' ? 'Turn interest into a real sourcing conversation.' : '把浏览兴趣转成真正的采购对话。'}
        description={
          locale === 'en'
            ? 'Share your target items, packaging requirements, and expected order size. The site prepares a clean inquiry email structure for your team.'
            : '告诉我们目标产品、包装需求和预计订单量，网站会自动生成结构化询盘草稿，方便你快速进入商务沟通。'
        }
      />
      <div className="mt-12 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
            <div className="inline-flex rounded-2xl bg-[#d6a668]/12 p-3 text-[#d6a668]">
              <Building2 className="h-5 w-5" />
            </div>
            <h2 className="mt-6 font-display text-4xl text-white">
              {locale === 'en' ? 'QIHENG Stainless' : 'QIHENG Stainless'}
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-300">
              {locale === 'en'
                ? 'We support importers, distributors, and hospitality buyers looking for stable stainless steel cutlery supply with private label flexibility.'
                : '我们为进口商、经销商与酒店采购客户提供稳定的不锈钢餐具供应，并支持私标与包装定制。'}
            </p>
            <div className="mt-8 space-y-4">
              {contactHighlights.map((item, index) => {
                const Icon = detailIcons[index % detailIcons.length];
                const value = locale === 'zh' && 'valueZh' in item ? item.valueZh : item.value;

                return (
                  <div key={item.label.en} className="flex items-start gap-4 rounded-[24px] border border-white/10 bg-black/20 p-4">
                    <Icon className="mt-1 h-5 w-5 text-[#d6a668]" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-stone-500">{item.label[locale]}</p>
                      <p className="mt-2 text-sm text-stone-200">{value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#d6a668]">
              {locale === 'en' ? 'Frequently asked' : '常见问题'}
            </p>
            <div className="mt-6 space-y-4">
              {faqItems.map((item) => (
                <div key={item.question.en} className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                  <p className="text-base font-semibold text-white">{item.question[locale]}</p>
                  <p className="mt-3 text-sm leading-7 text-stone-300">{item.answer[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <ContactForm locale={locale} />
      </div>
    </div>
  );
}
