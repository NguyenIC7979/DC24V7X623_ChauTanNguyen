const js = require("@eslint/js");

module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      ecmaVersion: 2021,
    },
    env: {
      node: true,
      es2021: true,
    },
    extends: [js.configs.recommended],
    rules: {},
  },
];
