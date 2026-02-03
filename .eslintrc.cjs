module.exports = {
    root: true,
    parser: '@typescript-eslint/parser',
    plugins: ['@typescript-eslint', 'perfectionist'],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
    ],
    rules: {
        '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
        '@typescript-eslint/no-explicit-any': 'error',
        'perfectionist/sort-imports': 'error',
    },
    ignorePatterns: ['dist', 'node_modules', '*.js', '**/dist/**', 'packages/cli/test-*-app/**', 'packages/cli/test-*-docker/**'],
};
