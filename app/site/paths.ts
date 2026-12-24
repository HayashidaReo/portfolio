export const paths = {
  home: "/",
  professional: "/professional",
  amerci: "/professional/amerci",
  excel: "/professional/amerci/excel-system",
  flutter: "/professional/amerci/flutter-system",
  mobile: "/professional/amerci/mobile-app",
  magma: "/professional/magma-hire",
  nikken: "/professional/nikken-next",
  projects: "/projects",
  study: "/projects/studynote2",
  activities: "/activities",
  nature: "/activities/nature-school",
  pal: "/activities/pal",
  about: "/about",
  contact: "/contact",
} as const;
export type Page = keyof typeof paths;
