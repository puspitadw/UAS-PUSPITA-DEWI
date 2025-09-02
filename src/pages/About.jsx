import React from 'react';
import { useTheme } from "../components/Theme";
import { Users, Code, Heart, Shield, Star, Globe, Database, Box, Package } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Navigate } from 'react-router-dom'; // Import Navigate untuk redirect

export default function AboutPage() {
    const { isDarkMode } = useTheme();

    const features = [
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Keamanan Data",
            description: "Data produk dan informasi merchandise Treasure terlindungi dengan sistem keamanan terbaik."
        },
        {
            icon: <Code className="w-8 h-8" />,
            title: "Teknologi Modern",
            description: "Dibangun dengan React dan teknologi terbaru untuk performa optimal dan pengalaman terbaik."
        },
        {
            icon: <Globe className="w-8 h-8" />,
            title: "Akses Global",
            description: "Kelola produk dari mana saja dengan antarmuka yang responsif dan mudah digunakan."
        },
        {
            icon: <Database className="w-8 h-8" />,
            title: "Manajemen Produk",
            description: "Kelola inventory, harga, dan detail produk dengan antarmuka yang intuitif."
        },
        {
            icon: <Box className="w-8 h-8" />,
            title: "Katalog Terorganisir",
            description: "Semua merchandise Treasure terorganisir rapi dalam katalog yang mudah dijelajahi."
        },
        {
            icon: <Package className="w-8 h-8" />,
            title: "Update Real-time",
            description: "Perubahan pada produk langsung terupdate secara real-time di seluruh sistem."
        }
    ];

    const teamMembers = [
        {
            name: "Admin Teume",
            role: "Product Manager",
            description: "Bertanggung jawab atas pengelolaan katalog merchandise Treasure."
        },
        {
            name: "Developer Team",
            role: "Pengembang Sistem",
            description: "Membangun dan memelihara platform Teume Vault untuk pengalaman terbaik."
        }
    ];

    return (
        <div className={`min-h-screen flex flex-col ${isDarkMode
            ? 'bg-gradient-to-br from-gray-900 via-navy-900 to-gray-900 text-white'
            : 'bg-gradient-to-br from-blue-900 via-navy-900 to-blue-900 text-white'
            }`}>

            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="flex-grow px-4 sm:px-6 py-8 mt-4">
                <div className="max-w-6xl mx-auto">

                    {/* Page Title */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl sm:text-5xl font-bold mb-6">Tentang Teume Vault</h1>
                        <p className="text-xl opacity-90 max-w-3xl mx-auto">
                            Sistem manajemen produk khusus untuk merchandise Treasure yang dirancang untuk memudahkan administrasi dan pengelolaan katalog.
                        </p>
                    </div>

                    {/* Intro Section */}
                    <section className="mb-20">
                        <div className={`rounded-3xl p-8 md:p-12 ${isDarkMode
                            ? 'bg-blue-800/30 border border-blue-700/50'
                            : 'bg-blue-600/30 border border-blue-500/50'
                            }`}>
                            <div className="flex flex-col md:flex-row items-center">
                                <div className="md:w-2/3 mb-8 md:mb-0 md:pr-8">
                                    <h2 className="text-3xl font-bold mb-6">Platform Terbaik untuk Merchandise Treasure</h2>
                                    <p className="text-lg mb-6">
                                        Teume Vault adalah sistem manajemen produk yang dirancang khusus untuk merchandise Treasure.
                                        Dengan antarmuka yang intuitif dan fitur yang lengkap, kami memudahkan Anda dalam mengelola
                                        seluruh katalog produk Treasure secara efisien dan terorganisir.
                                    </p>
                                    <div className={`inline-flex items-center px-6 py-3 rounded-full text-lg ${isDarkMode ? 'bg-yellow-500 text-blue-900' : 'bg-yellow-400 text-blue-900'}`}>
                                        <Heart className="w-6 h-6 mr-2" fill="currentColor" />
                                        <span>Dibuat dengan cinta untuk Teume</span>
                                    </div>
                                </div>
                                <div className="md:w-1/3 flex justify-center">
                                    <div className={`w-64 h-64 rounded-2xl flex items-center justify-center ${isDarkMode ? 'bg-blue-900' : 'bg-blue-800'}`}>
                                        <div className="text-center">
                                            <div className={`w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-yellow-500' : 'bg-yellow-400'}`}>
                                                <Star className="w-10 h-10 text-blue-900" fill="currentColor" />
                                            </div>
                                            <p className="text-2xl font-bold">Teume Vault</p>
                                            <p className="opacity-90">Since 2023</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Features Section */}
                    <section className="mb-20">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Mengapa Memilih Teume Vault?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className={`rounded-2xl p-6 transition-all hover:scale-[1.02] ${isDarkMode
                                        ? 'bg-blue-800/20 border border-blue-700/30 hover:border-yellow-500/50'
                                        : 'bg-blue-600/20 border border-blue-500/30 hover:border-yellow-400/50'
                                        }`}
                                >
                                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-5 ${isDarkMode ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                        {feature.icon}
                                    </div>
                                    <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
                                    <p className="opacity-80">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Mission Section */}
                    <section className="mb-20">
                        <div className={`rounded-3xl p-10 ${isDarkMode
                            ? 'bg-blue-800/30 border border-blue-700/50'
                            : 'bg-blue-600/30 border border-blue-500/50'
                            }`}>
                            <h2 className="text-3xl font-bold mb-8 text-center">Misi Kami</h2>
                            <p className="text-xl text-center mb-10 max-w-4xl mx-auto">
                                Memberikan pengalaman terbaik dalam mengelola merchandise Treasure dengan antarmuka yang intuitif,
                                fitur yang lengkap, dan keamanan data yang terjamin.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                                <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-blue-700/50' : 'bg-blue-500/50'}`}>
                                    <div className="text-4xl font-bold mb-2">100%</div>
                                    <p>Kepuasan Pengguna</p>
                                </div>
                                <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-blue-700/50' : 'bg-blue-500/50'}`}>
                                    <div className="text-4xl font-bold mb-2">24/7</div>
                                    <p>Ketersediaan Sistem</p>
                                </div>
                                <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-blue-700/50' : 'bg-blue-500/50'}`}>
                                    <div className="text-4xl font-bold mb-2">1000+</div>
                                    <p>Produk Terkelola</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Team Section */}
                    <section className="mb-20">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Tim Kami</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {teamMembers.map((member, index) => (
                                <div
                                    key={index}
                                    className={`rounded-2xl p-8 ${isDarkMode
                                        ? 'bg-blue-800/20 border border-blue-700/30'
                                        : 'bg-blue-600/20 border border-blue-500/30'
                                        }`}
                                >
                                    <div className="flex items-center mb-6">
                                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mr-5 ${isDarkMode ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                            <Users className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-2xl">{member.name}</h3>
                                            <p className={`text-lg ${isDarkMode ? 'text-yellow-400' : 'text-yellow-300'}`}>{member.role}</p>
                                        </div>
                                    </div>
                                    <p className="text-lg opacity-80">{member.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Tech Stack Section */}
                    <section>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Teknologi yang Digunakan</h2>
                        <div className={`rounded-3xl p-10 ${isDarkMode
                            ? 'bg-blue-800/30 border border-blue-700/50'
                            : 'bg-blue-600/30 border border-blue-500/50'
                            }`}>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                                <div>
                                    <div className={`w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                        <span className="font-bold text-xl">React</span>
                                    </div>
                                    <p className="text-lg font-medium">React</p>
                                </div>
                                <div>
                                    <div className={`w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                        <span className="font-bold text-xl">Tailwind</span>
                                    </div>
                                    <p className="text-lg font-medium">Tailwind CSS</p>
                                </div>
                                <div>
                                    <div className={`w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                        <span className="font-bold text-xl">Router</span>
                                    </div>
                                    <p className="text-lg font-medium">React Router</p>
                                </div>
                                <div>
                                    <div className={`w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                        <span className="font-bold text-xl">Lucide</span>
                                    </div>
                                    <p className="text-lg font-medium">Lucide Icons</p>
                                </div>
                            </div>
                        </div>
                    </section>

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