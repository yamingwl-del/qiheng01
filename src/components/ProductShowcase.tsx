import { Link } from 'react-router-dom';

import { products, type Locale } from '@/data/siteContent';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';

interface ProductShowcaseProps {
  locale: Locale;
}

export default function ProductShowcase({ locale }: ProductShowcaseProps) {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow={locale === 'en' ? 'Best-selling selection' : '主推产品系列'}
          title={locale === 'en' ? 'Designed to convert buyers fast.' : '更适合外贸转化的主推产品矩阵。'}
          description={
            locale === 'en'
              ? 'We highlight cutlery items that work well across hospitality supply, retail gifting, and private label sourcing.'
              : '围绕酒店配套、零售礼赠与私标采购场景，优先展示最容易形成询盘的核心餐具单品。'
          }
        />
        <Link
          to="/products"
          className="inline-flex rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#d6a668]/50 hover:bg-white/5"
        >
          {locale === 'en' ? 'View full catalog' : '查看完整目录'}
        </Link>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} locale={locale} product={product} />
        ))}
      </div>
    </section>
  );
}
