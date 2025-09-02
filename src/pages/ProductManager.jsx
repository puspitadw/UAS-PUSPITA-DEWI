import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Tag, Grid, Plus, X, Upload, Edit, Trash2, Search, Filter, ArrowUpDown, ArrowLeft } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/Card";
import { useTheme } from "../components/Theme";

const ProductManager = () => {
    const { kategori } = useParams();
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();

    const [products, setProducts] = useState([]);
    const [sidebarCategories, setSidebarCategories] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState("Semua");

    // State untuk fitur pencarian, filter, dan sorting
    const [searchQuery, setSearchQuery] = useState("");
    const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
    const [sortOption, setSortOption] = useState("default");
    const [showFilters, setShowFilters] = useState(false);

    // Modal tambah produk
    const [showAddForm, setShowAddForm] = useState(false);
    const [newProduct, setNewProduct] = useState({
        nama: "",
        kategori: kategori === "all" ? "" : kategori || "",
        tipe: "",
        harga: "",
        deskripsi: "",
        imgBase64: ""
    });

    // State untuk edit produk
    const [editingProduct, setEditingProduct] = useState(null);
    const [showEditForm, setShowEditForm] = useState(false);

    const itemsPerPage = 6;

    // Load data dari localStorage atau JSON (sekali saat kategori berubah)
    useEffect(() => {
        const storedProducts = localStorage.getItem("products");

        if (storedProducts) {
            try {
                const parsed = JSON.parse(storedProducts);
                // Normalisasi data untuk memastikan semua field ada
                const normalized = parsed.map((p) => ({
                    id: p.id || Date.now(),
                    nama: p.nama || p.name || "Produk tanpa nama",
                    kategori: p.kategori || "Uncategorized",
                    tipe: p.tipe || "",
                    harga: p.harga || 0,
                    deskripsi: p.deskripsi || p.description || "",
                    imgUrl: p.imgUrl || p.gambar || p.imgBase64 || ""
                }));
                setProducts(normalized);
            } catch (err) {
                console.error("Error parsing products:", err);
            }
        } else {
            // Pertama kali: sync dari JSON ke localStorage supaya 1 sumber data
            fetch("/data/collection.json")
                .then((res) => res.json())
                .then((data) => {
                    // Pastikan ada field nama (beberapa mungkin pakai name)
                    const normalized = data.map((p) => ({
                        id: p.id || Date.now(),
                        nama: p.nama || p.name || "Produk tanpa nama",
                        kategori: p.kategori || "Uncategorized",
                        tipe: p.tipe || "",
                        harga: p.harga || 0,
                        deskripsi: p.deskripsi || p.description || "",
                        imgUrl: p.imgUrl || p.gambar || ""
                    }));
                    localStorage.setItem("products", JSON.stringify(normalized));
                    setProducts(normalized);
                })
                .catch((error) => {
                    console.error("Error loading products:", error);
                });
        }
    }, [kategori]);

    // Ambil tipe unik untuk sidebar
    useEffect(() => {
        const filteredData = kategori === "all"
            ? products
            : products.filter((item) => item.kategori === kategori);

        const uniqueCategories = [
            "Semua",
            ...new Set(filteredData.map((item) => item.tipe).filter(Boolean)),
        ];
        setSidebarCategories(uniqueCategories);
    }, [products, kategori]);

    // Fungsi untuk filter produk berdasarkan subkategori
    const filterBySubCategory = useCallback((subCategory) => {
        setSelectedCategory(subCategory);
        setCurrentPage(1);
    }, []);

    // Gunakan useMemo untuk computed filtered products - INI PERBAIKAN UTAMA
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Filter berdasarkan kategori utama
        if (kategori && kategori !== "all") {
            result = result.filter(product => product.kategori === kategori);
        }

        // Filter berdasarkan subkategori
        if (selectedCategory && selectedCategory !== "Semua") {
            result = result.filter(product => product.tipe === selectedCategory);
        }

        // Pencarian berdasarkan nama
        if (searchQuery) {
            const query = searchQuery.toLowerCase().trim();
            result = result.filter(product => {
                const nama = product.nama || "";
                const deskripsi = product.deskripsi || "";

                return nama.toLowerCase().includes(query) ||
                    deskripsi.toLowerCase().includes(query);
            });
        }

        // Filter berdasarkan harga
        if (priceFilter.min) {
            const minPrice = parseInt(priceFilter.min);
            result = result.filter(product => (product.harga || 0) >= minPrice);
        }

        if (priceFilter.max) {
            const maxPrice = parseInt(priceFilter.max);
            result = result.filter(product => (product.harga || 0) <= maxPrice);
        }

        // Sorting
        switch (sortOption) {
            case "price-asc":
                result.sort((a, b) => (a.harga || 0) - (b.harga || 0));
                break;
            case "price-desc":
                result.sort((a, b) => (b.harga || 0) - (a.harga || 0));
                break;
            case "name-asc":
                result.sort((a, b) => (a.nama || "").localeCompare(b.nama || ""));
                break;
            case "name-desc":
                result.sort((a, b) => (b.nama || "").localeCompare(a.nama || ""));
                break;
            default:
                // Default sorting (biasanya berdasarkan ID atau tidak diurutkan)
                break;
        }

        return result;
    }, [products, kategori, selectedCategory, searchQuery, priceFilter.min, priceFilter.max, sortOption]);

    // --- Upload gambar & convert ke Base64 ---
    const handleImageUpload = (e, isEdit = false) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validasi opsional (ukuran & tipe)
        const maxSizeMB = 2;
        if (file.size > maxSizeMB * 1024 * 1024) {
            alert(`Ukuran gambar maksimal ${maxSizeMB} MB`);
            e.target.value = "";
            return;
        }
        const allowed = ["image/jpeg", "image/png", "image/webp"];
        if (!allowed.includes(file.type)) {
            alert("Format gambar harus JPG/PNG/WebP");
            e.target.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            if (isEdit) {
                setEditingProduct(prev => ({ ...prev, imgBase64: reader.result }));
            } else {
                setNewProduct((prev) => ({ ...prev, imgBase64: reader.result }));
            }
        };
        reader.readAsDataURL(file);
    };

    // Tambah produk baru (simpan ke localStorage, tidak ke JSON)
    const handleAddProduct = () => {
        if (
            !newProduct.nama ||
            !newProduct.kategori ||
            !newProduct.tipe ||
            !newProduct.harga ||
            !newProduct.imgBase64
        ) {
            alert("Harap isi semua field wajib dan upload gambar!");
            return;
        }

        const newItem = {
            id: Date.now(),
            nama: newProduct.nama,
            kategori: newProduct.kategori,
            tipe: newProduct.tipe,
            harga: parseInt(newProduct.harga, 10),
            imgUrl: newProduct.imgBase64,
            deskripsi: newProduct.deskripsi || "Tidak ada deskripsi"
        };

        const existing = JSON.parse(localStorage.getItem("products")) || [];
        const updated = [...existing, newItem];

        localStorage.setItem("products", JSON.stringify(updated));
        setProducts(updated);

        // Reset form
        setShowAddForm(false);
        setNewProduct({
            nama: "",
            kategori: kategori === "all" ? "" : kategori || "",
            tipe: "",
            harga: "",
            deskripsi: "",
            imgBase64: ""
        });

        alert("Produk berhasil ditambahkan!");
    };

    // Fungsi untuk menghapus produk
    const handleDeleteProduct = (productId) => {
        if (window.confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
            const updatedProducts = products.filter(product => product.id !== productId);
            localStorage.setItem("products", JSON.stringify(updatedProducts));
            setProducts(updatedProducts);
            alert("Produk berhasil dihapus!");
        }
    };

    // Fungsi untuk membuka form edit produk
    const handleEditProduct = (product) => {
        setEditingProduct({
            ...product,
            imgBase64: product.imgUrl // Gunakan imgUrl yang sudah ada
        });
        setShowEditForm(true);
    };

    // Fungsi untuk menyimpan perubahan produk
    const handleUpdateProduct = () => {
        if (
            !editingProduct.nama ||
            !editingProduct.kategori ||
            !editingProduct.tipe ||
            !editingProduct.harga ||
            !editingProduct.imgBase64
        ) {
            alert("Harap isi semua field wajib!");
            return;
        }

        const updatedProducts = products.map(product => {
            if (product.id === editingProduct.id) {
                return {
                    ...product,
                    nama: editingProduct.nama,
                    kategori: editingProduct.kategori,
                    tipe: editingProduct.tipe,
                    harga: parseInt(editingProduct.harga, 10),
                    imgUrl: editingProduct.imgBase64,
                    deskripsi: editingProduct.deskripsi || "Tidak ada deskripsi"
                };
            }
            return product;
        });

        localStorage.setItem("products", JSON.stringify(updatedProducts));
        setProducts(updatedProducts);

        setShowEditForm(false);
        setEditingProduct(null);
        alert("Produk berhasil diperbarui!");
    };

    // Reset semua filter
    const resetFilters = () => {
        setSearchQuery("");
        setPriceFilter({ min: "", max: "" });
        setSortOption("default");
        setSelectedCategory("Semua");
    };

    // Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
    const handleNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

    // Classes untuk tema gelap/terang
    const bgGradient = isDarkMode
        ? 'bg-gradient-to-br from-gray-900 to-gray-800'
        : 'bg-gradient-to-br from-blue-50 to-yellow-50';

    const textColor = isDarkMode ? 'text-white' : 'text-blue-900';
    const cardBg = isDarkMode ? 'bg-gray-800' : 'bg-white';
    const cardBorder = isDarkMode ? 'border-gray-700' : 'border-blue-200';
    const inputBg = isDarkMode ? 'bg-gray-700 text-white' : 'border border-blue-200';
    const buttonPrimary = isDarkMode
        ? 'bg-blue-700 text-white hover:bg-blue-600'
        : 'bg-blue-600 text-white hover:bg-blue-500';
    const buttonSecondary = isDarkMode
        ? 'bg-gray-700 text-white hover:bg-gray-600'
        : 'bg-white border border-blue-200 text-blue-900 hover:bg-blue-50';
    const filterBadge = isDarkMode
        ? 'bg-blue-800 text-blue-200'
        : 'bg-blue-100 text-blue-800';
    const iconColor = isDarkMode ? 'text-gray-400' : 'text-gray-400';

    return (
        <div className={`min-h-screen flex flex-col ${bgGradient}`}>
            <Header />
            <main className="flex-grow p-3 sm:p-4 md:p-6 max-w-7xl mx-auto w-full">
                <div className="mb-4 sm:mb-6">
                    {/* Header dengan judul, search, filter, sorting, dan tombol tambah produk dalam satu baris */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                        <h1 className={`text-xl sm:text-2xl font-bold capitalize flex-shrink-0 ${textColor}`}>
                            <Grid className="inline-block mr-1 sm:mr-2" size={20} />
                            {kategori === "all" ? "Semua Produk" : kategori}
                        </h1>

                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full lg:w-auto">
                            {/* Tombol Back */}
                            <button
                                onClick={() => navigate("/admin")}
                                className={`flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl transition-colors flex-shrink-0 whitespace-nowrap text-xs sm:text-sm ${buttonPrimary} shadow-md`}
                            >
                                <ArrowLeft size={16} className="mr-1 sm:mr-1.5" />
                                Kembali
                            </button>

                            {/* Pencarian */}
                            <div className="relative flex-1 min-w-[150px] sm:min-w-[200px]">
                                <Search className={`absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 ${iconColor}`} size={18} />
                                <input
                                    type="text"
                                    placeholder="Cari produk..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className={`w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg} placeholder-gray-400`}
                                />
                            </div>

                            {/* Tombol Filter */}
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className={`flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl transition-colors flex-shrink-0 text-xs sm:text-sm ${buttonSecondary}`}
                            >
                                <Filter size={16} className="mr-1 sm:mr-1.5" />
                                Filter
                            </button>

                            {/* Dropdown Sorting */}
                            <div className="relative w-full sm:w-auto flex-shrink-0">
                                <select
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                    className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 pr-8 sm:pr-10 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 appearance-none text-xs sm:text-sm ${inputBg}`}
                                >
                                    <option value="default">Urutkan</option>
                                    <option value="price-asc">Harga: Rendah ke Tinggi</option>
                                    <option value="price-desc">Harga: Tinggi ke Rendah</option>
                                    <option value="name-asc">Nama: A-Z</option>
                                    <option value="name-desc">Nama: Z-A</option>
                                </select>
                                <ArrowUpDown className={`absolute right-2.5 sm:right-3 top-1/2 transform -translate-y-1/2 pointer-events-none ${iconColor}`} size={18} />
                            </div>

                            {/* Tombol Tambah Produk */}
                            <button
                                onClick={() => setShowAddForm(true)}
                                className={`flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl transition-colors flex-shrink-0 whitespace-nowrap text-xs sm:text-sm ${buttonPrimary} shadow-md`}
                            >
                                <Plus size={16} className="mr-1 sm:mr-1.5" />
                                Tambah Produk
                            </button>

                        </div>
                    </div>

                    {/* Panel Filter (muncul saat tombol Filter diklik) */}
                    {showFilters && (
                        <div className={`mt-3 sm:mt-4 p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-md border ${cardBg} ${cardBorder}`}>
                            <div className="flex justify-between items-center mb-3 sm:mb-4">
                                <h3 className={`font-semibold text-sm sm:text-base ${textColor}`}>
                                    Filter Lanjutan
                                </h3>
                                <button
                                    onClick={resetFilters}
                                    className={`text-xs sm:text-sm ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`}
                                >
                                    Reset Filter
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                {/* Filter Harga Minimum */}
                                <div>
                                    <label className={`block text-xs sm:text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>
                                        Harga Minimum
                                    </label>
                                    <div className="relative">
                                        <span className={`absolute left-2.5 sm:left-3 top-2 sm:top-2.5 font-medium text-xs sm:text-sm ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Rp</span>
                                        <input
                                            type="number"
                                            value={priceFilter.min}
                                            onChange={(e) => setPriceFilter({ ...priceFilter, min: e.target.value })}
                                            className={`w-full pl-8 sm:pl-10 pr-2.5 sm:pr-3 py-2 sm:py-2 rounded-lg focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm ${inputBg}`}
                                            placeholder="0"
                                            min="0"
                                        />
                                    </div>
                                </div>

                                {/* Filter Harga Maksimum */}
                                <div>
                                    <label className={`block text-xs sm:text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>
                                        Harga Maksimum
                                    </label>
                                    <div className="relative">
                                        <span className={`absolute left-2.5 sm:left-3 top-2 sm:top-2.5 font-medium text-xs sm:text-sm ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Rp</span>
                                        <input
                                            type="number"
                                            value={priceFilter.max}
                                            onChange={(e) => setPriceFilter({ ...priceFilter, max: e.target.value })}
                                            className={`w-full pl-8 sm:pl-10 pr-2.5 sm:pr-3 py-2 sm:py-2 rounded-lg focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm ${inputBg}`}
                                            placeholder="9999999"
                                            min="0"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Info Filter Aktif */}
                    <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                        {selectedCategory !== "Semua" && (
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs rounded-full ${filterBadge}`}>
                                Kategori: {selectedCategory}
                                <button
                                    onClick={() => setSelectedCategory("Semua")}
                                    className={`ml-1 ${isDarkMode ? 'text-blue-300 hover:text-blue-100' : 'text-blue-600 hover:text-blue-800'}`}
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        )}

                        {searchQuery && (
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs rounded-full ${filterBadge}`}>
                                Pencarian: "{searchQuery}"
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className={`ml-1 ${isDarkMode ? 'text-blue-300 hover:text-blue-100' : 'text-blue-600 hover:text-blue-800'}`}
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        )}

                        {priceFilter.min && (
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs rounded-full ${filterBadge}`}>
                                Min: Rp{priceFilter.min}
                                <button
                                    onClick={() => setPriceFilter({ ...priceFilter, min: "" })}
                                    className={`ml-1 ${isDarkMode ? 'text-blue-300 hover:text-blue-100' : 'text-blue-600 hover:text-blue-800'}`}
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        )}

                        {priceFilter.max && (
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs rounded-full ${filterBadge}`}>
                                Max: Rp{priceFilter.max}
                                <button
                                    onClick={() => setPriceFilter({ ...priceFilter, max: "" })}
                                    className={`ml-1 ${isDarkMode ? 'text-blue-300 hover:text-blue-100' : 'text-blue-600 hover:text-blue-800'}`}
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        )}

                        {sortOption !== "default" && (
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs rounded-full ${filterBadge}`}>
                                {sortOption === "price-asc" && "Harga: Rendah ke Tinggi"}
                                {sortOption === "price-desc" && "Harga: Tinggi ke Rendah"}
                                {sortOption === "name-asc" && "Nama: A-Z"}
                                {sortOption === "name-desc" && "Nama: Z-A"}
                                <button
                                    onClick={() => setSortOption("default")}
                                    className={`ml-1 ${isDarkMode ? 'text-blue-300 hover:text-blue-100' : 'text-blue-600 hover:text-blue-800'}`}
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        )}
                    </div>

                    <p className={`text-xs sm:text-sm mt-2 sm:mt-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {filteredProducts.length} produk ditemukan
                    </p>
                </div>

                {/* Modal Tambah Produk */}
                {showAddForm && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center overflow-y-auto p-3 sm:p-4 md:p-6">
                        <div className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 w-full max-w-3xl shadow-2xl border mt-8 sm:mt-16 mb-6 sm:mb-10 ${cardBg} ${isDarkMode ? 'border-gray-700' : 'border-blue-100'}`}>
                            <div className="flex justify-between items-start mb-4 sm:mb-6 pb-4 sm:pb-5 border-b border-blue-100">
                                <div>
                                    <h2 className={`text-xl sm:text-2xl font-bold ${textColor}`}>
                                        Tambah Produk Baru
                                    </h2>
                                    <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                                        Lengkapi informasi produk di bawah ini
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowAddForm(false)}
                                    className={`p-1.5 sm:p-2 rounded-full transition-colors ${isDarkMode ? 'text-gray-400 hover:text-gray-600 hover:bg-gray-700' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                                {/* Kolom Kiri */}
                                <div className="space-y-4 sm:space-y-6">
                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Nama Produk *</label>
                                        <input
                                            type="text"
                                            value={newProduct.nama}
                                            onChange={(e) => setNewProduct({ ...newProduct, nama: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                            placeholder="Masukkan nama produk"
                                        />
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Kategori *</label>
                                        <select
                                            value={newProduct.kategori}
                                            onChange={(e) => setNewProduct({ ...newProduct, kategori: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                        >
                                            <option value="">Pilih Kategori</option>
                                            <option value="Album">Album</option>
                                            <option value="Merch">Merch</option>
                                            <option value="Tour Merch">Tour Merch</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Tipe/Subkategori *</label>
                                        <input
                                            type="text"
                                            value={newProduct.tipe}
                                            onChange={(e) => setNewProduct({ ...newProduct, tipe: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                            placeholder="Contoh: Chapter One"
                                        />
                                        <p className={`text-xs mt-1.5 sm:mt-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`}>Masukkan jenis atau edisi produk</p>
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Harga (Rp) *</label>
                                        <div className="relative">
                                            <span className={`absolute left-3 sm:left-4 top-2.5 sm:top-3.5 font-medium text-xs sm:text-sm ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Rp</span>
                                            <input
                                                type="number"
                                                value={newProduct.harga}
                                                onChange={(e) => setNewProduct({ ...newProduct, harga: e.target.value })}
                                                className={`w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                                placeholder="0"
                                                min="0"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Kolom Kanan */}
                                <div className="space-y-4 sm:space-y-6">
                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Upload Gambar *</label>
                                        <div className={`border-2 border-dashed rounded-lg p-3 sm:p-4 md:p-5 text-center hover:border-blue-400 transition-colors cursor-pointer relative ${isDarkMode ? 'border-gray-600 hover:border-blue-500' : 'border-blue-200'}`}>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => handleImageUpload(e, false)}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                id="image-upload"
                                            />
                                            {newProduct.imgBase64 ? (
                                                <div className="flex flex-col items-center">
                                                    <img
                                                        src={newProduct.imgBase64}
                                                        alt="Preview"
                                                        className="w-full h-32 sm:h-40 md:h-44 object-contain rounded-lg mb-2 sm:mb-3 border"
                                                    />
                                                    <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>Klik untuk mengganti gambar</p>
                                                </div>
                                            ) : (
                                                <div className="py-4 sm:py-5 md:py-6">
                                                    <Upload className={`mx-auto mb-2 sm:mb-3 ${isDarkMode ? 'text-blue-500' : 'text-blue-400'}`} size={32} />
                                                    <p className={`text-xs sm:text-sm font-medium ${textColor}`}>Drag & drop atau klik untuk upload</p>
                                                    <p className={`text-xs mt-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`}>Format: JPG, PNG, WebP (maks. 2MB)</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Deskripsi</label>
                                        <textarea
                                            value={newProduct.deskripsi}
                                            onChange={(e) => setNewProduct({ ...newProduct, deskripsi: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                            rows="3"
                                            placeholder="Deskripsi produk (opsional)"
                                        />
                                        <p className={`text-xs mt-1.5 sm:mt-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`}>Jelaskan detail atau keunikan produk</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10 pt-4 sm:pt-5 md:pt-6 border-t border-blue-100">
                                <button
                                    onClick={() => setShowAddForm(false)}
                                    className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-colors text-xs sm:text-sm ${isDarkMode ? 'text-white border-gray-600 hover:bg-gray-700' : 'text-blue-900 border border-blue-300 hover:bg-blue-50'}`}
                                >
                                    Batal
                                </button>
                                <button
                                    onClick={handleAddProduct}
                                    className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-white rounded-lg transition-all shadow-md hover:shadow-lg font-medium flex items-center text-xs sm:text-sm ${isDarkMode ? 'bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-600 hover:to-blue-800' : 'bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900'}`}
                                >
                                    <Plus size={16} className="mr-1.5" />
                                    Simpan Produk
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Modal Edit Produk */}
                {showEditForm && editingProduct && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center overflow-y-auto p-3 sm:p-4 md:p-6">
                        <div className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 w-full max-w-3xl shadow-2xl border mt-8 sm:mt-16 mb-6 sm:mb-10 ${cardBg} ${isDarkMode ? 'border-gray-700' : 'border-blue-100'}`}>
                            <div className="flex justify-between items-start mb-4 sm:mb-6 pb-4 sm:pb-5 border-b border-blue-100">
                                <div>
                                    <h2 className={`text-xl sm:text-2xl font-bold ${textColor}`}>
                                        Edit Produk
                                    </h2>
                                    <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                                        Perbarui informasi produk di bawah ini
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowEditForm(false)}
                                    className={`p-1.5 sm:p-2 rounded-full transition-colors ${isDarkMode ? 'text-gray-400 hover:text-gray-600 hover:bg-gray-700' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                                {/* Kolom Kiri */}
                                <div className="space-y-4 sm:space-y-6">
                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Nama Produk *</label>
                                        <input
                                            type="text"
                                            value={editingProduct.nama}
                                            onChange={(e) => setEditingProduct({ ...editingProduct, nama: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                            placeholder="Masukkan nama produk"
                                        />
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Kategori *</label>
                                        <select
                                            value={editingProduct.kategori}
                                            onChange={(e) => setEditingProduct({ ...editingProduct, kategori: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                        >
                                            <option value="">Pilih Kategori</option>
                                            <option value="Album">Album</option>
                                            <option value="Merch">Merc</option>
                                            <option value="Tour Merch">Tour Merch</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Tipe/Subkategori *</label>
                                        <input
                                            type="text"
                                            value={editingProduct.tipe}
                                            onChange={(e) => setEditingProduct({ ...editingProduct, tipe: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                            placeholder="Contoh: Chapter One"
                                        />
                                        <p className={`text-xs mt-1.5 sm:mt-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`}>Masukkan jenis atau edisi produk</p>
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Harga (Rp) *</label>
                                        <div className="relative">
                                            <span className={`absolute left-3 sm:left-4 top-2.5 sm:top-3.5 font-medium text-xs sm:text-sm ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Rp</span>
                                            <input
                                                type="number"
                                                value={editingProduct.harga}
                                                onChange={(e) => setEditingProduct({ ...editingProduct, harga: e.target.value })}
                                                className={`w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                                placeholder="0"
                                                min="0"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Kolom Kanan */}
                                <div className="space-y-4 sm:space-y-6">
                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Upload Gambar *</label>
                                        <div className={`border-2 border-dashed rounded-lg p-3 sm:p-4 md:p-5 text-center hover:border-blue-400 transition-colors cursor-pointer relative ${isDarkMode ? 'border-gray-600 hover:border-blue-500' : 'border-blue-200'}`}>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => handleImageUpload(e, true)}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                id="image-upload-edit"
                                            />
                                            {editingProduct.imgBase64 ? (
                                                <div className="flex flex-col items-center">
                                                    <img
                                                        src={editingProduct.imgBase64}
                                                        alt="Preview"
                                                        className="w-full h-32 sm:h-40 md:h-44 object-contain rounded-lg mb-2 sm:mb-3 border"
                                                    />
                                                    <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>Klik untuk mengganti gambar</p>
                                                </div>
                                            ) : (
                                                <div className="py-4 sm:py-5 md:py-6">
                                                    <Upload className={`mx-auto mb-2 sm:mb-3 ${isDarkMode ? 'text-blue-500' : 'text-blue-400'}`} size={32} />
                                                    <p className={`text-xs sm:text-sm font-medium ${textColor}`}>Drag & drop atau klik untuk upload</p>
                                                    <p className={`text-xs mt-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`}>Format: JPG, PNG, WebP (maks. 2MB)</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className={`block text-xs sm:text-sm font-semibold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-gray-300' : 'text-blue-900'}`}>Deskripsi</label>
                                        <textarea
                                            value={editingProduct.deskripsi}
                                            onChange={(e) => setEditingProduct({ ...editingProduct, deskripsi: e.target.value })}
                                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm ${inputBg}`}
                                            rows="3"
                                            placeholder="Deskripsi produk (opsional)"
                                        />
                                        <p className={`text-xs mt-1.5 sm:mt-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`}>Jelaskan detail atau keunikan produk</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10 pt-4 sm:pt-5 md:pt-6 border-t border-blue-100">
                                <button
                                    onClick={() => setShowEditForm(false)}
                                    className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-colors text-xs sm:text-sm ${isDarkMode ? 'text-white border-gray-600 hover:bg-gray-700' : 'text-blue-900 border border-blue-300 hover:bg-blue-50'}`}
                                >
                                    Batal
                                </button>
                                <button
                                    onClick={handleUpdateProduct}
                                    className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-white rounded-lg transition-all shadow-md hover:shadow-lg font-medium flex items-center text-xs sm:text-sm ${isDarkMode ? 'bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-600 hover:to-blue-800' : 'bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900'}`}
                                >
                                    <Edit size={16} className="mr-1.5" />
                                    Perbarui Produk
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
                    {/* Sidebar */}
                    <aside className={`lg:w-64 p-4 sm:p-5 rounded-lg sm:rounded-xl shadow-md border self-start lg:sticky lg:top-20 h-fit ${cardBg} ${cardBorder}`}>
                        <h2 className={`text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center ${textColor}`}>
                            <Tag size={16} className="mr-1.5 sm:mr-2" />
                            Kategori
                        </h2>
                        <div className="space-y-1.5 sm:space-y-2">
                            {sidebarCategories.map((subCat) => (
                                <button
                                    key={subCat}
                                    onClick={() => filterBySubCategory(subCat)}
                                    className={`w-full text-left px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm transition-all duration-200 ${selectedCategory === subCat
                                        ? isDarkMode
                                            ? "bg-blue-700 text-white shadow-md"
                                            : "bg-blue-900 text-white shadow-md"
                                        : isDarkMode
                                            ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                                            : "text-blue-800 hover:bg-blue-100 hover:text-blue-900"
                                        }`}
                                >
                                    {subCat}
                                </button>
                            ))}
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        {currentProducts.length === 0 ? (
                            <div className={`rounded-lg sm:rounded-xl p-6 sm:p-8 text-center shadow-md border ${cardBg} ${cardBorder}`}>
                                <h3 className={`text-base sm:text-lg font-semibold mb-2 ${textColor}`}>
                                    Tidak ada produk ditemukan
                                </h3>
                                <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-blue-700'}`}>
                                    Coba pilih kategori yang berbeda atau tambah produk baru.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-3 sm:space-y-4">
                                    {currentProducts.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                            isAdmin={true}
                                            onEdit={() => handleEditProduct(product)}
                                            onDelete={() => handleDeleteProduct(product.id)}
                                        />
                                    ))}
                                </div>

                                {totalPages > 1 && (
                                    <div className="flex justify-center items-center mt-6 sm:mt-8 gap-3 sm:gap-4">
                                        <button
                                            onClick={handlePrev}
                                            disabled={currentPage === 1}
                                            className={`flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${buttonSecondary}`}
                                        >
                                            <ChevronLeft size={16} />
                                            <span className="ml-1">Sebelumnya</span>
                                        </button>

                                        <span className={`text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg ${isDarkMode ? 'bg-gray-700 text-white' : 'bg-blue-100 text-blue-900'}`}>
                                            Halaman {currentPage} dari {totalPages}
                                        </span>

                                        <button
                                            onClick={handleNext}
                                            disabled={currentPage === totalPages}
                                            className={`flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${buttonSecondary}`}
                                        >
                                            <span className="mr-1">Selanjutnya</span>
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProductManager;