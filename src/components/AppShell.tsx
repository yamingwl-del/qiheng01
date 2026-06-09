import { Menu, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import LanguageSwitcher from '@/components/LanguageSwitcher';
import { companyProfile, footerText, navItems } from '@/data/siteContent';
import { cn } from '@/lib/utils';
import { useSiteStore } from '@/store/siteStore';

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const { locale } = useSiteStore();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
  }, [locale]);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6a668]/30 bg-[#d6a668]/12 font-display text-lg text-[#f2d6a9]">
              QH
            </div>
            <div>
              <p className="font-display text-2xl text-white">QIHENG Stainless</p>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                {locale === 'en' ? 'Cutlery Export Studio' : '餐具出口品牌站'}
              </p>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 text-sm font-medium text-stone-300 transition hover:text-white',
                    isActive && 'bg-white/8 text-white',
                  )
                }
              >
                {item.label[locale]}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <Link
              to="/contact"
              className="rounded-full bg-[#d6a668] px-5 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#e2b981]"
            >
              {locale === 'en' ? 'Get Quote' : '获取报价'}
            </Link>
          </div>
          <button
            type="button"
            className="rounded-full border border-white/10 p-3 text-white lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
            aria-label={locale === 'en' ? 'Open navigation' : '打开导航'}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {isOpen && (
          <div className="border-t border-white/10 px-6 py-5 lg:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-2xl border border-white/10 px-4 py-3 text-sm font-medium text-stone-200',
                      isActive && 'border-[#d6a668]/40 bg-[#d6a668]/10 text-white',
                    )
                  }
                >
                  {item.label[locale]}
                </NavLink>
              ))}
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-white/10 bg-black/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.2fr_0.8fr] md:px-10">
          <div>
            <p className="font-display text-3xl text-white">QIHENG Stainless</p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-300">{footerText[locale]}</p>
          </div>
          <div className="grid gap-3 text-sm text-stone-300">
            <p>{companyProfile.email}</p>
            <p>{companyProfile.phone}</p>
            <p>{locale === 'en' ? companyProfile.address.en : companyProfile.address.zh}</p>
          </div>
        </div>
      </footer>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href={`mailto:${companyProfile.email}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-4 py-3 text-sm font-medium text-white shadow-xl backdrop-blur transition hover:bg-black"
        >
          <Mail className="h-4 w-4 text-[#d6a668]" />
          <span className="hidden md:inline">Email</span>
        </a>
        <a
          href={`https://wa.me/${companyProfile.whatsapp.replace(/\+/g, '')}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-4 py-3 text-sm font-medium text-white shadow-xl backdrop-blur transition hover:bg-black"
        >
          <MessageCircle className="h-4 w-4 text-[#d6a668]" />
          <span className="hidden md:inline">WhatsApp</span>
        </a>
        <a
          href={`tel:${companyProfile.phone.replace(/\s+/g, '')}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-4 py-3 text-sm font-medium text-white shadow-xl backdrop-blur transition hover:bg-black"
        >
          <Phone className="h-4 w-4 text-[#d6a668]" />
          <span className="hidden md:inline">Call</span>
        </a>
      </div>
    </div>
  );
}
