import { unlink } from "node:fs/promises";
import { prisma } from "../../lib/prisma.js";

export async function listUsers(req, res) {
  const users = await prisma.user.findMany();
  return res.status(200).json({ data: { users } });
}

export async function createUser(req, res) {
  try {
    const { name, email } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim()
    ) {
      const error = new Error("Name and email are required.");
      error.status = 400;
      throw error;
    }
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        avatar: req.file?.filename ?? null,
      },
    });
    return res.status(201).json({
      ...user,
      avatar:
        user.avatar ?
          `${req.protocol}://${req.get("host")}/uploads/${encodeURIComponent(user.avatar)}`
        : null,
    });
  } catch (error) {
    if (req.file) {
      try {
        await unlink(req.file.path);
      } catch {
        console.error("Could not remove the unused uploaded file.");
      }
    }
    throw error;
  }
}
