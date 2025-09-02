import { useNavigate } from "react-router-dom";
import React from 'react';
import { Package, ArrowRight, Star, Heart, Moon, Sun } from "lucide-react";
import { useTheme } from "../components/Theme"; // Import useTheme
import Footer from "../components/Footer";

export default function LandingPage() {
    const navigate = useNavigate();
    const { isDarkMode, toggleTheme } = useTheme(); // Gunakan hook useTheme

    // Komponen Diamond (Treasure) Icon - sama seperti di Header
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

    return (
        <div className={`min-h-screen flex flex-col ${isDarkMode
            ? 'bg-gradient-to-br from-gray-900 via-navy-900 to-gray-900 text-white'
            : 'bg-gradient-to-br from-blue-900 via-navy-900 to-blue-900 text-white'
            }`}>
            {/* Header */}
            <header className="p-4 sm:p-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 ${isDarkMode ? 'bg-yellow-500' : 'bg-yellow-400'
                            }`}>
                            {/* Ganti Shield dengan DiamondIcon */}
                            <DiamondIcon size={20} className="sm:w-6 sm:h-6" />
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold">Teume Vault</h1>
                    </div>

                    {/* Tombol Toggle Tema */}
                    <button
                        onClick={toggleTheme}
                        className={`p-2 sm:p-3 rounded-xl transition-all ${isDarkMode
                            ? 'bg-yellow-500 text-blue-900 hover:bg-yellow-400'
                            : 'bg-blue-700 text-white hover:bg-blue-600'
                            }`}
                        aria-label="Toggle dark mode"
                    >
                        {isDarkMode ? <Sun size={18} className="sm:w-5 sm:h-5" /> : <Moon size={18} className="sm:w-5 sm:h-5" />}
                    </button>
                </div>
            </header>

            {/* Main Content - Split Layout */}
            <main className="flex-grow flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                    {/* Kiri: Foto Treasure yang Diperbesar - TAMPIL DI ATAS PADA MOBILE */}
                    <div className="flex justify-center lg:justify-start order-1 lg:order-1">
                        <div className="relative">
                            {/* Foto utama */}
                            <div className={`w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 ${isDarkMode
                                ? 'shadow-yellow-500/30 border-yellow-500/20'
                                : 'shadow-yellow-400/30 border-yellow-400/20'
                                }`}>
                                <img
                                    src="./foto/ot10.jpg"
                                    alt="Treasure Group"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Efek decorative */}
                            <div className={`absolute -bottom-4 -left-4 w-24 h-24 sm:w-32 sm:h-32 rounded-full -z-10 ${isDarkMode ? 'bg-yellow-500/20' : 'bg-yellow-400/20'
                                }`}></div>
                            <div className={`absolute -top-4 -right-4 w-20 h-20 sm:w-24 sm:h-24 rounded-full -z-10 ${isDarkMode ? 'bg-blue-600/30' : 'bg-blue-600/30'
                                }`}></div>

                            {/* Element decorative */}
                            <div className={`absolute -top-3 -left-3 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-yellow-500' : 'bg-yellow-400'
                                }`}>
                                <Heart className="text-blue-900 w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" />
                            </div>

                            <div className="absolute -bottom-3 -right-3 bg-blue-600 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center">
                                <Star className="text-white w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" />
                            </div>
                        </div>
                    </div>

                    {/* Kanan: Konten Tulisan - TAMPIL DI BAWAH PADA MOBILE */}
                    <div className="text-center lg:text-left order-2 lg:order-2">
                        {/* Hero Section */}
                        <div className="mb-6 sm:mb-10">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
                                Sistem Manajemen Produk
                            </h2>
                            <p className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl mx-auto lg:mx-0">
                                Kelola katalog merchandise Treasure dengan mudah dan efisien
                            </p>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 gap-4 sm:gap-6 mb-6 sm:mb-10">
                            <div className={`backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border transition-all hover:scale-[1.02] ${isDarkMode
                                ? 'bg-white/5 border-white/10 hover:border-yellow-500/50'
                                : 'bg-white/10 border-white/10 hover:border-yellow-400/50'
                                }`}>
                                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-3 sm:mb-4 mx-auto lg:mx-0 ${isDarkMode ? 'bg-blue-800' : 'bg-blue-700'
                                    }`}>
                                    <Package className="text-yellow-400 w-5 h-5 sm:w-7 sm:h-7" />
                                </div>
                                <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3">Manajemen Produk</h3>
                                <p className="opacity-80 text-sm sm:text-base">Tambah, edit, dan atur semua merchandise Treasure dalam satu platform terpadu</p>
                            </div>
                        </div>

                        {/* Login Button */}
                        <div className="space-y-4 sm:space-y-6">
                            <button
                                onClick={() => navigate("/login")}
                                className={`group font-bold text-base sm:text-lg px-6 sm:px-10 py-3 sm:py-5 rounded-xl sm:rounded-2xl transition-all transform hover:scale-105 flex items-center justify-center lg:justify-start mx-auto lg:mx-0 w-full sm:w-auto shadow-lg ${isDarkMode
                                    ? 'bg-yellow-500 text-blue-900 hover:bg-yellow-400 shadow-yellow-500/30'
                                    : 'bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-yellow-400/30'
                                    }`}
                            >
                                <span>Masuk ke Dashboard Admin</span>
                                <ArrowRight className="ml-2 sm:ml-3 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform w-4 h-4 sm:w-6 sm:h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Background Elements */}
            <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
                <div className={`absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 rounded-full blur-3xl ${isDarkMode ? 'bg-yellow-500/10' : 'bg-yellow-400/10'
                    }`}></div>
                <div className="absolute bottom-1/3 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
            </div>
        </div>
    );
}