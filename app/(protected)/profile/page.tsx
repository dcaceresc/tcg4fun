'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/Cart";
import { useEffect, useState } from "react";
import { getProfile } from "./action";
import { User, Session } from "@supabase/supabase-js";



export default function ProfilePage() {

    
    const [profile, setProfile] = useState<User | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
          const data = await getProfile();
          

          console.log(data);
          setProfile(data ? data.user : null);
        };
    
        fetchProfile();
      }, []);

    return (
        <div className="container mx-auto px-4 py-8">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>User Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <strong>Email:</strong> {profile?.email}
              </div>
              <div>
                <strong>Username:</strong> {profile?.user_metadata?.full_name}
              </div>
             
            </div>
          </CardContent>
        </Card>
      </div>
    )
}