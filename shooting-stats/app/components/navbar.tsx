"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { useMediaQuery } from "../utils/hooks/useMediaQuery";
import SideBare from "./side-bar";

export default function Navbar() {
  const [openSideBare, setOpenSideBar] = useState(false);
  const isMobile = useMediaQuery("(width <= 600px)");

  return (
    <nav className="flex flex-wrap items-center p-5 justify-center bg-black">
      {isMobile && (
        <div className="absolute left-8" onClick={() => setOpenSideBar(true)}>
          <Menu size={30} />
        </div>
      )}
      <h1 className="text-3xl">Shooting stats</h1>
      <div className="overflow-visible">
        {openSideBare && <SideBare sideBareOpen={(x) => setOpenSideBar(x)} />}
      </div>
    </nav>
  );
}
