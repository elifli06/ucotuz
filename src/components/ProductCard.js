// Ürün kartı bileşeni
import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      {/* Ürün görseli */}
      <div className="relative pt-[100%]">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* İndirim etiketi */}
        {product.discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm">
            %{product.discount} İndirim
          </div>
        )}
        {/* Favori butonu */}
        <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      {/* Ürün bilgileri */}
      <div className="p-4">
        {/* Marka */}
        <div className="text-sm text-gray-600 mb-1">{product.brand}</div>
        
        {/* Ürün adı */}
        <h3 className="text-gray-900 font-semibold mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Fiyat bilgisi */}
        <div className="flex items-center justify-between">
          <div>
            {product.discount ? (
              <>
                <span className="text-gray-500 line-through text-sm">
                  {product.originalPrice} TL
                </span>
                <span className="text-red-500 font-bold ml-2">
                  {product.discountedPrice} TL
                </span>
              </>
            ) : (
              <span className="text-gray-900 font-bold">
                {product.originalPrice} TL
              </span>
            )}
          </div>

          {/* Sepete ekle butonu */}
          <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
