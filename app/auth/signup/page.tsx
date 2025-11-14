import SignUpPageClientComponent from "./_components/signup-page-client";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function SignUpPage(){
  const supabase = await createClient();
  const {data: {user}} = await supabase.auth.getUser();
  if (user) {
    redirect('/samples');
  }
  return <SignUpPageClientComponent />;
}