import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextVitals,
  {
    // Texte français : les apostrophes droites dans le JSX sont voulues.
    rules: { "react/no-unescaped-entities": "off" },
  },
  { ignores: [".next/**", "node_modules/**", "maquettes/**", "out/**"] },
];

export default config;
