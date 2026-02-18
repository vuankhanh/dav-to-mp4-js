import { readdir, stat } from 'fs/promises';
import path from 'path';

/**
 * Đệ quy tìm tất cả file .dav trong thư mục cha và các thư mục con
 * @param {string} dir Đường dẫn thư mục cha
 * @returns {Promise<string[]>} Danh sách đường dẫn file .dav
 */
export async function findDavFiles(dir) {
  let results = [];
  const list = await readdir(dir, { withFileTypes: true });
  for (const entry of list) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const subResults = await findDavFiles(fullPath);
      results = results.concat(subResults);
    } else if (entry.isFile() && fullPath.toLowerCase().endsWith('.dav')) {
      results.push(fullPath);
    }
  }
  return results;
}