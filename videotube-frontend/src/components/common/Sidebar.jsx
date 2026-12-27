import { NavLink } from "react-router-dom";
import {
  Home,
  Compass,
  Library,
  History,
  Heart,
  Clapperboard,
  Settings,
  X,
} from "lucide-react";

const sections = [
  {
    links: [
      { name: "Home", path: "/", icon: Home },
      { name: "Subscriptions", path: "/subscriptions", icon: Compass },
    ],
  },
  {
    title: "You",
    links: [
      { name: "Library", path: "/library", icon: Library },
      { name: "History", path: "/history", icon: History },
      { name: "Liked videos", path: "/liked-videos", icon: Heart },
    ],
  },
  {
    title: "Creator",
    links: [
      { name: "Studio", path: "/studio", icon: Clapperboard },
      { name: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

const linkClass = ({ isActive }) =>
  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
    isActive
      ? "bg-gradient-to-r from-[#6D4AFF]/30 to-transparent text-white"
      : "text-gray-400 hover:bg-white/5 hover:text-white"
  }`;

const iconClass = (isActive) =>
  `flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
    isActive
      ? "bg-[#6D4AFF] text-white shadow-lg shadow-[#6D4AFF]/40"
      : "bg-white/5 group-hover:bg-white/10"
  }`;

export default function Sidebar({ isOpen = true, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-16 z-50 flex w-64 shrink-0 flex-col overflow-y-auto rounded-r-3xl border-r border-white/10 bg-[#171625] px-3 py-4 transition-transform duration-200 md:sticky md:z-30 md:h-[calc(100vh-4rem)] md:rounded-none ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Mobile close button */}
        <div className="flex justify-end md:hidden">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {sections.map((section, index) => (
          <nav
            key={section.title || "main"}
            aria-label={section.title || "Main"}
            className={index > 0 ? "mt-4 border-t border-white/10 pt-4" : ""}
          >
            {section.title && (
              <h3 className="mb-2 px-3 text-sm font-semibold text-gray-500">
                {section.title}
              </h3>
            )}

            <div className="flex flex-col gap-1">
              {section.links.map(({ name, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/"}
                  onClick={onClose}
                  className={linkClass}
                >
                  {({ isActive }) => (
                    <>
                      <span className={iconClass(isActive)}>
                        <Icon size={18} />
                      </span>
                      <span>{name}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </nav>
        ))}
      </aside>
    </>
  );
}