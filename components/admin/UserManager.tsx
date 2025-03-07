"use client"


import { fetchUsers } from "@/actions/userActions";
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Table } from "@radix-ui/themes";

export function UserManager(){
    const [users, setUsers] = useState<any[]>([])

    useEffect(() => {
      async function loadData() {
        const users = await fetchUsers();
        setUsers(users);
      }
      loadData();
    }, []);



      return (
        <div>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Lista de Usuarios</CardTitle>
        </CardHeader>
        <CardContent>
          <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>UserName</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {users.map((user) => (
            <Table.Row key={user.id}>
          <Table.RowHeaderCell>{user.username}</Table.RowHeaderCell>
          <Table.Cell>{user.email}</Table.Cell>
          <Table.Cell>{user.roles?.name}</Table.Cell>
          <Table.Cell>
            <Button>Editar</Button>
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
      
    </div>
      );
}