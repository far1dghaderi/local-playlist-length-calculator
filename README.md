# Local Playlist Length Calculator

A Node.js TypeScript application that calculates the total duration of all video files in a given directory. Perfect for calculating the total length of your video playlists or media collections.

For calculating the watched items, add anything you watched to a folder named **watched** in the given directory.

## Features

- 🎬 **Multi-format support**: MP4, AVI, MKV, MOV, WMV, FLV, WebM, and many more
- 📁 **Recursive scanning**: Scan subdirectories automatically
- ⚡ **Fast processing**: Uses system FFmpeg for efficient video metadata extraction
- 📊 **Detailed reporting**: Shows individual file details and summary statistics
- 🎯 **Flexible options**: Customize file extensions, scanning behavior, and output verbosity
- 🧪 **TypeScript**: Full type safety and modern JavaScript features

## Prerequisites

- **Node.js** (v16 or higher)
- **FFmpeg** installed on your system (required for video metadata extraction)

### Installing FFmpeg

#### Ubuntu/Debian:
```bash
sudo apt update
sudo apt install ffmpeg
```

#### macOS (with Homebrew):
```bash
brew install ffmpeg
```

#### Windows:
Download from [FFmpeg official website](https://ffmpeg.org/download.html) or use Chocolatey:
```bash
choco install ffmpeg
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/far1dghaderi/local-playlist-length-calculator.git
cd local-playlist-length-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

## Usage

### Basic Usage

Calculate total video duration in a directory:
```bash
npm start /path/to/your/videos
```

### Advanced Usage

```bash
# Scan with custom extensions
npm start /path/to/videos --extensions mp4,avi,mkv

# Disable recursive scanning
npm start /path/to/videos --no-recursive


# Combine options
npm start /path/to/videos --extensions mp4,mkv --no-recursive
```

### Using the Built Binary

After building, you can also run the compiled JavaScript directly:
```bash
node dist/index.js /path/to/your/videos
```

## Command Line Options

| Option | Description | Default |
|--------|-------------|---------|
| `-r, --recursive` | Scan subdirectories recursively | `true` |
| `--no-recursive` | Disable recursive scanning | - |
| `-e, --extensions` | Comma-separated list of video extensions | `mp4,avi,mkv,mov,wmv,flv,webm,m4v,3gp,ogv,ts,mts,m2ts,vob,asf,rm,rmvb` |

## Supported Video Formats

The application supports a wide range of video formats:

- **Common formats**: MP4, AVI, MKV, MOV, WMV, FLV, WebM
- **Mobile formats**: M4V, 3GP
- **Web formats**: OGV
- **Broadcast formats**: TS, MTS, M2TS
- **Legacy formats**: VOB, ASF, RM, RMVB

## Development

### Scripts

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode
npm run dev

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

## Example Output

```
✅ FFmpeg is available


🔍 Scanning directory: /directory
📁 Recursive: Yes
🎬 Supported formats: .mp4, .avi, .mkv, .mov, .wmv, .flv, .webm, .m4v, .3gp, .ogv, .ts, .mts, .m2ts, .vob, .asf, .rm, .rmvb

📊 RESULTS:
==================================================
📄 Total files found: 19
✅ Total watched files: 6
⏱ Total duration: 1h 55m 26s
⏱ Total watched duration: 28m 49s(25%)
                                                                                                     
⚡ Processing time: 3.78s
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and add tests
4. Run tests: `npm test`
5. Commit your changes: `git commit -am 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Troubleshooting

### Common Issues

1. **FFmpeg not found**: The application will automatically check for FFmpeg and provide installation instructions if not found
2. **Permission denied**: Ensure you have read permissions for the target directory
3. **No videos found**: Check that the directory contains supported video files
4. **Processing errors**: Some video files may be corrupted or use unsupported codecs

### Getting Help

If you encounter issues:
1. Check that FFmpeg is properly installed: `ffmpeg -version`
2. Verify the directory path is correct
3. Open an issue on GitHub with detailed error messages 