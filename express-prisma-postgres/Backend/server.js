import { app } from "./src/app.js";
import { prisma } from "./src/lib/prisma.js";

async function startServer() {
  try {
    await prisma.$connect();
    console.log("Database connected successfully.");

    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  } catch (error) {
    console.log("Database connection failed.");
    await prisma.$disconnect();
    process.exitCode = 1;
  }
}

startServer();
