# Backend-Auth

## Commands to run to initialize the Backend Project

```
npm init -y
npm pkg set type=module
npm i express @prisma/client@7 @prisma/adapter-pg@7 pg dotenv
npm i --save-dev prisma@7
```

## Commands to run prisma

```
npx prisma init
npx prisma migrate dev --name user
npx prisma generate
```