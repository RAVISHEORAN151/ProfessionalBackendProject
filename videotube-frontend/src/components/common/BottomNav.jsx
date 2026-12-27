import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Home, Compass, Library, UserRound } from "lucide-react";

function Item({ name, path, icon: Icon, end }) {
  return (
    <NavLink
      to={path}
      end={end}
      className={({ isActive }) =>
        `flex min-w-0 flex-1 flex-col items-center gap-1 text-[11px] font-medium transition ${
          isActive ? "text-white" : "text-gray-400"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`flex h-7 w-12 items-center justify-center rounded-full transition ${
              isActive ? "bg-[#6D4AFF]" : ""
            }`}
          >
            <Icon size={20} />
          </span>
          <span className="max-w-full truncate">{name}</span>
        </>
      )}
    </NavLink>
  );
}

export default function BottomNav() {
  const navigate = useNavigate();
  const { user, isAuthed } = useSelector((state) => state.auth);

  const handleUpload = () => {
    if (isAuthed) {
      navigate("/upload");
    } else {
      navigate("/login", { state: { from: { pathname: "/upload" } } });
    }
  };

  const profilePath =
    isAuthed && user?.username ? `/channel/${user.username}` : "/login";

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex h-16 items-center rounded-2xl border border-white/10 bg-[#1B1A27]/90 px-1 shadow-2xl shadow-black/50 backdrop-blur-lg md:hidden"
    >
      <Item name="Home" path="/" icon={Home} end />
      <Item name="Subs" path="/subscriptions" icon={Compass} />

      <div className="flex flex-1 justify-center">
        <button
          type="button"
          onClick={handleUpload}
          aria-label="Upload video"
          className="h-12 w-12 rounded-full transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A991FF] active:scale-95"
        >
          <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="upload-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#9d63e0" />
                <stop offset="1" stopColor="#3c14ae" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="24" fill="url(#upload-gradient)" />
            <circle
              cx="24"
              cy="24"
              r="19"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.2"
              strokeWidth="0.5"
            />
            <path
              d="M24 16 V32 M16 24 H32"
              stroke="#fff"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <Item name="Library" path="/library" icon={Library} />
      <Item name="Me" path={profilePath} icon={UserRound} />
    </nav>
  );
}