import { Link, Outlet, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const links = [
  { to: "/philately/rare-stamps", label: "Rare Stamps" },
  { to: "/philately/first-day-covers", label: "First Day Covers" },
  { to: "/philately/expo-visit", label: "Expo Visits" },
  { to: "/philately/awards", label: "Awards" },
];

export default function Philately() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F2EFE9] pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row gap-6 lg:gap-8">
        <aside className="lg:w-72 shrink-0 flex flex-col gap-5 lg:border-r lg:border-[#252A34] lg:pr-8 pb-5 lg:pb-0 border-b border-[#252A34] lg:border-b-0">
          <div className="flex items-start justify-between gap-4 lg:block">
            <div>
              <p className="text-xs font-medium text-[#C8A25A] mb-1.5">Collection</p>
              <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">Philately</h1>
              <p className="mt-2 text-sm leading-relaxed text-[#B3AFA6] max-w-xl">
                Explore rare stamps, first day covers, expo visits, and awards—a journey through postal history.
              </p>
            </div>
            <Link
              to="/hobby"
              className="lg:hidden inline-flex items-center gap-1.5 rounded-md border border-[#252A34] bg-[#12151B] px-3 py-2 text-xs font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft size={14} />
              Hobbies
            </Link>
          </div>

          <nav aria-label="Philately sections" className="flex flex-wrap lg:flex-col gap-2 lg:gap-1">
            {links.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-md px-3.5 py-2 lg:py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#C8A25A]/15 text-[#C8A25A] border border-[#C8A25A]/40 lg:border-transparent"
                      : "text-[#B3AFA6] border border-[#252A34] lg:border-transparent hover:bg-[#171B22] hover:text-[#F2EFE9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            to="/hobby"
            className="hidden lg:inline-flex items-center justify-center gap-2 rounded-md border border-[#252A34] bg-[#12151B] px-4 py-2.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Hobbies
          </Link>
        </aside>

        <main className="flex-1 min-w-0">
          {location.pathname === "/philately" ? (
            <div className="rounded-xl border border-[#252A34] bg-[#12151B] p-8 sm:p-12 text-center">
              <p className="font-display text-2xl text-[#F2EFE9]">Explore the Stamp Archive</p>
              <p className="mt-2 text-sm text-[#7D7A72]">
                Select a category above to browse rare stamps, covers, expos, and awards.
              </p>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}
