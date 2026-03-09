import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-110"
            aria-label="Toggle theme"
        >
            {isDarkMode ? (
                <FaSun className="text-yellow-400 text-xl" />
            ) : (
                <FaMoon className="text-gray-700 text-xl" />
            )}
        </button>
    );
};

export default ThemeToggle;