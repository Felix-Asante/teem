import postgres from "postgres";

// Direct database access for tests only: reading the sign-in token stands in for opening the email.
export const sql = postgres(process.env.DATABASE_URL!, { prepare: false, max: 1 });

export async function magicLinkToken(email: string) {
  for (let attempt = 0; attempt < 20; attempt++) {
    const [row] = await sql<{ identifier: string }[]>`
      select identifier from verification where value like ${`%${email}%`} order by created_at desc limit 1`;
    if (row) return row.identifier.replace(/^magic-link:/, ""); // Better Auth prefixes the stored token
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`No sign-in token for ${email}`);
}

export async function scanCount(handle: string) {
  const [row] = await sql<{ count: number }[]>`
    select count(*)::int as count from scans join profiles on profiles.id = scans.profile_id where profiles.handle = ${handle}`;
  return row.count;
}
