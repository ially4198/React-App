
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  MoonIcon,
  SunIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const NavBar = ({darkMode, toggleTheme, searchQuery, setSearchQuery}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
 

  return (
    <header
      className={`relative flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 border-b z-20 ${
        darkMode
          ? "bg-gray-900 text-white border-gray-700"
          : "bg-blue-200 text-gray-800 border-gray-200"
      }`}
    >
      {/* Left section - Hamburger */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggleMenu}
          className={`p-2 rounded-md sm:hidden ${
            darkMode ? "hover:bg-gray-900 transition " : " hover:bg-gray-100"
          }`}
        >
          {menuOpen ? (
            <XMarkIcon className="h-5 w-5" />
          ) : (
            <Bars3Icon className="h-5 w-5" />
          )}
        </button>
        <h1 className="text-sm sm:text-xl">Notepad</h1>
      </div>
      <nav className="hidden sm:flex gap-6 text-sm font-medium ">
        <Link onClick={closeMenu} to="/" className="hover:bg-indigo-500 p-2.5 rounded-xl">
          Home
        </Link>
        <Link onClick={closeMenu} to="/create" className="hover:bg-indigo-500 p-2.5 rounded-xl">
          Create Note
        </Link>
        <Link onClick={closeMenu} to="/trash" className="hover:bg-indigo-500 p-2.5 rounded-xl">
          Trash
        </Link>
      </nav>
      {/* Right section - Search + Theme Toggle */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search Bar */}
        <div
          className={` flex items-center gap-1 sm:gap-2 rounded-full px-2 py-1 sm:px-3 sm:py-1.5 border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-gray-100"
              : "bg-gray-50 border-gray-200 text-gray-700"
          }`}
        >
          <MagnifyingGlassIcon className="h-3 w-3 sm:h-5 sm:w-5" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`bg-transparent outline-none text-sm w-[50px] sm:w-[140px] ${
              darkMode ? "placeholder-gray-400" : "placeholder-gray-500"
            }`}
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={`rounded-full p-2 transition ${
            darkMode
              ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {darkMode ? (
            <SunIcon className="h-3 w-3 sm:h-5 sm:w-5" />
          ) : (
            <MoonIcon className="h-3 w-3 sm:h-5 sm:w-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className={`absolute top-full left-0 w-full px-6 py-4 space-y-3 text-sm border-b ${
            darkMode
              ? "bg-gray-900 text-gray-100 border-gray-700"
              : "bg-blue-200 text-gray-800 border-gray-200"
          } sm:hidden`}
        >
          <Link
            onClick={closeMenu} to="/"
            className="block hover:bg-indigo-500 p-2.5 rounded-xl"
          >
            Home
          </Link>
          <Link
            onClick={closeMenu} to="/create"
            className="block hover:bg-indigo-500 p-2.5 rounded-xl"
          >
            Create Note
          </Link>
          <Link
            onClick={closeMenu} to="/trash"
            className="block hover:bg-indigo-500 p-2.5 rounded-xl"
          >
            Trash
          </Link>
        </div>
      )}
    </header>
  );
};

export default NavBar;
