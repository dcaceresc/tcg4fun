'use client'

import { fetchBlogs } from "@/app/(protected)/admin/blogActions";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/Cart";
import Link from "next/link";
import { Button } from "./Button";

export default function Blogs() {
  const [blogs, setBlogs] = useState<any[]>([])

  useEffect(() => {
    async function loadData() {
      const blogs = await fetchBlogs();
      setBlogs(blogs);
    }
    loadData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 grid-rows-5 gap-4">
      {blogs.map(({ id, date, title, content }) => (
        <Card key={id} style={{ width: '330%', marginBottom: '20px' }}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            {/* <CardDescription>{date}</CardDescription> */}
          </CardHeader>
          <CardContent>
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </CardContent>
          <CardFooter>
            {/* <Link href={`/blog/${id}`}>
              <Button>Leer más</Button>
            </Link> */}
          </CardFooter>
        </Card>
      ))}
      </div>

    </div>
  );
}
