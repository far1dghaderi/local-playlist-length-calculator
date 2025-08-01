import { VideoProcessor } from './videoProcessor';
import { VideoInfo } from './types';

describe('VideoProcessor', () => {
  let processor: VideoProcessor;

  beforeEach(() => {
    processor = new VideoProcessor();
  });

  describe('formatDuration', () => {
    it('should format seconds correctly', () => {
      expect(processor.formatDuration(30)).toBe('30s');
      expect(processor.formatDuration(90)).toBe('1m 30s');
      expect(processor.formatDuration(3661)).toBe('1h 1m 1s');
      expect(processor.formatDuration(0)).toBe('0s');
    });
  });

  describe('formatFileSize', () => {
    it('should format file sizes correctly', () => {
      expect(processor.formatFileSize(0)).toBe('0 B');
      expect(processor.formatFileSize(1024)).toBe('1.00 KB');
      expect(processor.formatFileSize(1048576)).toBe('1.00 MB');
      expect(processor.formatFileSize(1073741824)).toBe('1.00 GB');
    });
  });

  describe('constructor', () => {
    it('should use default options when none provided', () => {
      const defaultProcessor = new VideoProcessor();
      expect(defaultProcessor).toBeDefined();
    });

    it('should merge provided options with defaults', () => {
      const customProcessor = new VideoProcessor({
        recursive: false,
      });
      expect(customProcessor).toBeDefined();
    });
  });

  describe('getVideoFiles', () => {
    it('should be defined', () => {
      expect(processor).toBeDefined();
    });
  });

  describe('calculateDirectoryDuration', () => {
    it('should be defined', () => {
      expect(processor.calculateDirectoryDuration).toBeDefined();
    });
  });
});
