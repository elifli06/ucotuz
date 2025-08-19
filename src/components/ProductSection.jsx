// Ürün bölümü bileşeni
import React from 'react';
import ProductCard from './ProductCard';

const ProductSection = () => {
  // Örnek ürün verileri
  const products = [
    {
      id: 1,
      name: 'Nike Air Max 270',
      price: 2499.99,
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      discount: 20
    },
    {
      id: 2,
      name: 'Adidas Ultraboost',
      price: 2899.99,
      image: '/assets/images/test-exm-images-after-remove/product-img-2.png',
      discount: 15
    },
    {
      id: 3,
      name: 'Puma RS-X',
      price: 1999.99,
      image: '/assets/images/test-exm-images-after-remove/product-img-3.png',
      discount: 0
    }
  ];

  return (
    <div>
      {/* Başlık */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Öne Çıkan Ürünler</h2>
        <p className="mt-2 text-gray-600">En çok tercih edilen ürünlerimiz</p>
      </div>

      {/* Ürün grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductSection;
