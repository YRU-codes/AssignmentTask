import React from 'react';
import { BsList, BsSun, BsBell, BsSearch } from 'react-icons/bs';
import ThemeToggle from './ThemeToggle';

const BottomNav = ({ onMenuClick }) => {
    return (
        <footer className="lg:hidden h-[72px] bg-sidebar-light dark:bg-background-dark border-t border-border-light dark:border-white/5 flex items-center justify-between px-8 text-text-secondary-light dark:text-white/60 z-50">
            <button onClick={onMenuClick} className="p-2 hover:text-white transition-colors">
                <BsList size={24} />
            </button>

            <div className="flex items-center gap-10">
                <ThemeToggle />
                <button className="p-2 hover:text-accent dark:hover:text-white transition-colors relative">
                    <BsBell size={24} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light dark:border-background-dark"></span>
                </button>
                <button className="p-2 hover:text-white transition-colors">
                    <BsSearch size={24} />
                </button>
            </div>

            <div className="w-10 h-10 rounded-full overflow-hidden border border-border-light dark:border-white/10">
                <img src="https://i.pravatar.cc/150?u=me" alt="User" />
            </div>
        </footer>
    );
};

export default BottomNav;
