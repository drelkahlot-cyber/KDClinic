import React from 'react';
import { useT, useLang } from '../i18n';
import { SERVICE_PAGES, BASE_GUIDES, EN_PAGES, ABROAD_PAGES, servicePath } from '../data/servicePages';
import { FEATURED_GUIDES, GUIDE_INDEX_SLUG } from '../data/guideTopics';
import { MessageCircle, ArrowUpLeft, Stethoscope } from 'lucide-react';
import { SERVICES_LIST, buildWhatsAppUrl, ServiceItem } from '../data/clinicData';

const ServiceIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'implants':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-6 h-6">
          <path d="M7 4c-1.5 0-2.5 1.5-2.5 3.5 0 2.5 1.5 4 3 4.5h9c1.5-.5 3-2 3-4.5C19.5 5.5 18.5 4 17 4c-1.5 0-2.5 1-5 1S8.5 4 7 4Z" />
          <path d="M9 12v7a3 3 0 0 0 6 0v-7" />
          <path d="M9 15h6M9.5 18h5" />
        </svg>
      );
    case 'oral-surgery':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-6 h-6">
          <path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1L12 3z" />
        </svg>
      );
    case 'jaw-rehab':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-6 h-6">
          <path d="M4 10c2 4 5.5 6 8 6s6-2 8-6" />
          <path d="M6 8c1.8 2.5 4 3.5 6 3.5S16.2 10.5 18 8" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    case 'hollywood-smile':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-6 h-6">
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case 'root-canal':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-6 h-6">
          <path d="M7 3C4.8 3 3.5 5 3.5 7.8c0 3.2 2 5.2 2.8 8.8.5 2.5 1.3 4.4 2.4 4.4 1 0 1.4-2.5 3.3-2.5s2.3 2.5 3.3 2.5c1.1 0 1.9-1.9 2.4-4.4.8-3.6 2.8-5.6 2.8-8.8C20.5 5 19.2 3 17 3c-1.8 0-3 1.2-5 1.2S8.8 3 7 3Z" />
          <path d="M10 9l2 3 2-3M12 12v5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-6 h-6">
          <path d="M7 3C4.8 3 3.5 5 3.5 7.8c0 3.2 2 5.2 2.8 8.8.5 2.5 1.3 4.4 2.4 4.4 1 0 1.4-2.5 3.3-2.5s2.3 2.5 3.3 2.5c1.1 0 1.9-1.9 2.4-4.4.8-3.6 2.8-5.6 2.8-8.8C20.5 5 19.2 3 17 3c-1.8 0-3 1.2-5 1.2S8.8 3 7 3Z" />
        </svg>
      );
  }
};

