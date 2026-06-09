import { create } from 'zustand';

import type { Locale, ProductCategory } from '@/data/siteContent';

interface SiteState {
  locale: Locale;
  selectedCategory: ProductCategory;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setSelectedCategory: (category: ProductCategory) => void;
}

export const useSiteStore = create<SiteState>((set) => ({
  locale: 'en',
  selectedCategory: 'all',
  setLocale: (locale) => set({ locale }),
  toggleLocale: () =>
    set((state) => ({
      locale: state.locale === 'en' ? 'zh' : 'en',
    })),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
}));
