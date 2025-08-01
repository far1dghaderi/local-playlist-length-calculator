import { spawn } from 'child_process';
import { VideoInfo } from './types';

export class FFmpegUtils {
  public static async checkFFmpeg(): Promise<boolean> {
    return new Promise((resolve) => {
      const ffmpeg = spawn('ffmpeg', ['-version']);

      ffmpeg.on('error', () => {
        resolve(false);
      });

      ffmpeg.on('close', (code) => {
        resolve(code === 0);
      });
    });
  }

  public static async getVideoInfo(
    filePath: string
  ): Promise<VideoInfo | null> {
    return new Promise((resolve, reject) => {
      const ffprobe = spawn('ffprobe', [
        '-v',
        'quiet',
        '-print_format',
        'json',
        '-show_format',
        '-show_streams',
        filePath,
      ]);

      let stdout = '';
      let stderr = '';

      ffprobe.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      ffprobe.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      ffprobe.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`FFprobe failed with code ${code}: ${stderr}`));
          return;
        }

        try {
          const metadata = JSON.parse(stdout);
          const format = metadata.format;
          const videoStream = metadata.streams?.find(
            (stream: any) => stream.codec_type === 'video'
          );

          if (!format || !videoStream) {
            resolve(null);
            return;
          }

          const videoInfo: VideoInfo = {
            filename: filePath.split('/').pop() || filePath,
            duration: parseFloat(format.duration || '0'),
            format: format.format_name || 'unknown',
            size: parseInt(format.size || '0'),
            path: filePath,
          };

          resolve(videoInfo);
        } catch (error) {
          reject(new Error(`Failed to parse FFprobe output: ${error}`));
        }
      });

      ffprobe.on('error', (error) => {
        reject(new Error(`FFprobe error: ${error.message}`));
      });
    });
  }

  public static async getSupportedFormats(): Promise<string[]> {
    return new Promise((resolve, reject) => {
      const ffmpeg = spawn('ffmpeg', ['-formats']);

      let stdout = '';
      let stderr = '';

      ffmpeg.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      ffmpeg.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      ffmpeg.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`FFmpeg failed with code ${code}: ${stderr}`));
          return;
        }

        const lines = stdout.split('\n');
        const videoFormats: string[] = [];

        for (const line of lines) {
          if (line.includes('D') && line.includes('E')) {
            const parts = line.trim().split(/\s+/);
            if (parts.length >= 2) {
              const format = parts[1];
              if (this.isVideoFormat(format)) {
                videoFormats.push(format);
              }
            }
          }
        }

        resolve(videoFormats);
      });

      ffmpeg.on('error', (error) => {
        reject(new Error(`FFmpeg error: ${error.message}`));
      });
    });
  }

  private static isVideoFormat(format: string): boolean {
    const videoFormats = [
      'mp4',
      'avi',
      'mkv',
      'mov',
      'wmv',
      'flv',
      'webm',
      'm4v',
      '3gp',
      'ogv',
      'ts',
      'mts',
      'm2ts',
      'vob',
      'asf',
      'rm',
      'rmvb',
      'divx',
      'xvid',
      'h264',
      'h265',
      'hevc',
      'vp8',
      'vp9',
      'theora',
    ];

    return videoFormats.some((vf) => format.toLowerCase().includes(vf));
  }
}
