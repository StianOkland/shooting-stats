"use client";
import { Home, Target, UserRound, UserRoundPlus, X } from "lucide-react";
import Link from "next/link";

interface SideBareProps {
  sideBareOpen: (value: boolean) => void;
}

export default function SideBare({
  sideBareOpen: closeSideBar,
}: SideBareProps) {
  return (
    <div className="flex h-full min-h-screen absolute left-0 top-0 min-w-screen bg-gray-800 justify-center p-10 flex-col">
      <div
        className="absolute left-8 top-6"
        onClick={() => closeSideBar(false)}
      >
        <X size={30} />
      </div>
      <Link
        className="flex flex-row gap-3 m-3 items-center"
        href="/"
        onClick={() => closeSideBar(false)}
      >
        <Home size={34} />
        <p className="text-2xl">Home</p>
      </Link>
      <Link
        className="flex flex-row gap-3 m-3 items-center"
        href="/stats"
        onClick={() => closeSideBar(false)}
      >
        <Target size={40} />
        <p className="text-2xl">Stats</p>
      </Link>
      <Link
        className="flex flex-row gap-3 m-3 items-center"
        href="/auth/login"
        onClick={() => closeSideBar(false)}
      >
        <UserRound size={40} />
        <p className="text-2xl">Log in</p>
      </Link>
      <Link
        className="flex flex-row gap-3 m-3 items-center"
        href="/auth/sign-up"
        onClick={() => closeSideBar(false)}
      >
        <UserRoundPlus size={40} />
        <p className="text-2xl">Sign up</p>
      </Link>
    </div>
  );
}
