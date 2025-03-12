import { Card, Table } from "@radix-ui/themes";
import { CardContent, CardHeader, CardTitle } from "../Cart";

export function TCGManager() {
    return (
        <div>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Lista de TCGs</CardTitle>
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
          {/* {roles.map((role) => (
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
          ))} */}
        </Table.Body>
          </Table.Root>
        </CardContent>
      </Card>
      
    </div>
    );
}