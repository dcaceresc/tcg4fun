import { createClient } from "./supabase/server";

export async function addUserToDiscordServer() {
  try {
    const supabase = await createClient();
    
    // Obtener sesión autenticada de Supabase
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData?.user) {
      console.error("Error obteniendo usuario autenticado:", userError);
      return;
    }

    const { data, error } = await supabase.auth.getSession()


    if (error || !data?.session) {
      console.error("Error obteniendo sesión autenticada:", error);
      return;
    }


    // Obtener token de acceso y el Discord ID correcto
    const accessToken = data.session?.access_token;
    const discordUserId = userData.user?.user_metadata?.provider_id;

    if (!accessToken || !discordUserId) {
      console.error("No se pudo obtener el token de acceso o el ID de Discord.");
      return;
    }

    // Llamar a la API de Discord para agregar al usuario al servidor
    const response = await fetch(`https://discord.com/api/v10/guilds/${process.env.DISCORD_SERVER_ID}/members/${discordUserId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        access_token: accessToken
      })
    });

    if (!response.ok) {
      console.error("Error al agregar usuario al servidor de Discord:", response.status, response.statusText);
      const errorData = await response.json();
      console.error("Detalles del error:", errorData);
      return;
    }

    console.log(`Usuario ${discordUserId} agregado correctamente al servidor.`);
    
  } catch (error) {
    console.error("Error agregando usuario al servidor de Discord:", error);
    return;
  }
}

export async function userIsInDiscordServer(discordUserId: string) {
  try {
    const response = await fetch(`https://discord.com/api/v10/guilds/${process.env.DISCORD_SERVER_ID}/members/${discordUserId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      console.error("Error al verificar si el usuario está en el servidor de Discord:", response.status, response.statusText);
      const errorData = await response.json();
      console.error("Detalles del error:", errorData);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error verificando si el usuario está en el servidor de Discord:", error);
    return false;
  }
}
