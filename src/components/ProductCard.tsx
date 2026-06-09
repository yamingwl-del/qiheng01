import { ArrowRight, Package2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import type { Locale, ProductItem } from '@/data/siteContent';

interface ProductCardProps {
  locale: Locale;
  product: ProductItem;
}

export default function ProductCard({ locale, product }: ProductCardProps) {
  const productLabel = product.name[locale];

  return (
    <article className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-[#d6a668]/40 hover:bg-white/8">
      <div className="overflow-hidden border-b border-white/10">
        <img
          src={product.image}
          alt={productLabel}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="space-y-5 p-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6a668]/20 bg-[#d6a668]/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#f2d6a9]">
            <Package2 className="h-3.5 w-3.5" />
            {product.category}
          </div>
          <div>
            <h3 className="font-display text-3xl text-white">{productLabel}</h3>
            <p className="mt-2 text-sm leading-7 text-stone-300">{product.description[locale]}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-stone-200">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
              {locale === 'en' ? 'Material' : '材质'}
            </p>
            <p className="mt-2">{product.material}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
              {locale === 'en' ? 'Finish' : '工艺'}
            </p>
            <p className="mt-2">{product.finish}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
              MOQ
            </p>
            <p className="mt-2">{product.moq}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
              {locale === 'en' ? 'Packaging' : '包装'}
            </p>
            <p className="mt-2">{product.packaging}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.features.map((feature) => (
            <span
              key={feature.en}
              className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-stone-200"
            >
              {feature[locale]}
            </span>
          ))}
        </div>
        <Link
          to={`/contact?product=${encodeURIComponent(productLabel)}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#f2d6a9] transition hover:text-white"
        >
          {locale === 'en' ? 'Request quotation' : '索取报价'}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
