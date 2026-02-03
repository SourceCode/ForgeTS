import { ForgeConfig } from '../config.js';

export function generateEslintConfig(config: ForgeConfig) {
    const isReact = config.project.type === 'react-vite' || config.project.type === 'nextjs';
    const baseExtends = [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:prettier/recommended'
    ];

    if (isReact) {
        baseExtends.push('plugin:react-hooks/recommended');
        baseExtends.push('plugin:react-refresh/recommended');
    }

    return {
        root: true,
        env: { browser: isReact, es2020: true, node: !isReact },
        extends: baseExtends,
        ignorePatterns: ['dist', '.eslintrc.cjs'],
        parser: '@typescript-eslint/parser',
        plugins: isReact ? ['react-refresh'] : [],
        rules: {
            // Strict Config Rules
            '@typescript-eslint/no-explicit-any': config.quality.lint === 'strict' ? 'error' : 'warn',
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],

            ...(isReact ? {
                'react-refresh/only-export-components': [
                    'warn',
                    { allowConstantExport: true },
                ],
            } : {})
        }
    };
}

export function generateTsConfig(config: ForgeConfig) {
    const isReact = config.project.type === 'react-vite';

    return {
        compilerOptions: {
            target: 'ES2020',
            useDefineForClassFields: true,
            module: 'ESNext',
            lib: isReact ? ['ES2020', 'DOM', 'DOM.Iterable'] : ['ES2020'],
            skipLibCheck: true,

            /* Bundler mode */
            moduleResolution: 'bundler',
            allowImportingTsExtensions: true,
            resolveJsonModule: true,
            isolatedModules: true,
            noEmit: true,

            /* Linting */
            strict: true,
            noUnusedLocals: config.quality.typecheck === 'strict',
            noUnusedParameters: config.quality.typecheck === 'strict',
            noFallthroughCasesInSwitch: true
        },
        include: isReact ? ['src'] : ['src', 'tests'],
        references: isReact ? [{ path: './tsconfig.node.json' }] : []
    };
}

export function generateVitestConfig(config: ForgeConfig) {
    const isReact = config.project.type === 'react-vite';

    // We need to return the content as a string because vitest config imports/exports can be complex
    // But for now we can stringify a config object or basic structure
    // Actually, Vitest config is often TS.

    // Simplified generator returning an object structure that will be wrapped in defineProject/defineConfig
    const testConfig = {
        globals: true,
        environment: isReact ? 'jsdom' : 'node',
        include: ['tests/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'], // Enforce tests/ dir
        setupFiles: isReact ? ['./tests/setupTests.ts'] : [],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            exclude: ['node_modules/', 'tests/', 'dist/', '.eslintrc.cjs', '.eslintrc.js', 'tailwind.config.js', 'postcss.config.js'],
            all: true
        }
    };

    return testConfig;
}
