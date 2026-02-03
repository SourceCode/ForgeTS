import { ForgeConfig } from '../../../src/core/config';
import { generateEslintConfig, generateTsConfig, generateVitestConfig } from '../../../src/core/generators/quality-config';
import { describe, it, expect } from 'vitest';

// Helper to create a partial config
function createConfig(overrides: Partial<ForgeConfig['project']> = {}, quality: Partial<ForgeConfig['quality']> = {}): ForgeConfig {
    return {
        schemaVersion: '1.0.0',
        project: {
            name: 'test',
            type: 'ts-backend',
            language: 'typescript',
            docker: true,
            git: true,
            ...overrides
        },
        quality: {
            lint: 'strict',
            typecheck: 'strict',
            tests: { requireNegativeCases: true },
            ...quality
        },
        ai: {
            generateAgentsMd: true,
            optimizeForAgents: true
        }
    };
}

describe('Quality Config Generator', () => {
    describe('generateEslintConfig', () => {
        it('generates correct config for backend (strict)', () => {
            const config = createConfig({ type: 'ts-backend' }, { lint: 'strict' });
            const eslint = generateEslintConfig(config);

            expect(eslint.env.browser).toBe(false);
            expect(eslint.rules['@typescript-eslint/no-explicit-any']).toBe('error');
            expect(eslint.extends).not.toContain('plugin:react-hooks/recommended');
        });

        it('generates correct config for react (loose)', () => {
            const config = createConfig({ type: 'react-vite' }, { lint: 'standard' });
            const eslint = generateEslintConfig(config);

            expect(eslint.env.browser).toBe(true);
            expect(eslint.rules['@typescript-eslint/no-explicit-any']).toBe('warn');
            expect(eslint.extends).toContain('plugin:react-hooks/recommended');
        });
    });

    describe('generateTsConfig', () => {
        it('generates correct config for backend', () => {
            const config = createConfig({ type: 'ts-backend' });
            const ts = generateTsConfig(config);

            expect(ts.compilerOptions.lib).toEqual(['ES2020']);
            expect(ts.include).toContain('tests');
        });

        it('generates correct config for react', () => {
            const config = createConfig({ type: 'react-vite' });
            const ts = generateTsConfig(config);

            expect(ts.compilerOptions.lib).toContain('DOM');
            expect(ts.include).not.toContain('tests'); // React usually keeps tests elsewhere or config handles 'src'
            expect(ts.include).toEqual(['src']);
            expect(ts.references).toHaveLength(1);
        });

        it('configures strictness based on quality config', () => {
            const strict = generateTsConfig(createConfig({}, { typecheck: 'strict' }));
            expect(strict.compilerOptions.noUnusedLocals).toBe(true);

            const standard = generateTsConfig(createConfig({}, { typecheck: 'standard' }));
            expect(standard.compilerOptions.noUnusedLocals).toBe(false);
        });
    });

    describe('generateVitestConfig', () => {
        it('generates correct config for backend', () => {
            const config = createConfig({ type: 'ts-backend' });
            const vitest = generateVitestConfig(config);

            expect(vitest.environment).toBe('node');
            expect(vitest.setupFiles).toHaveLength(0);
        });

        it('generates correct config for react', () => {
            const config = createConfig({ type: 'react-vite' });
            const vitest = generateVitestConfig(config);

            expect(vitest.environment).toBe('jsdom');
            expect(vitest.setupFiles).toContain('./tests/setupTests.ts');
        });
    });
});
