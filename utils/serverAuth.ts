import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import { db } from "@/db";
import { roles, users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function serverAuth(requiredRole?: string) {
    const supabase = await createClient();

    const {
        data: { session },
      } = await supabase.auth.getSession()
    
      if (!session) {
        redirect("/login")
      }    
      // Check if user exists in Drizzle database
      const [user] = await db
        .select()
        .from(users)
        .leftJoin(roles, eq(users.roleId, roles.id))
        .where(eq(users.email, session.user.email!))

      const role = await db
        .select({ id: roles.id })
        .from(roles)
        .where(eq(roles.name, "user"))
        .then(result => result[0]?.id);
    
      if (!user) {
        // If user doesn't exist in Drizzle DB, create them
        await db.insert(users).values({
          id: session.user.id,
          email: session.user.email!,
          username: session.user.user_metadata?.full_name || session.user.email!,
          discordId: session.user.user_metadata?.provider_id,
          roleId: role,
        })
      } else if (requiredRole && user.roles?.name !== requiredRole) {
        redirect("/unauthorized")
      }
    
      return session
}
