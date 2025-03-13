"use client";

import {
  addBlog,
  deleteBlog,
  fetchBlogs,
  updateBlog,
} from "@/app/(protected)/admin/blogActions";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../Cart";
import { Button, Dialog, Flex, Inset, Select, Table } from "@radix-ui/themes";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { Input } from "../Input";
import {
  PencilSquareIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

export function BlogManager() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<any>(null);
  const [value, setValue] = useState("");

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

  const handleEdit = (blog: any) => {
    setSelectedBlog(blog);
    setValue(blog.content);
    setOpen(true);
  };

  const loadBlogs = async () => {
    const blogs = await fetchBlogs();
    setBlogs(blogs);
  };

  const handleSubmit = async (formData: FormData) => {
    try {
      formData.append("content", value);

      if (selectedBlog) {
        formData.append("id", selectedBlog.id);
        await updateBlog(selectedBlog.id, formData);
      } else {
        await addBlog(formData);
      }
    } catch (error) {
      console.error(error);
    }
    await loadBlogs();
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBlog(id);
      await loadBlogs();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Card className="mb-8">
        <CardHeader className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold">
            Lista de Blogs
          </CardTitle>
          <Button
            className="w-32 flex items-center justify-center"
            onClick={handleCreate}
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Crear Blog
          </Button>
        </CardHeader>
        <CardContent>
          <Table.Root variant="surface">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>Titulo</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Contenido</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Fecha</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {blogs.map((blog) => (
                <Table.Row key={blog.id}>
                  <Table.RowHeaderCell>{blog.title}</Table.RowHeaderCell>
                  <Table.RowHeaderCell>
                    <div>
                      <div
                        dangerouslySetInnerHTML={{
                          __html:
                            blog.content.split(" ").slice(0, 10).join(" ") +
                            "...",
                        }}
                      />
                    </div>
                  </Table.RowHeaderCell>
                  <Table.RowHeaderCell>{blog.date}</Table.RowHeaderCell>
                  <Table.Cell>
                    <Button onClick={() => handleEdit(blog)}>
                      <PencilSquareIcon className="h-6 w-6" /> Editar
                    </Button>
                    <Button
                      color="crimson"
                      style={{ marginLeft: "8px" }}
                      onClick={() => handleDelete(blog.id)}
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
        <Dialog.Content
          style={{
            position: "absolute",
            top: "20%",
            left: "20%",
            width: "80%",
            maxWidth: "1140px",
            maxHeight: "90%",
          }}
        >
          <Dialog.Title>
            {selectedBlog ? "Editar Blog" : "Crear Blog"}
          </Dialog.Title>
          <Dialog.Description>
            {selectedBlog
              ? "Edita los datos del usuario."
              : "Llena los datos para registrar un nuevo usuario."}
          </Dialog.Description>
          <form action={handleSubmit} className="mt-2">
            <Input
              type="text"
              placeholder="Titulo"
              name="title"
              className="mb-3"
              defaultValue={selectedBlog?.title || ""}
              required
            />
            <Input
              type="date"
              name="date"
              className="mb-3"
              defaultValue={selectedBlog?.date}
            />
            <ReactQuill theme="snow" value={value} onChange={setValue} />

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
