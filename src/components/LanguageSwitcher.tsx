import { Languages } from 'lucide-react';

import { useSiteStore } from '@/store/siteStore';
import { cn } from '@/lib/utils';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useSiteStore();

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/6 p-1 backdrop-blur">
      <span className="rounded-full bg-white/8 p-2 text-stone-200">
        <Languages className="h-4 w-4" />
      </span>
      <button
        type="button"
        onClick={() => setLocale('en')}
        className={cn(
          'rounded-full px-3 py-1 text-sm font-semibold transition',
          locale === 'en' ? 'bg-[#d6a668] text-[#171717]' : 'text-stone-300 hover:text-white',
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale('zh')}
        className={cn(
          'rounded-full px-3 py-1 text-sm font-semibold transition',
          locale === 'zh' ? 'bg-[#d6a668] text-[#171717]' : 'text-stone-300 hover:text-white',
        )}
      >
        中文
      </button>
    </div>
  );
}
