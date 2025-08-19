// Ana uygulama bileşeni
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Header bileşeni */}
        <Header />

        {/* Sayfa içeriği */}
        <Switch>
          <Route exact path="/" component={Home} />
          <Route exact path="/index.html" component={Home} />
          <Route exact path="/blogs.html" component={Blog} />
          <Route exact path="/blogDetail.html" component={BlogDetail} />
          <Route exact path="/category.html" component={Category} />
          <Route exact path="/productDetail.html" component={ProductDetail} />
        </Switch>

        {/* Footer bileşeni */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;