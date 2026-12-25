/**
 * Groups the /guide/ articles by topic: used for the index page
 * (/guide/dental-advice/) and for "related articles" on each article.
 * scripts/prerender.mjs fails if an article is in no topic.
 */
export const GUIDE_INDEX_SLUG = 'dental-advice';

export const GUIDE_TOPICS: { title: string; slugs: string[]; service: string }[] = [
  {
    title: 'ألم الأسنان والطوارئ',
    service: 'root-canal',
    slugs: ['toothache-at-night', 'dental-abscess', 'broken-tooth-emergency', 'crown-fell-off', 'pain-after-filling', 'tooth-sensitivity', 'loose-tooth-adults', 'jaw-pain-clicking', 'mouth-ulcers'],
  },
  {
    title: 'علاج العصب والحشو',
    service: 'root-canal',
    slugs: ['does-root-canal-hurt', 'pain-after-root-canal', 'root-canal-or-extraction', 'black-spots-on-teeth'],
  },
  {
    title: 'الخلع وضرس العقل',
    service: 'wisdom-tooth-extraction',
    slugs: ['wisdom-tooth-symptoms', 'after-wisdom-tooth-extraction', 'dry-socket'],
  },
  {
    title: 'زراعة الأسنان',
    service: 'dental-implants',
    slugs: ['dental-implant-cost', 'does-implant-hurt', 'dental-implant-types', 'immediate-implants', 'bone-graft-sinus-lift', 'implants-diabetes-blood-pressure', 'implant-failure-signs', 'full-mouth-implants-steps', 'dental-implants-egypt-or-turkey'],
  },
  {
    title: 'التركيبات والأطقم',
    service: 'crowns-and-bridges',
    slugs: ['dental-bridge-cost', 'implant-bridge-or-denture', 'zirconia-vs-emax', 'denture-types'],
  },
  {
    title: 'تجميل الأسنان',
    service: 'hollywood-smile',
    slugs: ['hollywood-smile-cost', 'veneers-or-crowns', 'teeth-whitening', 'yellow-teeth-causes', 'gap-between-teeth'],
  },
  {
    title: 'تقويم الأسنان',
    service: 'orthodontics',
    slugs: ['braces-or-clear-aligners', 'braces-care-and-retainer'],
  },
  {
    title: 'اللثة والوقاية',
    service: 'teeth-cleaning-gum-treatment',
    slugs: ['bleeding-gums', 'receding-gums', 'does-scaling-damage-teeth', 'bad-breath', 'brush-and-floss-correctly', 'teeth-grinding', 'smoking-and-teeth'],
  },
  {
    title: 'أسنان الأطفال',
    service: 'kids-dentistry',
    slugs: ['kids-tooth-decay', 'baby-teeth-timeline', 'kids-root-canal'],
  },
  {
    title: 'قبل ما تزور الدكتور',
    service: 'evening-dentist',
    slugs: ['fear-of-dentist', 'how-to-choose-dentist', 'dental-xray-types', 'pregnancy-dental-care'],
  },
];

