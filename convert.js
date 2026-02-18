import ffmpeg from 'fluent-ffmpeg';

export function convertDavToMp4(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .output(outputPath)
      .on('progress', (progress) => {
        if (progress.percent) {
          process.stdout.write(`\rTiến trình: ${progress.percent.toFixed(2)}%   `);
        }
      })
      .on('end', () => {
        process.stdout.write('\rChuyển đổi thành công!           \n');
        resolve();
      })
      .on('error', (err) => {
        process.stdout.write('\rLỗi chuyển đổi!\n');
        console.error('Lỗi:', err);
        reject(err);
      })
      .run();
  });
}