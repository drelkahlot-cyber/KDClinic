import React from 'react';
import { MessageCircle, Phone, MapPin, CalendarCheck, CheckCircle2, ArrowUpLeft, HelpCircle, Home } from 'lucide-react';
import { CLINIC_INFO, SERVICES_LIST, OPENING_HOURS, buildWhatsAppUrl } from '../data/clinicData';
import { SERVICE_PAGES, AREA_PAGES, BASE_GUIDES, findServicePage, EN_PAGES, ABROAD_PAGES, INSURANCE_PAGES, ServicePageData, servicePath } from '../data/servicePages';
import { GUIDE_TOPICS, GUIDE_INDEX_SLUG, FEATURED_GUIDES } from '../data/guideTopics';
import { useT, useContact } from '../i18n';

/**
 * Landing page for one service or area, e.g. /services/dental-implants/
 * (Arabic), or an English page under /en/<slug>/. Rendered inside the normal
 * page shell (header, footer, mobile action bar). UI labels go through t(),
 * so the English pages need their labels in src/i18n-en.ts.
 */
export const ServicePage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  const service = SERVICES_LIST.find((s) => s.id === page.serviceId);
  const t = useT();
  const contact = useContact();
  const isEn = page.lang === 'en';
  const whatsappText = page.whatsappText ?? service?.whatsappText;
  const whatsappHref = whatsappText ? buildWhatsAppUrl(whatsappText) : contact.waDefault;
  const isArea = page.section === 'areas';
  // Every Arabic page links to every other landing page, so search engines
  // find all of them from any page they reach first.
  const others = isEn ? EN_PAGES.filter((p) => p.slug !== page.slug) : SERVICE_PAGES.filter((p) => p.slug !== page.slug);
  const otherAreas = isEn ? [] : AREA_PAGES.filter((p) => p.slug !== page.slug);
  const isGuide = page.section === 'guide';
  const isIndex = page.slug === GUIDE_INDEX_SLUG;
  // Articles link to the others on the same topic; service pages to the
  // articles about that service; other pages to the general ones. The index
  // (/guide/dental-advice/) links to all of them.
  const topic = isGuide ? GUIDE_TOPICS.find((x) => x.slugs.includes(page.slug)) : undefined;
  const baseLinks = BASE_GUIDES.map((p) => ({ slug: p.slug, title: p.h1 }));
  const featured = FEATURED_GUIDES[page.slug] ?? FEATURED_GUIDES[''];
  const otherGuides: { slug: string; title: string }[] = isEn || isIndex
    ? []
    : topic
      ? topic.slugs.filter((s) => s !== page.slug).map((s) => ({ slug: s, title: findServicePage(s)?.h1 ?? s }))
      : [...featured, ...baseLinks];
  const homeHref = isEn ? '/en/' : '/';

  return (
    <article className="py-6 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label={t("مسار الصفحة")} className="text-xs sm:text-sm text-[var(--muted)] mb-4">
        <a href={homeHref} className="inline-flex items-center gap-1 hover:text-[var(--brand)]">
          <Home className="w-3.5 h-3.5" />
          <span>{t(CLINIC_INFO.nameAr)}</span>
        </a>
        <span className="mx-2">/</span>
        <span className="text-[var(--ink)] font-bold">{page.h1}</span>
      </nav>

      <header className="rounded-3xl p-6 sm:p-8 bg-[var(--surface)] border border-[var(--line)] shadow-[var(--card-shadow)] relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-[#0F5C6E] via-[#C9A227] to-[#1E9E55]" />
        <h1 className="text-2xl sm:text-4xl font-black text-[var(--ink)] leading-snug">{page.h1}</h1>
        {page.alternate && (
          <a
            href={page.alternate}
            hrefLang={isEn ? 'ar' : 'en'}
            lang={isEn ? 'ar' : 'en'}
            className="mt-2 inline-block text-xs sm:text-sm font-bold text-[var(--brand)] underline"
          >
            {isEn ? 'عرض الصفحة بالعربية' : 'English version'}
          </a>
        )}
        <p className="mt-2 text-sm sm:text-base font-bold text-[var(--brand)]">
          {t(CLINIC_INFO.doctorName)} — {t(CLINIC_INFO.doctorTitle)}
        </p>
        <div className="mt-4 space-y-3 text-sm sm:text-base text-[var(--ink)] leading-relaxed">
          {page.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#1E9E55] hover:bg-[#178044] text-white font-extrabold text-sm shadow-sm transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t('احجز على واتساب')}</span>
          </a>
          <a
            href={`tel:${contact.tel}`}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[var(--brand)] text-[var(--brand-ink)] font-extrabold text-sm shadow-sm"
          >
            <Phone className="w-4 h-4" />
            <span className="font-num" dir="ltr">{contact.phone}</span>
          </a>
          <a
            href={CLINIC_INFO.vezeetaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#0066BE] hover:bg-[#00529B] text-white font-extrabold text-sm shadow-sm transition"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t('فيزيتا')}</span>
          </a>
          <a
            href={CLINIC_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)] font-extrabold text-sm"
          >
            <MapPin className="w-4 h-4 text-[var(--brand)]" />
            <span>{t('موقع العيادة')}</span>
          </a>
        </div>
      </header>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <section className="rounded-3xl p-6 bg-[var(--surface)] border border-[var(--line)] shadow-[var(--card-shadow)]">
          <h2 className="text-lg sm:text-xl font-black text-[var(--ink)]">{page.whenTitle}</h2>
          <ul className="mt-3 space-y-2">
            {page.when.map((w) => (
              <li key={w} className="flex items-start gap-2 text-sm sm:text-base text-[var(--ink)]">
                <CheckCircle2 className="w-4 h-4 mt-1 text-[#1E9E55] shrink-0" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl p-6 bg-[var(--surface)] border border-[var(--line)] shadow-[var(--card-shadow)]">
          <h2 className="text-lg sm:text-xl font-black text-[var(--ink)]">{page.stepsTitle ?? t('خطوات العلاج في العيادة')}</h2>
          <ol className="mt-3 space-y-2">
            {page.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-sm sm:text-base text-[var(--ink)]">
                <span className="w-6 h-6 rounded-full bg-[var(--brand)] text-[var(--brand-ink)] text-xs font-black flex items-center justify-center shrink-0 font-num">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {page.sections?.map((s) => (
        <section key={s.title} className="mt-4 sm:mt-6 rounded-3xl p-6 bg-[var(--surface)] border border-[var(--line)] shadow-[var(--card-shadow)]">
          <h2 className="text-lg sm:text-xl font-black text-[var(--ink)]">{s.title}</h2>
          {s.text?.map((p) => (
            <p key={p} className="mt-3 text-sm sm:text-base text-[var(--ink)] leading-relaxed">{p}</p>
          ))}
          {s.list && (
            <ul className="mt-3 space-y-2">
              {s.list.map((l) => (
                <li key={l} className="flex items-start gap-2 text-sm sm:text-base text-[var(--ink)]">
                  <CheckCircle2 className="w-4 h-4 mt-1 text-[#1E9E55] shrink-0" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {topic && (
        <p className="mt-6 text-sm sm:text-base font-bold text-[var(--ink)]">
          الخدمة في العيادة:{' '}
          <a href={servicePath(topic.service)} className="text-[var(--brand)] underline underline-offset-4">
            {findServicePage(topic.service)?.h1}
          </a>
        </p>
      )}

      {isIndex &&
        GUIDE_TOPICS.map((x) => (
          <section key={x.title} className="mt-6">
            <h2 className="text-lg sm:text-xl font-black text-[var(--ink)]">{x.title}</h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {x.slugs.map((s) => (
                <li key={s}>
                  <a
                    href={`/guide/${s}/`}
                    className="flex h-full items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-sm font-bold text-[var(--ink)] transition"
                  >
                    <span>{findServicePage(s)?.h1}</span>
                    <ArrowUpLeft className="w-4 h-4 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

      {(page.slug === 'dental-insurance' || page.section === 'insurance') && (
        <nav aria-label="الجهات المتعاقدة" className="mt-6 rounded-3xl p-6 bg-[var(--surface)] border border-[var(--line)]">
          <h2 className="text-lg sm:text-xl font-black text-[var(--ink)]">
            {page.section === 'insurance' ? 'جهات تانية متعاقدة معاها العيادة' : 'صفحة كل جهة متعاقدة'}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {page.section === 'insurance' && (
              <a
                href={servicePath('dental-insurance')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>كل الجهات المتعاقدة</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            )}
            {INSURANCE_PAGES.filter((o) => o.slug !== page.slug).map((o) => (
              <a
                key={o.slug}
                href={servicePath(o.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{o.h1.replace('دكتور أسنان متعاقد مع ', '')}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </nav>
      )}

      {page.relatedCase && (
        <figure className="mt-6 kdc-case-frame rounded-3xl p-4 sm:p-6 text-white">
          <img
            src={page.relatedCase.image}
            alt={page.relatedCase.caption}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="w-full rounded-2xl border border-[#D4AF37]/50"
          />
          <figcaption className="mt-3 text-sm font-bold text-[#F3D87D]">{page.relatedCase.caption}</figcaption>
        </figure>
      )}

      <section className="mt-6" aria-labelledby="service-faq-heading">
        <h2 id="service-faq-heading" className="text-lg sm:text-xl font-black text-[var(--ink)] flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[var(--brand)]" />
          <span>{t('أسئلة شائعة')}</span>
        </h2>
        <div className="mt-3 grid gap-2.5">
          {page.faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl bg-[var(--surface)] border border-[var(--line)] open:border-[var(--brand)]"
            >
              <summary className="cursor-pointer list-none p-4 text-sm sm:text-base font-extrabold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
              </summary>
              <p className="px-4 pb-4 text-sm text-[var(--muted)] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-3xl p-6 bg-[var(--surface)] border border-[var(--line)]">
        <h2 className="text-base sm:text-lg font-black text-[var(--ink)]">{t('العنوان والمواعيد')}</h2>
        <p className="mt-2 text-sm sm:text-base text-[var(--ink)]">{t(CLINIC_INFO.addressFull)}</p>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {t(OPENING_HOURS.days)}: {t(OPENING_HOURS.time)} — {t(OPENING_HOURS.closed)}
        </p>
      </section>

      <nav aria-label={isEn ? 'More from the clinic' : 'خدمات العيادة والمناطق'} className="mt-6">
        <h2 className="text-base sm:text-lg font-black text-[var(--ink)]">
          {isEn ? 'More from the clinic' : isArea || isGuide ? 'خدمات العيادة' : 'خدمات أخرى في العيادة'}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {others.map((o) => (
            <a
              key={o.slug}
              href={servicePath(o.slug)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
            >
              <span>{o.h1.replace(' في جسر السويس', '')}</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </a>
          ))}
          {otherAreas.length > 0 && (
            <h3 className="basis-full mt-2 text-sm font-extrabold text-[var(--ink)]">
              {isArea ? 'مناطق أخرى قريبة من العيادة' : 'العيادة قريبة من'}
            </h3>
          )}
          {otherAreas.map((o) => (
              <a
                key={o.slug}
                href={servicePath(o.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <MapPin className="w-3.5 h-3.5 text-[var(--brand)]" />
                <span>{o.h1}</span>
              </a>
            ))}
          {otherGuides.length > 0 && (
            <h3 className="basis-full mt-2 text-sm font-extrabold text-[var(--ink)]">
              {topic ? 'مقالات في نفس الموضوع' : 'مقالات ونصايح'}
            </h3>
          )}
          {otherGuides.map((o) => (
              <a
                key={o.slug}
                href={`/guide/${o.slug}/`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{o.title}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
          ))}
          {!isEn && !isIndex && (
            <a
              href={servicePath(GUIDE_INDEX_SLUG)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
            >
              <span>كل المقالات: دليل الأسنان</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </a>
          )}
          {!isEn && ABROAD_PAGES.length > 0 && (
            <h3 className="basis-full mt-2 text-sm font-extrabold text-[var(--ink)]">للمقيمين في الخليج وخارج مصر</h3>
          )}
          {!isEn &&
            ABROAD_PAGES.filter((o) => o.slug !== page.slug).map((o) => (
              <a
                key={o.slug}
                href={servicePath(o.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>{o.h1}</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
          {!isEn &&
            EN_PAGES.slice(0, 1).map((o) => (
              <a
                key={o.slug}
                href={servicePath(o.slug)}
                hrefLang="en"
                lang="en"
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--brand)] text-xs sm:text-sm font-bold text-[var(--ink)] transition"
              >
                <span>International patients (English)</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            ))}
          <a
            href={homeHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--brand)] text-[var(--brand-ink)] text-xs sm:text-sm font-bold"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{isEn ? 'El Kahlot Dental Clinic home page' : 'الصفحة الرئيسية للعيادة'}</span>
          </a>
        </div>
      </nav>
    </article>
  );
};
