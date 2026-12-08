/** @type {import('html-validate').UserConfig[]} */
export default [
  {
    extends: ["html-validate:recommended", "html-validate:a11y"],
    // Prettier normalises doctype to lowercase and void tags to self-closing.
    // Match that style so `npm run format` and `npm run validate` agree.
    rules: {
      "doctype-style": ["error", { style: "lowercase" }],
      "void-style": ["error", { style: "selfclosing" }],
    },
  },
];
