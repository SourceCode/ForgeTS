import { TemplateResolver } from '../../src/core/template-resolver';
import fs from 'fs-extra';
import path from 'path';
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('fs-extra');

describe('TemplateResolver', () => {
    let resolver: TemplateResolver;

    beforeEach(() => {
        vi.resetAllMocks();
        resolver = new TemplateResolver();
    });

    describe('getTemplatePath', () => {
        it('returns path if template exists', () => {
            vi.mocked(fs.existsSync).mockReturnValue(true);
            const tmplPath = resolver.getTemplatePath('react-vite');
            expect(tmplPath).toContain(path.join('templates', 'react-vite'));
        });

        it('throws if template does not exist', () => {
            vi.mocked(fs.existsSync).mockReturnValue(false);
            expect(() => resolver.getTemplatePath('unknown')).toThrow('Template not found');
        });
    });

    describe('getCommonTemplatePath', () => {
        it('returns path to common template', () => {
            vi.mocked(fs.existsSync).mockReturnValue(true);
            const tmplPath = resolver.getCommonTemplatePath();
            expect(tmplPath).toContain(path.join('templates', 'common'));
        });
    });
});
