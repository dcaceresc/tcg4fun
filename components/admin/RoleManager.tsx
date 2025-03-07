"use client"

import { fetchRoles } from "@/actions/roleActions";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Table } from "@radix-ui/themes";

export function RoleManager(){
    const [roles, setRoles] = useState<any[]>([])

    useEffect(() => {
      async function loadData() {
        const roles = await fetchRoles();
        setRoles(roles);
      }
      loadData();
    }, []);



      return (
        <div>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Lista de Roles</CardTitle>
        </CardHeader>
        <CardContent>
          <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>Nombre</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Descripción</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {roles.map((role) => (
            <Table.Row key={role.id}>
          <Table.RowHeaderCell>{role.name}</Table.RowHeaderCell>
          <Table.RowHeaderCell>{role.description}</Table.RowHeaderCell>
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