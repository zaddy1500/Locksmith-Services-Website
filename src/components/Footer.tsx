import { SHOP_INFO } from '../data/shopData';
import type { PageView } from './Header';

interface FooterProps {
  currentPage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <>
      <footer className="bg-surface-lowest border-t border-outline-variant py-gutter-xl">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-gutter-sm">
            <span className="font-headline text-title-md text-on-surface">
              {SHOP_INFO.fullName}
            </span>
            <span className="font-body text-body-md text-on-surface-variant">
              • {SHOP_INFO.regionFull}
            </span>
          </div>

          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() =>
                onNavigate(currentPage === 'contact' ? 'home' : 'contact', 'top')
              }
              className="font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              {currentPage === 'contact' ? 'กลับหน้าแรก' : 'ข้อมูลติดต่อทั้งหมด →'}
            </button>
            <a
              href={SHOP_INFO.phoneHref}
              className="font-mono text-mono-md text-primary hover:text-primary-hover tabular-nums transition-colors duration-state-change"
            >
              โทร. {SHOP_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Emergency Call Bar (Mobile only, matching Stitch Mobile design) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface-lowest border-t border-outline-variant px-gutter-md py-3">
        <a
          href={SHOP_INFO.phoneHref}
          className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover py-3 rounded font-label transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            call
          </span>
          <span className="font-label text-label-lg tabular-nums">
            โทรเรียกช่างด่วน {SHOP_INFO.phoneDisplay}
          </span>
        </a>
      </div>
    </>
  );
}
