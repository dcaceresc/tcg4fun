"use client"

import { addUser, fetchUsers } from "@/actions/userActions";
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Inset, Select, Table, Dialog, Flex } from "@radix-ui/themes";
// import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../Dialog";
import { Input } from "../Input";
import { fetchRoles } from "@/actions/roleActions";
// import { Select, SelectContent, SelectItem, SelectTrigger } from "../Select";

export function UserManager(){
  const [users, setUsers] = useState<any[]>([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      const users = await fetchUsers();
      setUsers(users);

      const roles = await fetchRoles();
      setRoles(roles);
    }
    loadData();
  }, []);

  const handleEdit = (user: any) => {
    setSelectedUser(user);
    setOpen(true);
  };

  const handleCreate = () => {
    setSelectedUser(null);
    setOpen(true);
  };


  const handleSubmit = async (formData : FormData) => { 
    

    const user = {
      email: formData.get("email") as string,
      username: formData.get("username") as string,
      discordId: formData.get("discordId") as string,
      roleId: formData.get("roleId") as string,
    }

    console.log(user);

    try {
      await addUser(formData);
    } catch (error) {
      console.error(error);
    }

    // if (selectedUser) {
    //   // await updateUser(selectedUser.id, user);
    // } else {
    //   await addUser(user);
    // }

  }

  return (
    <div>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Lista de Usuarios</CardTitle>
          <Button onClick={handleCreate}>Crear Usuario</Button>
        </CardHeader>
        <CardContent>
          <Table.Root variant="surface">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>UserName</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Discord</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {users.map((user) => (
                <Table.Row key={user.id}>
                  <Table.RowHeaderCell>{user.users.username}</Table.RowHeaderCell>
                  <Table.Cell>{user.users.email}</Table.Cell>
                    <Table.Cell>
                    {user.users.discordId ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                    </Table.Cell>
                  <Table.Cell>{user.roles?.name}</Table.Cell>
                  <Table.Cell>
                    <Button onClick={() => handleEdit(user)}>Editar</Button>
                    <Button color="crimson" style={{ marginLeft: '8px' }}>
                      Eliminar
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </CardContent>
      </Card>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Content>
          <Dialog.Title>{selectedUser ? "Editar Usuario" : "Crear Usuario"}</Dialog.Title>
          <Dialog.Description>
        {selectedUser ? "Edita los datos del usuario." : "Llena los datos para registrar un nuevo usuario."}
          </Dialog.Description>

          <form action={handleSubmit} className="space-y-4">
        <Input type="text" placeholder="Nombre" name="username" defaultValue={selectedUser?.users.username || ''} required />
        <Input type="email" placeholder="Correo electrónico" name="email" defaultValue={selectedUser?.users.email || ''} required />
        <Input type="text" placeholder="Discord Id" name="discordId" defaultValue={selectedUser?.users.discordId || ''}  />

        <Inset side="x" my="5">
          <Select.Root defaultValue={selectedUser?.roles?.id || ''} name="roleId">
            <Select.Trigger placeholder="Selecciona un rol" />
            <Select.Content position="popper"  >
          {roles.map((role) => (
            <Select.Item key={role.id} value={role.id}>
              {role.name}
            </Select.Item>
          ))}
            </Select.Content>
          </Select.Root>
        </Inset>


<Flex gap="3" mt="4" justify="end">
			<Dialog.Close>
				<Button variant="soft" color="gray">
					Cancel
				</Button>
			</Dialog.Close>
			<Dialog.Close>
				<Button type="submit">Save</Button>
			</Dialog.Close>
		</Flex>

          </form>
        </Dialog.Content>
      </Dialog.Root>

    </div>
  );
}