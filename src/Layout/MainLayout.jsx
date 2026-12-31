import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F2EFE9] flex flex-col">
      {/* Subtle ambient obsidian depth — matte, no neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 50% at 50% 0%, rgba(200, 162, 90, 0.055) 0%, rgba(11, 13, 16, 0) 65%), #0B0D10",
        }}
      />

      <Navbar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
