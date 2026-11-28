import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export const MainLayout = () => (
  <div className="flex min-h-screen flex-col bg-crema text-gray-900">
    <Navbar />
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <Outlet />
    </main>
  </div>
);
