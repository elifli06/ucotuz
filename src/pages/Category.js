// Kategori sayfası bileşeni
import React from 'react';
import { useParams } from 'react-router-dom';

const Category = () => {
  const { categoryId } = useParams();

  // Örnek kategori verileri
  const categories = {
    electronics: {
      name: 'Elektronik',
      description: 'En yeni elektronik ürünler',
      products: [
        {
          id: 1,
          name: 'iPhone 13 Pro',
          brand: 'Apple',
          image: '/assets/images/test-exm-images-after-remove/product-img.png',
          originalPrice: 39999.99,
        },
        // Diğer ürünler...
      ],
    },
    // Diğer kategoriler...
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {categories[categoryId]?.name || 'Kategori'}
        </h1>
        <p className="text-gray-600 mt-2">
          {categories[categoryId]?.description || 'Kategori açıklaması'}
        </p>
      </div>

      {/* Filtreler */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="font-semibold text-lg mb-4">Filtreler</h2>
          {/* Filtre seçenekleri buraya gelecek */}
        </aside>

        {/* Ürün listesi */}
        <div className="md:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Ürün kartları buraya gelecek */}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Category;
