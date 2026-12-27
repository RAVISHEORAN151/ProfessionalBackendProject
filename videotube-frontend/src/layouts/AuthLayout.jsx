import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-[#0F0E17] px-4 py-8">
      <div className="flex w-full max-w-5xl justify-center">
        <Outlet />
      </div>
    </main>
  );
}