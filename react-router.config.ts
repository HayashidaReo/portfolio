import { paths } from "./app/site/paths";
import type { Config } from "@react-router/dev/config";
export default {
  ssr: false,
  prerender: [...Object.values(paths), "/404"],
} satisfies Config;
