import { Button } from "@/components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Cart";
import { serverAuth } from "@/utils/serverAuth";
import { BellIcon, ClockIcon, UserGroupIcon } from "@heroicons/react/24/solid";
import Link from "next/link";


export default async function DashboardPage() {

  await serverAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-8xl font-bold mb-4 text-center">Bienvenido</h1>
      <h2 className="text-xl mb-8 text-center">
        Tu plataforma para conectar con jugadores de TCG en cualquier momento.
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex items-center space-x-2">
            <UserGroupIcon className="w-15 h-15 text-gray-600" />
            <CardTitle>Buscar Oponentes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Busca oponentes según tu formato y TCG preferidos.</p>
            <Link href="/search">
              <Button>Buscar</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex items-center space-x-2">
            <BellIcon className="w-15 h-15 text-gray-600" />
            <CardTitle>Crear Alerta</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Configura una alerta para cuando los oponentes estén disponibles para jugar.</p>
            <Link href="/create-alert">
              <Button>Create Alert</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex items-center space-x-2">
            <ClockIcon className="w-15 h-15 text-gray-600" />
            <CardTitle>Historial de Partidos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Ver tus partidos pasados y el historial de tus oponentes.</p>
            <Link href="/history">
              <Button>Ver historial</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
