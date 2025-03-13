"use client";

import { addRole, deleteRole, fetchRoles, updateRole } from "@/app/(protected)/admin/roleActions";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Dialog, Flex, Table } from "@radix-ui/themes";
import {
  PencilSquareIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { Input } from "../Input";

export function RoleManager() {
  const [roles, setRoles] = useState<any[]>([]);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      const roles = await fetchRoles();
      setRoles(roles);
    }
    loadData();
  }, []);

  const handleEdit = (user: any) => {
    setSelectedRole(user);
    setOpen(true);
  };

  const handleCreate = () => {
    setSelectedRole(null);
    setOpen(true);
  };

  const loadRoles = async () => {
    const roles = await fetchRoles();
    setRoles(roles);
  }

  const handleSubmit = async (formData: FormData) => {
    try {
      if (selectedRole) {
        formData.append("id", selectedRole.id);
        await updateRole(selectedRole.id, formData);
      } else {
        await addRole(formData);
      }
      setOpen(false);
      await loadRoles();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => {
      try {
        await deleteRole(id);
        await loadRoles();
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <div>
      <Card className="mb-8">
        <CardHeader className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold">
            Lista de Roles
          </CardTitle>
          <Button className="w-32 flex items-center justify-center" onClick={handleCreate} >
            <PlusIcon className="h-5 w-5 mr-2" />
            Crear Role
          </Button>
        </CardHeader>
        <CardContent>
          <Table.Root variant="surface">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>Nombre</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Descripción</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Acciones</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {roles.map((role) => (
                <Table.Row key={role.id}>
                  <Table.RowHeaderCell>{role.name}</Table.RowHeaderCell>
                  <Table.RowHeaderCell>{role.description}</Table.RowHeaderCell>
                  <Table.Cell>
                    <Button onClick={() => handleEdit(role)}>
                      <PencilSquareIcon className="h-6 w-6" /> Editar
                    </Button>
                    <Button
                      color="crimson"
                      className="ml-2"
                      style={{ marginLeft: "8px" }}
                      onClick={() => handleDelete(role.id)}
                    >
                      <XMarkIcon className="h-6 w-6" /> Eliminar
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
          <Dialog.Title>
            {selectedRole ? "Editar Rol" : "Crear Rol"}
          </Dialog.Title>
          <Dialog.Description>
            {selectedRole
              ? "Edita los datos de rol."
              : "Llena los datos para registrar un nuevo rol."}
          </Dialog.Description>

          <form action={handleSubmit} className="space-y-4 mt-2">
          <Input
              type="text"
              placeholder="Nombre"
              name="name"
              defaultValue={selectedRole?.name || ""}
              required
            />
            <Input
              type="text"
              placeholder="Descripción"
              name="description"
              defaultValue={selectedRole?.description || ""}
              required
            />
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
