import { createDatabase } from "./src/db/client";
import { users } from "./src/db/schema";

async function main() {
  const { db, close } = await createDatabase();
  try {
    const rows = await db.select({ id: users.id, email: users.email, role: users.role, name: users.name }).from(users);
    console.log(JSON.stringify(rows, null, 2));
  } catch (e: any) {
    console.log("ERR=", e.message);
  }
  await close();
}
main();
