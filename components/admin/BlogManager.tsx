"use client"

import { fetchBlogs } from "@/actions/blogActions";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Table } from "@radix-ui/themes";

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
        <CardHeader className="d-flex justify-content-between align-items-center">
          <CardTitle>Lista de Blogs</CardTitle>
          <Button >Crear Blog</Button>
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
      
    </div>
      );
}