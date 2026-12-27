import { Outlet, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import useSidebar from "./useSidebar";

export default function StudioLayout() {
  const { isOpen, toggle, close } = useSidebar();

  return (
    <div className="min-h-screen bg-[#0F0E17] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#6D4AFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onMenuClick={toggle} />

      <div className="flex">
        <Sidebar isOpen={isOpen} onClose={close} />

        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 px-4 py-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] outline-none md:px-8"
        >
          <div className="mx-auto w-full max-w-6xl">
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-gray-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF]"
            >
              <ArrowLeft size={16} />
              Back to VideoTube
            </Link>

            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}