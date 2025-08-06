"use client";

import SignUpForm from "./components/sign-up-form";

export default function Home() {
  return (
    <div className="font-sans">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start h-full p-5">
        <SignUpForm />
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center"></footer>
    </div>
  );
}
