import React from 'react';
import { BsSearch, BsInfoCircle, BsGear, BsThreeDots, BsPlusLg } from 'react-icons/bs';

const SearchBar = ({ onMenuClick, searchQuery, setSearchQuery }) => {
    return (
        <header className="h-[72px] flex items-center justify-between px-4 sm:px-8 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark z-10 shrink-0">
            <div className="flex items-center flex-1 gap-12">
                <div className="flex items-center gap-4">
                    <label className="text-[20px] lg:text-[24px] font-bold whitespace-nowrap">Contacts</label>
                </div>

                <div className="relative w-full max-w-xl group hidden md:block">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-text-secondary-light dark:text-text-secondary-dark">
                        <BsSearch size={16} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search Contacts..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-11 pl-12 pr-16 rounded-full bg-sidebar-light/50 dark:bg-sidebar-dark/50 border border-border-light dark:border-border-dark focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-sm glass"
                    />
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark bg-white/5">
                            Ctrl K
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 lg:gap-4">
                <div className="hidden lg:flex items-center gap-1 text-text-secondary-light dark:text-text-secondary-dark mr-4">
                    <button className="p-2 hover:bg-active-light dark:hover:bg-active-dark rounded-full transition-all">
                        <BsInfoCircle size={20} />
                    </button>
                    <button className="p-2 hover:bg-active-light dark:hover:bg-active-dark rounded-full transition-all">
                        <BsGear size={20} />
                    </button>
                    <button className="p-2 hover:bg-active-light dark:hover:bg-active-dark rounded-full transition-all">
                        <BsThreeDots size={20} />
                    </button>
                </div>

                <div className="lg:hidden flex items-center mr-2">
                    <button className="p-2 text-text-secondary-light dark:text-text-secondary-dark hover:bg-active-light dark:hover:bg-active-dark rounded-full transition-all">
                        <BsThreeDots size={24} />
                    </button>
                </div>

                <button className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-xl lg:rounded-full text-sm font-semibold transition-all shadow-lg shadow-accent/25 shrink-0">
                    <BsPlusLg size={14} />
                    <span className="hidden sm:inline">Create Contact</span>
                    <span className="sm:hidden">Create</span>
                </button>

                <div className="w-10 h-10 rounded-full overflow-hidden border border-border-light dark:border-border-dark cursor-pointer shadow-md shrink-0 hidden lg:block">
                    <img src="https://i.pravatar.cc/150?u=me" alt="User" className="w-full h-full object-cover" />
                </div>
            </div>
        </header>
    );
};

export default SearchBar;
