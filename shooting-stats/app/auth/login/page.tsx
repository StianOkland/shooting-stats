import LoginForm from "@/app/components/login-form";

export default function SignIn() {
  return (
    <div className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start h-full p-5">
      <LoginForm />
    </div>
  );
}
