// Kategori bölümü bileşeni
import React from 'react';
import { Link } from 'react-router-dom';

const CategorySection = () => {
  // Örnek kategori verileri
  const categories = [
    {
      id: 'shoes',
      name: 'Ayakkabılar',
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      count: 120
    },
    {
      id: 'clothes',
      name: 'Kıyafetler',
      image: '/assets/images/test-exm-images-after-remove/product-img-2.png',
      count: 250
    },
    {
      id: 'accessories',
      name: 'Aksesuarlar',
      image: '/assets/images/test-exm-images-after-remove/product-img-3.png',
      count: 80
    }
  ];

  return (
    <div>
      {/* Başlık */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Kategoriler</h2>
        <p className="mt-2 text-gray-600">En popüler kategorilerimizi keşfedin</p>
      </div>

      {/* Kategori grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/category.html`}
            className="group block"
          >
            <div className="relative rounded-lg overflow-hidden">
              {/* Kategori görseli */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Kategori bilgileri */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-xl font-semibold text-white mb-1">
                  {category.name}
                </h3>
                <p className="text-white/80">
                  {category.count} Ürün
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
