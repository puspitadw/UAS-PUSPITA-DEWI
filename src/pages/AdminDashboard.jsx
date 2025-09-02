import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTheme } from "../components/Theme";
import { Album, Shirt, Ticket, Grid } from "lucide-react"; 

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();

    const categories = [
        { title: "Album", path: "/admin/products/Album", icon: <Album className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" /> },
        { title: "Merch", path: "/admin/products/Merch", icon: <Shirt className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" /> },
        { title: "Tour Merch", path: "/admin/products/Tour%20Merch", icon: <Ticket className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" /> },
        { title: "Semua Produk", path: "/admin/products/all", icon: <Grid className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" /> }
    ];


    return (
        <div className={`min-h-screen flex flex-col ${isDarkMode
            ? 'bg-gradient-to-br from-gray-900 to-gray-800'
            : 'bg-gradient-to-br from-blue-50 to-yellow-50'
            }`}>
            <Header />


            <main className="flex-grow p-4 sm:p-6 md:p-8 lg:p-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 justify-items-center max-w-4xl mx-auto">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className={`w-full max-w-xs h-40 sm:h-48 md:h-56 flex flex-col items-center justify-center rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl border-2 
                                text-lg sm:text-xl md:text-2xl font-semibold cursor-pointer transition-all duration-300 transform hover:scale-105 group ${isDarkMode
                                    ? 'bg-gray-800 border-blue-700 text-white hover:bg-blue-900 hover:text-yellow-300'
                                    : 'bg-white border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-yellow-300'
                                }`}
                            onClick={() => navigate(cat.path)}
                        >
                            <div className={`mb-2 sm:mb-3 md:mb-4 transition-colors ${isDarkMode
                                ? 'text-blue-400 group-hover:text-yellow-300'
                                : 'text-blue-600 group-hover:text-yellow-300'
                                }`}>
                                {cat.icon}
                            </div>
                            <div className="text-center px-2 sm:px-4">
                                {cat.title}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default AdminDashboard;