import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollReveal } from '../components/ScrollReveal';
import type { PageView } from '../components/Header';
import {
  COVERAGE_AREAS,
  FILTER_TABS,
  IMAGES,
  SERVICES,
  SHOP_INFO,
  type ServiceCategory,
} from '../data/shopData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';

interface HomePageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const { copied: phoneCopied, copyText: copyPhone } = useCopyFeedback();
  const { copied: lineCopied, copyText: copyLine } = useCopyFeedback();

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main id="top" className="flex-1 flex flex-col">
      {/* Hero Section: Desktop & Mobile faithful responsive layout */}
      <section className="bg-surface-lowest border-b border-outline-variant py-gutter-xl md:py-section">
        {/* Desktop Hero (matches Desktop HTML) */}
        <div className="hidden md:grid max-w-6xl mx-auto px-gutter-lg grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded-full bg-primary-container border border-primary/30">
              <span
                className="material-symbols-outlined text-label-lg text-on-primary-container"
                aria-hidden="true"
              >
                verified
              </span>
              <span className="font-label text-label-sm text-on-primary-container">
                บริการหน้าร้าน &amp; นอกสถานที่ 24 ชั่วโมง
              </span>
            </div>

            <h1 className="font-display text-display-lg text-on-surface text-balance">
              ทำกุญแจครบวงจร <span className="text-primary">ถึงหน้างานไว</span>{' '}
              <br />
              โดยช่างมืออาชีพ
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              ร้าน {SHOP_INFO.name} รับทำกุญแจรถยนต์ รีโมท สมาร์ทคีย์ กุญแจบ้าน
              และเปิดตู้เซฟ โดยช่างผู้ชำนาญการ
              พร้อมรถบริการเคลื่อนที่ครอบคลุมพื้นที่{SHOP_INFO.regionFull}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href={SHOP_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-hover px-gutter-lg py-3.5 rounded font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
                <span className="font-label text-label-lg tabular-nums">
                  โทรด่วน {SHOP_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            {/* Key Trust Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-lg text-primary tabular-nums">
                  24 ชม.
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  สแตนด์บายฉุกเฉิน
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-lg text-primary tabular-nums">
                  20–30 นาที
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  ถึงหน้างานเฉลี่ย
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-outline-variant bg-surface-container">
              <ResilientImage
                src={IMAGES.hero.src}
                alt={IMAGES.hero.alt}
                fallbackIcon={IMAGES.hero.fallbackIcon}
                fallbackLabel={IMAGES.hero.fallbackLabel}
              />
              <div className="p-gutter-lg bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span
                    className="material-symbols-outlined text-headline-sm text-primary shrink-0"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      {SHOP_INFO.regionFull}
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      ชะอำ • หัวหิน • ท่ายาง • ปราณบุรี • เมืองเพชรบุรี
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyPhone(SHOP_INFO.phoneRaw)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-surface-container-high border border-outline-variant hover:border-primary text-on-surface transition-colors duration-state-change shrink-0 cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-label-lg text-primary"
                    aria-hidden="true"
                  >
                    {phoneCopied ? 'check' : 'content_copy'}
                  </span>
                  <span className="font-label text-label-sm">
                    {phoneCopied ? 'คัดลอกแล้ว!' : 'คัดลอกเบอร์'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Visual-First Hero (matches Mobile HTML) */}
        <div className="flex md:hidden px-gutter-md flex-col gap-gutter-lg">
          <div className="rounded-xl overflow-hidden border border-outline-variant bg-surface-lowest">
            <ResilientImage
              src={IMAGES.hero.src}
              alt={IMAGES.hero.alt}
              fallbackIcon={IMAGES.hero.fallbackIcon}
              fallbackLabel={IMAGES.hero.fallbackLabel}
            />
            <div className="bg-surface-container border-t border-outline-variant px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-primary">
                  พื้นที่บริการ
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {SHOP_INFO.regionFull}
                </span>
              </div>
              <span className="font-mono text-mono-md bg-primary-container border border-primary/30 text-on-primary-container px-2.5 py-1 rounded tabular-nums shrink-0">
                24 ชม.
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile text-on-surface text-balance">
              ทำกุญแจครบวงจร <span className="text-primary">ถึงหน้างานไว</span>{' '}
              โดยช่างมืออาชีพ
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              รับทำกุญแจรถยนต์ รีโมท สมาร์ทคีย์ กุญแจบ้าน และเปิดตู้เซฟ
              พร้อมรถบริการเคลื่อนที่ถึงจุดเกิดเหตุ
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <a
              href={SHOP_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary hover:bg-primary-hover px-gutter-md py-3 rounded font-label transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span className="font-label text-label-lg tabular-nums">
                โทรเรียกช่าง {SHOP_INFO.phoneDisplay}
              </span>
            </a>
            <button
              type="button"
              onClick={scrollToServices}
              className="w-full inline-flex items-center justify-center gap-gutter-xs bg-surface-container border border-outline-variant hover:border-primary text-on-surface px-gutter-md py-3 rounded font-label transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">ดูรายการบริการทั้งหมด</span>
              <span
                className="material-symbols-outlined text-title-md text-primary"
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Dual Service Mode Split (หน้าร้าน vs นอกสถานที่) */}
      <section className="py-gutter-xl md:py-section bg-surface border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="hidden md:block font-headline text-headline-lg text-on-surface">
                  เลือกรูปแบบบริการที่สะดวกสำหรับคุณ
                </h2>
                <h2 className="md:hidden font-headline text-headline-lg-mobile text-on-surface">
                  บริการหน้าร้าน &amp; นอกสถานที่
                </h2>
                <p className="hidden md:block font-body text-body-lg text-on-surface-variant">
                  รองรับทั้งงานเร่งด่วนนอกสถานที่และงานทำกุญแจสำรองที่หน้าร้าน
                </p>
                <p className="md:hidden font-body text-body-md text-on-surface-variant">
                  เลือกใช้บริการได้ทั้งที่ร้านและเรียกช่างถึงหน้างาน
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg md:gap-gutter-xl items-stretch">
            {/* Mobile Service Card */}
            <ScrollReveal delayMs={40} className="h-full">
              <article className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-xl overflow-hidden flex flex-col h-full transition-[transform,border-color] duration-200 hover:-translate-y-0.5">
                <ResilientImage
                  src={IMAGES.mobileService.src}
                  alt={IMAGES.mobileService.alt}
                  fallbackIcon={IMAGES.mobileService.fallbackIcon}
                  fallbackLabel={IMAGES.mobileService.fallbackLabel}
                />
                <div className="p-gutter-md md:p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="inline-flex items-center gap-gutter-xs px-2.5 md:px-3 py-0.5 md:py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                        <span className="hidden md:inline">บริการนอกสถานที่ 24 ชม.</span>
                        <span className="md:hidden">นอกสถานที่ 24 ชม.</span>
                      </span>
                      <span
                        className="material-symbols-outlined text-title-lg md:text-headline-sm text-primary"
                        aria-hidden="true"
                      >
                        airport_shuttle
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg md:text-headline-sm text-on-surface">
                      รถบริการถึงสถานที่
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      ลืมกุญแจในรถ กุญแจหายหมด ทำดอกใหม่หน้างาน หรือเปิดประตูบ้าน–ตู้เซฟฉุกเฉิน
                      พร้อมเครื่องมือโปรแกรมชิพครบชุดในรถ
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            {/* In-Shop Service Card */}
            <ScrollReveal delayMs={120} className="h-full">
              <article className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-xl overflow-hidden flex flex-col h-full transition-[transform,border-color] duration-200 hover:-translate-y-0.5">
                <ResilientImage
                  src={IMAGES.inShopService.src}
                  alt={IMAGES.inShopService.alt}
                  fallbackIcon={IMAGES.inShopService.fallbackIcon}
                  fallbackLabel={IMAGES.inShopService.fallbackLabel}
                />
                <div className="p-gutter-md md:p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="inline-flex items-center gap-gutter-xs px-2.5 md:px-3 py-0.5 md:py-1 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm">
                        <span className="hidden md:inline">
                          บริการหน้าร้าน {SHOP_INFO.shopHours}
                        </span>
                        <span className="md:hidden">หน้าร้าน {SHOP_INFO.shopHours}</span>
                      </span>
                      <span
                        className="material-symbols-outlined text-title-lg md:text-headline-sm text-primary"
                        aria-hidden="true"
                      >
                        storefront
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg md:text-headline-sm text-on-surface">
                      ปั๊มกุญแจสำรอง &amp; ซ่อมรีโมทที่ร้าน
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      ทำดอกกุญแจสำรองบ้าน คอนโด กุญแจมอเตอร์ไซค์ เปลี่ยนถ่าน–กรอบรีโมท
                      ก๊อปปี้คีย์การ์ด และจูนดอกฝังชิพด้วยเครื่อง CNC
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Catalog with Filter Tabs */}
      <section
        id="services"
        className="py-gutter-xl md:py-section bg-surface-lowest border-b border-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md md:gap-gutter-xl">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  บริการทำกุญแจทุกประเภท
                </h2>
                <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
                  ประเมินราคาก่อนเริ่มงานทุกครั้ง ไม่มีค่าใช้จ่ายแอบแฝง
                </p>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="หมวดหมู่บริการ"
                className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3 md:px-gutter-md py-1.5 md:py-2 rounded-full md:rounded font-label text-label-sm md:text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:border-primary hover:text-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-sm md:gap-gutter-lg items-stretch">
              {filteredServices.map((service, index) => (
                <article
                  key={`${activeCategory}-${service.id}`}
                  style={{ animationDelay: `${index * 45}ms` }}
                  className="animate-fade-slide-up bg-surface-container border border-outline-variant hover:border-primary/50 rounded-lg p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md h-full transition-[transform,border-color] duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-gutter-sm md:block">
                    {/* Mobile leading icon matching Mobile Stitch screen */}
                    <span
                      className="md:hidden material-symbols-outlined text-title-lg text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {service.mobileIcon}
                    </span>

                    <div className="flex flex-col gap-gutter-xs md:gap-gutter-md flex-1">
                      <header className="flex items-start justify-between gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          <h3 className="font-headline text-title-md md:text-title-lg text-on-surface">
                            {service.title}
                          </h3>
                          <p className="hidden md:block font-label text-label-sm text-primary">
                            {service.availability}
                          </p>
                        </div>
                        <span
                          className="hidden md:inline-block material-symbols-outlined text-headline-sm text-primary shrink-0"
                          aria-hidden="true"
                        >
                          {service.icon}
                        </span>
                      </header>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:flex pt-gutter-sm border-t border-outline-variant items-center justify-between">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      ประเมินราคาก่อนเริ่มงาน
                    </span>
                    <a
                      href={SHOP_INFO.phoneHref}
                      className="font-label text-label-sm text-primary hover:text-primary-hover transition-colors duration-state-change"
                    >
                      โทรสอบถาม →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Area Section */}
      <section
        id="coverage"
        className="py-gutter-xl md:py-section bg-surface border-b border-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <ScrollReveal>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                พื้นที่ให้บริการ
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
                ครอบคลุม 2 จังหวัดหลัก ออกให้บริการรวดเร็วทุกอำเภอ
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
            {COVERAGE_AREAS.map((area, index) => (
              <ScrollReveal key={area.id} delayMs={index * 80} className="h-full">
                <div className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-xl p-gutter-md md:p-gutter-xl flex items-start gap-gutter-md h-full transition-[transform,border-color] duration-200 hover:-translate-y-0.5">
                  <span
                    className="material-symbols-outlined text-title-lg md:text-headline-sm text-primary shrink-0"
                    aria-hidden="true"
                  >
                    {area.icon}
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-md md:text-title-lg text-on-surface">
                      {area.province}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {area.districtsShort}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Details Section */}
      <section id="contact" className="py-gutter-xl md:py-section bg-surface-lowest">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md md:gap-gutter-xl">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="hidden md:block font-headline text-headline-lg text-on-surface">
                  รายละเอียดการติดต่อร้าน {SHOP_INFO.name}
                </h2>
                <h2 className="md:hidden font-headline text-headline-lg-mobile text-on-surface">
                  รายละเอียดการติดต่อร้าน
                </h2>
                <p className="hidden md:block font-body text-body-lg text-on-surface-variant">
                  ติดต่อได้ตลอด 24 ชั่วโมง พร้อมให้บริการทั้งหน้าร้านและนอกสถานที่
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'top')}
                className="hidden md:inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-hover transition-colors duration-state-change cursor-pointer self-start md:self-auto"
              >
                <span>ดูหน้าติดต่อเราฉบับเต็ม</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </ScrollReveal>

          {/* Desktop 3-Column Contact Cards */}
          <ScrollReveal delayMs={80}>
            <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {/* Contact Card 1: Phone */}
              <a
                href={SHOP_INFO.phoneHref}
                className="bg-surface-container border border-outline-variant hover:border-primary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 h-full"
              >
                <header className="flex items-center justify-between gap-gutter-md">
                  <span className="font-headline text-title-lg text-on-surface">
                    โทรศัพท์สายด่วน
                  </span>
                  <span
                    className="material-symbols-outlined text-headline-sm text-primary"
                    aria-hidden="true"
                  >
                    call
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-lg text-primary tabular-nums">
                    {SHOP_INFO.phoneDisplay}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    กดเพื่อโทรออกทันที (บริการ 24 ชม.)
                  </span>
                </div>
              </a>

              {/* Contact Card 2: Service Area & Shop */}
              <article className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 h-full">
                <header className="flex items-center justify-between gap-gutter-md">
                  <span className="font-headline text-title-lg text-on-surface">
                    ที่ตั้ง &amp; พื้นที่บริการ
                  </span>
                  <span
                    className="material-symbols-outlined text-headline-sm text-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-on-surface">
                    {SHOP_INFO.regionFull}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    บริการหน้าร้านและรถเคลื่อนที่ทุกอำเภอ
                  </span>
                </div>
              </article>

              {/* Contact Card 3: Hours, LINE & Facebook */}
              <article className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 h-full">
                <header className="flex items-center justify-between gap-gutter-md">
                  <span className="font-headline text-title-lg text-on-surface">
                    เวลาทำการ &amp; ช่องทางออนไลน์
                  </span>
                  <span
                    className="material-symbols-outlined text-headline-sm text-primary"
                    aria-hidden="true"
                  >
                    chat
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-body-md text-on-surface">
                    หน้าร้าน: {SHOP_INFO.shopHoursCompact} • นอกสถานที่: 24 ชม.
                  </span>
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-md text-primary tabular-nums">
                      LINE : {SHOP_INFO.lineId}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyLine(SHOP_INFO.lineId)}
                      className="font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      {lineCopied ? 'คัดลอกแล้ว!' : 'คัดลอก LINE'}
                    </button>
                  </div>
                  <a
                    href={SHOP_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs font-body text-body-md text-on-surface hover:text-primary underline underline-offset-4 transition-colors duration-state-change"
                  >
                    Facebook : {SHOP_INFO.facebookName} →
                  </a>
                </div>
              </article>
            </div>
          </ScrollReveal>

          {/* Mobile Stacked Contact Card (matches Mobile HTML) */}
          <ScrollReveal delayMs={60} className="md:hidden">
            <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    สายด่วน 24 ชม.
                  </span>
                </div>
                <a
                  href={SHOP_INFO.phoneHref}
                  className="font-mono text-mono-lg text-primary tabular-nums"
                >
                  {SHOP_INFO.phoneDisplay}
                </a>
              </div>

              <div className="border-t border-outline-variant pt-gutter-md flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-primary shrink-0"
                  aria-hidden="true"
                >
                  chat
                </span>
                <div className="flex flex-col gap-gutter-xs flex-1">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-md text-primary tabular-nums">
                      LINE : {SHOP_INFO.lineId}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyLine(SHOP_INFO.lineId)}
                      className="font-label text-label-sm text-on-surface-variant hover:text-primary"
                    >
                      {lineCopied ? 'คัดลอกแล้ว!' : 'คัดลอก'}
                    </button>
                  </div>
                  <a
                    href={SHOP_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs font-body text-body-md text-on-surface hover:text-primary underline underline-offset-4 transition-colors duration-state-change"
                  >
                    Facebook : {SHOP_INFO.facebookName} →
                  </a>
                </div>
              </div>

              <div className="border-t border-outline-variant pt-gutter-md flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-primary shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-on-surface">
                    {SHOP_INFO.regionFull}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    อ.เมืองเพชรบุรี • ชะอำ • ท่ายาง • หัวหิน • ปราณบุรี • สามร้อยยอด
                  </span>
                </div>
              </div>

              <div className="border-t border-outline-variant pt-gutter-md flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-primary shrink-0"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-body-md text-on-surface">
                    หน้าร้าน: {SHOP_INFO.shopHours}
                  </span>
                  <span className="font-body text-body-md text-primary">
                    นอกสถานที่ฉุกเฉิน: ตลอด 24 ชั่วโมง
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
