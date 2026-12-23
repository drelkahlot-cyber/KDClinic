import caseImg1 from '../assets/images/case-1.webp';
import caseImg3 from '../assets/images/case-3.webp';
import type { ServicePageData, ServicePageFaq } from './servicePages';

/**
 * Pages for patients who travel to the clinic: English pages for Western
 * countries (/en/<slug>/), Arabic pages for the Gulf (/abroad/<slug>/), full
 * mouth implants and veneers in both languages, and articles.
 *
 * Owner's rules (2026-12-12): no prices anywhere, no airport pick-up or hotel
 * (the clinic does not arrange travel), no guaranteed results. The treatment
 * plan, the number of visits and the timeline are always set by the doctor
 * after the examination and X-rays.
 */

const UPDATED = '2026-12-12';

// ---------------------------------------------------------------- English

const EN_BOOK_FAQ: ServicePageFaq = {
  q: 'How do I book?',
  a: "Send a WhatsApp message to +20 100 664 1810 (you can attach your X-rays and photos), call the clinic on +20 101 961 6260, or book through the doctor's page on Vezeeta.",
};

const EN_PLAN_FAQ: ServicePageFaq = {
  q: 'Can I get a treatment plan before I travel?',
  a: 'Yes. Send a recent panoramic X-ray (OPG) or CBCT scan and clear photos of your teeth on WhatsApp. The doctor reviews them and tells you which treatments are likely and how many trips to expect. The final plan is confirmed after the examination at the clinic.',
};

export const EN_FULL_MOUTH: ServicePageData = {
  section: 'en',
  lang: 'en',
  updated: UPDATED,
  slug: 'full-mouth-dental-implants',
  alternate: '/services/full-mouth-implants/',
  serviceId: 'jaw-rehab',
  whatsappText:
    'Hello El Kahlot Dental Clinic, I am interested in full mouth dental implants (full arch). I can send my X-rays.',
  h1: 'Full Mouth Dental Implants in Egypt (Full Arch)',
  metaTitle: 'Full Mouth Dental Implants in Egypt | El Kahlot Clinic, Cairo',
  metaDescription:
    'Full mouth dental implants in Cairo, Egypt: full arch on 4 or 6 implants, fixed temporary teeth, then a zirconia bridge. Send your X-rays on WhatsApp for a plan.',
  intro: [
    'Full mouth dental implants replace all the teeth of one or both jaws with a fixed bridge held by a small number of implants (All-on-4, All-on-6 or a full arch plan). It is the fixed alternative to removable dentures for people who have lost most of their teeth or whose remaining teeth cannot be saved.',
    'At El Kahlot Dental Clinic in Cairo, full mouth cases are planned and placed by Dr. Abdelrahman El Kahlot, specialist in oral surgery, dental implants and cosmetic dentistry and a member of the Egyptian Society of Dental Implants. We use well-known, trusted implant systems.',
    'Most full mouth cases are done in two trips: implants and fixed temporary teeth on the first trip, then the final zirconia bridge on a titanium bar after the implants have healed (usually 4 to 6 months later). The exact plan depends on your bone, your health and your X-rays.',
  ],
  whenTitle: 'Who is full mouth implant treatment for?',
  when: [
    'People with no teeth, or very few teeth left, in one or both jaws.',
    'People tired of loose or uncomfortable removable dentures.',
    'People whose remaining teeth are badly broken, decayed or loose from gum disease.',
    'People who want a fixed, natural-looking smile they do not take out at night.',
    'Whether it suits you is decided after the doctor reviews your X-rays and examines you.',
  ],
  stepsTitle: 'How full mouth implant treatment works (two trips)',
  steps: [
    'Before you travel: send a panoramic X-ray (OPG) or CBCT and photos on WhatsApp. The doctor reviews them and explains the likely plan.',
    'Trip 1: examination and 3D scan, extractions if needed, implant placement, then fixed temporary teeth (PMMA) so you go home with fixed teeth.',
    'Healing at home (usually 4 to 6 months): the implants bond with the bone. We stay in touch on WhatsApp for any question.',
    'Trip 2: impressions, try-in and fitting of the final zirconia bridge on a titanium bar, with bite adjustment and care instructions.',
    'About 5 appointments in total over the two trips. The doctor confirms the exact number after the examination.',
  ],
  faqs: [
    {
      q: 'What is the difference between All-on-4 and All-on-6?',
      a: 'Both give you a fixed full-arch bridge. All-on-4 uses four implants per jaw and All-on-6 uses six. The right number depends on your bone volume and bite, and the doctor decides it after the CBCT scan.',
    },
    {
      q: 'Will I have teeth between the two trips?',
      a: 'In most cases yes: fixed temporary teeth (PMMA) are fitted on the first trip, so you go home with fixed teeth while the implants heal. The final zirconia bridge is fitted on the second trip.',
    },
    {
      q: 'Which implants do you use?',
      a: 'We use well-known, trusted implant systems; the doctor chooses the system that suits your case. You receive the implant details for your records.',
    },
    {
      q: 'Is the result guaranteed?',
      a: 'No honest clinic can guarantee a medical result. Implant treatment has a high success rate when the case is suitable and aftercare is followed, and the doctor explains the risks and alternatives for your case before treatment.',
    },
    EN_PLAN_FAQ,
    EN_BOOK_FAQ,
  ],
  relatedCase: {
    image: caseImg1,
    caption: 'Real case at El Kahlot Dental Clinic: full upper and lower jaw rehabilitation (shared with the patient’s consent).',
  },
};

