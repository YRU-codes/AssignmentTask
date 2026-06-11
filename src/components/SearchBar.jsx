import React from "react";
import {
  BsSearch,
  BsInfoCircle,
  BsGear,
  BsThreeDots,
  BsPlusLg,
} from "react-icons/bs";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <header className="h-[65px] flex items-center justify-between px-6  bg-sidebar-light dark:bg-gradient-to-r dark:from-[#03152d] dark:via-[#051d3d] dark:to-[#03142c] border-b border-border-light dark:border-[#0b2b54]">
      {/* Left side */}
      <div className="flex items-center gap-6 flex-1">
        <h1 className="text-[14px] font-bold text-text-primary-light dark:text-[#bed1e8] whitespace-nowrap">
          Contacts
        </h1>

        {/* Search Input with Shadow Effect */}
        <div className="relative w-full max-w-[380px]">
          <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-text-secondary-light dark:text-text-secondary-dark">
            <BsSearch size={13} className="text-text-secondary-light dark:text-text-secondary-dark" />
          </div>
          <input
            type="text"
            placeholder="Search Contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[34px] pl-10 pr-16 rounded-full bg-background-light dark:bg-[#072144]/60 border border-border-light dark:border-[#1b4b84] 
            shadow-sm dark:shadow-[0_0_10px_rgba(34,87,150,0.4)] focus:shadow-md dark:focus:shadow-[0_0_12px_rgba(34,87,150,0.4)] 
            focus:outline-none focus:border-accent dark:focus:border-[#225796] transition-all text-xs text-text-primary-light dark:text-[#d1dceb] placeholder-text-secondary-light dark:placeholder-[#bed1e8] font-semibold"
          />
          <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none">
            <span className="text-[10px] font-medium text-text-secondary-light dark:text-[#bed1e8]">
              Ctrl K
            </span>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark">
        <button className="p-1.5 hover:bg-hover-light dark:hover:bg-[#0d2d57] text-text-secondary-light dark:text-text-secondary-dark rounded-full transition-colors">
          <BsInfoCircle size={18} />
        </button>
        <button className="p-1.5 hover:bg-hover-light dark:hover:bg-[#0d2d57] text-text-secondary-light dark:text-text-secondary-dark rounded-full transition-colors">
          <BsGear size={18} />
        </button>
        <button className="p-1.5 hover:bg-hover-light dark:hover:bg-[#0d2d57] text-text-secondary-light dark:text-text-secondary-dark rounded-full transition-colors">
          <BsThreeDots size={18} />
        </button>

        <button className="ml-2 flex items-center gap-1.5 bg-transparent hover:bg-hover-light dark:hover:bg-[#0e3465] text-accent dark:text-[#4d97ff] border border-border-light dark:border-[#1b4b84] px-4 h-[34px] rounded-full text-xs font-medium transition-all shadow-sm">
          <BsPlusLg size={11} />
          Create Contact
        </button>
      </div>
    </header>
  );
};

export default SearchBar;
