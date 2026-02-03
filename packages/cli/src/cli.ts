#!/usr/bin/env node
import { init } from './commands/init.js';
import chalk from 'chalk';
import { Command } from 'commander';

const program = new Command();

program
    .name('forgets')
    .description('ForgeTS - AI-Optimized Project Scaffolding CLI')
    .version('0.0.1');

program.addCommand(init);

program.parseAsync(process.argv).catch((err) => {
    console.error(chalk.red(err));
    process.exit(1);
});
