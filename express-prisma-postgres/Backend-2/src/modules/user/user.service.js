import { randomUUID } from "node:crypto";
import { AppError } from "../../lib/errors.js";

function positiveInteger(value, fallback, maximum = Number.MAX_SAFE_INTEGER) {
  if (value === undefined) return fallback;
  const number = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : NaN;
  if (!Number.isSafeInteger(number) || number < 1 || number > maximum) {
    throw new AppError("Invalid pagination parameters.", 400, "INVALID_PAGINATION");
  }
  return number;
}

export function createUserService({ users, storage, logger = console }) {
  async function present(user) {
    if (!user.avatar) return { ...user, avatar: null };
    const avatar = user.avatar.startsWith("avatars/")
      ? await storage.getUrl(user.avatar)
      : `/uploads/${encodeURIComponent(user.avatar)}`;
    return { ...user, avatar };
  }

  return {
    async create(input = {}, avatar) {
      const { name, email } = input ?? {};
      if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
        throw new AppError("Name and email are required.", 400, "INVALID_USER");
      }

      const key = avatar ? `avatars/${randomUUID()}.${avatar.extension}` : null;
      let avatarUrl = null;
      let user;
      try {
        if (avatar) {
          await storage.put({ key, body: avatar.body, contentType: avatar.contentType });
          // Sign before committing the row, so signing errors cannot orphan a user.
          avatarUrl = await storage.getUrl(key);
        }
        user = await users.create({
          data: { name: name.trim(), email: email.trim(), avatar: key },
        });
      } catch (error) {
        if (key) {
          try {
            await storage.delete(key);
          } catch (cleanupError) {
            logger.error({ message: "Could not remove unused avatar.", key, error: cleanupError });
          }
        }
        throw error;
      }
      return { ...user, avatar: avatarUrl };
    },

    async list({ limit, after } = {}) {
      const take = positiveInteger(limit, 20, 100);
      const cursor = positiveInteger(after, undefined, 2_147_483_647);
      const rows = await users.findMany({
        take: take + 1,
        orderBy: { id: "asc" },
        ...(cursor ? { where: { id: { gt: cursor } } } : {}),
      });
      const page = rows.slice(0, take);
      return {
        users: await Promise.all(page.map(present)),
        nextCursor: rows.length > take ? page.at(-1).id : null,
      };
    },
  };
}
