// Blog sayfası bileşeni
import React from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
  // Örnek blog gönderileri
  const blogPosts = [
    {
      id: 1,
      title: 'Yeni Sezon Trendleri',
      excerpt: 'Bu sezonun öne çıkan moda trendlerini ve nasıl kombinleyeceğinizi keşfedin.',
      image: '/assets/images/test-exm-images-after-remove/product-img.png',
      date: '15 Mart 2024',
      author: 'Ahmet Yılmaz',
      category: 'Moda'
    },
    {
      id: 2,
      title: 'Sürdürülebilir Moda',
      excerpt: 'Çevre dostu moda seçenekleri ve sürdürülebilir alışveriş önerileri.',
      image: '/assets/images/test-exm-images-after-remove/product-img-2.png',
      date: '12 Mart 2024',
      author: 'Ayşe Demir',
      category: 'Yaşam'
    },
    {
      id: 3,
      title: 'Sezon Sonu İndirimleri',
      excerpt: 'Kaçırılmayacak fırsatlar ve en iyi indirim önerileri.',
      image: '/assets/images/test-exm-images-after-remove/product-img-3.png',
      date: '10 Mart 2024',
      author: 'Mehmet Kaya',
      category: 'Alışveriş'
    }
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Blog başlığı */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
        <p className="text-gray-600">En son haberler ve güncel içerikler</p>
      </div>

      {/* Blog gönderileri grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Blog görseli */}
            <Link to={`/blogDetail.html`} className="block">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover hover:opacity-90 transition-opacity"
              />
            </Link>

            {/* Blog içeriği */}
            <div className="p-6">
              {/* Kategori etiketi */}
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mb-4">
                {post.category}
              </span>

              {/* Başlık */}
              <Link to={`/blogDetail.html`} className="block">
                <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                  {post.title}
                </h2>
              </Link>

              {/* Özet */}
              <p className="text-gray-600 mb-4">{post.excerpt}</p>

              {/* Yazar ve tarih bilgisi */}
              <div className="flex items-center text-sm text-gray-500">
                <span>{post.author}</span>
                <span className="mx-2">•</span>
                <span>{post.date}</span>
              </div>

              {/* Devamını oku butonu */}
              <Link
                to={`/blogDetail.html`}
                className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Devamını Oku →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Blog;