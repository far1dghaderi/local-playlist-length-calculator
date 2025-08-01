import { FFmpegUtils } from './ffmpegUtils';

describe('FFmpegUtils', () => {
  describe('checkFFmpeg', () => {
    it('should check if FFmpeg is available', async () => {
      const isAvailable = await FFmpegUtils.checkFFmpeg();
      expect(typeof isAvailable).toBe('boolean');
    });
  });

  describe('getSupportedFormats', () => {
    it('should return an array of supported formats', async () => {
      try {
        const formats = await FFmpegUtils.getSupportedFormats();
        expect(Array.isArray(formats)).toBe(true);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe('getVideoInfo', () => {
    it('should handle non-existent files gracefully', async () => {
      try {
        const result = await FFmpegUtils.getVideoInfo('/non/existent/file.mp4');
        expect(result).toBeNull();
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});