export const EN_VENEERS: ServicePageData = {
  section: 'en',
  lang: 'en',
  updated: UPDATED,
  slug: 'veneers-hollywood-smile',
  alternate: '/services/veneers/',
  serviceId: 'hollywood-smile',
  whatsappText:
    'Hello El Kahlot Dental Clinic, I am interested in veneers / a Hollywood smile. I can send photos of my teeth.',
  h1: 'Veneers & Hollywood Smile in Egypt (Upper and Lower Teeth)',
  metaTitle: 'Veneers & Hollywood Smile in Egypt | El Kahlot Clinic, Cairo',
  metaDescription:
    'Veneers, E.max and zirconia crowns and Hollywood smile makeovers in Cairo, Egypt. Natural shade and shape for your face. Send photos on WhatsApp before you travel.',
  intro: [
    'You do not need missing teeth to benefit from treatment abroad. Many of our international patients have their own teeth and want a brighter, straighter, more even smile with veneers or crowns.',
    'A Hollywood smile is a set of veneers or crowns (usually E.max or zirconia) on the teeth that show when you smile, designed for your face, lips and skin tone. The goal is a smile that looks natural, not artificial.',
    'For a full Hollywood smile we usually treat 10 upper and 10 lower teeth (20 veneers or crowns), so every tooth that shows when you smile or talk matches in shape and shade. Some patients choose upper teeth only; the doctor advises what suits your smile.',
    'Smile makeovers at El Kahlot Dental Clinic are planned by Dr. Abdelrahman El Kahlot, specialist in cosmetic dentistry. Many cases can be completed in a single trip of about one to two weeks; the doctor confirms the timeline after the examination.',
  ],
  whenTitle: 'Veneers may suit you if you have',
  when: [
    'You want a complete smile makeover on both jaws (10 upper + 10 lower).',
    'Stained or discolored teeth that whitening does not fix.',
    'Chipped, worn or uneven front teeth.',
    'Small gaps between the front teeth.',
    'Old crowns or fillings that no longer match.',
    'Healthy gums: gum problems are treated first.',
  ],
  stepsTitle: 'How a smile makeover works',
  steps: [
    'Send smiling and close-up photos of your teeth on WhatsApp. The doctor tells you which options fit your case.',
    'First visit: examination, X-rays, cleaning if needed, and the smile design (shape, length and shade).',
    'Preparation of the teeth (as conservative as possible) and temporary veneers.',
    'Try-in of the final veneers or crowns, adjustment, then permanent bonding.',
    'Check-up and care instructions before you fly home.',
  ],
  faqs: [
    {
      q: 'How many veneers do I need for a Hollywood smile?',
      a: 'A full Hollywood smile is usually 10 upper and 10 lower teeth (20 in total), covering every tooth visible when you smile. Some smiles need fewer, for example the upper teeth only. The doctor decides the number after seeing your smile and X-rays.',
    },
    {
      q: 'Veneers or crowns: what is the difference?',
      a: 'Veneers are thin shells bonded to the front of the tooth and need less tooth reduction. Crowns cover the whole tooth and are used when a tooth is weak, heavily filled or root-canal treated. The doctor recommends the option that protects your teeth best.',
    },
    {
      q: 'E.max or zirconia?',
      a: 'E.max is very translucent and often chosen for front teeth; zirconia is very strong and suits back teeth and bridges. Many smiles use both. Read our guide comparing them before your visit.',
    },
    {
      q: 'How long do I need to stay in Cairo?',
      a: 'Many veneer cases need about one to two weeks. If gum treatment, root canals or implants are needed first, it can take longer. The doctor gives you the timeline after reviewing your photos and X-rays.',
    },
    EN_PLAN_FAQ,
    EN_BOOK_FAQ,
  ],
  relatedCase: {
    image: caseImg3,
    caption: 'Real case at El Kahlot Dental Clinic: zirconia restorations of the upper front teeth (shared with the patient’s consent).',
  },
};

interface Country {
  slug: string;
  name: string;
  people: string;
  whyHome: string;
}

const WEST_COUNTRIES: Country[] = [
  {
    slug: 'dental-implants-egypt-from-uk',
    name: 'the UK',
    people: 'UK patients',
    whyHome: 'Private implant and full mouth treatment in the UK is expensive, and NHS dental appointments can be hard to get.',
  },
  {
    slug: 'dental-implants-egypt-from-usa',
    name: 'the USA',
    people: 'American patients',
    whyHome: 'Dental implants and full mouth reconstruction are among the most expensive treatments in the US, and dental insurance usually covers only a small part of them.',
  },
  {
    slug: 'dental-implants-egypt-from-canada',
    name: 'Canada',
    people: 'Canadian patients',
    whyHome: 'Implant and cosmetic dentistry in Canada is costly and is rarely covered fully by provincial or private plans.',
  },
  {
    slug: 'dental-implants-egypt-from-ireland',
    name: 'Ireland',
    people: 'Irish patients',
    whyHome: 'Implant and cosmetic dentistry in Ireland is expensive and many patients already look abroad for treatment.',
  },
  {
    slug: 'dental-implants-egypt-from-germany',
    name: 'Germany',
    people: 'patients from Germany',
    whyHome: 'Statutory health insurance in Germany pays only a fixed subsidy towards implants and crowns, so most of the cost is paid privately.',
  },
  {
    slug: 'dental-implants-egypt-from-europe',
    name: 'Europe',
    people: 'European patients',
    whyHome: 'Across much of Europe, implants, full mouth treatment and veneers are paid largely out of pocket.',
  },
];

const westPage = (c: Country): ServicePageData => ({
  section: 'en',
  lang: 'en',
  updated: UPDATED,
  slug: c.slug,
  serviceId: 'implants',
  whatsappText: `Hello El Kahlot Dental Clinic, I live in ${c.name.replace(/^the /, 'the ')} and would like to plan dental treatment in Cairo. I can send my X-rays.`,
  h1: `Dental Implants & Veneers in Egypt for Patients from ${c.name.replace(/^the /, 'the ')}`,
  metaTitle: `Dental Implants in Egypt from ${c.name.replace(/^the /, 'the ')} | El Kahlot Dental Clinic`,
  metaDescription: `Dental implants, full mouth implants or veneers in Egypt from ${c.name}: send your X-rays on WhatsApp and get a treatment plan from our Cairo clinic before you travel.`,
  intro: [
    `${c.whyHome} That is why more ${c.people} look at dental treatment in Egypt.`,
    'El Kahlot Dental Clinic in Cairo is led by Dr. Abdelrahman El Kahlot, specialist in oral surgery, dental implants and cosmetic dentistry and a member of the Egyptian Society of Dental Implants. We speak English and plan your treatment with you on WhatsApp before you book your trip.',
    'We treat both patients who have lost their teeth (full mouth implants) and patients who have their own teeth and want a better smile (veneers, crowns, Hollywood smile).',
  ],
  whenTitle: `What ${c.people} come to us for`,
  when: [
    'Full mouth dental implants (All-on-4, All-on-6, full arch) for one or both jaws.',
    'Single or multiple dental implants.',
    'Veneers, E.max and zirconia crowns and Hollywood smile makeovers.',
    'Replacing old crowns, bridges or dentures.',
    'Root canal treatment and gum treatment before cosmetic work.',
  ],
  stepsTitle: 'How to plan your treatment from home',
  steps: [
    'Send a recent panoramic X-ray (OPG) or CBCT and photos of your teeth on WhatsApp (+20 100 664 1810).',
    'The doctor reviews them and explains the likely plan and the number of trips (full mouth implants usually take two trips, about 4 to 6 months apart; veneers often need one trip).',
    'You book your travel and accommodation yourself, and we book your clinic appointments around your dates.',
    'At the first visit the doctor examines you, confirms the plan and starts treatment.',
    'After you go home we stay in touch on WhatsApp for questions and follow-up.',
  ],
  faqs: [
    {
      q: 'Is it safe to have dental treatment in Egypt?',
      a: 'Choose a qualified specialist, a clean clinic with proper sterilization, and a clear written plan. At El Kahlot Dental Clinic the doctor is a specialist in oral surgery and implants, and you can see real cases and the clinic itself on this website before you decide.',
    },
    {
      q: 'Do you arrange flights or hotels?',
      a: 'No. You book your own travel and accommodation. We plan your clinic appointments around the dates you will be in Cairo.',
    },
    {
      q: 'How many trips will I need?',
      a: 'Full mouth implants usually need two trips (implants and fixed temporary teeth, then the final bridge after healing). Veneers and crowns often need one trip of about one to two weeks. The doctor confirms this for your case.',
    },
    EN_PLAN_FAQ,
    EN_BOOK_FAQ,
  ],
});

