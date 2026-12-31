import multer from "multer";
import { fileURLToPath } from "node:url";
import { fileTypeFromBuffer } from "file-type";
import { IMAGE_EXTENSIONS, MAX_AVATAR_BYTES } from "../config/upload.js";
import { AppError } from "../lib/errors.js";

export const uploadDirectory = fileURLToPath(
  new URL("../../uploads/", import.meta.url),
);

export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter(req, file, callback) {
    if (!IMAGE_EXTENSIONS.has(file.mimetype)) {
      return callback(new AppError("Unsupported image type.", 400, "INVALID_AVATAR"));
    }
    callback(null, true);
  },
  limits: {
    fileSize: MAX_AVATAR_BYTES,
    files: 1,
    fields: 2,
    fieldSize: 16 * 1024,
    parts: 3,
  },
});

export async function validateAvatar(req, res, next) {
  if (req.file) {
    let type;
    try {
      type = await fileTypeFromBuffer(req.file.buffer);
    } catch {
      throw new AppError("Invalid image contents.", 400, "INVALID_AVATAR");
    }
    if (!type || type.mime !== req.file.mimetype || !IMAGE_EXTENSIONS.has(type.mime)) {
      throw new AppError("Image contents must match its declared type.", 400, "INVALID_AVATAR");
    }
    req.file.extension = IMAGE_EXTENSIONS.get(type.mime);
  }
  next();
}
