"use server";

import { db } from "@/db";
import { roles } from "@/db/schema";

export async function fetchRoles() {
    return await db.select().from(roles);
  }