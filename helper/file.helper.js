import { mkdir } from 'fs/promises';

/**
 * Đảm bảo thư mục đã tồn tại, nếu chưa sẽ tự tạo (đệ quy)
 * @param {string} dirPath
 * @returns {Promise<void>}
 */
export async function ensureDirExists(dirPath) {
  await mkdir(dirPath, { recursive: true });
}