export const EN_COUNTRY_PAGES: ServicePageData[] = WEST_COUNTRIES.map(westPage);

const enGuide = (p: Omit<ServicePageData, 'section' | 'lang'>): ServicePageData => ({
  section: 'en',
  lang: 'en',
  updated: UPDATED,
  ...p,
  faqs: [...p.faqs, EN_BOOK_FAQ],
});

export const EN_GUIDES: ServicePageData[] = [
  enGuide({
    slug: 'dental-implants-egypt-vs-turkey-vs-hungary',
    serviceId: 'implants',
    h1: 'Dental Implants Abroad: Egypt vs Turkey vs Hungary',
    metaTitle: 'Dental Implants Abroad: Egypt vs Turkey vs Hungary | What to Compare',
    metaDescription:
      'Comparing dental implants and full mouth implants in Egypt, Turkey and Hungary? What really matters: the dentist, the plan, the number of trips and aftercare.',
    intro: [
      'Turkey and Hungary are the best-known destinations for dental treatment abroad, and Egypt is a growing choice. Prices change all the time, so instead of comparing numbers, compare the things that decide whether your treatment succeeds.',
      'Whatever country you choose, the dentist, the materials and the plan matter more than the destination.',
    ],
    whenTitle: 'What to compare between clinics',
    when: [
      'Who places the implants: a specialist in oral surgery and implants, and the same doctor from start to finish.',
      'The implant brand: ask for the name and keep the implant card.',
      'The plan: number of implants, temporary teeth, final material (zirconia, titanium bar) and number of trips, all in writing.',
      'Healing time: clinics that promise final teeth in a few days for every case should be questioned.',
      'Aftercare: who answers you after you go home.',
      'Real cases and real reviews from patients.',
    ],
    stepsTitle: 'Why patients consider Egypt',
    steps: [
      'Specialist implant and cosmetic dentists with modern clinics in Cairo.',
      'Treatment costs that are usually much lower than in the US, UK and most of Europe.',
      'Doctors who speak English, and planning on WhatsApp before you travel.',
      'The chance to combine treatment with a visit to Egypt.',
    ],
    faqs: [
      {
        q: 'Is Egypt as good as Turkey for dental implants?',
        a: 'It depends on the clinic, not the country. A specialist, a known implant system, a written plan and proper healing time matter more than where the clinic is.',
      },
      {
        q: 'Why does full mouth treatment usually need two trips?',
        a: 'Implants need time to bond with the bone (usually 4 to 6 months) before the final bridge is made. Fixed temporary teeth are worn in between.',
      },
    ],
  }),
  enGuide({
    slug: 'full-mouth-implants-two-trips-explained',
    serviceId: 'jaw-rehab',
    h1: 'Full Mouth Implants Abroad: What Happens on Each Trip',
    metaTitle: 'Full Mouth Implants Abroad Explained: Trip 1, Healing and Trip 2',
    metaDescription:
      'Step-by-step guide to full mouth implants abroad: what happens on the first trip, the healing period at home and the final zirconia bridge on the second trip.',
    intro: [
      'Full mouth implant treatment abroad is usually done in two trips, a few months apart. Knowing what happens at each stage helps you plan time off work and travel.',
    ],
    whenTitle: 'Before trip 1',
    when: [
      'Send a panoramic X-ray (OPG) or CBCT and photos for an initial review.',
      'Share your medical history and medications (for example diabetes, blood thinners).',
      'Agree the plan and the dates of your appointments.',
    ],
    stepsTitle: 'The two trips step by step',
    steps: [
      'Trip 1: examination and 3D scan, extractions if needed, implant placement and fixed temporary teeth (PMMA).',
      'At home (usually 4 to 6 months): soft diet at first, cleaning instructions, and WhatsApp follow-up.',
      'Trip 2: check of the implants, impressions or digital scan, try-in, and fitting of the final zirconia bridge on a titanium bar.',
      'Final adjustments and a care plan for long-term maintenance with your local dentist.',
    ],
    faqs: [
      {
        q: 'How long is each trip?',
        a: 'It depends on the case. The doctor gives you the number of appointments and the days needed after reviewing your X-rays.',
      },
      {
        q: 'Can I eat normally with temporary teeth?',
        a: 'You start with a soft diet and return to normal food gradually. Temporary teeth are fixed but less strong than the final bridge.',
      },
    ],
  }),
  enGuide({
    slug: 'temporary-vs-final-full-arch-teeth',
    serviceId: 'jaw-rehab',
    h1: 'Temporary (PMMA) vs Final Zirconia Full-Arch Teeth',
    metaTitle: 'PMMA Temporary vs Zirconia Final Bridge on Implants | Full Arch Guide',
    metaDescription:
      'Why full mouth implant patients wear fixed PMMA temporary teeth first and a zirconia bridge on a titanium bar later: strength, look, comfort and care of each.',
    intro: [
      'After full mouth implants you wear two different bridges: a fixed temporary bridge while the implants heal, then the final bridge.',
    ],
    whenTitle: 'The temporary bridge (PMMA)',
    when: [
      'Fixed on the implants on the first trip, so you are never without teeth.',
      'Lighter and kinder to the healing implants.',
      'Lets the doctor check your bite, speech and smile before the final bridge is made.',
    ],
    stepsTitle: 'The final bridge (zirconia on a titanium bar)',
    steps: [
      'Zirconia is very strong and resists staining.',
      'The titanium bar adds strength and stability across the arch.',
      'Shape and shade are refined from what you learned with the temporary teeth.',
      'Needs regular cleaning and check-ups, like natural teeth.',
    ],
    faqs: [
      {
        q: 'Why not fit the final bridge straight away?',
        a: 'The implants need to bond with the bone and the gums need to settle before a precise final bridge can be made.',
      },
    ],
  }),
  enGuide({
    slug: 'veneers-abroad-guide',
    serviceId: 'hollywood-smile',
    h1: 'Veneers Abroad: A Guide for Patients With Their Own Teeth',
    metaTitle: 'Veneers Abroad Guide: How to Get a Natural Hollywood Smile',
    metaDescription:
      'Thinking about veneers or a Hollywood smile abroad? How to avoid an artificial look, how much tooth is prepared, how long to stay and what to ask your dentist.',
    intro: [
      'Veneers can change a smile completely, but a good result should look like your own teeth, only better. Here is what to know before you travel for veneers.',
    ],
    whenTitle: 'Questions to ask your dentist',
    when: [
      'Will you treat my gums and decay first?',
      'How much of each tooth will be prepared?',
      'Veneers or crowns for each tooth, and why?',
      'Will I see a smile design before the final veneers are made?',
      'Which material: E.max, zirconia or both?',
    ],
    stepsTitle: 'Signs of a natural-looking result',
    steps: [
      'Shade chosen for your skin and eyes, not the whitest available.',
      'Tooth length and shape that follow your lips and face.',
      'Healthy gums around every veneer.',
      'A comfortable bite.',
    ],
    faqs: [
      {
        q: 'How long do veneers last?',
        a: 'With good care and regular check-ups, porcelain veneers and crowns can last many years. Grinding your teeth or biting hard objects can shorten their life; a night guard may be advised.',
      },
    ],
  }),
  enGuide({
    slug: 'planning-dental-treatment-in-egypt',
    updated: '2026-12-23',
    serviceId: 'consultation',
    h1: 'Planning Dental Treatment in Egypt: A Checklist',
    metaTitle: 'Dental Treatment in Egypt: Checklist for International Patients',
    metaDescription:
      'A simple checklist for international patients planning dental implants or veneers in Egypt: X-rays to send, medical history, how long to stay, and aftercare at home.',
    intro: [
      'Good planning makes treatment abroad smooth. Use this checklist before you book your trip to Cairo.',
    ],
    whenTitle: 'Before you book your trip',
    when: [
      'Get a recent panoramic X-ray (OPG) or CBCT if you can.',
      'Take clear photos: smiling, and close-ups of upper and lower teeth.',
      'Write down your medical conditions and medications.',
      'Send everything on WhatsApp and ask for a written plan and number of trips.',
      'Book travel and accommodation yourself once the dates are agreed.',
    ],
    stepsTitle: 'During and after treatment',
    steps: [
      'Arrive a day before your first appointment.',
      'Follow the post-operative instructions and diet you are given.',
      'Keep your treatment notes and implant details for your local dentist.',
      'Message us on WhatsApp after you go home with any question.',
    ],
    faqs: [
      {
        q: 'What dental treatments can I get during a trip to Egypt?',
        a: 'Veneers and crowns are often completed in one trip of about one to two weeks. Full mouth implants usually need two trips, about 4 to 6 months apart, because the implants need healing time. The doctor confirms what fits your trip after seeing your X-rays.',
      },
      {
        q: 'How many days should I stay in Egypt for veneers?',
        a: 'Many veneer cases need about one to two weeks. If gum treatment, root canals or implants are needed first, it can take longer.',
      },
      {
        q: 'How many trips to Egypt are needed for full mouth dental implants?',
        a: 'Usually two: implants and fixed temporary teeth on the first trip, then the final bridge on the second trip after the implants have healed.',
      },
      EN_PLAN_FAQ,
    ],
  }),
];

