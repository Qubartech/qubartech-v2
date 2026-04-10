import nextVitals from "eslint-config-next/core-web-vitals";
import prettierConfig from "eslint-config-prettier";

const config = [
  {
    ignores: [".next/**", "out/**", "build/**", "node_modules/**", "src/pages_old/**"],
  },
  ...nextVitals,
  prettierConfig,
];

export default config;
