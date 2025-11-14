import { redirect } from "next/navigation";
import LoginPageClientComponent from "./_components/signin-client";
import { createClient } from "@/lib/supabase/server";

async function LoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    redirect("/samples");
  }
  return (
    <div>
      <LoginPageClientComponent />
    </div>
  );
}

export default LoginPage;
