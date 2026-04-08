import { Moon, MoveRight, Sun } from "lucide-react";
import LightLogo from "/logo_light.svg";
import DarkLogo from "/logo_dark.svg";
import { navLinks } from "@/constant/data";
import { toggleTheme } from "@/constant/functions";
import { useState } from "react";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState(window.location.hash || "#");

  return (
    <header className="flex items-center justify-between">
      <div className="w-60 h-20">
        <img
          src={LightLogo}
          alt="Codex logo light"
          className="w-full h-full object-contain block dark:hidden"
          loading="lazy"
        />
        <img
          src={DarkLogo}
          alt="Codex logo dark"
          className="w-full h-full object-contain hidden dark:block"
          loading="lazy"
        />
      </div>

      <nav className="font-medium flex items-center gap-5 lg:gap-8 lg:text-lg max-lg:hidden">
        {navLinks.map(({ id, title, target }) => (
          <a
            key={id}
            href={target}
            className="relative group"
            onClick={() => setActiveLink(target)}
          >
            <span
              className={
                activeLink === target ? "text-accent dark:text-accent-glow" : ""
              }
            >
              {title}
            </span>

            <span className="absolute left-0 -bottom-1.5 h-0.5 w-full bg-linear-to-r from-primary-dark to-primary-light scale-x-0 group-hover:scale-x-100 origin-left transition-all ease-in-out duration-500"></span>
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <span
          className="p-2 rounded-full cursor-pointer border border-text-tertiary hover:rotate-180 transition-all ease-in-out duration-500"
          onClick={toggleTheme}
        >
          <Moon className="text-black dark:hidden" />
          <Sun className="text-white hidden dark:block" />
        </span>

        <a
          href="#contact"
          className="px-8 py-4 rounded-full flex items-center gap-3 bg-primary text-text-primary hover:text-bg-primary 
          dark:hover:text-text-primary
           border border-transparent hover:border-primary hover:bg-transparent hover:scale-105 transition-all ease-in-out duration-300 cursor-pointer max-lg:hidden"
        >
          <span>Connect</span>
          <MoveRight />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
