import multer from "multer";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

export const uploadDirectory = fileURLToPath(
  new URL("../../uploads/", import.meta.url),
);

const extensions = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

const storage = multer.diskStorage({
  destination: uploadDirectory,

  filename(req, file, callback) {
    const extension = extensions[file.mimetype];

    if (!extension) {
      const error = new Error("Unsupported image type.");
      error.status = 400;
      return callback(error);
    }

    callback(null, `${randomUUID()}${extension}`);
  },
});

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 2,
  },
});
