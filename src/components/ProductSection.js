// Ürün listesi bileşeni
import React from 'react';
import ProductCard from './ProductCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation } from 'swiper';

// Swiper modüllerini yüklüyoruz
SwiperCore.use([Navigation]);

const ProductSection = () => {
  // Örnek ürün verileri
  const products = [
    {
      id: 1,
      name: 'Nike Air Max 270 Spor Ayakkabı',
      brand: 'Nike',
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      originalPrice: 2499.99,
      discount: 20,
      discountedPrice: 1999.99,
    },
    {
      id: 2,
      name: 'Adidas Ultraboost 21 Koşu Ayakkabısı',
      brand: 'Adidas',
      image: '/assets/images/test-exm-images-after-remove/product-img-2.png',
      originalPrice: 2299.99,
      discount: 15,
      discountedPrice: 1954.99,
    },
    {
      id: 3,
      name: 'Puma RS-X Toys Sneaker',
      brand: 'Puma',
      image: '/assets/images/test-exm-images-after-remove/product-img-3.png',
      originalPrice: 1899.99,
    },
    {
      id: 4,
      name: 'Nike Dri-FIT Spor T-Shirt',
      brand: 'Nike',
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      originalPrice: 499.99,
      discount: 30,
      discountedPrice: 349.99,
    },
  ];

  return (
    <div className="py-12">
      {/* Başlık */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Öne Çıkan Ürünler</h2>
        <p className="text-gray-600">En çok tercih edilen ürünler</p>
      </div>

      {/* Ürün slider */}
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
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Tüm ürünler butonu */}
      <div className="text-center mt-8">
        <button className="inline-flex items-center text-blue-600 hover:text-blue-700">
          <span>Tüm Ürünleri Gör</span>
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

export default ProductSection;
