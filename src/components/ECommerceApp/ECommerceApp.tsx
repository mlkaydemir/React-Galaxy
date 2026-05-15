import React, { useState, useEffect, useMemo } from 'react';
import styles from './ECommerceApp.module.css';

// --- 1. Tipler (TypeScript) ---
interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
}

interface CartItem extends Product {
  quantity: number;
}

// --- 2. Sahte Veritabanı ---
const PRODUCTS_DB: Product[] = [
  { id: 'p1', name: 'Kablosuz Kulaklık', price: 1200, category: 'Elektronik', emoji: '🎧' },
  { id: 'p2', name: 'Mekanik Klavye', price: 2500, category: 'Elektronik', emoji: '⌨️' },
  { id: 'p3', name: 'Oyuncu Faresi', price: 800, category: 'Elektronik', emoji: '🖱️' },
  { id: 'p4', name: 'JavaScript Kitabı', price: 150, category: 'Kitap', emoji: '📘' },
  { id: 'p5', name: 'React ile Modern Web', price: 200, category: 'Kitap', emoji: '⚛️' },
  { id: 'p6', name: 'Kahve Kupası', price: 120, category: 'Aksesuar', emoji: '☕' },
  { id: 'p7', name: 'Sırt Çantası', price: 650, category: 'Aksesuar', emoji: '🎒' },
  { id: 'p8', name: 'Akıllı Saat', price: 3200, category: 'Elektronik', emoji: '⌚' },
];

const CATEGORIES = ['Tümü', 'Elektronik', 'Kitap', 'Aksesuar'];

// --- 3. Ana Bileşen ---
const ECommerceApp: React.FC = () => {
  // State Tanımlamaları
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [cart, setCart] = useState<CartItem[]>([]);

  // Sayfa yüklendiğinde LocalStorage'dan sepeti getir (useEffect)
  useEffect(() => {
    const savedCart = localStorage.getItem('react-ecommerce-cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Sepet yüklenirken hata oluştu', e);
      }
    }
  }, []);

  // Sepet her değiştiğinde LocalStorage'a kaydet (useEffect)
  useEffect(() => {
    localStorage.setItem('react-ecommerce-cart', JSON.stringify(cart));
  }, [cart]);

  // Ürünleri Filtreleme (Derived State / useMemo)
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DB.filter(product => {
      const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = selectedCategory === 'Tümü' || product.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Sepet Toplam Tutarı (useMemo)
  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  // --- Olay İşleyiciler (Event Handlers) ---
  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        // Ürün zaten sepetteyse miktarını 1 artır
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Ürün sepette yoksa yeni ekle
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          // Miktar 1'in altına düşemez (Düşerse silme butonuna basılmalı)
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      });
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`Toplam ₺${cartTotal} tutarındaki siparişiniz başarıyla alındı! 🎉`);
    setCart([]);
  };

  return (
    <div className={styles.container}>
      {/* Üst Kısım: Başlık ve Filtreler */}
      <div className={styles.header}>
        <h2 className={styles.title}>🛒 React Store</h2>
        <div className={styles.filters}>
          <input 
            type="text" 
            className={styles.searchInput}
            placeholder="Ürün ara... (Örn: Kulaklık)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select 
            className={styles.categorySelect}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Ana İçerik: Ürünler (Sol) ve Sepet (Sağ) */}
      <div className={styles.mainContent}>
        
        {/* Ürün Listesi */}
        <div className={styles.productsGrid}>
          {filteredProducts.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>Arama kriterlerine uygun ürün bulunamadı.</p>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productEmoji}>{product.emoji}</div>
                <h3 className={styles.productName}>{product.name}</h3>
                <span className={styles.productCategory}>{product.category}</span>
                <div className={styles.productPrice}>₺{product.price}</div>
                <button 
                  className={styles.addToCartBtn}
                  onClick={() => handleAddToCart(product)}
                >
                  Sepete Ekle
                </button>
              </div>
            ))
          )}
        </div>

        {/* Sepet Paneli */}
        <div className={styles.cartPanel}>
          <h3 className={styles.cartTitle}>
            Sepetim <span>{cart.length > 0 && `(${cart.length})`}</span>
          </h3>
          
          {cart.length === 0 ? (
            <div className={styles.emptyCart}>Sepetiniz şu an boş.</div>
          ) : (
            <>
              <div className={styles.cartItems}>
                {cart.map(item => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.cartItemInfo}>
                      <span className={styles.cartItemName}>{item.name}</span>
                      <span className={styles.cartItemPrice}>₺{item.price} x {item.quantity}</span>
                    </div>
                    <div className={styles.cartItemControls}>
                      <button className={styles.qtyBtn} onClick={() => handleUpdateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button className={styles.qtyBtn} onClick={() => handleUpdateQuantity(item.id, 1)}>+</button>
                      <button className={styles.removeBtn} onClick={() => handleRemoveFromCart(item.id)}>Sil</button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className={styles.cartTotal}>
                <span>Toplam:</span>
                <span>₺{cartTotal}</span>
              </div>
              
              <button className={styles.checkoutBtn} onClick={handleCheckout}>
                Siparişi Tamamla
              </button>
            </>
          )}
        </div>
      </div>
      
      {/* Öğretici Kutu */}
      <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(14, 165, 233, 0.1)', border: '1px solid rgba(14, 165, 233, 0.3)', borderRadius: '8px', fontSize: '0.85rem' }}>
        <strong style={{ color: 'var(--accent-blue)' }}>💡 Projede Neler Kullanıldı?</strong>
        <ul style={{ marginLeft: '20px', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <li><b>State (useState):</b> Sepet verisi, arama terimi ve seçili kategori tutuldu.</li>
          <li><b>Form & Events:</b> <code>onChange</code> ile inputlardan veri okunup state'e yazıldı.</li>
          <li><b>Listeleme (map):</b> Ürünler ve sepetteki elemanlar <code>key</code> prop'u verilerek ekrana basıldı.</li>
          <li><b>useEffect:</b> Tarayıcı yenilense bile sepetin kaybolmaması için <code>localStorage</code> entegrasyonu yapıldı.</li>
          <li><b>useMemo:</b> Arama yaparken veya kategori seçerken ürün listesi performanslı şekilde filtrelendi.</li>
          <li><b>TypeScript:</b> <code>Product</code> ve <code>CartItem</code> interface'leri ile tip güvenliği sağlandı.</li>
        </ul>
      </div>
    </div>
  );
};

export default ECommerceApp;
