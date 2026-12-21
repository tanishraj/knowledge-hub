import { app } from "./src/app.js";
import { prisma } from "./src/lib/prisma.js";

const PORT = 3030;

async function startServer() {
  try {
    // test db connection
    await prisma.$connect();
    console.log("Database connected successfully.");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Database connection failed.");
    await prisma.$disconnect();
    process.exitCode = 1;
  }
}

startServer();