/** The international patients hub (replaces the older text: no airport or hotel claims). */
export const EN_INTERNATIONAL: ServicePageData = {
  section: 'en',
  lang: 'en',
  updated: UPDATED,
  slug: 'international-patients',
  serviceId: 'consultation',
  whatsappText:
    'Hello El Kahlot Dental Clinic, I live outside Egypt and would like to plan dental treatment in Cairo. I can send my X-rays.',
  h1: 'Dental Treatment in Egypt for International Patients',
  metaTitle: 'Dental Tourism in Egypt: Implants & Veneers | El Kahlot, Cairo',
  metaDescription:
    'Dental implants, full mouth implants and veneers in Cairo for patients from the UK, USA, Canada, Europe and the Gulf. Send your X-rays on WhatsApp for a plan.',
  intro: [
    'El Kahlot Dental Clinic (KDC) in Cairo treats patients who live outside Egypt: international patients from Europe and North America, patients from the Gulf, and Egyptians abroad coming home.',
    'Treatment is led by Dr. Abdelrahman El Kahlot, specialist in oral surgery, dental implants and cosmetic dentistry and a member of the Egyptian Society of Dental Implants. We plan every case with you on WhatsApp before you travel.',
    'Whether you have lost your teeth and need full mouth implants, or you have your own teeth and want veneers and a better smile, we will tell you honestly what your case needs.',
  ],
  whenTitle: 'Treatments for international patients',
  when: [
    'Full mouth dental implants (All-on-4, All-on-6, full arch) for one or both jaws.',
    'Single and multiple dental implants.',
    'Veneers, E.max and zirconia crowns and Hollywood smile makeovers.',
    'Root canal treatment, gum treatment and oral surgery.',
    'The right plan for you is decided by the doctor after reviewing your X-rays and examining you.',
  ],
  stepsTitle: 'How to plan your treatment from abroad',
  steps: [
    'Send your X-rays (panoramic OPG or CBCT) and photos on WhatsApp to +20 100 664 1810.',
    'The doctor reviews them and explains the likely plan and the number of trips.',
    'You arrange your own travel and accommodation; we book your appointments around your dates.',
    'At the first visit the doctor examines you, confirms the plan and starts treatment.',
    'After you go home we stay in touch on WhatsApp.',
  ],
  faqs: [
    {
      q: 'Can I finish my treatment in one trip?',
      a: 'Veneers and crowns are often completed in one trip of about one to two weeks. Full mouth implants usually need two trips, about 4 to 6 months apart, because the implants need healing time. The doctor confirms this for your case.',
    },
    EN_PLAN_FAQ,
    {
      q: 'Do you arrange travel or hotels?',
      a: 'No. You book your own travel and accommodation; we organise your clinic appointments around your dates.',
    },
    {
      q: 'Where is the clinic and when is it open?',
      a: 'The clinic is at 64 Abdel Aziz Hegazy St., El Togareen, Gesr El Suez, Cairo, next to Haykestep Metro Station. It is open Saturday to Thursday, 2:00 PM to 10:00 PM, and closed on Friday.',
    },
    EN_BOOK_FAQ,
  ],
};

