import React from "react";
import { useTheme } from "@/hooks/useTheme";
import { navLinks } from "@/data/navLinks";
import { profile } from "@/data/profile";

const Navbar: React.FC<{ projectsOnly?: boolean }> = ({
  projectsOnly = false,
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav>
      <div className="wrap">
        <a className="logo" href={projectsOnly ? "./" : "#top"}>
          {profile.shortName}
        </a>
        <div className="right">
          {navLinks.map((link) => (
            <a key={link.href} className="plink" href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="btn glow nav-contact" href="#contact">
            Contact me
          </a>
          <span className="sep" />
          <button
            className="icon"
            id="thm"
            type="button"
            aria-label={
              theme === "dark" ?
                "Switch to light theme"
              : "Switch to dark theme"
            }
            onClick={toggleTheme}
          >
            {theme === "dark" ?
              <svg viewBox="0 0 24 24" id="thmi">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            : <svg viewBox="0 0 24 24" id="thmi">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M19.07 4.93l-1.42 1.42M6.35 17.65l-1.42 1.42" />
              </svg>
            }
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
