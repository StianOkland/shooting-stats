import { createClient } from "@/supabase/server";
import { redirect } from "next/navigation";

export default async function ProtectedPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  console.log(data);
  if (error || !data?.user) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-[200px] bg-red-500">
      <div>woehfowefhwefhowefh</div>
    </div>
  );
}
