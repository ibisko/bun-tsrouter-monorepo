import 'dotenv/config';
import { defineConfig } from '@prisma/orm-sqlite/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  orm: defineConfig({
    contract: './prisma/schema/*.prisma',
    output: './prisma/generated',
    db: {
      connection: process.env.DATABASE_URL,
    },
  }),
});