// ---------------------------------------------------------------- Arabic

const AR_BOOK_FAQ: ServicePageFaq = {
  q: 'أحجز إزاي؟',
  a: 'ابعت رسالة واتساب على 01006641810 (من برة مصر: ‎+20 100 664 1810) ومعاها الأشعة والصور، أو اتصل على 01019616260، أو احجز من صفحة الدكتور على فيزيتا.',
};

const AR_PLAN_FAQ: ServicePageFaq = {
  q: 'ينفع آخد خطة العلاج قبل ما أسافر؟',
  a: 'أيوه. ابعت أشعة بانوراما أو مقطعية (CBCT) حديثة وصور لأسنانك على الواتساب، والدكتور يراجعها ويقولك العلاج المتوقع وعدد الزيارات. الخطة النهائية بتتأكد بعد الكشف في العيادة.',
};

export const AR_FULL_MOUTH: ServicePageData = {
  updated: UPDATED,
  slug: 'full-mouth-implants',
  alternate: '/en/full-mouth-dental-implants/',
  serviceId: 'jaw-rehab',
  whatsappText: 'مرحباً عيادة د. عبدالرحمن الكحلوت، أريد استشارة بخصوص زراعة الفك كامل (الفكين) وأستطيع إرسال الأشعة',
  h1: 'زراعة الفكين كاملين في جسر السويس',
  metaTitle: 'زراعة الفك كامل والفكين في مصر | عيادة الكحلوت للأسنان',
  metaDescription:
    'زراعة الفك كامل أو الفكين (All-on-4 و All-on-6)، أسنان ثابتة مؤقتة ثم كوبري زيركون نهائي على بار تيتانيوم، مع د. عبدالرحمن الكحلوت أخصائي جراحة وزراعة الأسنان في القاهرة. ابعت الأشعة على الواتساب.',
  intro: [
    'زراعة الفك كامل (All-on-4 أو All-on-6) هي تعويض كل أسنان الفك بكوبري ثابت متركب على عدد قليل من الزرعات، بدل الطقم المتحرك. ينفع لفك واحد أو للفكين.',
    'في عيادة الكحلوت للأسنان، حالات زراعة الفك كامل بيخطط لها وبيزرعها د. عبدالرحمن الكحلوت، أخصائي جراحة وزراعة وتجميل الأسنان وعضو الجمعية المصرية لزراعة الأسنان، وبنستخدم أنظمة زرعات معروفة وموثوقة.',
    'أغلب الحالات بتخلص على مرحلتين: في الأولى الزرعات وأسنان ثابتة مؤقتة، وفي التانية بعد التئام الزرعات (غالبًا من ٤ لـ٦ شهور) الكوبري النهائي زيركون على بار تيتانيوم. الخطة الدقيقة بتتحدد بعد الكشف والأشعة.',
  ],
  whenTitle: 'زراعة الفك كامل تنفع لمين؟',
  when: [
    'اللي فقد كل أسنانه أو أغلبها في فك أو الفكين.',
    'اللي تعب من الطقم المتحرك ومش ثابت معاه.',
    'اللي أسنانه الباقية متهدمة أو بتتحرك من اللثة ومش ممكن تتصلح.',
    'اللي عايز أسنان ثابتة شكلها طبيعي ميشلهاش بالليل.',
  ],
  stepsTitle: 'خطوات زراعة الفكين (على مرحلتين)',
  steps: [
    'قبل الحجز: ابعت أشعة بانوراما أو مقطعية وصور على الواتساب والدكتور يقولك الخطة المتوقعة.',
    'المرحلة الأولى: كشف وأشعة مقطعية، خلع لو محتاج، تركيب الزرعات، وتركيب أسنان ثابتة مؤقتة (PMMA).',
    'فترة الالتئام (غالبًا ٤ لـ٦ شهور) والمتابعة معاك على الواتساب.',
    'المرحلة التانية: مقاسات وتجربة وتركيب الكوبري النهائي زيركون على بار تيتانيوم وظبط العضة.',
    'حوالي ٥ مواعيد على المرحلتين، والدكتور بيأكد العدد بعد الكشف.',
  ],
  faqs: [
    {
      q: 'هقعد من غير أسنان بين المرحلتين؟',
      a: 'في أغلب الحالات لأ: بيتركب لك أسنان ثابتة مؤقتة في المرحلة الأولى لحد ما الكوبري النهائي يتركب.',
    },
    {
      q: 'الفرق بين All-on-4 و All-on-6 إيه؟',
      a: 'الاتنين كوبري ثابت للفك كله، الأول على ٤ زرعات والتاني على ٦. العدد المناسب بيحدده الدكتور بعد الأشعة المقطعية حسب العظم والعضة.',
    },
    {
      q: 'النتيجة مضمونة؟',
      a: 'مفيش علاج طبي نتيجته مضمونة ١٠٠٪. نسبة نجاح الزراعة عالية لما الحالة تكون مناسبة والمريض يلتزم بالتعليمات، والدكتور بيشرحلك المخاطر والبدائل قبل العلاج.',
    },
    AR_PLAN_FAQ,
    AR_BOOK_FAQ,
  ],
  relatedCase: { image: caseImg1, caption: 'حالة حقيقية في عيادة الكحلوت للأسنان: إعادة تأهيل الفكين بالكامل (منشورة بموافقة المريض).' },
};