export const ServicesSection: React.FC = () => {
  const t = useT();
  const lang = useLang();
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-8 sm:py-12 scroll-mt-24"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F5C6E]/10 dark:bg-[#2AA6BE]/15 border border-[#0F5C6E]/20 dark:border-[#2AA6BE]/30 text-[#0F5C6E] dark:text-[#2AA6BE] text-xs font-extrabold mb-2.5">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{t("تخصصات طب وجراحة الأسنان")}</span>
          </div>
          <h2
            id="services-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[var(--ink)]"
          >{t("الخدمات العلاجية والتجميلية")}</h2>
          <p className="text-sm sm:text-base text-[var(--muted)] mt-1.5 max-w-2xl">{t("اختر الخدمة المطلوبة للتواصل المباشر وحجز موعدك أو الاستفسار عبر واتساب العيادة.")}</p>
        </div>
      </div>

      {/* Responsive Services Grid: 2 cols on mobile & tablet, 3 cols desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 duo-safe-grid">
        {SERVICES_LIST.map((service: ServiceItem, idx: number) => {
          const isLastOdd = idx === SERVICES_LIST.length - 1 && SERVICES_LIST.length % 2 === 1;
          return (
            <a
              key={service.id}
              href={buildWhatsAppUrl(t(service.whatsappText))}
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                isLastOdd ? 'col-span-2 lg:col-span-1' : ''
              } group relative flex flex-col justify-between rounded-2xl p-3.5 sm:p-5 bg-[var(--surface)] border border-[var(--line)] shadow-[var(--card-shadow)] hover:border-[var(--brand)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5 sm:mb-3.5">
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#0F5C6E]/10 dark:bg-[#2AA6BE]/15 text-[var(--brand)] flex items-center justify-center group-hover:bg-[var(--brand)] group-hover:text-[var(--brand-ink)] transition-colors shrink-0">
                    <ServiceIcon id={service.id} />
                  </div>

                  {service.badge ? (
                    <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/35 text-[#9A740C] dark:text-[#F3D87D] text-[10px] sm:text-xs font-extrabold whitespace-nowrap">
                      {t(service.badge)}
                    </span>
                  ) : (
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--bg)] flex items-center justify-center text-[var(--muted)] group-hover:text-[var(--brand)] transition shrink-0">
                      <ArrowUpLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                  )}
                </div>

                <h3 className="text-sm sm:text-xl font-extrabold text-[var(--ink)] group-hover:text-[var(--brand)] transition-colors leading-snug">
                  {t(service.title)}
                </h3>

                <p className="text-[11px] sm:text-sm text-[var(--muted)] mt-1 sm:mt-1.5 leading-relaxed">
                  {t(service.subtitle)}
                </p>
              </div>

              <div className="mt-3 pt-2.5 sm:mt-4 sm:pt-3 border-t border-[var(--line)]/70 flex items-center justify-between gap-1 text-[11px] sm:text-xs font-extrabold text-[#1E9E55] dark:text-[#34C173]">
                <span className="inline-flex items-center gap-1 sm:gap-1.5 leading-tight">
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>{t("احجز أو استفسر عبر واتساب")}</span>
                </span>
                <ArrowUpLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          );
        })}
      </div>

      {/* Two highlighted offers: full mouth implants (no teeth) and veneers (own teeth). No prices. */}
      <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(lang === 'en'
          ? [
              { href: '/en/full-mouth-dental-implants/', title: 'Full mouth dental implants', text: 'Lost most of your teeth? Fixed teeth on implants for one or both jaws. Fixed temporary teeth on the first trip, final zirconia bridge on the second.' },
              { href: '/en/veneers-hollywood-smile/', title: 'Veneers & Hollywood smile', text: 'Have your own teeth? A full Hollywood smile on both jaws (10 upper + 10 lower) with E.max or zirconia veneers designed for your face, often in one trip.' },
            ]
          : [
              { href: '/services/full-mouth-implants/', title: 'زراعة الفكين كاملين', text: 'فاقد أغلب أسنانك؟ أسنان ثابتة على زرعات لفك واحد أو الفكين، مع أسنان ثابتة مؤقتة لحد الكوبري الزيركون النهائي.' },
              { href: '/services/veneers/', title: 'فينير وابتسامة هوليود', text: 'أسنانك موجودة وعايز شكلها أحلى؟ ابتسامة هوليود كاملة للفكين (١٠ فوق و١٠ تحت) بفينير إيماكس أو زيركون متصمم على وشك بشكل طبيعي.' },
            ]
        ).map((o) => (
          <a
            key={o.href}
            href={o.href}
            className="group block rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-[#0F5C6E] to-[#0B4452] text-white border border-[#C9A227]/50 shadow-sm"
          >
            <span className="block text-base sm:text-lg font-black text-[#F3D87D]">{o.title}</span>
            <span className="mt-1.5 block text-xs sm:text-sm leading-relaxed text-white/90">{o.text}</span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold">
              {lang === 'en' ? 'Learn more' : 'اعرف أكتر'}
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </span>
          </a>
        ))}
      </div>

      {lang === 'en' && (
        <nav aria-label="International patients" className="mt-5 sm:mt-6">
          <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)] mb-2.5">For international patients:</h3>
          <div className="flex flex-wrap gap-2">
            {EN_PAGES.map((p) => (
              <a
                key={p.slug}
                href={servicePath(p.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{p.h1}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* Links to each service's own page (Arabic site only) */}
      {lang === 'ar' && (
        <nav aria-label="صفحات الخدمات" className="mt-5 sm:mt-6">
          <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)] mb-2.5">اعرف تفاصيل أكتر عن:</h3>
          <div className="flex flex-wrap gap-2">
            {SERVICE_PAGES.map((p) => (
              <a
                key={p.slug}
                href={servicePath(p.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{p.h1.replace(' في جسر السويس', '')}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)] mt-4 mb-2.5">مقالات ونصايح:</h3>
          <div className="flex flex-wrap gap-2">
            {FEATURED_GUIDES[''].map((g) => (
              <a
                key={g.slug}
                href={`/guide/${g.slug}/`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{g.title}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
            {BASE_GUIDES.map((p) => (
              <a
                key={p.slug}
                href={servicePath(p.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{p.h1}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <a href={servicePath(GUIDE_INDEX_SLUG)} className="mt-3 inline-block text-sm font-extrabold text-[var(--brand)] underline underline-offset-4">
            كل المقالات: دليل الأسنان
          </a>
          <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)] mt-4 mb-2.5">للمقيمين في الخليج وخارج مصر:</h3>
          <div className="flex flex-wrap gap-2">
            {ABROAD_PAGES.map((p) => (
              <a
                key={p.slug}
                href={servicePath(p.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{p.h1}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </nav>
      )}
    </section>
  );
};
