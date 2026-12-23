import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import type { Multer } from "multer";

export const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
export const PORT = process.env.PORT ?? 3000;
export const JWT_SECRET = process.env.JWT_SECRET!;
export type SaveUploadedFileParams = {
  folder: string;
  file: Express.Multer.File;
};

export type SaveUploadedFileResponse = {
  fileName: string;
  fileId: string;
  fileUrl: string;
  fileType: string;
};

/**
 * Multer buffer ला disk वर save करतो आणि public URL परत देतो.
 * folder example: "uploadedFiles/driver/<driverId>"
 */
export const saveUploadedFile = async ({
  folder,
  file,
}: SaveUploadedFileParams): Promise<SaveUploadedFileResponse> => {
  try {
    if (!file) {
      throw new Error("File is required");
    }

    // 1. file info
    const ext = path.extname(file.originalname);
    const fileName = file.originalname;
    const fileType = ext;
    const fileId = `${uuidv4()}${ext}`;

    // 2. absolute folder path
    const baseDir = process.cwd();
    const absoluteFolder = path.join(baseDir, folder);

    await fs.promises.mkdir(absoluteFolder, { recursive: true });

    const filePath = path.join(absoluteFolder, fileId);

    // 3. public URL
    const publicPath = `/uploadedFiles/${folder.replace(
      "uploadedFiles/",
      "",
    )}/${fileId}`;
    const fileUrl = `${BASE_URL}${publicPath}`;

    // 4. disk वर लिहा
    await fs.promises.writeFile(filePath, file.buffer);

    console.log("Saved File", { fileName, fileType, fileId, fileUrl });

    return { fileName, fileType, fileId, fileUrl };
  } catch (error) {
    console.error("Error in saveUploadedFile:", error);
    throw new Error("Failed to save uploaded file");
  }
};
