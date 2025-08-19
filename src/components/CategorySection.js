// Kategori bölümü bileşeni
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation } from 'swiper';

// Swiper modüllerini yüklüyoruz
SwiperCore.use([Navigation]);

const CategorySection = () => {
  // Kategori verileri
  const categories = [
    {
      id: 1,
      name: 'Elektronik',
      image: '/assets/images/test-exm-images-after-remove/apple.svg',
      itemCount: 150,
    },
    {
      id: 2,
      name: 'Moda',
      image: '/assets/images/test-exm-images-after-remove/nike.svg',
      itemCount: 320,
    },
    {
      id: 3,
      name: 'Spor',
      image: '/assets/images/test-exm-images-after-remove/adidas.svg',
      itemCount: 180,
    },
    {
      id: 4,
      name: 'Oyun',
      image: '/assets/images/test-exm-images-after-remove/playstation.svg',
      itemCount: 90,
    },
    {
      id: 5,
      name: 'Otomotiv',
      image: '/assets/images/test-exm-images-after-remove/mercedes.svg',
      itemCount: 75,
    },
  ];

  return (
    <div className="py-12">
      {/* Başlık */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Kategoriler</h2>
        <p className="text-gray-600">İhtiyacınız olan her şey burada</p>
      </div>

      {/* Kategori slider */}
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        navigation
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
        className="px-4"
      >
        {categories.map((category) => (
          <SwiperSlide key={category.id}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
              <div className="relative pt-[100%]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {category.itemCount} Ürün
                </p>
                <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
                  Keşfet
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tüm kategoriler butonu */}
      <div className="text-center mt-8">
        <button className="inline-flex items-center text-blue-600 hover:text-blue-700">
          <span>Tüm Kategorileri Gör</span>
          <svg
            className="w-5 h-5 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CategorySection;