export const AR_VENEERS: ServicePageData = {
  updated: UPDATED,
  slug: 'veneers',
  alternate: '/en/veneers-hollywood-smile/',
  serviceId: 'hollywood-smile',
  whatsappText: 'مرحباً عيادة د. عبدالرحمن الكحلوت، أريد استشارة بخصوص الفينير وتجميل الأسنان وأستطيع إرسال صور أسناني',
  h1: 'فينير وابتسامة هوليود للفكين (١٠ فوق و١٠ تحت) في جسر السويس',
  metaTitle: 'فينير وعدسات الأسنان (E.max وزيركون) | عيادة الكحلوت للأسنان',
  metaDescription:
    'فينير وعدسات أسنان إيماكس وزيركون وابتسامة هوليود بشكل طبيعي متصمم لوشك، مع د. عبدالرحمن الكحلوت أخصائي تجميل الأسنان في جسر السويس. ابعت صور أسنانك على الواتساب.',
  intro: [
    'مش لازم تكون فاقد أسنان عشان تعمل ابتسامة أحلى. الفينير (عدسات الأسنان) قشور رفيعة من البورسلين بتتلصق على وش السن وتغيّر لونه وشكله وتقفل الفراغات الصغيرة.',
    'في عيادة الكحلوت للأسنان بيصمم د. عبدالرحمن الكحلوت الابتسامة على شكل وشك وشفايفك ولون بشرتك، والهدف ابتسامة طبيعية مش صناعية.',
    'ابتسامة هوليود الكاملة غالبًا بتكون ١٠ أسنان فوق و١٠ تحت (٢٠ فينير أو تاج)، عشان كل الأسنان اللي بتبان وإنت بتضحك أو بتتكلم تبقى بنفس الشكل واللون. وفي ناس بتعمل الفك العلوي بس، والدكتور بيقولك الأنسب لابتسامتك.',
    'حالات كتير بتخلص في زيارة واحدة مدتها حوالي أسبوع لأسبوعين، والدكتور بيأكد المدة بعد الكشف.',
  ],
  whenTitle: 'الفينير ينفعك لو عندك',
  when: [
    'عايز تجميل كامل للفكين: ١٠ أسنان فوق و١٠ تحت (ابتسامة هوليود).',
    'أسنان لونها غامق أو مصبوغة والتبييض مش بيجيب نتيجة.',
    'أسنان أمامية مكسورة أو متآكلة أو مش متساوية.',
    'فراغات صغيرة بين الأسنان الأمامية.',
    'تركيبات قديمة لونها مش مناسب.',
  ],
  stepsTitle: 'خطوات تجميل الأسنان بالفينير',
  steps: [
    'كشف وأشعة وتنظيف أو علاج لثة لو محتاج.',
    'تصميم الابتسامة: الشكل والطول واللون.',
    'تحضير الأسنان بأقل قدر ممكن وتركيب فينير مؤقت.',
    'تجربة الفينير النهائي ثم لصقه وظبط العضة.',
  ],
  faqs: [
    {
      q: 'ابتسامة هوليود محتاجة كام سنة؟',
      a: 'غالبًا ١٠ فوق و١٠ تحت (٢٠ سنة) عشان تغطي كل الأسنان اللي بتبان في الضحكة. حالات تانية بتحتاج أقل، زي الفك العلوي بس. الدكتور بيحدد العدد بعد الكشف.',
    },
    {
      q: 'فينير ولا تيجان (طرابيش)؟',
      a: 'الفينير بيغطي وش السن بس ومحتاج برد أقل، والتاج بيغطي السن كله ويناسب الأسنان الضعيفة أو المعالجة عصب. الدكتور بيختار الأنسب لكل سن.',
    },
    {
      q: 'إيماكس ولا زيركون؟',
      a: 'الإيماكس شفافيته عالية ومناسب للأسنان الأمامية، والزيركون قوي جدًا ومناسب للخلفية والكباري. ابتسامات كتير بتجمع الاتنين.',
    },
    AR_PLAN_FAQ,
    AR_BOOK_FAQ,
  ],
  relatedCase: { image: caseImg3, caption: 'حالة حقيقية في عيادة الكحلوت للأسنان: تركيبات زيركون للأسنان الأمامية (منشورة بموافقة المريض).' },
};

interface GulfCountry {
  slug: string;
  name: string;
  people: string;
}

const GULF: GulfCountry[] = [
  { slug: 'saudi-arabia', name: 'السعودية', people: 'المقيمين في السعودية' },
  { slug: 'kuwait', name: 'الكويت', people: 'المقيمين في الكويت' },
  { slug: 'uae', name: 'الإمارات', people: 'المقيمين في الإمارات' },
  { slug: 'qatar', name: 'قطر', people: 'المقيمين في قطر' },
  { slug: 'oman', name: 'عُمان', people: 'المقيمين في عُمان' },
  { slug: 'bahrain', name: 'البحرين', people: 'المقيمين في البحرين' },
];

