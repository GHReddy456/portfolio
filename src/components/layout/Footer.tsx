import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";

const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "Hardware", to: "/hardware" },
  { label: "Software", to: "/software" },
  { label: "Research", to: "/research" },
  { label: "Achievements", to: "/achievements" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#272727] bg-[#000000] px-4 py-12 sm:px-6 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="title-2 text-white">HARI.</span>
            <p className="body-6 max-w-sm text-[#A3A3A3]">
              Gaddam Harieswar Reddy. Building complete systems across embedded hardware, computer vision, and intelligent software.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="caption-3 uppercase tracking-wider text-white">
              Destinations
            </span>
            <ul className="grid grid-cols-2 gap-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="body-6 inline-flex min-h-8 items-center gap-1 text-[#A3A3A3] transition-colors duration-300 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="caption-3 uppercase tracking-wider text-white">
              Affiliation & Venture
            </span>
            <p className="body-6 text-[#A3A3A3]">
              Integrated M.Tech in Software Engineering, Vellore Institute of Technology, Andhra Pradesh.
            </p>
            <p className="body-6 text-[#A3A3A3]">
              Co founder at ALGORA BIO SYSTEMS.
            </p>
            <a
              href="https://github.com/GHReddy456"
              target="_blank"
              rel="noopener noreferrer"
              className="body-6 inline-flex min-h-8 items-center gap-1 text-[#A3A3A3] transition-colors duration-300 hover:text-white"
            >
              <span>github.com/GHReddy456</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-[#272727] pt-6 sm:flex-row sm:items-center">
          <p className="caption-4 text-[#A3A3A3]">
            Two worlds. One mind. Limitless possibilities.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/privacy"
              className="caption-4 text-[#A3A3A3] transition-colors duration-300 hover:text-white"
            >
              Privacy policy
            </Link>
            <Link
              to="/terms"
              className="caption-4 text-[#A3A3A3] transition-colors duration-300 hover:text-white"
            >
              Terms of use
            </Link>
            <a
              href="#main-content"
              className="caption-4 text-[#A3A3A3] transition-colors duration-300 hover:text-white"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
