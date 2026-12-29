import sqlite from '@prisma/orm-sqlite/runtime';
import { contractFromJson } from '@prisma/orm-sqlite/static';
import type { Contract } from '@prisma/generated/contract.d';
import contractJson from '@prisma/generated/contract.json' with { type: 'json' };

const contract = contractFromJson<Contract>(contractJson);
const db = sqlite({ contract, path: process.env.DATABASE_URL });
export default db;
