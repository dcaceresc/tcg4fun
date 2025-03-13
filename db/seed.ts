import { db } from ".";
import { eq } from "drizzle-orm"
import { roles, users } from "./schema";

async function seed(){
    console.log("Seeding database...");



    //Crear roles
    const roleIds = {
        user: crypto.randomUUID(),
        admin: crypto.randomUUID(),
        superadmin: crypto.randomUUID(),
    }

    for (const [roleName, roleId] of Object.entries(roleIds)) {
        await db
          .insert(roles)
          .values({
            id: roleId,
            name: roleName,
            description: `Role for ${roleName}`,
          })
          .onConflictDoUpdate({
            target: roles.name,
            set: { id: roleId, description: `Role for ${roleName}` },
          })
      }

      console.log("Roles created")

      // Crear superadmin
    const superadminEmail = process.env.SUPERADMIN_EMAIL!
    const existingSuperadmin = await db.select().from(users).where(eq(users.email, superadminEmail))

    if (existingSuperadmin.length === 0) {
        await db.insert(users).values({
        id: crypto.randomUUID(),
        email: superadminEmail,
        username: process.env.SUPERADMIN_USERNAME!,
        roleId: roleIds.superadmin,
        })
        console.log("Superadmin user created")
    } else {
        console.log("Superadmin user already exists")
    }

    console.log("Seeding completed")

}

seed().catch(console.error)