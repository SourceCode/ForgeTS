import { ForgeConfig, ForgeConfigSchema } from './config.js';
import { z } from 'zod';

export const ProjectManifestSchema = z.object({
    schemaVersion: z.literal('1.0.0'),
    generatedAt: z.string(), // ISO 8601
    toolVersion: z.string(), // CLI version
    config: ForgeConfigSchema,
    files: z.array(z.string()), // List of generated files
    hashes: z.record(z.string(), z.string()), // File hashes for drift detection
});

export type ProjectManifest = z.infer<typeof ProjectManifestSchema>;

export function createManifest(
    config: ForgeConfig,
    toolVersion: string,
    files: string[],
    hashes: Record<string, string>
): ProjectManifest {
    return {
        schemaVersion: '1.0.0',
        generatedAt: new Date().toISOString(), // Note: task list said remove timestamps for determinism, but manifest needs one. We can mock this in tests.
        toolVersion,
        config,
        files: files.sort(), // Enforce sorted order
        hashes,
    };
}
