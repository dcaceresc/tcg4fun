"use client"

import { fetchBlogs } from "@/actions/blogActions";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Dialog, Flex, Inset, Select, Table } from "@radix-ui/themes";
import Link from "next/link";

export function BlogManager(){
  const [blogs, setBlogs] = useState<any[]>([])

  useEffect(() => {
    async function loadData() {
    const blogs = await fetchBlogs();
    setBlogs(blogs);
    }
    loadData();
  }, []);

  return (
    <div>
    <Card className="mb-8">
    <CardHeader className="grid grid-cols-2 grid-rows-1 gap-4">
      <CardTitle >Lista de Blogs</CardTitle>
      <Link href="/admin/blogs/add">
        <Button>Crear Blog</Button>
      </Link>
    </CardHeader>
    <CardContent>
      <Table.Root variant="surface">
    <Table.Header>
      <Table.Row>
      <Table.ColumnHeaderCell>Titulo</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Contenido</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {blogs.map((blog) => (
      <Table.Row key={blog.id}>
      <Table.RowHeaderCell>{blog.title}</Table.RowHeaderCell>
      <Table.RowHeaderCell>{blog.content}</Table.RowHeaderCell>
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
    

    <Dialog.Root>
	<Dialog.Trigger>
		<Button>View users</Button>
	</Dialog.Trigger>
	<Dialog.Content>
		<Dialog.Title>Users</Dialog.Title>
		<Dialog.Description>
			The following users have access to this project.
		</Dialog.Description>

		<Inset side="x" my="5">
			<Table.Root>
				<Table.Header>
					<Table.Row>
						<Table.ColumnHeaderCell>Full name</Table.ColumnHeaderCell>
						<Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
						<Table.ColumnHeaderCell>Group</Table.ColumnHeaderCell>
					</Table.Row>
				</Table.Header>

				<Table.Body>
					<Table.Row>
						<Table.RowHeaderCell>Danilo Sousa</Table.RowHeaderCell>
						<Table.Cell>danilo@example.com</Table.Cell>
						<Table.Cell>Developer</Table.Cell>
					</Table.Row>

					<Table.Row>
						<Table.RowHeaderCell>Zahra Ambessa</Table.RowHeaderCell>
						<Table.Cell>zahra@example.com</Table.Cell>
						<Table.Cell>Admin</Table.Cell>
					</Table.Row>
				</Table.Body>
			</Table.Root>

      


		</Inset>

		<Flex gap="3" justify="end">
			<Dialog.Close>
				<Button variant="soft" color="gray">
					Close
				</Button>
			</Dialog.Close>
		</Flex>
	</Dialog.Content>
</Dialog.Root>


  </div>
    );
}
