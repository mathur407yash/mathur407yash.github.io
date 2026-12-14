module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  env: { browser: true, es2022: true },
  rules: {
    "no-debugger": "error",
    "no-constant-condition": "error",
    "no-unreachable": "error",
  },
};
