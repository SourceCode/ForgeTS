import chalk from 'chalk';
import { execa } from 'execa';
import ora from 'ora';

export class GitService {
    async init(cwd: string) {
        const spinner = ora('Initializing Git repository...').start();
        try {
            await execa('git', ['init'], { cwd });
            spinner.succeed(chalk.green('Git repository initialized.'));
        } catch {
            spinner.warn(chalk.yellow('Failed to initialize git repository. Is git installed?'));
        }
    }

    async addAll(cwd: string) {
        try {
            await execa('git', ['add', '.'], { cwd });
        } catch {
            // Ignore (maybe git isn't ready or empty dir)
        }
    }

    async commit(cwd: string, message: string) {
        const spinner = ora('Creating initial commit...').start();
        try {
            await execa('git', ['commit', '-m', message], { cwd });
            spinner.succeed(chalk.green('Initial commit created.'));
        } catch {
            spinner.warn(chalk.yellow('Failed to create initial commit.'));
        }
    }

    async isGitInstalled(): Promise<boolean> {
        try {
            await execa('git', ['--version']);
            return true;
        } catch {
            return false;
        }
    }
}
