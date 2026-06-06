import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { BsSun, BsMoonStars } from 'react-icons/bs';

const ThemeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-active-light dark:hover:bg-active-dark transition-all duration-300 text-text-secondary-light dark:text-text-secondary-dark"
            aria-label="Toggle Theme"
        >
            {isDarkMode ? <BsSun size={20} /> : <BsMoonStars size={20} />}
        </button>
    );
};

export default ThemeToggle;
