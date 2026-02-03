import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

export class TemplateResolver {
    private readonly rootDir: string;
    private readonly templatesDir: string;

    constructor() {
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);

        // We are usually in dist/core or src/core.
        // Templates are in packages/cli/templates, which is valid for both if copied correctly.
        // In dev: src/core -> ../../templates
        // In prod: dist/core -> ../../templates
        this.rootDir = path.resolve(__dirname, '..', '..');
        this.templatesDir = path.join(this.rootDir, 'templates');
    }

    public getTemplatePath(templateName: string): string {
        const templatePath = path.join(this.templatesDir, templateName);

        if (!fs.existsSync(templatePath)) {
            throw new Error(`Template not found: ${templateName} (searched at: ${templatePath})`);
        }

        return templatePath;
    }

    public getCommonTemplatePath(): string {
        return this.getTemplatePath('common');
    }
}
