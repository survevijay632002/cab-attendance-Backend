import fs from "fs";
import path from "path";

export const deleteFileFromServer = async (
  fileId: string,
  folderPath: string,
): Promise<void> => {
  try {
    const baseDir = process.cwd();
    const absoluteFolder = path.join(baseDir, folderPath);
    const filePath = path.join(absoluteFolder, fileId);

    console.log("Looking for file:", filePath);

    if (!fs.existsSync(filePath)) {
      console.error(`File not found: ${filePath}`);
      return;
    }

    await fs.promises.unlink(filePath);
    console.log(`File deleted: ${filePath}`);

    try {
      const dirPath = path.dirname(filePath);
      const files = await fs.promises.readdir(dirPath);
      if (files.length === 0) {
        await fs.promises.rmdir(dirPath);
        console.log(`Empty directory removed: ${dirPath}`);
      }
    } catch (cleanupError) {
      console.error("Directory cleanup skipped:", cleanupError);
    }
  } catch (error) {
    console.error("Error deleting file:", error);
    throw error;
  }
};
