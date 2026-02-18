import path from 'path';

/**
 * Lấy ra thư mục cha từ đường dẫn file
 * @param {string} filePath
 * @returns {string}
 */
export function getParentDir(filePath) {
  return path.dirname(filePath);
}

/**
 * Lấy ra tên file từ đường dẫn file
 * @param {string} filePath
 * @returns {string}
 */
export function getFileName(filePath) {
  return path.basename(filePath);
}

/**
 * Lấy ra tên file không có extension
 * @param {string} filePath
 * @returns {string}
 */
export function getFileNameWithoutExt(filePath) {
  return path.parse(filePath).name;
}

/**
 * Lấy ra extension của file (bao gồm dấu chấm, ví dụ: .dav)
 * @param {string} filePath
 * @returns {string}
 */
export function getFileExt(filePath) {
  return path.extname(filePath);
}

// Lấy đường dẫn tương đổi loại bỏ đường dẫn cha
export function getRelativePath(filePath, baseDir) {
  return path.relative(baseDir, filePath);
}

//Lấy ra đường dẫn tương đổi và không có file name và file extension
export function getRelativeDir(filePath, baseDir) {
  const relativePath = path.relative(baseDir, filePath);
  return path.dirname(relativePath);
}