import { useEffect, useMemo, useState } from 'react';
import { Send } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import type { Locale } from '@/data/siteContent';
import { buildInquiryMailto, type InquiryFormData } from '@/utils/inquiry';

interface ContactFormProps {
  locale: Locale;
}

const createInitialData = (): InquiryFormData => ({
  name: '',
  company: '',
  country: '',
  email: '',
  phone: '',
  productInterest: '',
  quantity: '',
  message: '',
});

export default function ContactForm({ locale }: ContactFormProps) {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState<InquiryFormData>(createInitialData);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const product = searchParams.get('product');
    if (product) {
      setFormData((current) => ({ ...current, productInterest: product }));
    }
  }, [searchParams]);

  const labels = useMemo(
    () => ({
      name: locale === 'en' ? 'Name' : '姓名',
      company: locale === 'en' ? 'Company' : '公司',
      country: locale === 'en' ? 'Country' : '国家',
      email: locale === 'en' ? 'Email' : '邮箱',
      phone: locale === 'en' ? 'Phone / WhatsApp' : '电话 / WhatsApp',
      productInterest: locale === 'en' ? 'Interested Product' : '意向产品',
      quantity: locale === 'en' ? 'Target Quantity' : '目标数量',
      message: locale === 'en' ? 'Project Details' : '需求说明',
      submit: locale === 'en' ? 'Send Inquiry by Email' : '通过邮件发送询盘',
      success:
        locale === 'en'
          ? 'Your email client has been opened with a structured inquiry draft.'
          : '已为你打开邮件客户端，并自动生成询盘草稿。',
      error:
        locale === 'en'
          ? 'Please complete the required fields before sending your inquiry.'
          : '请先完善必填字段，再发送询盘。',
    }),
    [locale],
  );

  const handleChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setStatus('idle');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.productInterest || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('success');
    window.location.href = buildInquiryMailto(formData, locale);
  };

  const fields = [
    { key: 'name', required: true },
    { key: 'company', required: false },
    { key: 'country', required: false },
    { key: 'email', required: true },
    { key: 'phone', required: false },
    { key: 'productInterest', required: true },
    { key: 'quantity', required: false },
  ] as const;

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-[32px] border border-white/10 bg-white/5 p-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field.key} className="space-y-2 text-sm text-stone-200">
            <span>
              {labels[field.key]}
              {field.required ? ' *' : ''}
            </span>
            <input
              type={field.key === 'email' ? 'email' : 'text'}
              value={formData[field.key]}
              onChange={(event) => handleChange(field.key, event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d6a668]/60"
              placeholder={labels[field.key]}
            />
          </label>
        ))}
      </div>
      <label className="block space-y-2 text-sm text-stone-200">
        <span>{labels.message} *</span>
        <textarea
          rows={6}
          value={formData.message}
          onChange={(event) => handleChange('message', event.target.value)}
          className="w-full rounded-[24px] border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d6a668]/60"
          placeholder={
            locale === 'en'
              ? 'Tell us the product type, finish, packaging request, and delivery expectation.'
              : '请描述产品类型、表面工艺、包装要求与交期预期。'
          }
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[#d6a668] px-6 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#e2b981]"
      >
        {labels.submit}
        <Send className="h-4 w-4" />
      </button>
      {status === 'success' && <p className="text-sm text-emerald-300">{labels.success}</p>}
      {status === 'error' && <p className="text-sm text-rose-300">{labels.error}</p>}
    </form>
  );
}
