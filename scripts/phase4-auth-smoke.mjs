import bcrypt from "bcryptjs";
import pg from "pg";

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://cosmas:cosmas_local_password@localhost:54329/cosmas_tech";

const client = new pg.Client({ connectionString });

await client.connect();

const email = "phase4.test@cosmas.tech";
const password = "TestPassword123!";
const passwordHash = await bcrypt.hash(password, 12);

await client.query(
  `INSERT INTO "User" (id, email, "passwordHash", role, status, "createdAt", "updatedAt")
   VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
   ON CONFLICT (email) DO UPDATE
   SET "passwordHash" = EXCLUDED."passwordHash",
       status = 'ACTIVE',
       "updatedAt" = NOW()`,
  ["phase4-test", email, passwordHash, "CUSTOMER", "ACTIVE"],
);

const result = await client.query(
  `SELECT id, email, role, status FROM "User" WHERE email = $1`,
  [email],
);

console.log(JSON.stringify(result.rows[0]));

if (!process.argv.includes("--keep")) {
  await client.query(`DELETE FROM "User" WHERE email = $1`, [email]);
}
await client.end();
