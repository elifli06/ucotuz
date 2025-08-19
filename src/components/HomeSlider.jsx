// Ana sayfa slider bileşeni
import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HomeSlider = () => {
  // Örnek slider verileri
  const slides = [
    {
      id: 1,
      title: 'Yeni Sezon Ürünleri',
      description: 'En yeni koleksiyonumuzu keşfedin',
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      link: '/category.html'
    },
    {
      id: 2,
      title: 'Büyük İndirim',
      description: 'Seçili ürünlerde %50\'ye varan indirimler',
      image: '/assets/images/test-exm-images-after-remove/product-img-2.png',
      link: '/category.html'
    },
    {
      id: 3,
      title: 'Yaz Koleksiyonu',
      description: 'Yaz sezonuna özel tasarımlar',
      image: '/assets/images/test-exm-images-after-remove/product-img-3.png',
      link: '/category.html'
    }
  ];

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={0}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000 }}
      className="h-[500px] rounded-lg overflow-hidden"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="relative h-full">
            {/* Slider görseli */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            {/* Slider içeriği */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                <p className="text-xl mb-8">{slide.description}</p>
                <Link
                  to={slide.link}
                  className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Şimdi Keşfet
                </Link>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HomeSlider;
