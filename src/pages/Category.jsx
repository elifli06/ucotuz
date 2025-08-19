// Kategori sayfası bileşeni
import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Category = () => {
  const { categoryId } = useParams();

  // Örnek kategori verileri
  const categories = {
    shoes: {
      name: 'Ayakkabılar',
      description: 'En yeni sezon ayakkabı modelleri',
      products: [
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
      ]
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Kategori başlığı */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {categories[categoryId]?.name || 'Kategori'}
        </h1>
        <p className="text-gray-600 mt-2">
          {categories[categoryId]?.description || 'Kategori açıklaması'}
        </p>
      </div>

      {/* Ürün listesi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories[categoryId]?.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default Category;