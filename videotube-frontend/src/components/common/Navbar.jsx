import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  CircleUserRound,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Search,
  Settings,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { logout } from "../../features/auth/authSlice";
import api from "../../services/api";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import VideoTubeLogo from "../VideoTubeLogo";

const iconClass =
  "rounded-full p-2.5 text-gray-300 transition-colors hover:bg-[#2A2840] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF]";

const menuItem =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-gray-200 transition hover:bg-[#2A2840] focus-visible:bg-[#2A2840] focus-visible:outline-none";

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const name = user?.fullName || user?.username || "User";

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="rounded-full ring-2 ring-transparent transition hover:ring-[#6D4AFF]/60 focus-visible:outline-none focus-visible:ring-[#A991FF] aria-expanded:ring-[#6D4AFF]"
      >
        <Avatar src={user?.avatar} name={name} size="md" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-12 z-50 w-60 rounded-2xl border border-white/10 bg-[#1B1A27] p-1.5 shadow-2xl shadow-black/50"
        >
          <div className="flex items-center gap-3 px-3 py-2.5">
            <Avatar src={user?.avatar} name={name} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{name}</p>
              {user?.username && (
                <p className="truncate text-xs text-gray-400">@{user.username}</p>
              )}
            </div>
          </div>

          <div className="my-1 h-px bg-white/10" />

          {user?.username && (
            <Link
              to={`/channel/${user.username}`}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={menuItem}
            >
              <CircleUserRound size={17} /> My channel
            </Link>
          )}
          <Link to="/studio" role="menuitem" onClick={() => setOpen(false)} className={menuItem}>
            <LayoutDashboard size={17} /> Studio
          </Link>
          <Link to="/settings" role="menuitem" onClick={() => setOpen(false)} className={menuItem}>
            <Settings size={17} /> Settings
          </Link>

          <div className="my-1 h-px bg-white/10" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
            className={`${menuItem} !text-[#FF6B70] hover:!bg-[#E5484D]/10`}
          >
            <LogOut size={17} /> Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") || "";
  const { user, isAuthed } = useSelector((state) => state.auth);

  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const inputRef = useRef(null);

  // Keep the box in step with the results page (back button, reload)
  useEffect(() => {
    if (pathname === "/") setSearchQuery(urlSearch);
  }, [urlSearch, pathname]);

  // Press "/" to jump to search
  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target.tagName;
      if (event.key !== "/" || tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable) return;
      event.preventDefault();
      setMobileSearchOpen(true);
      requestAnimationFrame(() => inputRef.current?.focus());
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const openMobileSearch = () => {
    setMobileSearchOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();

    if (!query) {
      if (urlSearch) navigate("/");
      return;
    }

    navigate(`/?search=${encodeURIComponent(query)}`);
    setMobileSearchOpen(false);
    inputRef.current?.blur();
  };

  const clearSearch = () => {
    setSearchQuery("");
    inputRef.current?.focus();
  };

  const handleLogout = async () => {
    try {
      await api.post("/users/logout");
    } catch (error) {
      console.error("Logout Error:", error);
    }
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 flex min-h-16 w-full flex-wrap items-center gap-x-2 border-b border-white/10 bg-[#1B1A27]/85 px-3 py-2 backdrop-blur-md sm:flex-nowrap sm:gap-x-4 sm:px-4">
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          className={`${iconClass} lg:hidden`}
        >
          <Menu size={21} />
        </button>
        <Link
          to="/"
          aria-label="VideoTube home"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF]"
        >
          <VideoTubeLogo size={44} textsize={28} compact />
        </Link>
      </div>

      <form
        onSubmit={handleSearch}
        role="search"
        className={`${mobileSearchOpen ? "flex" : "hidden"} order-last mt-2 w-full sm:order-none sm:mx-auto sm:mt-0 sm:flex sm:max-w-xl`}
      >
        <div className="flex w-full items-center overflow-hidden rounded-full border border-white/10 bg-[#0F0E17] transition focus-within:border-[#6D4AFF] focus-within:ring-4 focus-within:ring-[#6D4AFF]/15">
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMobileSearchOpen(false);
                event.currentTarget.blur();
              }
            }}
            placeholder="Search videos "
            aria-label="Search videos"
            autoComplete="off"
            className="w-full min-w-0 bg-transparent py-2.5 pl-5 pr-2 text-sm text-white outline-none placeholder:text-gray-500"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="mr-1 rounded-full p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          )}

          <button
            type="submit"
            aria-label="Search"
            className="flex h-10 w-14 shrink-0 items-center justify-center border-l border-white/10 text-gray-300 transition hover:bg-[#2A2840] hover:text-white"
          >
            <Search size={19} />
          </button>
        </div>
      </form>

      <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={() => (mobileSearchOpen ? setMobileSearchOpen(false) : openMobileSearch())}
          aria-label={mobileSearchOpen ? "Close search" : "Open search"}
          aria-expanded={mobileSearchOpen}
          className={`${iconClass} sm:hidden`}
        >
          {mobileSearchOpen ? <X size={20} /> : <Search size={20} />}
        </button>

        {isAuthed ? (
          <UserMenu user={user} onLogout={handleLogout} />
        ) : (
          <Button variant="primary" onClick={() => navigate("/login")} className="!px-4 !py-2">
            <LogIn size={16} />
            Login
          </Button>
        )}
      </div>
    </header>
  );
}