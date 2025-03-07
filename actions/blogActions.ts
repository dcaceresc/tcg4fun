"use server";

import { db } from "@/db";
import { blogs } from "@/db/schema";

export async function fetchBlogs() {
    return await db.select().from(blogs);
  }