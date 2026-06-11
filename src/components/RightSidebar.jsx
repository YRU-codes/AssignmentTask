import React from 'react';
import { BsSearch, BsBell, BsCheckCircle, BsSun, BsTranslate } from 'react-icons/bs';
import ThemeToggle from './ThemeToggle';

const RightSidebar = () => {
    return (
        <aside className="w-[72px] flex flex-col items-center py-8 gap-10 bg-background-light dark:bg-background-dark border-l border-border-light dark:border-border-dark hidden xl:flex">
            {/* Flag icon placeholder */}
            <div className="w-7 h-5 bg-blue-900 rounded-sm flex items-center justify-center text-[8px] text-white font-bold cursor-pointer overflow-hidden border border-white/20">
                <div className="w-full h-full bg-red-600 flex flex-col justify-between">
                    <div className="h-1 bg-white"></div>
                    <div className="h-1 bg-white"></div>
                </div>
            </div>

            <div className="flex flex-col items-center gap-8 text-text-secondary-light dark:text-text-secondary-dark">
                <button className="hover:text-accent transition-colors"><BsSearch size={22} /></button>
                <button className="hover:text-accent transition-colors relative">
                    <BsBell size={22} />
                    <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-background-light dark:border-background-dark"></div>
                </button>
                <button className="hover:text-accent transition-colors"><BsCheckCircle size={22} /></button>
                <ThemeToggle />
            </div>
        </aside>
    );
};

export default RightSidebar;
