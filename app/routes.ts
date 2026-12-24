import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { paths as p } from "./site/paths";
export default [
  index("pages/Home.tsx"),
  route(p.professional, "pages/Professional.tsx"),
  route(p.projects, "pages/Projects.tsx"),
  route(p.activities, "pages/Activities.tsx", { id: "activities" }),
  route(p.amerci, "pages/Amerci.tsx"),
  route(p.excel, "pages/Excel.tsx"),
  route(p.flutter, "pages/Flutter.tsx"),
  route(p.mobile, "pages/Mobile.tsx"),
  route(p.magma, "pages/Magma.tsx"),
  route(p.nikken, "pages/Nikken.tsx"),
  route(p.study, "pages/Study.tsx"),
  route(p.nature, "pages/Nature.tsx"),
  route(p.pal, "pages/Pal.tsx"),
  route(p.about, "pages/About.tsx"),
  route(p.contact, "pages/Contact.tsx"),
  route("*", "pages/NotFound.tsx"),
] satisfies RouteConfig;
