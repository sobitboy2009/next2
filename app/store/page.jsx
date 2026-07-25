import Link from 'next/link';
import '../globals.css';

// Метаданные ТЕПЕРЬ РАБОТАЮТ, так как 'use client' нет!
export const metadata = {
  title: "Каталог товаров | MyStore",
  description: "Лучший выбор электроники, одежды и аксессуаров",
};

// Демо-данные товаров
const PRODUCTS_DATA = [
  {
    id: 1,
    title: 'Wireless Headphones',
    category: 'electronics',
    price: 129,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
  },
  {
    id: 2,
    title: 'Minimalist Watch',
    category: 'accessories',
    price: 89,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
  },
  {
    id: 3,
    title: 'Smart Sneakers',
    category: 'clothes',
    price: 149,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
  },
  {
    id: 4,
    title: 'Leather Backpack',
    category: 'accessories',
    price: 110,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
  },
  {
    id: 5,
    title: 'Mechanical Keyboard',
    category: 'electronics',
    price: 95,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80',
  },
  {
    id: 6,
    title: 'Casual Hoodie',
    category: 'clothes',
    price: 65,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&q=80',
  },
];

// В Next.js Server Components параметры из URL передаются в searchParams
export default async function StorePage({ searchParams }) {
  // Получаем текущие параметры фильтрации из URL
  const params = await searchParams;
  const search = params?.search || '';
  const category = params?.category || 'all';
  const sort = params?.sort || 'default';

  const categories = [
    { id: 'all', name: 'Все товары' },
    { id: 'electronics', name: 'Электроника' },
    { id: 'clothes', name: 'Одежда' },
    { id: 'accessories', name: 'Аксессуары' },
  ];

  // Серверная фильтрация
  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  // Серверная сортировка
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === 'low-to-high') return a.price - b.price;
    if (sort === 'high-to-low') return b.price - a.price;
    return 0;
  });

  // Вспомогательная функция для сборки ссылки при клике на категорию
  const buildCategoryUrl = (catId) => {
    const query = new URLSearchParams();
    if (catId !== 'all') query.set('category', catId);
    if (search) query.set('search', search);
    if (sort !== 'default') query.set('sort', sort);
    const queryString = query.toString();
    return `/store${queryString ? `?${queryString}` : ''}`;
  };

  return (
    <main className="store-container">
      {/* Заголовок */}
      <section className="store-header">
        <h1>Каталог товаров (Server-Side)</h1>
        <p>Быстрая загрузка без единой строчки JS в браузере</p>
      </section>

      {/* Фильтры и поиск */}
      <div className="store-controls">
        {/* Поиск через обычную HTML-форму */}
        <form action="/store" method="GET" className="search-box">
          {category !== 'all' && <input type="hidden" name="category" value={category} />}
          {sort !== 'default' && <input type="hidden" name="sort" value={sort} />}
          <input
            type="text"
            name="search"
            placeholder="Поиск товаров..."
            defaultValue={search}
          />
          <button type="submit" className="search-btn">Найти</button>
        </form>

        {/* Категории через серверные ссылки <Link> */}
        <div className="category-buttons">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={buildCategoryUrl(cat.id)}
              className={`cat-btn ${category === cat.id ? 'active' : ''}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Сетка товаров */}
      {sortedProducts.length > 0 ? (
        <div className="products-grid">
          {sortedProducts.map((product) => (
            <div key={product.id} className="store-card">
              <div className="card-image">
                <img src={product.image} alt={product.title} />
              </div>
              <div className="card-content">
                <span className="card-category">{product.category}</span>
                <h3 className="card-title">{product.title}</h3>
                <div className="card-footer">
                  <span className="card-price">${product.price}</span>
                  <Link href={`/store/${product.id}`} className="add-to-cart-btn">
                    Подробнее
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-products">
          <p>Ничего не найдено 😔</p>
          <Link href="/store" className="reset-btn">
            Сбросить фильтры
          </Link>
        </div>
      )}
    </main>
  );
}