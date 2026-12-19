import pythonLogo from '../assets/logos/python.svg'
import reactLogo from '../assets/logos/react.svg'
import nextjsLogo from '../assets/logos/nextjs.svg'
import djangoLogo from '../assets/logos/django.svg'
import figmaLogo from '../assets/logos/figma.svg'
import wordpressLogo from '../assets/logos/wordpress.svg'
import flutterLogo from '../assets/logos/flutter.svg'
import dartLogo from '../assets/logos/dart.svg'
import openaiLogo from '../assets/logos/openai.svg'
import html5Logo from '../assets/logos/html5.svg'
import css3Logo from '../assets/logos/css3.svg'
import javascriptLogo from '../assets/logos/javascript.svg'
import workshopAi from '../assets/workshop-ai.svg'
import workshopCareer from '../assets/workshop-career.svg'
import workshopFigma from '../assets/workshop-figma.svg'
import avatar1 from '../assets/avatar-1.svg'
import avatar2 from '../assets/avatar-2.svg'
import avatar3 from '../assets/avatar-3.svg'

export const navLinks = [
  { label: 'خانه', href: '#home' },
  { label: 'بوت‌کمپ‌ها', href: '#bootcamps' },
  { label: 'ورکشاپ‌ها', href: '#workshops' },
  { label: 'سوالات پرتکرار', href: '#faq' },
  { label: 'تماس با ما', href: '#contact' },
  { label: 'قوانین و مقررات', href: '#rules' },
]

export const stats = [
  { value: 53, suffix: '+', label: 'دانشجوی فعال', note: 'در سراسر ایران' },
  { value: 8, suffix: '', label: 'بوت‌کمپ تخصصی', note: 'با به‌روزرسانی مستمر' },
  { value: 9, suffix: '+', label: 'دوره تکمیل‌شده', note: 'با رضایت بالای دانشجویان' },
]

export const features = [
  {
    id: 'mentoring',
    icon: 'MessagesSquare',
    title: 'منتورینگ تخصصی',
    description:
      'در طول مسیر یادگیری فقط رها نمی‌شوی؛ منتورهای متخصص کدهایت را ریویو می‌کنند و در چالش‌ها کنارت هستند.',
    size: 'wide',
    visual: 'chat',
  },
  {
    id: 'projects',
    icon: 'FolderGit2',
    title: 'پروژه‌های عملی واقعی',
    description:
      'به‌جای تماشای صرف ویدیو، روی پروژه‌های شبیه به محیط کار واقعی کار می‌کنی و نمونه‌کار حرفه‌ای می‌سازی.',
    size: 'wide',
    visual: 'code',
  },
  {
    id: 'quality',
    icon: 'GraduationCap',
    title: 'کیفیت بالای آموزش',
    description:
      'محتوای ساختارمند، به‌روز و پروژه‌محور که مرحله‌به‌مرحله از مفاهیم پایه تا مهارت‌های تخصصی پیش می‌رود.',
    size: 'small',
  },
  {
    id: 'experience',
    icon: 'BriefcaseBusiness',
    title: 'تجربه‌ی واقعی کار',
    description:
      'تمرین کار تیمی، آشنایی با گیت، ابزارهای حرفه‌ای و فرایند تحویل پروژه در محیطی شبیه به شرکت‌های واقعی.',
    size: 'small',
  },
  {
    id: 'support',
    icon: 'LifeBuoy',
    title: 'پشتیبانی یادگیری',
    description:
      'پاسخ سریع به سوالات فنی، جلسات رفع اشکال هفتگی و انجمن دانشجویی فعال در تمام مدت دوره.',
    size: 'small',
  },
]

