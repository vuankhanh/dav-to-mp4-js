import { convertDavToMp4 } from "./convert.js";
import { findDavFiles } from "./find-dav-file.js";
import { getParentDir, getFileName, getFileNameWithoutExt, getRelativeDir } from './helper/path.helper.js';
import { ensureDirExists } from './helper/file.helper.js';
// Ví dụ sử dụng:
const inputRootDir = 'C:\\Users\\Khanhva\\Desktop\\Camera memory card';
const outputRootDir = 'C:\\Users\\Khanhva\\Desktop\\Camera-converted';
(async ()=>{
  const davFiles = await findDavFiles(inputRootDir);
  for (const [index, davFile] of davFiles.entries()) {
    const parentDir = getParentDir(davFile);
    const relativeDir = getRelativeDir(davFile, inputRootDir);
    const fileNameWithoutExt = getFileNameWithoutExt(davFile);
    const outputDir = `${outputRootDir}\\${relativeDir}`;
    const outputPath = `${outputDir}\\${fileNameWithoutExt}.mp4`;
    console.log(relativeDir);
    
    try {
      await ensureDirExists(outputDir);
      await convertDavToMp4(davFile, outputPath);
      process.stdout.write(`\rĐã chuyển đổi ${index + 1}/${davFiles.length} file`);
    } catch (err) {
      console.error(`Lỗi khi chuyển đổi file ${davFile}:`, err);
    }
  }
})();
