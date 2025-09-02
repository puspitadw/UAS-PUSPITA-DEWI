// components/Theme.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false); // Tambah state untuk tracking loading

    // Cek preferensi sistem atau localStorage saat pertama kali load
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        // Default ke light mode jika tidak ada preferensi yang disimpan
        let initialTheme = false;

        if (savedTheme !== null) {
            // Jika ada saved theme, gunakan itu
            initialTheme = savedTheme === 'dark';
        } else {
            // Jika tidak ada, gunakan preferensi sistem
            initialTheme = prefersDark;
        }

        setIsDarkMode(initialTheme);
        setIsLoaded(true); // Tandai bahwa theme sudah loaded

        console.log('Theme initialized:', {
            savedTheme,
            prefersDark,
            initialTheme: initialTheme ? 'dark' : 'light'
        });
    }, []);

    // Simpan preferensi tema ke localStorage
    useEffect(() => {
        if (!isLoaded) return; // Jangan simpan sebelum initial load selesai

        const themeValue = isDarkMode ? 'dark' : 'light';
        localStorage.setItem('theme', themeValue);
        document.documentElement.classList.toggle('dark', isDarkMode);

        console.log('Theme saved to localStorage:', themeValue);
    }, [isDarkMode, isLoaded]);

    const toggleTheme = () => {
        console.log('Toggling theme from:', isDarkMode ? 'dark' : 'light', 'to:', !isDarkMode ? 'dark' : 'light');
        setIsDarkMode(prev => !prev);
    };

    const value = {
        isDarkMode,
        toggleTheme,
        isLoaded // Export isLoaded jika diperlukan komponen lain
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeContext;