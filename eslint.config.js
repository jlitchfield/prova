import campo from '@campo-design/lint/eslint';
import tseslint from 'typescript-eslint';

export default [
  // Built files hold Web Awesome's own code, which Campo's rules aren't for.
  { ignores: ['dist/'] },
  // Lets ESLint read TypeScript and JSX.
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  { files: ['**/*.{js,jsx,ts,tsx}'], ...campo.configs.recommended },
];
