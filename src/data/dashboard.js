// Data used by the user dashboard, matching the official codekeep.ir dashboard.

const IMAGEKIT = 'https://ik.imagekit.io/wdcylqwpv/images'

export const courseCatalog = {
  1: {
    title: 'برنامه نویسی front-end',
    slug: 'front-end',
    image: `${IMAGEKIT}/Front.png?updatedAt=1789589854315`,
  },
  2: { title: 'برنامه نویسی Python', slug: 'python', image: `${IMAGEKIT}/Python.png` },
  3: {
    title: 'طراحی Figma) UI/UX)',
    slug: 'figma',
    image: `${IMAGEKIT}/Figma.png?updatedAt=1789589727942`,
  },
  5: { title: 'مهندسی پرامپت (prompt engineering)', slug: 'prompt-engineering', image: `${IMAGEKIT}/Prompt.png` },
  6: {
    title: 'طراحی سایت | Front-end',
    slug: 'web-design',
    image: `${IMAGEKIT}/Front.png?updatedAt=1789589854315`,
  },
  7: { title: 'برنامه‌نویسی | Python', slug: 'python-programming', image: `${IMAGEKIT}/Python.png` },
  8: {
    title: 'طراحی UI/UX | Figma',
    slug: 'uiux-design',
    image: `${IMAGEKIT}/Figma.png?updatedAt=1789589727942`,
  },
  9: {
    title: 'برنامه‌نویسی | Back-End (Django)',
    slug: 'backend',
    image: `${IMAGEKIT}/backend.png?updatedAt=1790514914688`,
  },
  10: {
    title: 'برنامه‌نویسی | Front-End پیشرفته (React, Next.js)',
    slug: 'advanced-front-end',
    image: `${IMAGEKIT}/FrontAdvanced.png?updatedAt=1789588746420`,
  },
  11: { title: 'مهندسی پرامپت (دور دوم)', slug: 'prompt-engineering-2', image: `${IMAGEKIT}/Prompt.png` },
  12: { title: 'طراحی سایت | وردپرس', slug: 'wordpress-design', image: `${IMAGEKIT}/WordPress.png` },
  13: {
    title: 'برنامه‌نویسی اندروید | (Flutter, Dart)',
    slug: 'flutter-android',
    image: `${IMAGEKIT}/Android.png`,
  },
}

export const getCourseInfo = (courseId) =>
  courseCatalog[Number(courseId)] || {
    title: 'دوره کدکیپ',
    slug: 'prompt-engineering',
    image: `${IMAGEKIT}/Figma.png?updatedAt=1789589727942`,
  }

export const workshopCatalog = {
  1: {
    title: 'ورکشاپ عملی ساخت پرتفولیو با هوش مصنوعی',
    image: `${IMAGEKIT}/portfolio-workshop.png`,
  },
}

export const getWorkshopInfo = (seminarId) => workshopCatalog[Number(seminarId)] || null

export const COURSE_LEVEL = 'مقدماتی'

// Course enrollment steps used by the official API.
export const isInstallmentStep = (step) => Number(step) === 1
export const isFinishedStep = (step) => Number(step) === 3
export const isOngoingStep = (step) => [1, 2].includes(Number(step))
