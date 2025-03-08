"use client"

import { fetchUsers } from "@/actions/userActions";
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Table } from "@radix-ui/themes";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../Dialog";
import { Input } from "../Input";

export function UserManager(){
  const [users, setUsers] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      const users = await fetchUsers();
      setUsers(users);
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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedUser ? "Editar Usuario" : "Crear Usuario"}</DialogTitle>
            <DialogDescription>
              {selectedUser ? "Edita los datos del usuario." : "Llena los datos para registrar un nuevo usuario."}
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4">
            <Input type="text" placeholder="Nombre" defaultValue={selectedUser?.users.username || ''} required />
            <Input type="email" placeholder="Correo electrónico" defaultValue={selectedUser?.users.email || ''} required />
            <Input type="password" placeholder="Contraseña" required />
            <DialogFooter>
              <DialogClose asChild>
                <Button color="crimson">Cancelar</Button>
              </DialogClose>
              <Button type="submit">Guardar</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}