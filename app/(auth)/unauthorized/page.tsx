import { Button } from "@/components/Button"
import Link from "next/link"

export default function UnauthorizedPage() {
  return (
    <div className="container mx-auto px-4 py-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Acceso No Autorizado</h1>
      <p className="mb-8">Lo sentimos, no tienes permiso para acceder a esta página.</p>
      <Link href="/">
        <Button>Volver a la página principal</Button>
      </Link>
    </div>
  )
}

