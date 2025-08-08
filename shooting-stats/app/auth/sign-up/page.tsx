import SignUpForm from "@/app/components/sign-up-form";

export default function SignUp() {
  return (
    <div className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start h-full p-5">
      <SignUpForm />
    </div>
  );
}
