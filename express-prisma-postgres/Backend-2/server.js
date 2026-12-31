import { once } from "node:events";
import { createApp } from "./src/app.js";
import { prisma } from "./src/lib/prisma.js";
import { loadStorageConfig } from "./src/config/storage.js";
import { createS3Storage } from "./src/lib/storage/s3-storage.js";
import { createUserService } from "./src/modules/user/user.service.js";

const PORT = Number(process.env.PORT || 3030);

async function startServer() {
  let storage;
  try {
    if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
      throw new Error("PORT must be between 1 and 65535.");
    }
    storage = createS3Storage({ config: loadStorageConfig() });
    const userService = createUserService({ users: prisma.user, storage });
    const app = createApp({ userService });
    await prisma.$connect();
    console.log("Database connected successfully.");

    const server = app.listen(PORT);
    server.headersTimeout = 15_000;
    server.requestTimeout = 30_000;
    await once(server, "listening");
    console.log(`Server is running on port ${PORT}`);

    let stopping = false;
    function shutdown() {
      if (stopping) return;
      stopping = true;
      const deadline = setTimeout(() => process.exit(1), 60_000);
      deadline.unref();
      server.close(async (error) => {
        try {
          storage.close();
          await prisma.$disconnect();
          if (error) process.exitCode = 1;
        } catch (error) {
          console.error("Server shutdown failed.", error.message);
          process.exitCode = 1;
        } finally {
          clearTimeout(deadline);
        }
      });
    }
    process.once("SIGTERM", shutdown);
    process.once("SIGINT", shutdown);
  } catch (error) {
    console.error("Server startup failed.", error.message);
    storage?.close();
    await prisma.$disconnect();
    process.exitCode = 1;
  }
}

startServer();
