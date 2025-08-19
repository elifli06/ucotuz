// Header bileşeni - Üst menü ve navigasyon
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  // Mobil menü durumu için state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      {/* Üst bilgi çubuğu */}
      <div className="bg-gray-100">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <a href="tel:+902122222222" className="flex items-center">
              <span className="mr-2">
                {/* Telefon ikonu */}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              0212 222 22 22
            </a>
            <a href="mailto:info@ucotuz.com" className="flex items-center">
              <span className="mr-2">
                {/* Email ikonu */}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              info@ucotuz.com
            </a>
          </div>
          <div className="flex items-center space-x-4">
            {/* Dil seçimi */}
            <select className="bg-transparent border-none text-sm">
              <option value="tr">TR</option>
              <option value="en">EN</option>
              <option value="de">DE</option>
            </select>
          </div>
        </div>
      </div>

      {/* Ana menü */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/index.html" className="flex-shrink-0">
            <img src="/assets/images/logo/logo.png" alt="Ucotuz Logo" className="h-12" />
          </Link>

          {/* Masaüstü menü */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/index.html" className="text-gray-700 hover:text-blue-600">Anasayfa</Link>
            <Link to="/blogs.html" className="text-gray-700 hover:text-blue-600">Blog</Link>
            <Link to="/blogDetail.html" className="text-gray-700 hover:text-blue-600">Blog Detail</Link>
            <Link to="/category.html" className="text-gray-700 hover:text-blue-600">Kategori</Link>
            <Link to="/productDetail.html" className="text-gray-700 hover:text-blue-600">P.Detail</Link>
          </nav>

          {/* Kullanıcı işlemleri */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-blue-600">
              {/* Arama ikonu */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="text-gray-700 hover:text-blue-600">
              {/* Kullanıcı ikonu */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            <button className="text-gray-700 hover:text-blue-600 relative">
              {/* Sepet ikonu */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </button>
          </div>

          {/* Mobil menü butonu */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobil menü */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t">
            <Link to="/index.html" className="block py-2 text-gray-700 hover:text-blue-600">Anasayfa</Link>
            <Link to="/blogs.html" className="block py-2 text-gray-700 hover:text-blue-600">Blog</Link>
            <Link to="/blogDetail.html" className="block py-2 text-gray-700 hover:text-blue-600">Blog Detail</Link>
            <Link to="/category.html" className="block py-2 text-gray-700 hover:text-blue-600">Kategori</Link>
            <Link to="/productDetail.html" className="block py-2 text-gray-700 hover:text-blue-600">P.Detail</Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;