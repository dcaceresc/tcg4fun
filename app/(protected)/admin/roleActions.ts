"use server";

import { db } from "@/db";
import { roles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function fetchRoles() {
    return await db.select().from(roles);
}

export async function addRole(formData: FormData) {

  const role = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
  };

    await db.insert(roles).values({ name: role.name, description: role.description });
    revalidatePath('/', 'layout');
}

export async function updateRole(id: string, formData: FormData) {
  const role = {
    id: formData.get("id") as string,
    name: formData.get("name") as string,
    description: formData.get("description") as string,
  };

  await db.update(roles).set({ name: role.name, description: role.description }).where(eq(roles.id, id));
  revalidatePath('/', 'layout')
}

export async function deleteRole(id: string) {
  await db.delete(roles).where(eq(roles.id, id));
  revalidatePath('/', 'layout')
}