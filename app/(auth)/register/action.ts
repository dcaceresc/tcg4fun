'use server'

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


type RegisterUserParams = {
    email: string;
    password: string;
  };
  
  export async function registerUser({ email, password }: RegisterUserParams) {

    const supabase = await createClient()

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
  
    if (error) {
      throw new Error(error.message);
    }

    revalidatePath('/', 'layout')
    redirect('/account')

  }