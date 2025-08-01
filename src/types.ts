export interface VideoInfo {
  filename: string;
  duration: number;
  format: string;
  size: number;
  path: string;
}

export interface DirectoryStats {
  totalDuration: number;
  totalFiles: number;
  watchedFiles: number;
  totalWatchedDuration: number;
  supportedFiles: number;
  unsupportedFiles: string[];
  videos: VideoInfo[];
}

export interface VideoProcessorOptions {
  recursive?: boolean;
  extensions?: string[];
}
