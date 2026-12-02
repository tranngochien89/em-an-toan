import tseslint from 'typescript-eslint';
export default tseslint.config(
  { ignores: ['**/node_modules/**','**/.next/**','**/out/**','**/dist/**','**/generated/**','**/next-env.d.ts'] },
  ...tseslint.configs.recommended,
  { files: ['**/*.ts','**/*.tsx'], rules: { '@typescript-eslint/no-explicit-any': 'error' } }
);
