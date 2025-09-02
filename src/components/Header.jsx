import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingBag, User, LogOut, Moon, Sun, Disc, Shirt, MapPin, Info } from "lucide-react";
import { useTheme } from "./Theme";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const isAdmin = localStorage.getItem("role") === "admin";
    const { isDarkMode, toggleTheme } = useTheme();

    const handleLogout = () => {
        localStorage.removeItem("role");
        localStorage.removeItem("isLoggedIn");
        navigate("/");
    };

    // Komponen Diamond (Treasure) Icon
    const DiamondIcon = ({ size = 28, className = "" }) => (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            className={className}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M12 2L2 9L12 22L22 9L12 2Z"
                fill="#1e3a8a" // Biru dongker
                stroke="#FBBF24" // Kuning
                strokeWidth="1.5"
            />
        </svg>
    );

    // Warna untuk ikon
    const lightIconColor = "#1e3a8a"; // Biru dongker (untuk mode terang)
    const darkIconColor = "#FBBF24"; // Kuning (untuk mode gelap)
    const buttonIconColor = "#FBBF24"; // Kuning (untuk tombol navigasi)
    const iconContainerColor = "#1e3a8a"; // Biru dongker

    // Fungsi untuk mendapatkan warna ikon berdasarkan tema
    const getIconColor = () => {
        return isDarkMode ? darkIconColor : lightIconColor;
    };

    return (
        <header className={`sticky top-0 z-50 ${isDarkMode
            ? 'bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-lg border-b border-gray-700'
            : 'bg-gradient-to-br from-blue-50 to-yellow-50 text-gray-900 shadow-lg border-b border-blue-200'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3">
                        <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shadow-md`}
                            style={{ backgroundColor: iconContainerColor }}>
                            <DiamondIcon size={24} className="text-yellow-300" />
                        </div>
                        <div className="flex flex-col">
                            <span className={`text-lg md:text-xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-navy-900'}`}>
                                Teume Vault
                            </span>
                            <span className={`text-xs ${isDarkMode ? 'text-blue-200' : 'text-navy-700'}`}>
                                Admin System
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-4">
                        {/* Navigation Links */}
                        <Link
                            to="/about"
                            className={`px-3 py-2 rounded-lg font-medium transition-colors hover:bg-opacity-10 ${isDarkMode ? 'hover:bg-gray-500' : 'hover:bg-blue-200'}`}
                            style={{ color: getIconColor() }}
                        >
                            About
                        </Link>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full transition-all hover:bg-opacity-10 hover:bg-gray-500"
                            aria-label="Toggle dark mode"
                        >
                            {isDarkMode ?
                                <Sun size={20} style={{ color: getIconColor() }} /> :
                                <Moon size={20} style={{ color: getIconColor() }} />
                            }
                        </button>

                        {isLoggedIn && isAdmin ? (
                            <div className="flex items-center space-x-3">
                                {/* Logout Button */}
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center p-2 rounded-full transition-colors hover:bg-opacity-10 hover:bg-gray-500"
                                    title="Logout"
                                >
                                    <LogOut size={20} style={{ color: getIconColor() }} />
                                </button>

                                {/* Profile Icon */}
                                <div className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-10 hover:bg-gray-500">
                                    <User size={16} style={{ color: getIconColor() }} />
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={handleLogout}
                                className="flex items-center p-2 rounded-full transition-colors hover:bg-opacity-10 hover:bg-gray-500"
                                title="Logout"
                            >
                                <LogOut size={20} style={{ color: getIconColor() }} />
                            </button>
                        )}
                    </nav>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-3">
                        {/* Theme Toggle (Mobile) */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full transition-all hover:bg-opacity-10 hover:bg-gray-500"
                            aria-label="Toggle dark mode"
                        >
                            {isDarkMode ?
                                <Sun size={20} style={{ color: getIconColor() }} /> :
                                <Moon size={20} style={{ color: getIconColor() }} />
                            }
                        </button>

                        {/* Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`p-2 rounded-lg`}
                            style={{ backgroundColor: iconContainerColor }}
                        >
                            {isMenuOpen ?
                                <X size={24} style={{ color: buttonIconColor }} /> :
                                <Menu size={24} style={{ color: buttonIconColor }} />
                            }
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className={`md:hidden pb-4 mt-3 rounded-xl backdrop-blur-sm ${isDarkMode
                        ? 'bg-gray-800/95 border border-gray-700 shadow-lg'
                        : 'bg-white/95 border border-blue-100 shadow-lg'
                        }`}>
                        <div className="flex flex-col space-y-2 p-3">
                            {/* Navigation Links Mobile */}
                            <Link
                                to="/about"
                                className={`flex items-center px-4 py-3 rounded-lg transition-colors hover:bg-opacity-10 ${isDarkMode ? 'hover:bg-gray-500' : 'hover:bg-blue-200'}`}
                                style={{ color: getIconColor() }}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Info size={20} className="mr-3" style={{ color: getIconColor() }} />
                                About
                            </Link>

                            <div className={`border-t my-2 ${isDarkMode ? 'border-gray-700' : 'border-blue-100'}`}></div>

                            {isLoggedIn && isAdmin ? (
                                <>
                                    {/* Logout Button Mobile */}
                                    <button
                                        onClick={() => {
                                            handleLogout();
                                            setIsMenuOpen(false);
                                        }}
                                        className="flex items-center px-4 py-3 rounded-lg transition-all hover:bg-opacity-10 hover:bg-gray-500"
                                        style={{ color: getIconColor() }}
                                    >
                                        <LogOut size={20} className="mr-3" style={{ color: getIconColor() }} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setIsMenuOpen(false);
                                    }}
                                    className="flex items-center px-4 py-3 rounded-lg transition-all hover:bg-opacity-10 hover:bg-gray-500"
                                    style={{ color: getIconColor() }}
                                >
                                    <LogOut size={20} className="mr-3" style={{ color: getIconColor() }} />
                                    Logout
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;