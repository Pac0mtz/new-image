import { getDb } from "../api/queries/connection";
// TODO: import tables from "./schema"

async function seed() {
  const db = getDb();
  console.log("Seeding database...");

  // TODO: insert seed data

  console.log("Done.");
  process.exit(0); // close MySQL connection pool
}

seed();
