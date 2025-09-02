import React from "react";
import { Edit2, Trash2 } from "lucide-react";
import { useTheme } from "./Theme";

const ProductCard = ({ product, onEdit, onDelete }) => {
  const { isDarkMode } = useTheme();

  const getProductName = (product) => {
    return product.name || product.nama || "Nama Tidak Tersedia";
  };

  return (
    <div className={`rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border overflow-hidden flex flex-col sm:flex-row ${isDarkMode
      ? 'bg-gray-800 border-gray-700 hover:shadow-gray-900/20'
      : 'bg-white border-blue-100 hover:shadow-lg'
      }`}>
      {/* Product Image */}
      <div className="w-full sm:w-40 h-48 sm:h-auto flex-shrink-0">
        <img
          src={product.imgUrl}
          alt={getProductName(product)}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 p-4 flex flex-col min-w-0">
        <div className="mb-2">
          <span className={`text-xs px-3 py-1 rounded-full ${isDarkMode
            ? 'bg-blue-700 text-white'
            : 'bg-blue-800 text-white'
            }`}>
            {product.kategori}
          </span>
        </div>

        {/* Product Name */}
        <h3 className={`font-semibold text-base mb-2 line-clamp-2 ${isDarkMode ? 'text-white' : 'text-blue-900'
          }`}>
          {getProductName(product)}
        </h3>

        {/* Price */}
        <p className={`font-bold text-lg mb-2 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
          }`}>
          Rp {product.harga?.toLocaleString('id-ID')}
        </p>

        {/* Description */}
        <p className={`text-sm mb-3 line-clamp-2 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
          {product.deskripsi || "Tidak ada deskripsi"}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto pt-2 flex-wrap">
          <button
            onClick={() => onEdit(product)}
            className={`flex items-center justify-center py-2 px-4 rounded-lg text-sm font-medium transition-colors flex-1 min-w-[120px] ${isDarkMode
              ? 'bg-blue-700 text-white hover:bg-blue-600'
              : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
          >
            <Edit2 size={16} className="mr-1.5" />
            Edit
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className={`flex items-center justify-center py-2 px-4 rounded-lg text-sm font-medium transition-colors flex-1 min-w-[120px] ${isDarkMode
              ? 'bg-red-600 text-white hover:bg-red-500'
              : 'bg-red-500 text-white hover:bg-red-600'
              }`}
          >
            <Trash2 size={16} className="mr-1.5" />
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;