export const bootcamps = [
  {
    id: 'python',
    title: 'بوت‌کمپ پایتون',
    subtitle: 'از صفر تا ساخت پروژه‌های واقعی',
    description:
      'زبان پایتون را عمیق یاد بگیر، با کتابخانه‌های محبوب کار کن و اولین پروژه‌های کاربردی خودت را بساز.',
    status: 'در حال برگزاری',
    statusTone: 'closed',
    badge: 'دوره دوم',
    accent: '#3B82F6',
    accentSoft: 'rgba(59, 130, 246, 0.16)',
    logos: [{ src: pythonLogo, alt: 'پایتون', tone: 'blue' }],
    meta: [
      { icon: 'Clock3', label: '۴ هفته' },
      { icon: 'BarChart3', label: 'مقدماتی  ' },
    ],
    watermark: 'Py',
  },
  {
    id: 'frontend',
    title: 'بوت‌کمپ فرانت‌اند',
    subtitle: 'React و Next.js',
    description:
      'رابط‌های کاربری مدرن و واکنش‌گرا بساز؛ از HTML و CSS تا React، Next.js و استقرار پروژه‌های واقعی.',
    status: 'در حال برگزاری',
    statusTone: 'closed',
    badge: 'دور دوم',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.15)',
    logos: [
      { src: reactLogo, alt: 'React', tone: 'navy' },
      { src: nextjsLogo, alt: 'Next.js', tone: 'dark' },
    ],
    meta: [
      { icon: 'Clock3', label: '۶ هفته' },
      { icon: 'BarChart3', label: '  پیشرفته' },
    ],
    watermark: 'FE',
  },
  {
    id: 'backend',
    title: 'بوت‌کمپ بک‌اند',
    subtitle: 'Django و طراحی API',
    description:
      'سرور و پایگاه داده را حرفه‌ای پیاده‌سازی کن؛ API طراحی کن، امنیت را رعایت کن و معماری مقیاس‌پذیر بساز.',
    status: 'در حال برگزاری',
    statusTone: 'closed',
    accent: '#34D399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    logos: [{ src: djangoLogo, alt: 'Django', tone: 'green' }],
    meta: [
      { icon: 'Clock3', label: '۶ هفته' },
      { icon: 'BarChart3', label: ' پیشرفته' },
    ],
    watermark: 'BE',
  },
  {
    id: 'uiux',
    title: 'طراحی رابط کاربری',
    subtitle: 'UI/UX با Figma',
    description:
      'از تحقیق کاربر تا پروتوتایپ تعاملی؛ تجربه‌های کاربری زیبا و کاربردی طراحی کن و نمونه‌کار حرفه‌ای بساز.',
    status: 'در حال برگزاری',
    statusTone: 'closed',
    badge: 'دوره دوم',
    accent: '#C084FC',
    accentSoft: 'rgba(192, 132, 252, 0.15)',
    logos: [{ src: figmaLogo, alt: 'Figma', tone: 'light' }],
    meta: [
      { icon: 'Clock3', label: '۴ هفته' },
      { icon: 'BarChart3', label: 'مقدماتی' },

    ],
    watermark: 'UX',
  },
  {
    id: 'wordpress',
    title: 'بوت‌کمپ طراحی سایت وردپرس',
    subtitle: 'بدون نیاز به کدنویسی',
    description:
      'بدون نوشتن حتی یک خط کد، سایت حرفه‌ای طراحی کن؛ از نصب وردپرس و قالب‌سازی تا صفحه‌سازها و راه‌اندازی فروشگاه اینترنتی.',
    status: 'در حال ثبت‌نام',
    statusTone: 'open',
    badge: 'بدون کدنویسی',
    accent: '#21759B',
    accentSoft: 'rgba(33, 117, 155, 0.18)',
    logos: [{ src: wordpressLogo, alt: 'WordPress', tone: 'light' }],
    meta: [
      { icon: 'Clock3', label: '۵ هفته' },
      { icon: 'BarChart3', label: 'صفر تا صد' },

    ],
    watermark: 'WP',
  },
  {
    id: 'android',
    title: 'بوت‌کمپ برنامه‌نویسی اندروید',
    subtitle: 'با Dart و Flutter',
    description:
      'اپلیکیشن‌های موبایل اندروید را با فلاتر و زبان دارت بساز؛ از طراحی رابط کاربری تا اتصال به API و انتشار در گوگل‌پلی.',
    status: 'در حال ثبت‌نام',
    statusTone: 'open',
    badge: 'پرفرصت',
    accent: '#54C5F8',
    accentSoft: 'rgba(84, 197, 248, 0.16)',
    logos: [
      { src: flutterLogo, alt: 'Flutter', tone: 'flutter' },
      { src: dartLogo, alt: 'Dart', tone: 'dart' },
    ],
    meta: [
      { icon: 'Clock3', label: '۷ هفته' },
      { icon: 'BarChart3', label: 'صفر تا صد' },

    ],
    watermark: 'Fl',
  },
  {
    id: 'prompt',
    title: 'بوت‌کمپ مهندسی پرامپت',
    subtitle: 'کار حرفه‌ای با هوش مصنوعی',
    description:
      'هنر نوشتن دستورهای دقیق و اثرگذار برای هوش مصنوعی را یاد بگیر و فرایندهای کاری، تولید محتوا و کدنویسی را با AI متحول کن.',
    status: 'در حال ثبت‌نام',
    statusTone: 'open',
    badge: 'دور دوم',
    accent: '#10A37F',
    accentSoft: 'rgba(16, 163, 127, 0.16)',
    logos: [{ src: openaiLogo, alt: 'OpenAI', tone: 'light' }],
    meta: [
      { icon: 'Clock3', label: '۴ هفته' },
      { icon: 'BarChart3', label: 'صفر تا صد' },
    ],
    watermark: 'AI',
  },
  {
    id: 'frontend-basic',
    title: 'بوت‌کمپ فرانت‌اند مقدماتی',
    subtitle: 'از صفر با HTML، CSS و JavaScript',
    description:
      'اولین قدم‌های ورود به دنیای وب؛ ساخت صفحات واکنش‌گرا و تعاملی با HTML، CSS و جاوااسکریپت و ساخت چند پروژه کاربردی.',
    status: 'در حال برگزاری',
    statusTone: 'closed',
    badge: 'دوره دوم',
    accent: '#FF7900',
    accentSoft: 'rgba(255, 121, 0, 0.15)',
    logos: [
      { src: html5Logo, alt: 'HTML5', tone: 'light' },
      { src: css3Logo, alt: 'CSS3', tone: 'light' },
      { src: javascriptLogo, alt: 'JavaScript', tone: 'light' },
    ],
    meta: [
      { icon: 'Clock3', label: '۵ هفته' },
      { icon: 'BarChart3', label: 'مقدماتی' },

    ],
    watermark: 'FE',
  },
]

export const workshops = [
  {
    id: 'ai-workshop',
    kind: 'ورکشاپ',
    title: 'ورکشاپ هوش مصنوعی برای برنامه‌نویسان',
    description:
      'با ابزارهای هوش مصنوعی سریع‌تر کد بزن، ایده‌هایت را سریع‌تر پیاده کن و جریان کاری خودت را متحول کن.',
    image: workshopAi,
    imageAlt: 'تصویر ورکشاپ هوش مصنوعی',
    level: 'صفر تا صد',
    time: '۲ ساعت',
    status: 'به زودی',
    statusTone: 'upcoming',
    cta: { label: 'ثبت‌نام در رویداد', href: '#contact' },
    note: 'ظرفیت‌ها محدود است',
    accent: '#7138C8',
  },
  {
    id: 'career-seminar',
    kind: 'سمینار',
    title: 'سمینار مهندسی پرامپت',
    description:
      'نقشه راه ورود به بازار کار، ساخت رزومه مؤثر، آمادگی برای مصاحبه فنی و معرفی فرصت‌های شغلی واقعی.',
    image: workshopCareer,
    imageAlt: 'تصویر سمینار مسیر شغلی',
    level: 'صفر تا صد',
    time: '۲ ساعت',
    status: 'برگزار شده',
    statusTone: 'done',
    cta: { label: 'مشاهده دوره‌های برگزارشده', href: '#past-courses' },
    note: 'این رویداد برگزار شد',
    accent: '#FF7900',
  },
]

