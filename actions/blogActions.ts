"use server";

import { db } from "@/db";
import { blogs } from "@/db/schema";

export async function fetchBlogs() {
    return await db.select().from(blogs);
}

export async function addBlog(formData: FormData) {

  const blog = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
  };

    return await db.insert(blogs).values({ title: blog.title, content: blog.content });
}