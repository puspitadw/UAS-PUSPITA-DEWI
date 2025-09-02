import { useState } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";
import { LogIn, Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useTheme } from "../components/Theme";
import Footer from "../components/Footer";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();

  // Akun Admin Default
  const adminAccount = { username: "admin", password: "123456" };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (
        username === adminAccount.username &&
        password === adminAccount.password
      ) {
        // ✅ Simpan sebagai boolean dengan JSON.stringify
        localStorage.setItem("isAuthenticated", JSON.stringify(true));
        localStorage.setItem("role", "admin");

        setIsLoading(false);
        navigate("/admin"); // redirect ke dashboard setelah login
      } else {
        setIsLoading(false);
        alert("Username atau password salah!");
      }
    }, 1000);
  };

  // --- Diamond Icon ---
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
        fill="#1e3a8a"
        stroke="#FBBF24"
        strokeWidth="1.5"
      />
    </svg>
  );

  return (
    <div
      className={`min-h-screen flex flex-col ${isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900"
        }`}
    >
      {/* Header */}
      <header className="pt-3 pb-2 px-4 sm:pt-4 sm:pb-2 sm:px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 ${isDarkMode ? "bg-yellow-500" : "bg-yellow-400"
                }`}
            >
              <DiamondIcon size={20} className="sm:w-6 sm:h-6" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Teume Vault
            </h1>
          </div>

          {/* Toggle Theme */}
          <button
            onClick={toggleTheme}
            className={`p-1.5 sm:p-2 rounded-lg transition-all ${isDarkMode
                ? "bg-yellow-500 text-blue-900 hover:bg-yellow-400"
                : "bg-blue-700 text-white hover:bg-blue-600"
              }`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? (
              <Sun size={18} className="sm:w-5 sm:h-5" />
            ) : (
              <Moon size={18} className="sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center px-3 py-4 sm:px-4 sm:py-6">
        <div
          className={`backdrop-blur-md rounded-xl sm:rounded-2xl shadow-xl overflow-hidden w-full max-w-xs sm:max-w-sm border ${isDarkMode
              ? "bg-gray-800/80 border-gray-700/50"
              : "bg-white/10 border-white/20"
            }`}
        >
          {/* Header Form */}
          <div
            className={`p-4 sm:p-5 text-center ${isDarkMode
                ? "bg-gradient-to-r from-gray-800 to-gray-900"
                : "bg-gradient-to-r from-blue-800 to-blue-900"
              }`}
          >
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 ${isDarkMode ? "bg-yellow-500" : "bg-yellow-400"
                }`}
            >
              <DiamondIcon size={24} className="sm:w-7 sm:h-7" />
            </div>
            <h2
              className={`text-lg sm:text-xl font-bold mb-1 sm:mb-2 ${isDarkMode ? "text-yellow-400" : "text-yellow-300"
                }`}
            >
              Admin Login
            </h2>
            <p
              className={
                isDarkMode
                  ? "text-gray-300 text-xs sm:text-sm"
                  : "text-blue-100 text-xs sm:text-sm"
              }
            >
              Masuk ke sistem manajemen Teume Vault
            </p>
          </div>

          {/* Form */}
          <div className="p-4 sm:p-6">
            <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
              <div>
                <label
                  className={`block font-semibold mb-1.5 sm:mb-2 text-xs sm:text-sm ${isDarkMode ? "text-gray-300" : "text-white"
                    }`}
                >
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Masukkan username admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 transition-all text-xs sm:text-sm border ${isDarkMode
                      ? "bg-gray-700/80 border-gray-600 placeholder-gray-400"
                      : "bg-blue-800/50 border-blue-600"
                    }`}
                  required
                />
              </div>

              <div>
                <label
                  className={`block font-semibold mb-1.5 sm:mb-2 text-xs sm:text-sm ${isDarkMode ? "text-gray-300" : "text-white"
                    }`}
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password admin"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 transition-all pr-10 sm:pr-12 text-xs sm:text-sm border ${isDarkMode
                        ? "bg-gray-700/80 border-gray-600 placeholder-gray-400"
                        : "bg-blue-800/50 border-blue-600"
                      }`}
                    required
                  />
                  <button
                    type="button"
                    className={`absolute right-2.5 sm:right-3 top-1/2 transform -translate-y-1/2 transition-colors ${isDarkMode
                        ? "text-gray-400 hover:text-yellow-500"
                        : "text-blue-300 hover:text-yellow-400"
                      }`}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={16} className="sm:w-4.5 sm:h-4.5" />
                    ) : (
                      <Eye size={16} className="sm:w-4.5 sm:h-4.5" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full font-bold py-2.5 sm:py-3 rounded-lg transform transition-all duration-200 flex items-center justify-center text-xs sm:text-sm ${isDarkMode
                    ? "bg-yellow-500 text-blue-900 hover:bg-yellow-400"
                    : "bg-yellow-400 text-blue-900 hover:bg-yellow-300"
                  } ${isLoading ? "opacity-80 cursor-not-allowed" : "hover:scale-105"
                  }`}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div
                      className={`animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 mr-1.5 sm:mr-2 ${isDarkMode ? "border-blue-800" : "border-blue-900"
                        }`}
                    ></div>
                    <span>Memproses...</span>
                  </div>
                ) : (
                  <>
                    <span>Login</span>
                    <LogIn className="ml-1.5 sm:ml-2" size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Back to Landing */}
            <div className="mt-4 sm:mt-5 text-center">
              <button
                onClick={() => navigate("/")}
                className={`transition-colors text-xs ${isDarkMode
                    ? "text-gray-400 hover:text-yellow-500"
                    : "text-blue-300 hover:text-yellow-400"
                  }`}
              >
                ← Kembali ke Halaman Utama
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Background */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div
          className={`absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 rounded-full blur-3xl ${isDarkMode ? "bg-yellow-500/10" : "bg-yellow-400/10"
            }`}
        ></div>
        <div
          className={`absolute bottom-1/3 right-1/4 w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl ${isDarkMode ? "bg-blue-700/20" : "bg-blue-600/20"
            }`}
        ></div>
      </div>
    </div>
  );
}

export default Login;
