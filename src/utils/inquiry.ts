import type { Locale } from '@/data/siteContent';

export interface InquiryFormData {
  name: string;
  company: string;
  country: string;
  email: string;
  phone: string;
  productInterest: string;
  quantity: string;
  message: string;
}

export const buildInquiryMailto = (formData: InquiryFormData, locale: Locale) => {
  const subject =
    locale === 'en'
      ? `Inquiry from ${formData.company || formData.name || 'Website Visitor'}`
      : `来自 ${formData.company || formData.name || '网站访客'} 的询盘`;

  const bodyLines = [
    locale === 'en' ? 'New inquiry received from website:' : '网站收到新的询盘信息：',
    '',
    `${locale === 'en' ? 'Name' : '姓名'}: ${formData.name}`,
    `${locale === 'en' ? 'Company' : '公司'}: ${formData.company}`,
    `${locale === 'en' ? 'Country' : '国家'}: ${formData.country}`,
    `${locale === 'en' ? 'Email' : '邮箱'}: ${formData.email}`,
    `${locale === 'en' ? 'Phone' : '电话'}: ${formData.phone || '-'}`,
    `${locale === 'en' ? 'Interested Product' : '意向产品'}: ${formData.productInterest}`,
    `${locale === 'en' ? 'Target Quantity' : '目标数量'}: ${formData.quantity || '-'}`,
    `${locale === 'en' ? 'Message' : '需求说明'}: ${formData.message}`,
  ];

  return `mailto:sales@qihengstainless.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
};
