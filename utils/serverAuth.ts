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

        console.log(session)
    
      if (!user) {
        // If user doesn't exist in Drizzle DB, create them
        await db.insert(users).values({
          id: session.user.id,
          email: session.user.email!,
          username: session.user.user_metadata?.full_name || session.user.email!,
          discordId: session.user.user_metadata?.provider_id,
          roleId: "88bd373d-f7d7-4482-9fc9-6b892e08bf47"
        })
      } else if (requiredRole && user.roles?.name !== requiredRole) {
        redirect("/unauthorized")
      }
    
      return session
}
