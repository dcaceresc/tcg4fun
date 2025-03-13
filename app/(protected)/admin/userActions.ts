"use server";

import { db } from "@/db";
import { eq } from "drizzle-orm";
import { roles, users } from "@/db/schema";
import { revalidatePath } from "next/cache";


export async function fetchUsers() {
  return await db
    .select()
    .from(users)
    .leftJoin(roles, eq(users.roleId, roles.id));
}


export async function addUser(formData: FormData) {

  const user = {
    email: formData.get("email") as string,
    username: formData.get("username") as string,
    discordId: formData.get("discordId") as string,
    roleId: formData.get("roleId") as string,
  };

  await db.insert(users).values({ email: user.email, username: user.username, discordId: user.discordId, roleId: user.roleId });

  revalidatePath('/', 'layout');

}


export async function updateUser(id: string, formData: FormData) {


  const user = {
    id: formData.get("id") as string,
    email: formData.get("email") as string,
    username: formData.get("username") as string,
    discordId: formData.get("discordId") as string,
    roleId: formData.get("roleId") as string,
  };

  await db.update(users).set({ email: user.email, username: user.username, roleId: user.roleId }).where(eq(users.id, id));
  revalidatePath('/', 'layout')
}

export async function deleteUser(id: string) {
  await db.delete(users).where(eq(users.id, id));
  revalidatePath('/', 'layout')
}
