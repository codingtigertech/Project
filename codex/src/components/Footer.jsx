import LightLogo from "/logo_light.svg";
import DarkLogo from "/logo_dark.svg";
import { content, navLinks, socialIcons } from "@/constant/data";
import { Tooltip } from "react-tooltip";
import { useState } from "react";
import toast from "react-hot-toast";

const Footer = () => {
  const [email, setEmail] = useState(
    localStorage.getItem("subscribed-email") || "",
  );

  const [subscribedEmail, setSubscribedEmail] = useState(
    localStorage.getItem("subscribed-email") || "",
  );

  const handleSubscribe = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return toast.error("Enter a valid email address!");
    }

    localStorage.setItem("subscribed-email", email);
    toast.success("Subscribed to the newsletter!");
  };

  const removeSubscribe = () => {
    localStorage.removeItem("subscribed-email");
    setEmail("");
    setSubscribedEmail("");
    toast("Un-Subscribed from Newsletter !");
  };

  return (
    <footer className="pt-20">
      <div className="columns-1 lg:columns-2">
        <div className="space-y-5 break-inside-avoid">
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

          <p className="text-justify max-w-md pl-5">{content.footer.para}</p>

          <nav className="flex items-center gap-5 pl-5 text-sm max-lg:hidden">
            {navLinks.map(({ id, title, target }) => (
              <a
                key={id}
                href={target}
                className="font-medium text-text-tertiary dark:text-text-primary/90 hover:text-accent-glow hover:underline transition-all ease-in-out duration-300"
              >
                {title}
              </a>
            ))}
          </nav>
        </div>

        <div className="break-inside-avoid space-y-5 max-lg:ml-5">
          <h3 className="text-xl font-medium">{content.newsletter.heading}</h3>

          <p>{content.newsletter.para}</p>

          <div className="flex items-center max-lg:flex-wrap gap-3 pr-5">
            <input
              type="text"
              name="email"
              className={`input-field ${subscribedEmail ? "text-text-secondary" : ""}`}
              placeholder="Enter Your Email..."
              onChange={(e) => setEmail(e.target.value)}
              value={email ? email : ""}
              readOnly={subscribedEmail ? true : false}
            />
            <button
              type="button"
              className="mt-3 py-4 w-full lg:w-60 rounded-sm hover:scale-105 transition-all ease-in-out duration-300 cursor-pointer text-text-primary hover:text-bg-primary bg-primary dark:hover:text-text-primary border border-transparent hover:bg-transparent hover:border-primary"
              onClick={subscribedEmail ? removeSubscribe : handleSubscribe}
            >
              {subscribedEmail ? "Remove" : "Subscribe"}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-text-secondary p-5 flex max-lg:flex-col-reverse justify-between items-center">
        <p className="text-text-tertiary dark:text-text-secondary max-lg:text-center max-lg:mt-7">
          {content.copyright}
        </p>

        <div className="flex items-center gap-7">
          {socialIcons.map(({ id, icon, title, link }) => {
            const Icon = icon;

            return (
              <a
                key={id}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                data-tooltip-id="icon"
                data-tooltip-content={title}
              >
                <Icon className="w-8 h-8 cursor-pointer hover:scale-105 transition-all ease-in-out duration-300 hover:text-primary" />
                <Tooltip id="icon" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
