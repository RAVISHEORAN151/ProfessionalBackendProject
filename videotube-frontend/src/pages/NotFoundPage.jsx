import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

import { Button } from "../components/ui";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#0F0E17] px-4 text-center text-white">
      <h1 className="text-7xl font-extrabold tracking-tight text-[#6D4AFF] sm:text-8xl">
        404
      </h1>
      <h2 className="mt-4 text-2xl font-bold">Page not found</h2>
      <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" onClick={() => navigate(-1)}>
          <ArrowLeft size={17} />
          Go back
        </Button>
        <Button variant="action" onClick={() => navigate("/")}>
          <Home size={17} />
          Back to home
        </Button>
      </div>
    </main>
  );
}