import * as fs from 'fs';
import * as path from 'path';
import { VideoInfo, DirectoryStats, VideoProcessorOptions } from './types';
import { FFmpegUtils } from './ffmpegUtils';

export class VideoProcessor {
  private readonly defaultExtensions = [
    '.mp4',
    '.avi',
    '.mkv',
    '.mov',
    '.wmv',
    '.flv',
    '.webm',
    '.m4v',
    '.3gp',
    '.ogv',
    '.ts',
    '.mts',
    '.m2ts',
    '.vob',
    '.asf',
    '.rm',
    '.rmvb',
  ];

  constructor(private options: VideoProcessorOptions = {}) {
    this.options = {
      recursive: true,
      extensions: this.defaultExtensions,
      ...options,
    };
  }

  public async calculateDirectoryDuration(
    dirPath: string
  ): Promise<DirectoryStats> {
    const stats: DirectoryStats = {
      totalDuration: 0,
      totalFiles: 0,
      watchedFiles: 0,
      totalWatchedDuration: 0,
      supportedFiles: 0,
      unsupportedFiles: [],
      videos: [],
    };

    try {
      const files = await this.getVideoFiles(dirPath);
      stats.totalFiles = files.length;

      for (const file of files) {
        try {
          const videoInfo = await this.getVideoInfo(file);
          if (videoInfo) {
            stats.videos.push(videoInfo);
            stats.totalDuration += videoInfo.duration;
            stats.supportedFiles++;
            if (file.toLowerCase().includes('watched')) {
              stats.watchedFiles++;
              stats.totalWatchedDuration += videoInfo.duration;
            }
          }
        } catch (error) {
          stats.unsupportedFiles.push(file);
        }
      }
    } catch (error) {
      throw new Error(`Failed to process directory ${dirPath}: ${error}`);
    }

    return stats;
  }

  public async getVideoInfo(filePath: string): Promise<VideoInfo | null> {
    try {
      return await FFmpegUtils.getVideoInfo(filePath);
    } catch (error) {
      throw error;
    }
  }

  private async getVideoFiles(dirPath: string): Promise<string[]> {
    const files: string[] = [];

    const processDirectory = async (currentPath: string): Promise<void> => {
      const items = await fs.promises.readdir(currentPath);

      for (const item of items) {
        const fullPath = path.join(currentPath, item);
        const stat = await fs.promises.stat(fullPath);

        if (stat.isDirectory() && this.options.recursive) {
          await processDirectory(fullPath);
        } else if (stat.isFile()) {
          const ext = path.extname(item).toLowerCase();
          if (this.options.extensions?.includes(ext)) {
            files.push(fullPath);
          }
        }
      }
    };

    await processDirectory(dirPath);
    return files;
  }

  public formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  }

  public formatFileSize(bytes: number): string {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 B';

    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
  }
}
