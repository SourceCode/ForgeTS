import { GitService } from '../../src/core/git';
import { execa } from 'execa';
import ora, { type Ora } from 'ora';
import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest';

vi.mock('execa');
vi.mock('ora');
vi.mock('chalk', () => ({
    default: {
        green: (msg: string) => msg,
        yellow: (msg: string) => msg,
    }
}));

describe('GitService', () => {
    let gitService: GitService;
    const mockOra = {
        start: vi.fn(),
        succeed: vi.fn(),
        fail: vi.fn(),
        warn: vi.fn(),
        info: vi.fn(),
        stop: vi.fn(),
    };
    mockOra.start.mockReturnValue(mockOra);

    beforeEach(() => {
        vi.resetAllMocks();
        // Reset mock implementations
        mockOra.start.mockReturnValue(mockOra);
        vi.mocked(ora).mockReturnValue(mockOra as unknown as Ora);
        gitService = new GitService();
    });

    describe('init', () => {
        it('initializes git successfully', async () => {
            (execa as unknown as Mock).mockResolvedValue({});
            await gitService.init('/tmp/test');
            expect(execa).toHaveBeenCalledWith('git', ['init'], { cwd: '/tmp/test' });
            expect(mockOra.succeed).toHaveBeenCalledWith('Git repository initialized.');
        });

        it('handles initialization failure', async () => {
            vi.mocked(execa).mockRejectedValue(new Error('fail'));
            await gitService.init('/tmp/test');
            expect(mockOra.warn).toHaveBeenCalledWith('Failed to initialize git repository. Is git installed?');
        });
    });

    describe('addAll', () => {
        it('adds all files successfully', async () => {
            (execa as unknown as Mock).mockResolvedValue({});
            await gitService.addAll('/tmp/test');
            expect(execa).toHaveBeenCalledWith('git', ['add', '.'], { cwd: '/tmp/test' });
        });

        it('ignores failures', async () => {
            vi.mocked(execa).mockRejectedValue(new Error('fail'));
            await expect(gitService.addAll('/tmp/test')).resolves.not.toThrow();
        });
    });

    describe('commit', () => {
        it('creates initial commit', async () => {
            (execa as unknown as Mock).mockResolvedValue({});
            await gitService.commit('/tmp/test', 'Initial commit');
            expect(execa).toHaveBeenCalledWith('git', ['commit', '-m', 'Initial commit'], { cwd: '/tmp/test' });
            expect(mockOra.succeed).toHaveBeenCalledWith('Initial commit created.');
        });

        it('handles commit failure', async () => {
            vi.mocked(execa).mockRejectedValue(new Error('fail'));
            await gitService.commit('/tmp/test', 'Initial commit');
            expect(mockOra.warn).toHaveBeenCalledWith('Failed to create initial commit.');
        });
    });

    describe('isGitInstalled', () => {
        it('returns true when git is installed', async () => {
            (execa as unknown as Mock).mockResolvedValue({});
            const result = await gitService.isGitInstalled();
            expect(result).toBe(true);
        });

        it('returns false when git is not installed', async () => {
            vi.mocked(execa).mockRejectedValue(new Error('not found'));
            const result = await gitService.isGitInstalled();
            expect(result).toBe(false);
        });
    });
});
