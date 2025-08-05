"use client";
import { Home, Target, X } from "lucide-react";

interface SideBareProps {
  sideBareOpen: (value: boolean) => void;
}

export default function SideBare({
  sideBareOpen: closeSideBar,
}: SideBareProps) {
  return (
    <div className="flex h-full min-h-screen absolute left-0 top-0 min-w-screen bg-gray-800 justify-center items-center flex-col">
      <div
        className="absolute left-8 top-6"
        onClick={() => closeSideBar(false)}
      >
        <X size={30} />
      </div>
      <a className="flex flex-row gap-3 m-3 items-center" href="">
        <Home size={34} />
        <p className="text-2xl">Home</p>
      </a>
      <a className="flex flex-row gap-3 m-3 items-center" href="/stats">
        <Target size={40} />
        <p className="text-2xl">Stats</p>
      </a>
    </div>
  );
}
