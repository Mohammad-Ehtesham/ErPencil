import React from "react";
import { Link } from "react-router-dom";
import { MENU_ITEMS_LEFT, MENU_ITEMS_RIGHT } from "../static/constant";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <>
      <div className="flex justify-between items-center py-6 px-5 text-primary bg-background sticky top-0 z-50">
        {/* Logo */}
        <h1 className="font-bold text-3xl">
          <Link to="/">Orbitly</Link>
        </h1>

        {/* Center Navigation */}
        <ul className="flex gap-7">
          {MENU_ITEMS_LEFT.map((item, index) => (
            <li
              key={index}
              className="relative group cursor-pointer font-bold text-lg"
            >
              <Link to={item.path} className="relative z-10">
                {item.label}
              </Link>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-0 h-0 bg-accent rounded-full transition-all duration-300 group-hover:w-12 group-hover:h-12"></span>
              </span>
            </li>
          ))}
        </ul>

        {/* Right Section - Theme Toggle + Navigation */}
        <div className="flex items-center gap-6">
          {/* Theme Toggle - Now with better visibility */}
          <div className="flex items-center">
            <ThemeToggle />
          </div>

          {/* Right Navigation */}
          <ul className="flex gap-5">
            {MENU_ITEMS_RIGHT.map((item, index) => (
              <li
                key={index}
                className={`relative group cursor-pointer font-bold text-lg ${
                  item.label === "Sign In" ? "animate-pulse text-cta" : ""
                }`}
              >
                <Link to={item.path} className="relative z-10">
                  {item.label}
                </Link>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-0 h-0 bg-accent rounded-full transition-all duration-300 group-hover:w-12 group-hover:h-12"></span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
