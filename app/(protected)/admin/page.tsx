
import { RoleManager } from "@/components/admin/RoleManager";
import { UserManager } from "@/components/admin/UserManager";
import { serverAuth } from "@/utils/serverAuth";
import { Box, Tabs, Text } from "@radix-ui/themes";
import { BlogManager } from "../../../components/admin/BlogManager";
import { TCGManager } from "@/components/admin/TcgManager";

export default async function AdminPage(){

    await serverAuth("superadmin")


    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Panel de Administración</h1>

            <Tabs.Root defaultValue="blogs">
              <Tabs.List>
                <Tabs.Trigger value="blogs">Blogs</Tabs.Trigger>
                <Tabs.Trigger value="users">Users</Tabs.Trigger>
                <Tabs.Trigger value="roles">Roles</Tabs.Trigger>
                <Tabs.Trigger value="tcg">TCG</Tabs.Trigger>
              </Tabs.List>

              <Box pt="3">
                <Tabs.Content value="blogs">
                  <BlogManager />
                </Tabs.Content>

                <Tabs.Content value="users">
                  <UserManager />
                </Tabs.Content>

                <Tabs.Content value="roles">
                  <RoleManager />
                </Tabs.Content>

                <Tabs.Content value="tcg">
                  <TCGManager />
                </Tabs.Content>
              </Box>
            </Tabs.Root>


      </div>
    );
}