// Ürün kartı bileşeni
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  // İndirimli fiyat hesaplama
  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Ürün görseli */}
      <Link to="/productDetail.html" className="block relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover hover:opacity-90 transition-opacity"
        />
        {product.discount > 0 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm">
            %{product.discount} İndirim
          </span>
        )}
      </Link>

      {/* Ürün bilgileri */}
      <div className="p-4">
        <Link to="/productDetail.html" className="block">
          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Fiyat bilgisi */}
        <div className="mt-2 flex items-center">
          <span className="text-xl font-bold text-gray-900">
            {discountedPrice.toFixed(2)} TL
          </span>
          {product.discount > 0 && (
            <span className="ml-2 text-sm text-gray-500 line-through">
              {product.price.toFixed(2)} TL
            </span>
          )}
        </div>

        {/* Sepete ekle butonu */}
        <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
          Sepete Ekle
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
