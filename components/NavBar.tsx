import Link from "next/link";
import { Button } from "./Button";
import { createClient } from "@/utils/supabase/server";
import DropdownMenu from "./DropDownMenu";

export default async function NavBar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let userRole = null;
  if (user) {
    const { data, error } = await supabase
    .from("users")
    .select()


    console.log(data);
    console.log(error);
  }

  return (
    <nav className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          TCG4Fun
        </Link>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
                {userRole === 'admin' || userRole === 'superadmin' ? (
                <Link href="/admin">
                  <Button variant="ghost">Admin</Button>
                </Link>
                ) : null}
              <Link href="/">
                <Button variant="ghost">Inicio</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <DropdownMenu user={user} />
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">Log In</Button>
              </Link>
              <Link href="/register">
                <Button variant="secondary">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>



  );
};