const gulfPage = (c: GulfCountry): ServicePageData => ({
  section: 'abroad',
  updated: UPDATED,
  slug: `dental-implants-egypt-from-${c.slug}`,
  serviceId: 'implants',
  whatsappText: `مرحباً عيادة د. عبدالرحمن الكحلوت، أنا مقيم في ${c.name} وأريد ترتيب علاج أسناني في القاهرة وأستطيع إرسال الأشعة`,
  h1: `زراعة وتجميل الأسنان في مصر للقادمين من ${c.name}`,
  metaTitle: `زراعة الأسنان في مصر للقادمين من ${c.name} | عيادة الكحلوت للأسنان`,
  metaDescription: `مقيم في ${c.name} وعايز تعمل زراعة أسنان أو زراعة الفكين كاملين أو فينير في مصر؟ ابعت الأشعة على الواتساب لد. عبدالرحمن الكحلوت في القاهرة وخد خطة العلاج قبل ما تنزل.`,
  intro: [
    `عيادة الكحلوت للأسنان في القاهرة بتستقبل ${c.people}، مصريين وعرب، اللي عايزين يعملوا علاج أسنانهم في مصر في إجازتهم.`,
    'العلاج مع د. عبدالرحمن الكحلوت، أخصائي جراحة وزراعة وتجميل الأسنان وعضو الجمعية المصرية لزراعة الأسنان، وبنستخدم أنظمة زرعات معروفة وموثوقة.',
    'بنرتب معاك الخطة على الواتساب قبل ما تنزل، عشان تستغل أيام الإجازة صح.',
  ],
  whenTitle: `أكتر علاجات بيطلبها ${c.people}`,
  when: [
    'زراعة الفك كامل أو الفكين بأسنان ثابتة على ٤ أو ٦ زرعات.',
    'زراعة سن أو أكتر.',
    'فينير وعدسات وابتسامة هوليود لأسنانك الطبيعية.',
    'تغيير تركيبات أو كباري قديمة.',
    'حشو عصب وعلاج لثة قبل التجميل.',
  ],
  stepsTitle: 'إزاي ترتب علاجك من برة مصر',
  steps: [
    'ابعت أشعة بانوراما أو مقطعية حديثة وصور أسنانك على الواتساب (‎+20 100 664 1810).',
    'الدكتور يراجعها ويقولك العلاج المتوقع وعدد الزيارات: زراعة الفكين غالبًا على نزلتين بينهم ٤ لـ٦ شهور، والفينير غالبًا في نزلة واحدة.',
    'إنت بترتب سفرك وإقامتك، وإحنا بنحجز مواعيدك على حسب أيام إجازتك.',
    'في أول زيارة الدكتور يكشف ويأكد الخطة ويبدأ العلاج.',
    'بعد ما ترجع بنتابع معاك على الواتساب.',
  ],
  faqs: [
    {
      q: 'ينفع أخلص في إجازة واحدة؟',
      a: 'الفينير والتركيبات غالبًا بتخلص في نزلة واحدة حوالي أسبوع لأسبوعين. زراعة الفكين غالبًا على نزلتين لأن الزرعات محتاجة وقت تلتئم مع العظم. الدكتور بيأكد ده لحالتك.',
    },
    {
      q: 'هل العيادة بترتب السفر أو الإقامة؟',
      a: 'لأ، السفر والإقامة عليك، وإحنا بننظم مواعيد العيادة على حسب الأيام اللي هتكون فيها في القاهرة.',
    },
    AR_PLAN_FAQ,
    AR_BOOK_FAQ,
  ],
});

export const AR_ABROAD_PAGES: ServicePageData[] = [
  {
    section: 'abroad',
    updated: UPDATED,
    slug: 'dental-treatment-in-egypt-for-gulf-residents',
    serviceId: 'consultation',
    whatsappText: 'مرحباً عيادة د. عبدالرحمن الكحلوت، أنا مقيم خارج مصر وأريد ترتيب علاج أسناني في القاهرة',
    h1: 'علاج الأسنان في مصر للمقيمين في الخليج والمصريين بالخارج',
    metaTitle: 'زراعة وتجميل الأسنان في مصر للمقيمين في الخليج | عيادة الكحلوت',
    metaDescription:
      'زراعة الأسنان وزراعة الفكين كاملين والفينير في القاهرة للمقيمين في السعودية والكويت والإمارات وقطر وعُمان والبحرين والمصريين بالخارج. ابعت الأشعة على الواتساب وخد خطة العلاج قبل ما تنزل.',
    intro: [
      'لو مقيم في الخليج أو أي بلد برة مصر، تقدر ترتب علاج أسنانك في عيادة الكحلوت للأسنان قبل ما تنزل، وتستغل إجازتك في العلاج.',
      'العلاج مع د. عبدالرحمن الكحلوت، أخصائي جراحة وزراعة وتجميل الأسنان وعضو الجمعية المصرية لزراعة الأسنان.',
    ],
    whenTitle: 'العلاجات المتاحة',
    when: [
      'زراعة الفك كامل أو الفكين بأسنان ثابتة على ٤ أو ٦ زرعات.',
      'زراعة الأسنان.',
      'فينير وعدسات وابتسامة هوليود.',
      'علاج العصب واللثة والجراحة.',
    ],
    stepsTitle: 'الخطوات',
    steps: [
      'ابعت الأشعة والصور على الواتساب.',
      'الدكتور يقولك الخطة المتوقعة وعدد النزلات.',
      'تحجز سفرك، وإحنا نحجز مواعيدك على أيام إجازتك.',
      'الكشف وتأكيد الخطة وبدء العلاج، والمتابعة بعد ما ترجع على الواتساب.',
    ],
    faqs: [AR_PLAN_FAQ, AR_BOOK_FAQ],
  },
  ...GULF.map(gulfPage),
];

const arGuide = (p: Omit<ServicePageData, 'section' | 'updated'>): ServicePageData => ({
  section: 'guide',
  updated: UPDATED,
  ...p,
  faqs: [...p.faqs, AR_BOOK_FAQ],
});

