// Ürün detay sayfası bileşeni
import React from 'react';

const ProductDetail = () => {
  // Örnek ürün verisi
  const product = {
    id: 1,
    name: 'Nike Air Max 270',
    brand: 'Nike',
    description: 'Yeni nesil Air teknolojisi ile üretilen Nike Air Max 270, gün boyu konfor sağlar.',
    price: 2499.99,
    discount: 20,
    discountedPrice: 1999.99,
    images: [
      '/assets/images/test-exm-images-after-remove/product-img.png',
      '/assets/images/test-exm-images-after-remove/product-img-2.png',
      '/assets/images/test-exm-images-after-remove/product-img-3.png'
    ],
    sizes: ['36', '37', '38', '39', '40', '41', '42'],
    colors: ['Siyah', 'Beyaz', 'Kırmızı'],
    features: [
      'Hafif ve esnek yapı',
      'Nefes alabilir üst malzeme',
      'Dayanıklı taban',
      'Şık tasarım'
    ]
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Ürün detay grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Ürün görselleri */}
          <div className="space-y-4">
            <div className="aspect-w-1 aspect-h-1 bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-center object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.slice(1).map((image, index) => (
                <div key={index} className="aspect-w-1 aspect-h-1 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={image}
                    alt={`${product.name} - ${index + 2}`}
                    className="w-full h-full object-center object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Ürün bilgileri */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="mt-2 text-gray-600">{product.brand}</p>

            {/* Fiyat bilgisi */}
            <div className="mt-6">
              {product.discount ? (
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-gray-900">{product.discountedPrice} TL</span>
                  <span className="ml-4 text-xl text-gray-500 line-through">{product.price} TL</span>
                  <span className="ml-4 text-sm font-medium text-red-600">%{product.discount} İndirim</span>
                </div>
              ) : (
                <span className="text-3xl font-bold text-gray-900">{product.price} TL</span>
              )}
            </div>

            {/* Beden seçimi */}
            <div className="mt-8">
              <h3 className="text-lg font-medium text-gray-900">Beden</h3>
              <div className="mt-4 grid grid-cols-4 gap-4">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className="border rounded-md py-3 px-3 flex items-center justify-center text-sm font-medium hover:bg-gray-50"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Renk seçimi */}
            <div className="mt-8">
              <h3 className="text-lg font-medium text-gray-900">Renk</h3>
              <div className="mt-4 grid grid-cols-4 gap-4">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className="border rounded-md py-3 px-3 flex items-center justify-center text-sm font-medium hover:bg-gray-50"
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sepete ekle butonu */}
            <button className="mt-8 w-full bg-blue-600 text-white py-3 px-8 rounded-md hover:bg-blue-700 transition-colors">
              Sepete Ekle
            </button>

            {/* Ürün açıklaması */}
            <div className="mt-8">
              <h3 className="text-lg font-medium text-gray-900">Ürün Açıklaması</h3>
              <p className="mt-4 text-gray-600">{product.description}</p>
            </div>

            {/* Ürün özellikleri */}
            <div className="mt-8">
              <h3 className="text-lg font-medium text-gray-900">Özellikler</h3>
              <ul className="mt-4 space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
