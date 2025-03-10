"use client"

import { addBlog, fetchBlogs } from "@/actions/blogActions";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Dialog, Flex, Inset, Select, Table } from "@radix-ui/themes";
import ReactQuill from "react-quill-new";
import 'react-quill-new/dist/quill.snow.css';
import { Input } from "../Input";





export function BlogManager(){
  const [blogs, setBlogs] = useState<any[]>([])
  const [open, setOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<any>(null);
  const [value, setValue] = useState('');

  useEffect(() => {
    async function loadData() {
    const blogs = await fetchBlogs();
    setBlogs(blogs);
    }
    loadData();
  }, []);

  const handleCreate = () => {
    setSelectedBlog(null);
    setOpen(true);
  };

  const handleSubmit = async (formData: FormData) => {
      try {
        // if (selectedBlog) {
        //   formData.append("id", blogs.id);
        //   await updateUser(selectedUser.users.id, formData);
        // } else {
        //   await addUser(formData);
        // }

        formData.append("content", value);

        await addBlog(formData);

      } catch (error) {
        console.error(error);
      }
      // await loadUsers();
    };
  
    // const handleDelete = async (id: string) => {
    //   try {
    //     await deleteUser(id);
    //     await loadUsers();
    //   } catch (error) {
    //     console.error(error);
    //   }
    // };

  return (
    <>
    <Card className="mb-8">
    <CardHeader className="grid grid-cols-2 grid-rows-1 gap-4">
      <CardTitle >Lista de Blogs</CardTitle>
      <Button onClick={handleCreate}>Crear Blog</Button>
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
      <Table.RowHeaderCell>
        <div dangerouslySetInnerHTML={{ __html: blog.content.split(" ").slice(0, 50).join(" ") + "..." }} />
      </Table.RowHeaderCell>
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

    

    
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Content style={{
        position: "absolute",
        top: "20%",
        left: "20%",
        width: "80%",
        maxWidth: "1140px",
        maxHeight: "90%",
        }}>
      <Dialog.Title>{selectedBlog ? "Editar Blog" : "Crear Blog"}</Dialog.Title>

        <form action={handleSubmit}>
          <Input type="text" placeholder="Titulo" name="title" className="mb-3"  required />
          <ReactQuill theme="snow" value={value} onChange={setValue}  />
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


  </>
    );
}
