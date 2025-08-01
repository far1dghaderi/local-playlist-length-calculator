#!/usr/bin/env node

import { Command } from 'commander';
import * as path from 'path';
import chalk from 'chalk';
import { VideoProcessor } from './videoProcessor';
import { FFmpegUtils } from './ffmpegUtils';

const program = new Command();

program
  .name('video-length-calculator')
  .description('Calculate total video length in a directory')
  .version('1.0.0');

program
  .argument('<directory>', 'Directory path to scan for videos')
  .option('-r, --recursive', 'Scan subdirectories recursively', true)
  .option(
    '-e, --extensions <extensions>',
    'Comma-separated list of video extensions',
    'mp4,avi,mkv,mov,wmv,flv,webm,m4v,3gp,ogv,ts,mts,m2ts,vob,asf,rm,rmvb'
  )
  .option('--no-recursive', 'Disable recursive scanning')
  .action(async (directory: string, options: any) => {
    try {
      console.log('\n🔍 Checking FFmpeg availability...');
      const ffmpegAvailable = await FFmpegUtils.checkFFmpeg();

      if (!ffmpegAvailable) {
        console.log(
          chalk.red('\n❌ FFmpeg is not installed or not available in PATH')
        );
        console.log(
          chalk.yellow(`Please install FFmpeg:\n
         - Ubuntu/Debian: sudo apt install ffmpeg
         - macOS: brew install ffmpeg
         - Windows: Download from https://ffmpeg.org/download.html`)
        );
        process.exit(1);
      }
      console.clear();
      console.log(chalk.green('✅ FFmpeg is available\n'));

      const dirPath = path.resolve(directory);

      const extensions = options.extensions
        .split(',')
        .map((ext: string) => (ext.startsWith('.') ? ext : `.${ext}`));

      const processor = new VideoProcessor({
        recursive: options.recursive,
        extensions,
      });

      console.log(
        `\n🔍 ${chalk.cyanBright('Scanning directory:')} ${chalk.yellowBright(dirPath)}`
      );
      console.log(
        `📁 ${chalk.cyanBright('Recursive:')} ${options.recursive ? chalk.greenBright('Yes') : chalk.redBright('No')}`
      );
      console.log(
        `🎬 ${chalk.cyanBright('Supported formats:')} ${chalk.yellowBright(extensions.join(', '))}`
      );
      let dots = '';
      const loadingInterval = setInterval(() => {
        process.stdout.clearLine(0);
        process.stdout.cursorTo(0);
        dots = dots.length < 3 ? dots + '.' : '';
        process.stdout.write(chalk.greenBright(`⏳ Processing videos${dots}`));
      }, 500);

      const startTime = Date.now();
      const stats = await processor.calculateDirectoryDuration(dirPath);
      const endTime = Date.now();
      clearInterval(loadingInterval);
      process.stdout.clearLine(0);
      process.stdout.cursorTo(0);
      const watchedPercentage = Math.round(
        (stats.totalWatchedDuration / stats.totalDuration) * 100
      );
      console.log(chalk.cyanBright('\n📊 RESULTS:'));
      console.log(chalk.cyanBright('='.repeat(50)));
      console.log(
        `${chalk.cyanBright('📄 Total files found:')} ${chalk.greenBright(stats.supportedFiles)}`
      );
      console.log(
        `${chalk.cyanBright('✅ Total watched files:')} ${chalk.greenBright(stats.watchedFiles)}`
      );
      console.log(
        `${chalk.cyanBright('⏱️  Total duration:')} ${chalk.greenBright(processor.formatDuration(stats.totalDuration))}`
      );
      console.log(
        `${chalk.cyanBright('⏱️  Total watched duration:')} ${chalk.greenBright(processor.formatDuration(stats.totalWatchedDuration) + `(${watchedPercentage + '%'})`)}`
      );
      console.log(
        '   ' +
          chalk.bgBlack(
            `${chalk.bgGreen(' '.repeat(watchedPercentage))}${chalk.bgGray(' ').repeat(100 - watchedPercentage)}`
          )
      );
      console.log(
        `⚡ ${chalk.cyanBright('Processing time:')} ${chalk.greenBright(((endTime - startTime) / 1000).toFixed(2) + 's')}\n\n`
      );
    } catch (error) {
      console.error(
        '\n❌ Error:',
        error instanceof Error ? error.message : error
      );
      process.exit(1);
    }
  });

program.parse();
