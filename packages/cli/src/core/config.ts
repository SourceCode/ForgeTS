import fs from 'fs-extra';
import yaml from 'js-yaml';
import path from 'path';
import { z } from 'zod';

// --- Zod Schemas ---

export const ProjectConfigSchema = z.object({
    name: z.string().min(1, "Project name is required"),
    type: z.enum(['react-vite', 'nextjs', 'ts-backend', 'python-backend', 'cpp-app']),
    language: z.enum(['typescript', 'python', 'cpp']),
    docker: z.boolean().default(true),
    git: z.boolean().default(true),
});

export const QualityConfigSchema = z.object({
    lint: z.enum(['strict', 'standard', 'loose']).default('strict'),
    typecheck: z.enum(['strict', 'standard']).default('strict'),
    tests: z.object({
        requireNegativeCases: z.boolean().default(true),
    }).default({ requireNegativeCases: true }),
});

export const AIConfigSchema = z.object({
    generateAgentsMd: z.boolean().default(true),
    optimizeForAgents: z.boolean().default(true),
});

export const ForgeConfigSchema = z.object({
    schemaVersion: z.literal('1.0.0').default('1.0.0'),
    project: ProjectConfigSchema,
    quality: QualityConfigSchema.default({
        lint: 'strict',
        typecheck: 'strict',
        tests: { requireNegativeCases: true }
    }),
    ai: AIConfigSchema.default({
        generateAgentsMd: true,
        optimizeForAgents: true
    }),
}).strict();

export type ForgeConfig = z.infer<typeof ForgeConfigSchema>;

// --- Loader ---

export async function loadConfig(configPath?: string): Promise<ForgeConfig | null> {
    if (!configPath) return null;

    const absolutePath = path.resolve(process.cwd(), configPath);
    if (!fs.existsSync(absolutePath)) {
        throw new Error(`Config file not found at: ${absolutePath}`);
    }

    const content = await fs.readFile(absolutePath, 'utf8');
    let rawConfig: unknown;

    if (absolutePath.endsWith('.json')) {
        rawConfig = JSON.parse(content);
    } else if (absolutePath.endsWith('.yaml') || absolutePath.endsWith('.yml')) {
        rawConfig = yaml.load(content);
    } else {
        throw new Error('Unsupported config file format. Use .json, .yaml, or .yml');
    }

    return ForgeConfigSchema.parse(rawConfig);
}
