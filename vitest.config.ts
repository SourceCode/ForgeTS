import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        exclude: [
            '**/node_modules/**',
            '**/dist/**',
            '**/templates/**',
            '**/test-*-app/**',
            '**/test-*-docker/**',
        ],
        reporters: ['default', 'json'],
        outputFile: {
            json: 'test-results.json'
        },
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            exclude: [
                '**/dist/**',
                '**/node_modules/**',
                '**/test/**',
                '**/tests/**',
                '**/*.config.*',
                '**/*.d.ts',
                '**/templates/**',
                '**/test-*-app/**',
                '**/test-*-docker/**',
            ]
        }
    }
});
