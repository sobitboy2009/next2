'use client';

import React, { useState } from 'react';
import '../globals.css';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь обычно отправка данных на сервер или API
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    // Сбрасываем статус через 5 секунд
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="contacts-container">
      {/* Шапка */}
      <section className="contacts-header">
        <span className="contacts-badge">Свяжитесь с нами</span>
        <h1>Мы всегда на связи</h1>
        <p>
          Есть вопросы, предложения или нужна помощь с заказом? Напишите нам, 
          и наша команда ответит вам в течение пары часов.
        </p>
      </section>

      <div className="contacts-grid">
        {/* Информационные карточки */}
        <div className="info-column">
          <div className="info-card">
            <div className="info-icon">📍</div>
            <div>
              <h3>Наш адрес</h3>
              <p>г. Ташкент, ул. Навои, д. 12</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">📞</div>
            <div>
              <h3>Телефон</h3>
              <p>+998 (90) 123-45-67</p>
              <p>+998 (71) 200-00-00</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">✉️</div>
            <div>
              <h3>Email</h3>
              <p>support@mystore.com</p>
              <p>sales@mystore.com</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">🕒</div>
            <div>
              <h3>Режим работы</h3>
              <p>Пн — Пт: 09:00 - 18:00</p>
              <p>Сб — Вс: Выходной</p>
            </div>
          </div>
        </div>

        {/* Форма обратной связи */}
        <div className="form-column">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Написать сообщение</h2>

            {submitted && (
              <div className="success-message">
                Спасибо! Ваше сообщение успешно отправлено.
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Ваше имя</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Иван Иванов"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Ваш Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Тема обращения</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Вопрос по заказу #1234"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Сообщение</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Напишите ваш вопрос здесь..."
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Отправить сообщение
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contacts;