import { Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import BottomNav from "../components/common/BottomNav";
import useSidebar from "./useSidebar";

export default function MainLayout() {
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
          className="min-w-0 flex-1 pb-[calc(5rem+env(safe-area-inset-bottom))] outline-none md:pb-6"
        >
          <Outlet />
        </main>
      </div>

      <BottomNav />
    </div>
  );
}