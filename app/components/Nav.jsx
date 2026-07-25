'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Список ссылок для удобства редактирования
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Store', href: '/store' },
    { name: 'Contacts', href: '/contacts' },
  ];

  return (
    <header className="header">
      <div className="nav-container">
        {/* Логотип */}
        <Link href="/" className="logo" onClick={closeMenu}>
          MyStore
        </Link>

        {/* Гамбургер-кнопка для мобилок */}
        <button
          className={`hamburger ${isOpen ? 'is-active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </button>

        {/* Навигационное меню */}
        <nav className={`nav-menu ${isOpen ? 'is-active' : ''}`}>
          <div className="nav-links">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Отдельная кнопка логина */}
          <div className="nav-actions">
            <Link
              href="/login"
              className={`login-btn ${pathname === '/login' ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Login
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Nav;