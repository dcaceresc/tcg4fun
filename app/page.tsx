
import Blogs from "@/components/Blogs";
import { Button } from "@/components/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/Cart";
import Link from "next/link";


export default async function Home() {




  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Bienvenido a TCG4Fun</h1>
      <p className="text-center mb-8">Encuentra oponentes y organiza partidas de Trading Card Games con facilidad.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
       <Blogs />
      </div>
      
    </div>
  );
}