export const AR_INTL_GUIDES: ServicePageData[] = [
  arGuide({
    slug: 'dental-implants-egypt-or-turkey',
    serviceId: 'implants',
    h1: 'زراعة الأسنان في مصر ولا تركيا؟ تقارن على إيه',
    metaTitle: 'زراعة الأسنان في مصر ولا تركيا؟ إيه اللي تقارن عليه قبل ما تختار',
    metaDescription:
      'محتار بين زراعة الأسنان في مصر وتركيا؟ اللي يفرق فعلًا هو الدكتور ونوع الزرعة والخطة المكتوبة وعدد النزلات والمتابعة، مش البلد. دليل من عيادة الكحلوت للأسنان.',
    intro: [
      'ناس كتير من الخليج بيقارنوا بين مصر وتركيا لزراعة الأسنان. الأسعار بتتغير، فالأهم تقارن على الحاجات اللي بتحدد نجاح العلاج.',
    ],
    whenTitle: 'قارن على',
    when: [
      'مين اللي بيزرع: أخصائي جراحة وزراعة، ونفس الدكتور من الأول للآخر.',
      'نوع الزرعة واسم الشركة، وخد كارت الزرعة.',
      'خطة مكتوبة: عدد الزرعات والتركيبة المؤقتة والنهائية وعدد النزلات.',
      'وقت الالتئام: احذر من وعود الأسنان النهائية في أيام لكل الحالات.',
      'المتابعة بعد ما ترجع، وحالات وتقييمات حقيقية.',
    ],
    stepsTitle: 'ليه ناس كتير بتختار مصر',
    steps: [
      'أخصائيين زراعة وتجميل وعيادات حديثة في القاهرة.',
      'نفس اللغة والثقافة، والمتابعة سهلة على الواتساب.',
      'ممكن تربط العلاج بزيارة أهلك أو إجازتك.',
    ],
    faqs: [
      {
        q: 'ليه زراعة الفكين بتكون على نزلتين؟',
        a: 'الزرعات محتاجة غالبًا ٤ لـ٦ شهور تلتئم مع العظم قبل الكوبري النهائي، وفي الفترة دي بتلبس أسنان ثابتة مؤقتة.',
      },
    ],
  }),
  arGuide({
    slug: 'full-mouth-implants-steps',
    serviceId: 'jaw-rehab',
    h1: 'زراعة الفكين كاملين: إيه اللي بيحصل في كل مرحلة؟',
    metaTitle: 'خطوات زراعة الفكين كاملين: المرحلة الأولى والتانية',
    metaDescription:
      'شرح خطوات زراعة الفك كامل أو الفكين: الأشعة قبل الحجز، الزرعات والأسنان المؤقتة الثابتة، فترة الالتئام، والكوبري الزيركون النهائي على بار تيتانيوم.',
    intro: ['زراعة الفكين غالبًا بتتعمل على مرحلتين بينهم كام شهر. معرفة الخطوات بتساعدك ترتب شغلك وإجازتك.'],
    whenTitle: 'قبل المرحلة الأولى',
    when: [
      'ابعت أشعة بانوراما أو مقطعية وصور.',
      'قول للدكتور على أمراضك وأدويتك (سكر، سيولة...).',
      'اتفق على الخطة ومواعيد الزيارات.',
    ],
    stepsTitle: 'المرحلتين خطوة بخطوة',
    steps: [
      'المرحلة الأولى: أشعة مقطعية، خلع لو محتاج، الزرعات، وأسنان ثابتة مؤقتة.',
      'فترة الالتئام (غالبًا ٤ لـ٦ شهور): أكل طري في الأول وتعليمات تنظيف ومتابعة على الواتساب.',
      'المرحلة التانية: مقاسات وتجربة وتركيب الكوبري الزيركون على بار تيتانيوم.',
      'ظبط العضة وخطة متابعة على المدى الطويل.',
    ],
    faqs: [
      {
        q: 'أقدر آكل عادي بالأسنان المؤقتة؟',
        a: 'بتبدأ بأكل طري وترجع للأكل العادي بالتدريج. الأسنان المؤقتة ثابتة لكنها أضعف من الكوبري النهائي.',
      },
    ],
  }),
  arGuide({
    slug: 'veneers-or-crowns',
    serviceId: 'hollywood-smile',
    h1: 'فينير ولا تيجان؟ وإزاي تاخد ابتسامة هوليود طبيعية',
    metaTitle: 'فينير ولا تيجان؟ إزاي تعمل ابتسامة هوليود شكلها طبيعي',
    metaDescription:
      'الفرق بين الفينير (العدسات) والتيجان، إمتى تختار كل واحد، وإزاي تتجنب الابتسامة الصناعية. دليل من عيادة الكحلوت للأسنان.',
    intro: ['ابتسامة هوليود الحلوة هي اللي شكلها أسنانك إنت بس أحسن، مش أبيض لون موجود.'],
    whenTitle: 'الفرق باختصار',
    when: [
      'الفينير: بيغطي وش السن ومحتاج برد أقل، مناسب للون والشكل والفراغات الصغيرة.',
      'التاج: بيغطي السن كله، مناسب للسن الضعيف أو المعالج عصب أو فيه حشو كبير.',
      'ابتسامات كتير بتجمع الاتنين حسب كل سن.',
    ],
    stepsTitle: 'علامات الابتسامة الطبيعية',
    steps: [
      'لون مناسب لبشرتك وعينك.',
      'طول وشكل ماشيين مع شفايفك ووشك.',
      'لثة سليمة حوالين كل سن.',
      'عضة مريحة.',
    ],
    faqs: [
      {
        q: 'الفينير بيعيش قد إيه؟',
        a: 'مع العناية والمتابعة ممكن يعيش سنين طويلة. الضغط على الأسنان أو قضم حاجات ناشفة بيقلل عمره، وممكن الدكتور ينصحك بواقي ليلي.',
      },
    ],
  }),
];

/** Arabic page for patients who come from outside Cairo (governorates). */
export const AR_GOVERNORATES: ServicePageData = {
  section: 'areas',
  updated: UPDATED,
  slug: 'patients-from-governorates',
  serviceId: 'consultation',
  whatsappText: 'مرحباً عيادة د. عبدالرحمن الكحلوت، أنا من خارج القاهرة وأريد ترتيب مواعيد علاج أسناني في أقل عدد زيارات',
  h1: 'دكتور أسنان لمرضى المحافظات في القاهرة',
  metaTitle: 'زراعة وتجميل الأسنان لمرضى المحافظات | عيادة الكحلوت، القاهرة',
  metaDescription:
    'جاي من محافظة برة القاهرة؟ عيادة الكحلوت للأسنان في جسر السويس بترتب لك مواعيد زراعة الأسنان وزراعة الفكين والتركيبات والتجميل في أقل عدد زيارات. ابعت الأشعة على الواتساب.',
  intro: [
    'لو ساكن في محافظة برة القاهرة (الشرقية، القليوبية، الإسماعيلية، السويس، الدقهلية، الصعيد أو غيرها)، بنرتب معاك العلاج عشان تنزل أقل عدد مرات ممكن.',
    'العيادة في جسر السويس بجوار محطة مترو الهايكستب على الخط التالت، مع د. عبدالرحمن الكحلوت أخصائي جراحة وزراعة وتجميل الأسنان.',
  ],
  whenTitle: 'علاجات بنرتبها لمرضى المحافظات',
  when: [
    'زراعة الأسنان وزراعة الفك كامل بأسنان ثابتة.',
    'الفينير والزيركون وابتسامة هوليود.',
    'حشو العصب وخلع ضرس العقل في نفس اليوم لو الحالة تسمح.',
    'العلاج بالتأمين الطبي والنقابات.',
  ],
  stepsTitle: 'إزاي نقلل عدد زياراتك',
  steps: [
    'ابعت صورة الأشعة أو صور أسنانك على الواتساب قبل ما تيجي.',
    'نحجز لك ميعاد طويل نعمل فيه أكتر من خطوة في نفس اليوم لو ممكن.',
    'العيادة مفتوحة لحد ١٠ بالليل، فينفع تيجي بعد الشغل أو السفر.',
  ],
  faqs: [
    {
      q: 'ينفع أعمل أكتر من حاجة في نفس اليوم؟',
      a: 'في حالات كتير أيوه، زي الكشف والأشعة والتنظيف أو حشو العصب في نفس الزيارة. الدكتور بيحدد ده حسب حالتك.',
    },
    AR_PLAN_FAQ,
    AR_BOOK_FAQ,
  ],
};
