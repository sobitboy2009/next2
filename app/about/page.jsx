import React from 'react';
import Link from 'next/link';
import "../globals.css";

const About = () => {
  return (
    <main className="about-container">
      {/* Шапка страницы */}
      <section className="about-hero">
        <span className="about-badge">О нашей компании</span>
        <h1>Мы делаем шопинг простым и удобным</h1>
        <p>
          Мы начинали как небольшой стартап в 2020 году, а сегодня создаем 
          экосистему качественных товаров с удобной и быстрой доставкой по всей стране.
        </p>
      </section>

      {/* Блок со статистикой */}
      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-number">5+</span>
          <span className="stat-label">Лет на рынке</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">50k+</span>
          <span className="stat-label">Довольных клиентов</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">99.8%</span>
          <span className="stat-label">Заказов в срок</span>
        </div>
      </section>

      {/* Наши ценности */}
      <section className="values-section">
        <h2>Наши принципы</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">💎</div>
            <h3>Качество</h3>
            <p>Тщательно отбираем каждый товар и работаем только с проверенными брендами.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">⚡</div>
            <h3>Скорость</h3>
            <p>Ценим ваше время — обрабатываем и отправляем заказы в день оформления.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Честность</h3>
            <p>Никаких скрытых комиссий и условий. Простой и понятный сервис для людей.</p>
          </div>
        </div>
      </section>

      {/* Призыв к действию */}
      <section className="about-cta">
        <h2>Готовы перейти к покупкам?</h2>
        <p>Исследуйте наш каталог и найдите то, что вам нужно.</p>
        <Link href="/store" className="about-btn">
          Перейти в магазин
        </Link>
      </section>
    </main>
  );
};

export default About;