export const faqs = [
  {
    question: 'برای شرکت در بوت‌کمپ‌ها به پیش‌زمینه‌ی برنامه‌نویسی نیاز دارم؟',
    answer:
      'خیر. بوت‌کمپ‌های مقدماتی از صفر و با مفاهیم پایه شروع می‌شوند. برای مسیرهای پیشرفته‌تر مثل بک‌اند با جنگو، آشنایی اولیه با پایتون توصیه می‌شود که در آزمون تعیین سطح مشخص می‌شود.',
  },
  {
    question: 'آموزش‌ها آنلاین هستند یا حضوری؟',
    answer:
      'تمام دوره‌ها به‌صورت  حضوری برگزار می‌شوند و ضبط جلسات نیز در اختیار شما قرار می‌گیرد. جلسات رفع اشکال و منتورینگ نیز به‌صورت آنلاین و در بستر پلتفرم کدکیپ انجام می‌شود.',
  },
  {
    question: 'پس از اتمام دوره مدرک دریافت می‌کنم؟',
    answer:
      'بله. پس از تکمیل پروژه‌های دوره و قبولی در ارزیابی نهایی، گواهی پایان دوره کدکیپ با قابلیت استعلام آنلاین به شما اعطا می‌شود.',
  },
  {
    question: 'آیا در پیدا کردن شغل به من کمک می‌کنید؟',
    answer:
      'بله. کارگاه‌های رزومه‌نویسی، مصاحبه فنی و شبکه‌سازی شغلی بخشی از مسیر هستند. دانشجویان برتر نیز به شرکت‌های همکار کدکیپ معرفی می‌شوند.',
  },
  {
    question: 'امکان پرداخت اقساطی شهریه وجود دارد؟',
    answer:
      'بله. شهریه بوت‌کمپ‌ها قابل پرداخت در۲ تا ۳ قسط است. برای اطلاع از شرایط و تخفیف‌های دوره‌ای می‌توانید با مشاوران کدکیپ تماس بگیرید.',
  },
]

export const testimonials = [
  {
    id: 1,
    name: ' دنیا غلامرضاپور',
    role: 'دانش‌آموخته بوت‌کمپ فرانت‌اند',
    avatar: avatar1,
    rating: 5,
    text:
      'قبل از کدکیپ چند دوره پراکنده دیده بودم اما هیچ‌وقت نمی‌تونستم پروژه واقعی بسازم. اینجا با منتورینگ و پروژه‌های مرحله‌ای تونستم اولین نمونه‌کارمو بسازم و خیلی سریع‌تر از چیزی که فکر می‌کردم وارد بازار کار بشم.',
    highlight: 'استخدام در ۲ ماه پس از دوره',
  },
  {
    id: 2,
    name: ' محمد آریان',
    role: 'دانش‌آموخته بوت‌کمپ پایتون',
    avatar: avatar2,
    rating: 5,
    text:
      'چیزی که کدکیپ رو متفاوت می‌کنه پشتیبانی واقعیه. هر جا گیر می‌کردم منتورم سریع جواب می‌داد و کدهامو ریویو می‌کرد. حالا با پایتون ابزارهای اتوماسیون می‌سازم و پروژه‌های واقعی تحویل می‌دم.',
    highlight: 'بیش از ۶ پروژه در نمونه‌کار',
  },
  {
    id: 3,
    name: ' صبا دهقانیان',
    role: 'دانش‌آموخته طراحی رابط کاربری',
    avatar: avatar3,
    rating: 5,
    text:
      'فضای کارگاه‌های فیگما فوق‌العاده بود. از صفر طراحی رو یاد گرفتم و تونستم یک دیزاین سیستم کامل برای نمونه‌کارم بسازم. بازخوردهای هفتگی باعث شد خیلی سریع‌تر پیشرفت کنم.',
    highlight: 'طراح محصول در یک استارتاپ',
  },
]

export const footerLinks = {
  access: [
    { label: 'بوت‌کمپ‌ها', href: '#bootcamps' },
    { label: 'ورکشاپ‌ها', href: '#workshops' },
    { label: 'سوالات پرتکرار', href: '#faq' },
    { label: 'درباره کدکیپ', href: '#about' },
  ],
  support: [
    { label: 'تماس با ما', type: 'contact' },
    { label: 'قوانین و مقررات', type: 'rules' },
    { label: 'حریم خصوصی', type: 'privacy' },
    { label: 'پشتیبانی فنی', type: 'support' },
  ],
}
