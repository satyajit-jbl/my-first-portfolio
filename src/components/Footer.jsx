import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { FaGithub, FaLinkedin, FaEnvelope, FaEye } from "react-icons/fa";
import { BASE_URL } from "../utils/config";

const VISITOR_SESSION_KEY = "site_visitor_counted";

export const Footer = () => {
  const [visitorCount, setVisitorCount] = useState(null);
  const hasRequestedRef = useRef(false);

  useEffect(() => {
    if (hasRequestedRef.current) return;
    hasRequestedRef.current = true;

    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem(VISITOR_SESSION_KEY) === "1";
      if (!alreadyCounted) {
        sessionStorage.setItem(VISITOR_SESSION_KEY, "1");
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }

    const endpoint = alreadyCounted
      ? `${BASE_URL}/visitors`
      : `${BASE_URL}/visitors/hit`;

    fetch(endpoint, { method: alreadyCounted ? "GET" : "POST" })
      .then((res) =>
        res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))
      )
      .then((data) => {
        if (typeof data?.count === "number") {
          setVisitorCount(data.count);
        }
      })
      .catch(() => {
        if (!alreadyCounted) {
          try {
            sessionStorage.removeItem(VISITOR_SESSION_KEY);
          } catch {
            // Ignore storage access errors
          }
        }
      });
  }, []);

  return (
    <footer className="border-t border-[#252A34] bg-[#0B0D10] text-[#B3AFA6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-xl font-semibold text-[#F2EFE9] hover:text-[#C8A25A] transition-colors"
            >
              Satyajit Ghosh
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#7D7A72]">
              Full-stack developer with 15 years in banking and finance. Driven by clean architecture, historical collecting, endurance running, and visual storytelling.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#F2EFE9] mb-4">
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              <li>
                <HashLink smooth to="/#about" className="hover:text-[#C8A25A] transition-colors">
                  About
                </HashLink>
              </li>
              <li>
                <Link to="/numismatics" className="hover:text-[#C8A25A] transition-colors">
                  Numismatics
                </Link>
              </li>
              <li>
                <HashLink smooth to="/#projects" className="hover:text-[#C8A25A] transition-colors">
                  Projects
                </HashLink>
              </li>
              <li>
                <Link to="/philately" className="hover:text-[#C8A25A] transition-colors">
                  Philately
                </Link>
              </li>
              <li>
                <HashLink smooth to="/#tech" className="hover:text-[#C8A25A] transition-colors">
                  Skills
                </HashLink>
              </li>
              <li>
                <Link to="/marathon" className="hover:text-[#C8A25A] transition-colors">
                  Marathon
                </Link>
              </li>
              <li>
                <HashLink smooth to="/#contact" className="hover:text-[#C8A25A] transition-colors">
                  Contact
                </HashLink>
              </li>
              <li>
                <Link to="/photography" className="hover:text-[#C8A25A] transition-colors">
                  Photography
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3 md:flex md:flex-col md:items-end">
            <h3 className="text-xs font-semibold tracking-wider text-[#F2EFE9] mb-4">
              Connect
            </h3>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/satyajit-jbl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#252A34] text-[#B3AFA6] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
              >
                <FaGithub size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/satyajit-ghosh-09a165329/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#252A34] text-[#B3AFA6] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
              >
                <FaLinkedin size={17} />
              </a>
              <a
                href="mailto:satyajit_jbl@yahoo.com"
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#252A34] text-[#B3AFA6] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
              >
                <FaEnvelope size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#252A34] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7D7A72]">
          <p className="font-mono tabular-nums">© {new Date().getFullYear()} Satyajit Ghosh. All rights reserved.</p>
          <p className="inline-flex items-center gap-2 font-mono tabular-nums text-[#B3AFA6]">
            <FaEye size={13} className="text-[#C8A25A]" aria-hidden="true" />
            <span>
              {visitorCount !== null
                ? `${visitorCount.toLocaleString()} ${visitorCount === 1 ? "Visitor" : "Visitors"}`
                : "Visitors: —"}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};