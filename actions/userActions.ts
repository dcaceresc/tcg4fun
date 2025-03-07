"use server";

import { db } from "@/db";
import { eq } from "drizzle-orm";
import { roles, users } from "@/db/schema";

export async function fetchUsers() {
  return await db
    .select()
    .from(users)
    .leftJoin(roles, eq(users.roleId, roles.id));
}
