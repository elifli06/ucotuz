// Ana sayfa bileşeni
import React from 'react';
import HomeSlider from '../components/HomeSlider';
import CategorySection from '../components/CategorySection';
import ProductSection from '../components/ProductSection';

const Home = () => {
  return (
    <main className="container mx-auto px-4 py-8">
      {/* Slider bileşeni */}
      <section className="mb-12">
        <HomeSlider />
      </section>

      {/* Kategoriler */}
      <section className="mb-12">
        <CategorySection />
      </section>

      {/* Ürünler */}
      <section className="mb-12">
        <ProductSection />
      </section>
    </main>
  );
};

export default Home;
