'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/languageContext';
import { navigationItems } from '@/data/navigation';
import { socialLinks } from '@/data/socialLinks';
import { FacebookIcon, InstagramIcon, XIcon } from '@/components/ui/SocialIcons';
import { MobileMenu } from './MobileMenu';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, dict, t, getHref } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Warm up primary navigation routes after mount so page switches happen immediately
  useEffect(() => {
    const routesToWarm = navigationItems
      .map((item) => getHref(item.path))
      .filter((href) => href && !href.includes('#'));

    const timer = window.setTimeout(() => {
      routesToWarm.forEach((href) => {
        try {
          router.prefetch(href);
        } catch {
          // ignore
        }
      });
    }, 250);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, router]);

  useEffect(() => {
    const handleLightbox = (e: Event) => {
      const customEvent = e as CustomEvent<{ open: boolean }>;
      setIsLightboxOpen(Boolean(customEvent.detail?.open));
    };
    window.addEventListener('lightbox-toggle', handleLightbox);
    return () => window.removeEventListener('lightbox-toggle', handleLightbox);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isLightboxOpen) return null;

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'facebook':
        return <FacebookIcon size={15} className="text-[#1877F2]" />;
      case 'instagram':
        return <InstagramIcon size={15} className="text-[#E1306C]" />;
      case 'x':
        return <XIcon size={14} className="text-[#151210]" />;
      default:
        return null;
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-[background-color,backdrop-filter,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] border-b ${
          isScrolled
            ? 'bg-[#faf6ee]/92 backdrop-blur-md shadow-[0_12px_36px_rgba(16,24,31,0.08)] border-black/[0.08]'
            : 'bg-[#faf6ee]/80 backdrop-blur-sm border-black/[0.05]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8">
          <div className="flex h-14 sm:h-16 items-center justify-between gap-3 min-[960px]:gap-4 xl:gap-6 transition-all duration-150">
            {/* Brand Logo */}
            <Link
              href={`/${locale}`}
              prefetch
              className="-ml-1 flex items-center gap-2 rounded-lg p-0.5 transition-transform duration-150 hover:opacity-95 active:scale-98 focus-visible:outline-2 focus-visible:outline-[#F5660A] sm:-ml-2 shrink-0"
              aria-label={dict.brand.name}
            >
              <Image
                src="/logo/logo3.png"
                alt={dict.brand.name}
                width={2177}
                height={903}
                priority
                className="h-[46px] w-auto max-w-[min(52vw,13.5rem)] shrink-0 object-contain min-[960px]:h-[46px] min-[960px]:max-w-[12.5rem] min-[1160px]:h-[52px] xl:h-[58px] xl:max-w-[18.5rem] transition-all duration-200"
              />
            </Link>

            {/* Desktop Navigation Links (keeps generous spacing even at 125%-150% zoom) */}
            <nav className="hidden min-[960px]:block" aria-label="Primary navigation">
              <ul className="flex items-center gap-1 lg:gap-1.5 xl:gap-2">
                {navigationItems.map((item) => {
                  const targetHref = getHref(item.path);
                  const isActive =
                    item.path === ''
                      ? pathname === `/${locale}` || pathname === `/${locale}/`
                      : pathname.startsWith(`/${locale}${item.path}`);
                  const hasChildren = item.children && item.children.length > 0;

                  return (
                    <li
                      key={item.id}
                      className="group relative"
                      onMouseEnter={() => hasChildren && setActiveDropdown(item.id)}
                      onMouseLeave={() => hasChildren && setActiveDropdown(null)}
                    >
                      <Link
                        href={targetHref}
                        prefetch
                        onClick={() => setActiveDropdown(null)}
                        className={`relative flex min-h-11 items-center whitespace-nowrap px-2 lg:px-2.5 xl:px-3.5 2xl:px-4 text-[13px] lg:text-[13.5px] xl:text-[0.9375rem] font-medium transition-colors duration-150
                          after:absolute after:inset-x-2 lg:after:inset-x-2.5 xl:after:inset-x-3.5 2xl:after:inset-x-4 after:bottom-1.5 after:h-[2px] after:origin-left after:bg-[#F5660A] after:transition-transform after:duration-150 after:ease-[cubic-bezier(0.2,0.8,0.2,1)]
                          ${
                            isActive
                              ? 'text-[#16191b] font-medium after:scale-x-100'
                              : 'text-[#655f57] hover:text-[#16191b] after:scale-x-0 hover:after:scale-x-100'
                          }`}
                      >
                        {t(item.name)}
                      </Link>

                      {/* Dropdown Menu (Exact match to reference website: rohitpandey.info) */}
                      {hasChildren && (
                        <div
                          className={`invisible absolute left-0 top-full z-20 min-w-48 xl:min-w-52 pt-2 opacity-0 transition-opacity duration-100
                            group-focus-within:visible group-focus-within:opacity-100
                            group-hover:visible group-hover:opacity-100
                            ${activeDropdown === item.id ? '!visible !opacity-100' : ''}`}
                        >
                          <ul className="rounded-sm bg-[#faf6ee] p-1.5 shadow-[0_18px_40px_-18px_rgba(22,24,28,0.45)] ring-1 ring-[#131b21]/15">
                            {item.children?.map((sub) => (
                              <li key={sub.path}>
                                <Link
                                  href={getHref(sub.path)}
                                  prefetch
                                  className="flex min-h-11 items-center whitespace-nowrap rounded-sm px-4 text-[0.9375rem] text-[#655f57] transition-colors duration-100 hover:bg-[#eae6dd] hover:text-[#16191b]"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  {t(sub.name)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Desktop Actions (social icons appear when plenty of width is available so nav never cramps at 150% zoom) */}
            <div className="hidden min-[960px]:flex items-center gap-2.5 xl:gap-3.5 shrink-0">
              {/* Social Buttons */}
              <div className="hidden min-[1180px]:flex items-center gap-1.5">
                {socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Ashish Shukla on ${link.label}`}
                    className="w-8 h-8 xl:w-9 xl:h-9 rounded-full border border-black/10 bg-white/75 backdrop-blur-xs flex items-center justify-center text-[#3e3a34] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-black/20 focus-visible:outline-2 focus-visible:outline-[var(--saffron)]"
                  >
                    {getSocialIcon(link.platform)}
                  </a>
                ))}
              </div>

              {/* Smooth Language Switcher */}
              <LanguageSwitcher locale={locale} />
            </div>

            {/* Mobile Header Controls */}
            <div className="flex items-center gap-2.5 min-[960px]:hidden">
              <LanguageSwitcher locale={locale} />

              {/* Mobile Hamburger Menu button (3 lines only) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/80 backdrop-blur-xs text-[#151210] hover:bg-white hover:border-black/20 transition-all duration-150 shadow-2xs active:scale-95 cursor-pointer"
                aria-label={locale === 'hi' ? 'मेन्यू खोलें' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                <span aria-hidden="true" className="flex w-4.5 flex-col gap-[4px]">
                  <span className="h-[1.8px] w-full bg-[#151210] rounded-full transition-all"></span>
                  <span className="h-[1.8px] w-full bg-[#151210] rounded-full transition-all"></span>
                  <span className="h-[1.8px] w-full bg-[#151210] rounded-full transition-all"></span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
