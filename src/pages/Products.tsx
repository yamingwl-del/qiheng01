import InquiryPanel from '@/components/InquiryPanel';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import { categoryLabels, productHighlights, products } from '@/data/siteContent';
import { cn } from '@/lib/utils';
import { useSiteStore } from '@/store/siteStore';

export default function Products() {
  const { locale, selectedCategory, setSelectedCategory } = useSiteStore();

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
      <SectionHeading
        eyebrow={locale === 'en' ? 'Product center' : '产品中心'}
        title={locale === 'en' ? 'Full range product matrix for export buyers.' : '面向外贸客户的完整产品矩阵。'}
        description={
          locale === 'en'
            ? 'Filter by category and move directly into inquiry with product details already structured for wholesale communication.'
            : '支持按类目筛选，并把产品要点组织成更适合外贸沟通的方式，帮助客户更快发起询盘。'
        }
      />
      <div className="mt-10 flex flex-wrap gap-3">
        {Object.entries(categoryLabels).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedCategory(key as keyof typeof categoryLabels)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-semibold transition',
              selectedCategory === key
                ? 'border-[#d6a668]/40 bg-[#d6a668]/15 text-[#f2d6a9]'
                : 'border-white/10 bg-white/5 text-stone-300 hover:border-white/20 hover:text-white',
            )}
          >
            {label[locale]}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
        <div className="space-y-8">
          <div className="grid gap-6 xl:grid-cols-2">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} locale={locale} product={product} />
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {productHighlights.map((highlight) => (
              <div key={highlight.title.en} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-base font-semibold text-white">{highlight.title[locale]}</p>
                <p className="mt-3 text-sm leading-7 text-stone-300">{highlight.description[locale]}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:sticky lg:top-28">
          <InquiryPanel
            locale={locale}
            title={locale === 'en' ? 'Compare MOQ, finish, and packaging in one step.' : '一步确认 MOQ、工艺与包装。'}
            description={
              locale === 'en'
                ? 'Shortlist the products you care about, then jump to a structured inquiry form with your chosen item prefilled.'
                : '先筛选目标产品，再跳转到带有预填产品信息的询盘表单，提升沟通效率。'
            }
            compact
          />
        </div>
      </div>
    </div>
  );
}
