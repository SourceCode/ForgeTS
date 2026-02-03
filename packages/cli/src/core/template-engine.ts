import { ForgeConfig } from './config.js';
import { generateEslintConfig, generateTsConfig, generateVitestConfig } from './generators/quality-config.js';
import { createManifest } from './manifest.js';
import { TemplateResolver } from './template-resolver.js';
import chalk from 'chalk';
import crypto from 'crypto';
import ejs from 'ejs';
import fs from 'fs-extra';
import { glob } from 'glob';
import { createRequire } from 'module';
import ora from 'ora';
import path from 'path';
const require = createRequire(import.meta.url);
const packageJson = require('../../package.json');

export class TemplateEngine {
    private resolver: TemplateResolver;

    constructor(private readonly config: ForgeConfig) {
        this.resolver = new TemplateResolver();
    }

    async render(targetDir: string) {
        const spinner = ora(`Rendering project template for ${this.config.project.type}...`).start();
        const generatedFiles: string[] = [];
        const fileHashes: Record<string, string> = {};

        try {
            await fs.ensureDir(targetDir);

            // 1. Resolve Template Paths
            const templatePath = this.resolver.getTemplatePath(this.config.project.type);
            const commonPath = this.resolver.getCommonTemplatePath();

            // 2. Render Common Files
            await this.renderDirectory(commonPath, targetDir, generatedFiles, fileHashes);

            // 3. Render Specific Template Files (Overwrites common if exists)
            await this.renderDirectory(templatePath, targetDir, generatedFiles, fileHashes);

            // 4. Generate Project Manifest
            const manifest = createManifest(
                this.config,
                packageJson.version,
                generatedFiles,
                fileHashes
            );

            await fs.writeJSON(path.join(targetDir, 'project.manifest.json'), manifest, { spaces: 2 });

            spinner.succeed(chalk.green('Project scaffolded successfully!'));
        } catch (error) {
            if (error instanceof Error) {
                spinner.fail(chalk.red(`Scaffolding failed: ${error.message}`));
            } else {
                spinner.fail(chalk.red(`Scaffolding failed: ${String(error)}`));
            }
            throw error;
        }
    }

    private async renderDirectory(
        sourceDir: string,
        targetDir: string,
        generatedFiles: string[],
        fileHashes: Record<string, string>
    ) {
        // Find all files recursively
        // glob returns slashes, which works fine on most systems.
        // Deterministic: Sort the files list
        const files = (await glob('**/*', { cwd: sourceDir, dot: true, nodir: true })).sort();

        for (const file of files) {
            // Skip Docker files if not enabled
            if (!this.config.project.docker && (file.includes('Dockerfile') || file.includes('docker-compose'))) {
                continue;
            }

            const sourceFile = path.join(sourceDir, file);

            // Allow renaming logic via .ejs extension
            // e.g., package.json.ejs -> package.json
            // e.g., gitignore -> .gitignore (some npm publish issues prevent publishing .gitignore)
            let targetFilename = file;
            if (file.endsWith('.ejs')) {
                targetFilename = file.slice(0, -4);
            }
            // Add other logical renames here if necessary (e.g. __gitignore -> .gitignore)

            const targetFile = path.join(targetDir, targetFilename);
            const relativePath = path.relative(targetDir, targetFile);

            await fs.ensureDir(path.dirname(targetFile));

            let content: string | Buffer;
            if (file.endsWith('.ejs')) {
                content = await this.renderFile(sourceFile);
                await fs.writeFile(targetFile, content);
            } else {
                content = await fs.readFile(sourceFile);
                await fs.writeFile(targetFile, content);
            }

            // Track file and hash
            generatedFiles.push(relativePath);
            fileHashes[relativePath] = crypto.createHash('sha256').update(content).digest('hex');
        }
    }

    private async renderFile(source: string): Promise<string> {
        const template = await fs.readFile(source, 'utf8');
        return ejs.render(template, {
            config: this.config,
            project: this.config.project,
            quality: this.config.quality,
            ai: this.config.ai,
            // Generators
            generateEslintConfig,
            generateTsConfig,
            generateVitestConfig
        });
    }
}
