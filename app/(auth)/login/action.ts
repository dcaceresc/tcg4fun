'use server'

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


type LoginUserParams = {
    email: string;
    password: string;
  };
  
export async function loginUser({ email, password }: LoginUserParams) {

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')

}

export async function loginWithDiscord () {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'discord',
    options: {
      scopes: 'identify email guilds.join', // Asegúrate de incluir guilds.join
      redirectTo: 'http://localhost:3000/auth/callback',
    },
  })

  if (error) {
    throw new Error(error.message);
  }

  if (data.url) {
    redirect(data.url) // use the redirect API for your server framework
  }

}

