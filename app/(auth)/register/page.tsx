'use client'

import { Button } from "@/components/Button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/Cart"
import { Input } from "@/components/Input"
import Link from "next/link"
import { useState } from "react"
import { registerUser } from "./action"

export default function RegisterPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)

  
    const handleRegister = async (e: React.FormEvent) => {
      e.preventDefault()
      setError(null)
  
      if (password !== confirmPassword) {
        setError("Passwords don't match")
        return
      }

      try {
            await registerUser({ email, password });
    
          } catch (err: any) {
            setError(err.message || "Ocurrió un error inesperado.");
          } finally {
            setLoading(false);
          }
    }

  
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Regístrate en TCG4Fun</CardTitle>
            <CardDescription>Crea tu cuenta para empezar a encontrar oponentes</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Introduce tu correo electrónico"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Contraseña
                  </label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Crear una contraseña"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                    Confirmar Contraseña
                  </label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirma tu contraseña"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
              </div>
              <Button type="submit" className="w-full mt-4">
                Registrar
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-center text-sm">
            ¿Ya tienes una cuenta?{" "}
              <Link href="/login" className="text-blue-600 hover:underline">
              Inicia sesión aquí
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    )
  }
  