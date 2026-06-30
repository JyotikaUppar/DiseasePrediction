import React, { useRef, useEffect, useState } from "react";
import LoginBtn from "./Login_Button";
import LogoHorizontal from "../img/logo.svg";
import { useGlobalContext } from "./Context";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Disease Predictor", to: "/disease-predictor" },
  { label: "Doctors", to: "/doctors" },
  { label: "Medicines", to: "/medicines" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const { currentUser } = useGlobalContext();
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdownMenu = () => setDropdown((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `mw-nav-link${isActive ? " active" : ""}`;

  return (
    <>
      <header className="mw-nav">
        <div className="mw-container h-full flex items-center justify-between">
          <NavLink to="/" className="mw-brand" aria-label="MediWare home">
            <img
              src={LogoHorizontal}
              alt="MediWare logo"
              className="mw-brand__logo"
            />
            <span className="mw-brand__name">MediWare</span>
          </NavLink>

          {/* Desktop nav — links on the right */}
          <nav className="hidden lg:flex items-center gap-1 ml-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
            {currentUser && (
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
            )}
            <div className="ml-3">
              <LoginBtn />
            </div>
          </nav>

          <button
            aria-label={dropdown ? "Close menu" : "Open menu"}
            aria-expanded={dropdown}
            className="mw-menu-button"
            onClick={toggleDropdownMenu}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="w-6 h-6"
            >
              {dropdown ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {dropdown && (
          <div
            ref={dropdownRef}
            className="mw-mobile-menu"
          >
            <nav className="mw-container py-4 flex flex-col items-start gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `mw-nav-link py-2${isActive ? " active" : ""}`
                  }
                  onClick={() => setDropdown(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              {currentUser && (
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `mw-nav-link py-2${isActive ? " active" : ""}`
                  }
                  onClick={() => setDropdown(false)}
                >
                  Dashboard
                </NavLink>
              )}
              <div className="pt-3 border-t border-slate-100 mt-2 w-full">
                <LoginBtn />
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
