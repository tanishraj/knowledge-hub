## Commands to setup Express + Prisma + Postgres DB

Run the below command to setup complete BE.

```
npm init -y
npm i express
npm pkg set type=module
npm install -D prisma@7
npm install @prisma/adapter-pg@7 @prisma/client@7 pg dotenv
npx prisma init
```

## Add a model

Model becomes a table in postgres DB.

```
model user {
id Int @id @default(autoincrement())
name String
email String @unique
avatar String
}
```

## Migrate the schema to a SQL file

- Creates a migration file containing SQL for the required changes.
- Applies that SQL to your configured development database.

```
npx prisma migrate dev --name user
```

## Generate Client Schema

```
npx prisma generate
```

## Create `prisma.js` file inside `lib` folder

```
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in env.");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

export { prisma };
```
