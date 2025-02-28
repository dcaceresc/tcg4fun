import { Button } from "@/components/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Welcome to TCG4Fun</h1>
      <p className="text-center mb-8">Find opponents and organize online Trading Card Game matches with ease!</p>
      <div className="flex justify-center space-x-4">
        <Link href="/auth/login">
          <Button>Log In</Button>
        </Link>
        <Link href="/auth/register">
          <Button variant="outline">Register</Button>
        </Link>
      </div>
    </div>
  );
}