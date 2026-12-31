import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function MaintenancePage() {
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/repos/satyajit-jbl/my-first-portfolio/commits?per_page=1")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0 && data[0]?.commit?.committer?.date) {
          const updatedDate = new Date(data[0].commit.committer.date);
          setLastUpdated(
            updatedDate.toLocaleString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F2EFE9] flex flex-col items-center justify-center text-center px-6 py-24">
      <p className="font-mono text-sm text-[#C8A25A] mb-3">404</p>
      <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-[#F2EFE9] max-w-lg">
        This page couldn’t be found.
      </h1>
      <p className="mt-4 text-base text-[#B3AFA6] max-w-md leading-relaxed">
        The link you followed may be moved, updated, or still under preparation.
      </p>

      {lastUpdated && (
        <p className="mt-5 font-mono text-xs tabular-nums text-[#7D7A72]">
          Repository last updated {lastUpdated}
        </p>
      )}

      <Link
        to="/"
        className="mt-9 inline-flex items-center gap-2 rounded-md bg-[#C8A25A] px-6 py-3 text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>
    </div>
  );
}
