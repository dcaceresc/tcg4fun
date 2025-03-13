"use server";

import { db } from "@/db";
import { blogs } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function fetchBlogs() {
    return await db.select().from(blogs);
}

export async function addBlog(formData: FormData) {

  const blog = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    date: formData.get("date") as string,
  };

    await db.insert(blogs).values({ title: blog.title, content: blog.content, date: blog.date });
    revalidatePath('/', 'layout');
}

export async function updateBlog(id: string, formData: FormData) {
  const blog = {
    id: formData.get("id") as string,
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    date: formData.get("date") as string,
  };

  await db.update(blogs).set({ title: blog.title, content: blog.content, date: blog.date }).where(eq(blogs.id, id));
  revalidatePath('/', 'layout')
}

export async function deleteBlog(id: string) {
  await db.delete(blogs).where(eq(blogs.id, id));
  revalidatePath('/', 'layout')
}