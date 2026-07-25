import React from 'react';
import Link from 'next/link';
import './globals.css'

const Home = () => {
  // Временные данные для карточек
  const products = [
    {
      id: 1,
      title: 'Wireless Headphones',
      price: '$129',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    },
    {
      id: 2,
      title: 'Minimalist Watch',
      price: '$89',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    },
    {
      id: 3,
      title: 'Smart Sneakers',
      price: '$149',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    },
  ];

  return (
    <main className="home">
      {/* Главный баннер */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Новая коллекция</span>
          <h1>Открой для себя лучший стиль</h1>
          <p>
            Качественные товары для жизни и работы. Доставка по всей стране в кратчайшие сроки.
          </p>
          <div className="hero-actions">
            <Link href="/store" className="btn btn-primary">
              В магазин
            </Link>
            <Link href="/about" className="btn btn-secondary">
              Узнать больше
            </Link>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="features">
        <div className="feature-item">
          <span className="feature-icon">🚀</span>
          <h3>Быстрая доставка</h3>
          <p>Отправляем в день заказа</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">🛡️</span>
          <h3>Гарантия качества</h3>
          <p>100% оригинал или возврат</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">💬</span>
          <h3>Поддержка 24/7</h3>
          <p>Всегда на связи с вами</p>
        </div>
      </section>

      {/* Популярные товары */}
      <section className="products-section">
        <div className="section-title">
          <h2>Популярное в Store</h2>
          <Link href="/store" className="see-all">
            Смотреть все →
          </Link>
        </div>

        <div className="products-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <div className="img-wrapper">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="product-info">
                <h3>{item.title}</h3>
                <div className="product-bottom">
                  <span className="price">{item.price}</span>
                  <Link href="/store" className="buy-btn">
                    Купить
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;