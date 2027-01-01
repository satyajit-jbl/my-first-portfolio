import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const navLinks = [
  { name: "Home", to: "/#home", isHash: true },
  { name: "About", to: "/#about", isHash: true },
  { name: "Projects", to: "/#projects", isHash: true },
  { name: "Skills", to: "/#tech", isHash: true },
  { name: "Hobbies", to: "/hobby", isHash: false },
  { name: "Contact", to: "/#contact", isHash: true },
];

function BrandEmblem() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="#12151B"
        stroke="#C8A25A"
        strokeWidth="1.5"
      />
      <circle
        cx="20"
        cy="20"
        r="14.25"
        stroke="#C8A25A"
        strokeOpacity="0.38"
        strokeWidth="0.75"
        strokeDasharray="1.5 2"
      />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fill="#F2EFE9"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="14"
        fontWeight="600"
        letterSpacing="0.06em"
      >
        SG
      </text>
    </svg>
  );
}

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (link) => {
    if (!link.isHash) {
      return (
        location.pathname === link.to ||
        (link.to === "/hobby" &&
          ["/numismatics", "/philately", "/marathon", "/photography", "/planted-tank"].some((p) =>
            location.pathname.startsWith(p)
          ))
      );
    }
    if (link.to === "/#home") {
      return location.pathname === "/" && (!location.hash || location.hash === "#home");
    }
    return location.pathname === "/" && location.hash === link.to.replace("/", "");
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-[#0B0D10]/94 backdrop-blur-md border-b border-[#252A34]"
          : "bg-[#0B0D10]/82 backdrop-blur-sm border-b border-[#252A34]/60"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Custom brass coin-seal monogram emblem */}
        <Link
          to="/"
          aria-label="Satyajit Ghosh — Home"
          className="group inline-flex items-center shrink-0 rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10]"
        >
          <BrandEmblem />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center md:gap-4 lg:gap-7">
          {navLinks.map((link) => {
            const active = isActive(link);
            const classes = `relative py-1 text-[13px] lg:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A] rounded after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#C8A25A] after:transition-all after:duration-200 ${
              active
                ? "text-[#F2EFE9] after:w-full"
                : "text-[#B3AFA6] hover:text-[#F2EFE9] after:w-0 hover:after:w-full"
            }`;
            return link.isHash ? (
              <HashLink key={link.name} smooth to={link.to} className={classes}>
                {link.name}
              </HashLink>
            ) : (
              <Link key={link.name} to={link.to} className={classes}>
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {/* <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="hidden md:inline-flex items-center justify-center rounded-md border border-[#C8A25A]/70 bg-transparent md:px-3.5 lg:px-4 py-2 text-xs font-semibold tracking-wide text-[#C8A25A] hover:bg-[#C8A25A] hover:text-[#0B0D10] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
          >
            Resume
          </a> */}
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
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md text-[#F2EFE9] hover:bg-[#171B22] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[#252A34] bg-[#0B0D10]/98 backdrop-blur-md px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link);
              const classes = `py-3 text-base font-medium border-b border-[#252A34]/60 transition-colors ${
                active ? "text-[#C8A25A]" : "text-[#F2EFE9] hover:text-[#C8A25A]"
              }`;
              return link.isHash ? (
                <HashLink
                  key={link.name}
                  smooth
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={classes}
                >
                  {link.name}
                </HashLink>
              ) : (
                <Link
                  key={link.name}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={classes}
                >
                  {link.name}
                </Link>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="mt-4 inline-flex items-center justify-center rounded-md bg-[#C8A25A] px-5 py-3 text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors"
            >
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
