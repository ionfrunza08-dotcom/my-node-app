// eslint.config.js
export default [
  {
    files: ["src/**/*.js", "tests/**/*.js"],
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error",
      "semi": ["error", "always"],
      "no-console": "off"
    },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: {
        require: "readonly",
        module: "readonly",
        exports: "readonly",
        console: "readonly",
        process: "readonly"
      }
    }
  }
];
