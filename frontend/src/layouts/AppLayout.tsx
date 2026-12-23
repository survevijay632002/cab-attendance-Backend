import { Outlet } from "react-router-dom";
import Navbar from "../components/ui/navbar.tsx";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-page text-ink ">
      <Navbar />
      <main className="mx-auto w-full max-w-[1400px] p-4 tab:p-6 laptop:p-8 desktop:p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
