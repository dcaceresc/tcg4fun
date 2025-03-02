import { Button } from "@/components/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/Cart";
import Link from "next/link";

export default function Home() {

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Bienvenido a TCG4Fun</h1>
      <p className="text-center mb-8">Encuentra oponentes y organiza partidas de Trading Card Games con facilidad.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* {allPostsData.map(({ id, date, title }) => (
          <Card key={id}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Haz clic para leer más sobre esta noticia...</p>
            </CardContent>
            <CardFooter>
              <Link href={`/blog/${id}`}>
                <Button>Leer más</Button>
              </Link>
            </CardFooter>
          </Card>
        ))} */}
      </div>
      <div className="mt-8 flex justify-center space-x-4">
        <Link href="/login">
          <Button>Iniciar sesión</Button>
        </Link>
        <Link href="/register">
          <Button variant="outline">Registrarse</Button>
        </Link>
      </div>
    </div>
  );
}