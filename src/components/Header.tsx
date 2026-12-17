import { useEffect, useState } from 'react';
import { SHOP_INFO } from '../data/shopData';
import { ScrollProgressBar } from './ScrollProgressBar';

export type PageView = 'home' | 'contact';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-outline-variant transition-[background-color,box-shadow] duration-200 ${
        scrolled
          ? 'bg-surface-lowest/95 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
          : 'bg-surface-lowest'
      }`}
    >
      {/* Desktop & Tablet Header */}
      <div className="hidden md:flex max-w-6xl mx-auto px-gutter-lg h-20 items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className="flex items-center gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded cursor-pointer"
        >
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-on-surface leading-none whitespace-nowrap">
              {SHOP_INFO.name}
            </span>
            <span className="font-label text-label-sm text-primary whitespace-nowrap">
              {SHOP_INFO.regionShort}
            </span>
          </div>
        </button>

        <nav aria-label="เมนูหลัก" className="flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => onNavigate('home', 'services')}
            className={`font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
              currentPage === 'home'
                ? 'text-on-surface-variant hover:text-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            บริการของเรา
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'coverage')}
            className="font-label text-label-lg text-on-surface-variant hover:text-primary whitespace-nowrap transition-colors duration-state-change cursor-pointer"
          >
            พื้นที่ให้บริการ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact', 'top')}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            className={`font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
              currentPage === 'contact'
                ? 'text-primary border-b-2 border-primary pb-1'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            ติดต่อเรา
          </button>
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <div className="hidden lg:flex flex-col items-end">
            <span className="font-label text-label-sm text-success whitespace-nowrap">
              พร้อมออกบริการ 24 ชม.
            </span>
            <span className="font-mono text-mono-md text-on-surface tabular-nums whitespace-nowrap">
              {SHOP_INFO.phoneDisplay}
            </span>
          </div>
          <a
            href={SHOP_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover px-gutter-lg py-3 rounded font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              call
            </span>
            <span className="font-label text-label-lg">โทรเรียกช่างด่วน</span>
          </a>
        </div>
      </div>

      {/* Mobile Header matching Stitch Mobile screen */}
      <div className="flex md:hidden px-gutter-md h-16 items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className="flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <span className="font-headline text-title-md text-on-surface leading-none whitespace-nowrap">
            {SHOP_INFO.name}
          </span>
          <span className="font-label text-label-sm text-primary mt-1 whitespace-nowrap">
            บริการหน้าร้าน &amp; นอกสถานที่ 24 ชม.
          </span>
        </button>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            onClick={() =>
              onNavigate(currentPage === 'contact' ? 'home' : 'contact', 'top')
            }
            className="px-2.5 py-2 rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:text-primary font-label text-label-sm whitespace-nowrap transition-colors duration-state-change"
          >
            {currentPage === 'contact' ? 'หน้าแรก' : 'ติดต่อเรา'}
          </button>
          <a
            href={SHOP_INFO.phoneHref}
            className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary hover:bg-primary-hover px-3 py-2 rounded font-label text-label-sm shrink-0 whitespace-nowrap transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">{SHOP_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