/** Links to new articles shown outside /guide/, by service page slug ('' = homepage). Titles are repeated here so those pages don't load all articles. */
export const FEATURED_GUIDES: Record<string, { slug: string; title: string }[]> = {
  '': [
    { slug: 'fear-of-dentist', title: 'بتخاف من دكتور الأسنان؟' },
    { slug: 'dental-bridge-cost', title: 'سعر كوبري الأسنان بيتحسب إزاي؟' },
    { slug: 'dental-abscess', title: 'خراج الأسنان وورم الخد' },
    { slug: 'does-root-canal-hurt', title: 'حشو العصب بيوجع؟' },
    { slug: 'wisdom-tooth-symptoms', title: 'ضرس العقل: إمتى يتخلع؟' },
    { slug: 'hollywood-smile-cost', title: 'سعر ابتسامة هوليود بيتحدد إزاي؟' },
  ],
  'dental-implants': [
    { slug: 'does-implant-hurt', title: 'زراعة الأسنان بتوجع؟ وبتاخد قد إيه؟' },
    { slug: 'dental-implant-types', title: 'أنواع زراعة الأسنان' },
    { slug: 'immediate-implants', title: 'الزراعة الفورية بعد الخلع' },
    { slug: 'bone-graft-sinus-lift', title: 'زراعة العظم ورفع الجيب الأنفي' },
    { slug: 'implants-diabetes-blood-pressure', title: 'الزراعة لمرضى السكر والضغط' },
    { slug: 'implant-failure-signs', title: 'علامات فشل الزراعة' },
  ],
  'full-mouth-implants': [
    { slug: 'denture-types', title: 'أنواع أطقم الأسنان' },
    { slug: 'bone-graft-sinus-lift', title: 'زراعة العظم ورفع الجيب الأنفي' },
    { slug: 'implant-failure-signs', title: 'علامات فشل الزراعة' },
  ],
  'hollywood-smile': [
    { slug: 'hollywood-smile-cost', title: 'سعر ابتسامة هوليود بيتحدد إزاي؟' },
    { slug: 'yellow-teeth-causes', title: 'اصفرار الأسنان وعلاجه' },
    { slug: 'gap-between-teeth', title: 'الفراغات بين الأسنان' },
  ],
  veneers: [
    { slug: 'hollywood-smile-cost', title: 'سعر ابتسامة هوليود بيتحدد إزاي؟' },
    { slug: 'gap-between-teeth', title: 'الفراغات بين الأسنان' },
    { slug: 'teeth-grinding', title: 'الجز على الأسنان' },
  ],
  'root-canal': [
    { slug: 'does-root-canal-hurt', title: 'حشو العصب بيوجع؟ وكام جلسة؟' },
    { slug: 'pain-after-root-canal', title: 'ألم بعد حشو العصب' },
    { slug: 'root-canal-or-extraction', title: 'أعمل عصب ولا أخلع؟' },
    { slug: 'dental-abscess', title: 'خراج الأسنان وورم الخد' },
  ],
  'wisdom-tooth-extraction': [
    { slug: 'wisdom-tooth-symptoms', title: 'ضرس العقل: إمتى يتخلع وإمتى يتساب؟' },
    { slug: 'dry-socket', title: 'التهاب مكان الخلع' },
  ],
  orthodontics: [
    { slug: 'braces-or-clear-aligners', title: 'تقويم معدن ولا شفاف؟' },
    { slug: 'braces-care-and-retainer', title: 'العناية بالتقويم والمثبّت' },
    { slug: 'gap-between-teeth', title: 'الفراغات بين الأسنان' },
  ],
  'kids-dentistry': [
    { slug: 'baby-teeth-timeline', title: 'مواعيد ظهور الأسنان وتبديلها' },
    { slug: 'kids-root-canal', title: 'علاج عصب الأسنان اللبنية' },
  ],
  'teeth-cleaning-gum-treatment': [
    { slug: 'does-scaling-damage-teeth', title: 'تنظيف الجير بيضر الأسنان؟' },
    { slug: 'receding-gums', title: 'انحسار اللثة' },
    { slug: 'loose-tooth-adults', title: 'سنة بتتهز عند الكبار' },
    { slug: 'brush-and-floss-correctly', title: 'التفريش والخيط الصح' },
    { slug: 'smoking-and-teeth', title: 'التدخين والأسنان' },
  ],
  'dental-fillings': [
    { slug: 'pain-after-filling', title: 'ألم بعد الحشو' },
    { slug: 'black-spots-on-teeth', title: 'نقطة سودا: تسوس ولا تصبغ؟' },
  ],
  'crowns-and-bridges': [
    { slug: 'dental-bridge-cost', title: 'سعر كوبري الأسنان بيتحسب إزاي؟' },
    { slug: 'crown-fell-off', title: 'الطربوش وقع، أعمل إيه؟' },
    { slug: 'denture-types', title: 'أنواع أطقم الأسنان' },
  ],
  'evening-dentist': [
    { slug: 'dental-abscess', title: 'خراج الأسنان وورم الخد' },
    { slug: 'fear-of-dentist', title: 'بتخاف من دكتور الأسنان؟' },
  ],
};
