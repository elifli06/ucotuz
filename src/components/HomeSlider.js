// Ana sayfa slider bileşeni
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation, Pagination, Autoplay } from 'swiper';

// Swiper stillerini import ediyoruz
import 'swiper/swiper.min.css';
import 'swiper/components/navigation/navigation.min.css';
import 'swiper/components/pagination/pagination.min.css';

// Swiper modüllerini yüklüyoruz
SwiperCore.use([Navigation, Pagination, Autoplay]);

const HomeSlider = () => {
  // Slider içeriği
  const slides = [
    {
      id: 1,
      image: '/assets/images/test-exm-images-after-remove/banner-img.svg',
      title: 'Yeni Sezon Ürünleri',
      description: 'En yeni ürünleri keşfedin',
    },
    {
      id: 2,
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      title: 'İndirimli Ürünler',
      description: 'Büyük indirim fırsatları',
    },
    {
      id: 3,
      image: '/assets/images/test-exm-images-after-remove/product-img-2.png',
      title: 'Özel Koleksiyon',
      description: 'Özel tasarım ürünler',
    },
  ];

  return (
    <div className="relative">
      {/* Slider bileşeni */}
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="w-full h-[500px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              {/* Slider görseli */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              {/* Slider içeriği */}
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white">
                  <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                  <p className="text-xl mb-8">{slide.description}</p>
                  <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                    Şimdi Keşfet
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeSlider;
