import LightLogo from "/logo_light.svg";
import DarkLogo from "/logo_dark.svg";
import { Moon, MoveRight, Sun } from "lucide-react";
import { navLinks } from "@/constant/data";
import { toggleTheme } from "@/constant/functions";

const Navbar = () => {
  return (
    <header className="flex items-center justify-between">
      <div className="w-60 h-20">
        <img
          src={LightLogo}
          alt="light logo"
          className="block dark:hidden w-full h-full object-cover"
        />
        <img
          src={DarkLogo}
          alt="Dark logo"
          className="hidden dark:block w-full h-full object-cover"
        />
      </div>

      <nav className="flex items-center gap-5 lg:gap-7 text-text-tertiary dark:text-text-primary lg:text-lg font-medium">
        {navLinks.map(({ id, title, target }) => (
          <a
            key={id}
            href={target}
            className="hover:text-blue-500 transition-all ease-in-out duration-300"
          >
            {title}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <span
          className="p-2 border border-text-tertiary rounded-full cursor-pointer"
          onClick={toggleTheme}
        >
          <Moon className="text-black hover:rotate-180 transition-all ease-in-out duration-500 dark:hidden" />

          <Sun className="text-white hover:rotate-180 transition-all ease-in-out duration-500 hidden dark:block" />
        </span>

        <button
          className="px-6 py-3 mx24 rounded-full flex items-center gap-3 text-text-primary hover:text-bg-primary hover:dark:text-accent dark:text-text-primary 
        bg-primary border border-transparent hover:bg-transparent hover:border-primary hover:scale-105 transition-all ease-in-out duration-300 cursor-pointer"
        >
          <span>Connect</span>
          <MoveRight />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
