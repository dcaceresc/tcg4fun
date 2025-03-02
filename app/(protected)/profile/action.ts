'use server'

import { createClient } from "@/utils/supabase/server";

export async function getProfile() {

    const supabase = await createClient();

    const { data, error } = await supabase.auth.getUser();

    if (error) {
        console.error(error);
        return;
    }

  return data;
}