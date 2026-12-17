import { ScrollReveal } from '../components/ScrollReveal';
import { COVERAGE_AREAS, SHOP_INFO } from '../data/shopData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';

export function ContactPage() {
  const { copied: phoneCopied, copyText: copyPhone } = useCopyFeedback();
  const { copied: lineCopied, copyText: copyLine } = useCopyFeedback();

  return (
    <main id="top" className="flex-1">
      {/* Page Header */}
      <section className="bg-surface-lowest border-b border-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded-full bg-primary-container border border-primary/30">
              <span
                className="material-symbols-outlined text-label-lg text-on-primary-container"
                aria-hidden="true"
              >
                support_agent
              </span>
              <span className="font-label text-label-sm text-on-primary-container">
                ติดต่อ{SHOP_INFO.fullName} • สแตนด์บาย 24 ชั่วโมง
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              ติดต่อเรา <span className="text-primary">{SHOP_INFO.name}</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              ไม่ว่าจะลืมกุญแจในรถ ต้องการทำดอกกุญแจสำรองที่ร้าน
              หรือสอบถามราคานอกสถานที่ ติดต่อช่างได้โดยตรงตลอด 24 ชั่วโมง
              ครอบคลุมพื้นที่{SHOP_INFO.regionFull}
            </p>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm min-w-fit">
            <span className="font-label text-label-sm text-on-surface-variant">
              สายด่วนเรียกช่าง 24 ชม.
            </span>
            <div className="flex items-center justify-between md:justify-start gap-gutter-md">
              <a
                href={SHOP_INFO.phoneHref}
                className="font-mono text-mono-lg text-primary hover:text-primary-hover tabular-nums transition-colors duration-state-change"
              >
                {SHOP_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => copyPhone(SHOP_INFO.phoneRaw)}
                className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant hover:border-primary text-on-surface transition-colors duration-state-change cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-label-lg text-primary"
                  aria-hidden="true"
                >
                  {phoneCopied ? 'check' : 'content_copy'}
                </span>
                <span className="font-label text-label-sm">
                  {phoneCopied ? 'คัดลอกแล้ว!' : 'คัดลอก'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Grid: Direct Contact Channels */}
      <section className="py-gutter-xl md:py-section bg-surface border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <ScrollReveal>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm text-on-surface">
                ช่องทางการติดต่อโดยตรง
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                เลือกช่องทางที่สะดวกที่สุดสำหรับคุณ
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {/* Phone Card */}
            <ScrollReveal delayMs={40} className="h-full">
              <a
                href={SHOP_INFO.phoneHref}
                className="bg-surface-container border border-outline-variant hover:border-primary rounded-lg p-gutter-lg flex items-start gap-gutter-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 h-full"
              >
                <span
                  className="material-symbols-outlined text-headline-sm text-primary shrink-0"
                  aria-hidden="true"
                >
                  call
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-md text-on-surface">
                    โทรศัพท์สายด่วน 24 ชม.
                  </span>
                  <span className="font-mono text-mono-lg text-primary tabular-nums">
                    {SHOP_INFO.phoneDisplay}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    กรณีฉุกเฉินนอกสถานที่ แนะนำโทรสายตรงเพื่อให้ช่างออกรถทันที
                  </span>
                </div>
              </a>
            </ScrollReveal>

            {/* Line & Facebook Card */}
            <ScrollReveal delayMs={100} className="h-full">
              <article className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-lg p-gutter-lg flex items-start gap-gutter-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 h-full">
                <span
                  className="material-symbols-outlined text-headline-sm text-primary shrink-0"
                  aria-hidden="true"
                >
                  chat
                </span>
                <div className="flex flex-col gap-gutter-xs flex-1">
                  <span className="font-headline text-title-md text-on-surface">
                    LINE &amp; Facebook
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
                  <span className="font-body text-body-md text-on-surface-variant">
                    ส่งรูปรถ แม่กุญแจ หรือตู้เซฟให้ช่างดูทางแชทได้ตลอดเวลา
                  </span>
                </div>
              </article>
            </ScrollReveal>

            {/* Shop Hours & Location */}
            <ScrollReveal delayMs={160} className="h-full">
              <article className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-lg p-gutter-lg flex items-start gap-gutter-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 h-full">
                <span
                  className="material-symbols-outlined text-headline-sm text-primary shrink-0"
                  aria-hidden="true"
                >
                  storefront
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-md text-on-surface">
                    หน้าร้าน &amp; เวลาทำการ
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    หน้าร้านเปิดทุกวัน: {SHOP_INFO.shopHours}
                  </span>
                  <span className="font-body text-body-md text-primary">
                    บริการนอกสถานที่ฉุกเฉิน: ตลอด 24 ชั่วโมง
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant pt-gutter-xs">
                    พื้นที่ให้บริการ: จังหวัดเพชรบุรี และ จังหวัดประจวบคีรีขันธ์
                  </span>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Service Coverage Breakdown */}
      <section className="py-gutter-xl md:py-section bg-surface-lowest">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <ScrollReveal>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                เขตพื้นที่ออกบริการนอกสถานที่
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
                รถบริการเคลื่อนที่พร้อมเครื่องมือครบชุด กระจายจุดจอดใน 2 จังหวัด
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {COVERAGE_AREAS.map((area, index) => (
              <ScrollReveal key={area.id} delayMs={index * 80} className="h-full">
                <article className="bg-surface-container border border-outline-variant hover:border-primary/50 rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 h-full">
                  <div className="flex items-center justify-between gap-gutter-md">
                    <h3 className="font-headline text-title-lg md:text-headline-sm text-on-surface">
                      {area.province}
                    </h3>
                    <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
                      {area.eta}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {area.districtsDetailed}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
