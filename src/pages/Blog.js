// Blog sayfası bileşeni
import React from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
  // Örnek blog yazıları
  const blogPosts = [
    {
      id: 1,
      title: 'Yeni Sezon Trendleri',
      excerpt: '2024 yılının öne çıkan moda trendleri ve stil önerileri...',
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      date: '15 Mart 2024',
      author: 'Ahmet Yılmaz',
      category: 'Moda',
    },
    {
      id: 2,
      title: 'Teknoloji Dünyasındaki Son Gelişmeler',
      excerpt: 'Yapay zeka ve yeni teknolojilerin hayatımıza etkileri...',
      image: '/assets/images/test-exm-images-after-remove/product-img-2.png',
      date: '14 Mart 2024',
      author: 'Mehmet Demir',
      category: 'Teknoloji',
    },
    {
      id: 3,
      title: 'Sağlıklı Yaşam İpuçları',
      excerpt: 'Günlük hayatta uygulayabileceğiniz sağlıklı yaşam önerileri...',
      image: '/assets/images/test-exm-images-after-remove/product-img-3.png',
      date: '13 Mart 2024',
      author: 'Ayşe Yıldız',
      category: 'Sağlık',
    },
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Blog başlığı */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
        <p className="text-gray-600">En son haberler ve güncel içerikler</p>
      </div>

      {/* Blog yazıları grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105"
          >
            {/* Blog görseli */}
            <Link to="/blogDetail.html">
              <div className="relative pt-[60%]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </Link>

            {/* Blog içeriği */}
            <div className="p-6">
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <span>{post.date}</span>
                <span className="mx-2">•</span>
                <span>{post.category}</span>
              </div>
              <Link to="/blogDetail.html">
                <h2 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600">
                  {post.title}
                </h2>
              </Link>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{post.author}</span>
                <Link
                  to="/blogDetail.html"
                  className="text-blue-600 hover:text-blue-700"
                >
                  Devamını Oku
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Sayfalama */}
      <div className="mt-12 flex justify-center">
        <nav className="flex space-x-2">
          <button className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50">
            Önceki
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md">1</button>
          <button className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50">
            2
          </button>
          <button className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50">
            3
          </button>
          <button className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50">
            Sonraki
          </button>
        </nav>
      </div>
    </main>
  );
};

export default Blog;