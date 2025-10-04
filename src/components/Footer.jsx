import React from "react";
import { FOOTER_DATA } from "../static/constant";

const Footer = () => {
  const { contact, socialLinks, bottomText } = FOOTER_DATA;

  return (
    <footer className="relative w-full text-primary py-16 px-6 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10 text-2xl font-medium">
        <div className="flex flex-col space-y-3">
          <h3 className="text-xl font-semibold text-cta animate-textSlideIn">
            Contact
          </h3>
          <ul className="space-y-1 text-secondary animate-textSlideIn">
            {contact.map((item, idx) => (
              <li key={idx} className="relative group cursor-pointer">
                <span className="relative z-10">{item.value}</span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-0 h-0 bg-accent rounded-full transition-all duration-300 group-hover:w-12 group-hover:h-12"></span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col space-y-3 text-2xl font-medium">
          <h3 className="text-xl font-semibold text-cta animate-textSlideIn">
            Follow Us
          </h3>
          <ul className="space-y-1 text-secondary animate-textSlideIn">
            {socialLinks.map((link, idx) => (
              <li
                key={idx}
                className="relative group cursor-pointer"
                onClick={() => window.open(link.url, "_blank")}
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-0 h-0 bg-accent rounded-full transition-all duration-300 group-hover:w-12 group-hover:h-12"></span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-16 text-center max-w-7xl mx-auto">
        <h2 className="text-[clamp(3rem,10vw,8rem)] font-extrabold text-cta leading-tight tracking-tight transition-transform transition-colors duration-500 hover:text-secondary hover:scale-105 animate-pulse">
          {bottomText}
        </h2>
      </div>
      <div className="mt-8 border-t border-accent pt-6 text-center">
        <p className="text-accent">
          &copy; {new Date().getFullYear()} Orbitly. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
