import { loadConfig } from '../../src/core/config';
import fs from 'fs-extra';
import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest';

vi.mock('fs-extra');
vi.mock('js-yaml', () => ({
    default: {
        load: vi.fn((content) => JSON.parse(content)), // Mock yaml load to just parse JSON for simplicity or specific mock
    }
}));

describe('loadConfig', () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it('returns null if no config path provided', async () => {
        const config = await loadConfig();
        expect(config).toBeNull();
    });

    it('throws if config file does not exist', async () => {
        vi.mocked(fs.existsSync).mockReturnValue(false);
        // We need to use a real-looking path or spy on path.resolve
        // path.resolve will just join process.cwd and the arg.
        await expect(loadConfig('non-existent.json')).rejects.toThrow('Config file not found');
    });

    it('throws for unsupported file extensions', async () => {
        vi.mocked(fs.existsSync).mockReturnValue(true);
        (fs.readFile as unknown as Mock).mockResolvedValue('{}');
        await expect(loadConfig('config.txt')).rejects.toThrow('Unsupported config file format');
    });

    it('parses JSON config correctly', async () => {
        vi.mocked(fs.existsSync).mockReturnValue(true);
        const validConfig = {
            project: {
                name: 'test-project',
                type: 'react-vite',
                language: 'typescript'
            }
        };
        (fs.readFile as unknown as Mock).mockResolvedValue(JSON.stringify(validConfig));

        const config = await loadConfig('forge.config.json');
        expect(config).toBeDefined();
        expect(config?.project.name).toBe('test-project');
        expect(config?.project.docker).toBe(true); // Default
    });

    it('parses YAML config correctly', async () => {
        vi.mocked(fs.existsSync).mockReturnValue(true);
        const validConfig = {
            project: {
                name: 'test-node',
                type: 'ts-backend',
                language: 'typescript',
                git: false
            }
        };
        // Since we mocked js-yaml to use JSON.parse, we pass JSON string.
        (fs.readFile as unknown as Mock).mockResolvedValue(JSON.stringify(validConfig));

        const config = await loadConfig('forge.config.yaml');
        expect(config).toBeDefined();
        expect(config?.project.name).toBe('test-node');
        expect(config?.project.git).toBe(false);
    });

    it('validates config against schema', async () => {
        vi.mocked(fs.existsSync).mockReturnValue(true);
        const invalidConfig = {
            project: {
                // missing name
                type: 'react-vite'
            }
        };
        (fs.readFile as unknown as Mock).mockResolvedValue(JSON.stringify(invalidConfig));

        await expect(loadConfig('forge.config.json')).rejects.toThrow();
    });
});
