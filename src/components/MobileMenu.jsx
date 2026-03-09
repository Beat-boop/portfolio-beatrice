import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const MobileMenu = ({ isOpen, onClose, navLinks }) => {
    const location = useLocation();

    useEffect(() => {
        onClose();
    }, [location]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-40 md:hidden">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="fixed right-0 top-0 h-full w-64 bg-white dark:bg-gray-900 shadow-xl transform transition-transform duration-300">
                <div className="flex flex-col h-full pt-20 px-4">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-all duration-300 ${location.pathname === link.path
                                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                                    }`}
                            >
                                <Icon className="text-xl" />
                                <span className="font-medium">{link.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default MobileMenu;