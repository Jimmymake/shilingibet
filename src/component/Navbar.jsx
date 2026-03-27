import { MdKeyboardArrowDown } from "react-icons/md";
import { Link } from "react-router-dom";
import { useState } from "react";
import BaseClass from "../services/BaseClass";
import AuthToggle from "./auth/AuthToggle";
import SearchModal from "./home/SearchModal";
import { FiSearch } from "react-icons/fi";
import { RiMenuUnfold3Line, RiMenuFold3Line } from "react-icons/ri";
import { RiChat3Fill } from "react-icons/ri";

export default function Navbar({
  collapsed,
  setCollapsed,
  isMobile,
  onChatClick,
  chatOpen,
}) {
  const [openSearch, setOpenSearch] = useState(false);
  const base = new BaseClass();

  return (
    <header
      className="w-full h-16 bg-secondary text-textColor px-3 md:px-4 shadow-sm flex items-center py-2 justify-between sticky top-0 z-50 "
      aria-label="Site navigation"
    >
      {/* Left: Logo */}
      <div className="flex items-center">
        {!isMobile && (
          <div className="flex justify-start px-2 mr-4">
            <div
              onClick={() => setCollapsed?.((prev) => !prev)}
              className="cursor-pointer p-1 rounded-md hover:bg-[#141E24] border-4 border-black"
              role="button"
            >
              {collapsed ? (
                <RiMenuUnfold3Line
                  size={20}
                  className="text-[rgb(151,137,205)]/90"
                />
              ) : (
                <RiMenuFold3Line
                  size={20}
                  className="text-[rgb(151,137,205)]/90"
                />
              )}
            </div>
          </div>
        )}
        <Link to="/" className="flex items-center">
          <img src="/shilingibet.png" alt="Logo" className="w-24 md:w-28" />
        </Link>
      </div>
      {/* Right: Authenticated or Guest */}
      {base.isAuthenticated() ? (
        <div className="flex items-center gap-3">
          {/* Search Icon */}
          <div
            onClick={() => setOpenSearch(true)}
            className="w-10 h-10 bg-[#0C0E1B] border-4 border-black rounded-lg flex items-center justify-center cursor-pointer hover:brightness-125"
          >
            <FiSearch className="text-lg text-textColor" />
          </div>
          {/* Deposit */}
          <Link
            to="/deposit"
            className="bg-primary text-black lg:px-3 lg:py-1 px-3 py-1 flex items-center justify-center
             cursor-pointer text-sm md:text-base font-bold rounded-md hover:brightness-110 transition"
          >
            Deposit
          </Link>

          {/* Profile (large devices only) */}
          <Link to="/profile" className="hidden lg:block">
            <div
              className="flex items-center gap-2 border-2 lg:border-4 border-black
               px-3 py-1 lg:px-4 lg:py-2 rounded-xl h-9 lg:h-auto"
            >
              <img
                src="/prof-1.png"
                className="h-6 w-6 rounded-full border-2 border-[rgb(151,137,205)]"
                alt="Profile"
              />
              <MdKeyboardArrowDown className="text-[rgb(151,137,205)]/90 inline" />
            </div>
          </Link>
          {!chatOpen && (
            <button
              onClick={onChatClick}
              className="hidden lg:flex items-center justify-center border-2 lg:border-4 border-black
      px-3 py-1 lg:px-4 lg:py-2 rounded-xl h-9 lg:h-auto transition-all hover:brightness-110 cursor-pointer"
            >
              <RiChat3Fill className="text-[rgb(151,137,205)]/90 text-xl" />
            </button>
          )}
        </div>
      ) : (
        <AuthToggle />
      )}
      {/* Search Modal */}
      <SearchModal isOpen={openSearch} onClose={() => setOpenSearch(false)} />
    </header>
  );
}
