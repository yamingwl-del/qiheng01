import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

import { companyProfile, type Locale } from '@/data/siteContent';

interface InquiryPanelProps {
  locale: Locale;
  title: string;
  description: string;
  compact?: boolean;
}

export default function InquiryPanel({ locale, title, description, compact = false }: InquiryPanelProps) {
  const whatsappMessage =
    locale === 'en'
      ? 'Hello, I would like to discuss stainless steel cutlery sourcing.'
      : '你好，我想咨询不锈钢餐具采购合作。';

  return (
    <aside className="rounded-[32px] border border-[#d6a668]/20 bg-[linear-gradient(160deg,rgba(214,166,104,0.14),rgba(17,17,17,0.86))] p-6 text-white shadow-[0_20px_80px_rgba(0,0,0,0.25)] md:p-8">
      <p className="text-xs uppercase tracking-[0.35em] text-[#f2d6a9]">
        {locale === 'en' ? 'Inquiry shortcut' : '快速询盘'}
      </p>
      <h3 className="mt-4 font-display text-3xl leading-tight">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-stone-200">{description}</p>
      <div className="mt-6 space-y-3 text-sm text-stone-200">
        <p>
          <span className="text-stone-400">Email:</span> {companyProfile.email}
        </p>
        <p>
          <span className="text-stone-400">WhatsApp:</span> {companyProfile.whatsapp}
        </p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-[#d6a668] px-5 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#e2b981]"
        >
          {locale === 'en' ? 'Open inquiry form' : '打开询盘表单'}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={`mailto:${companyProfile.email}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
        >
          <Mail className="h-4 w-4" />
          {locale === 'en' ? 'Email us' : '邮件联系'}
        </a>
        <a
          href={`https://wa.me/${companyProfile.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
      {!compact && (
        <div className="mt-8 rounded-[24px] border border-white/10 bg-black/20 p-5 text-sm text-stone-200">
          <p className="font-semibold text-white">{locale === 'en' ? 'Best used for' : '适合场景'}</p>
          <p className="mt-2 leading-7">
            {locale === 'en'
              ? 'Buyers comparing MOQ, custom finish, packaging, or sample timelines before placing a trial order.'
              : '适合想快速确认 MOQ、表面工艺、包装方案或样品周期的采购客户。'}
          </p>
        </div>
      )}
    </aside>
  );
}
