import React, { useState } from 'react';

const ConditionalDemo: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', minHeight: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      
      {/* Ternary Operatör Kullanımı */}
      {isLoggedIn ? (
        <div>
          <h2 style={{ color: 'var(--accent-pink)', marginBottom: '20px' }}>Hoşgeldiniz, Kullanıcı! 👋</h2>
          <button className="btn btn-outline" onClick={() => setIsLoggedIn(false)}>Çıkış Yap</button>
        </div>
      ) : (
        <div>
          <h2 style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Lütfen giriş yapın.</h2>
          <button className="btn btn-primary" onClick={() => setIsLoggedIn(true)}>Giriş Yap</button>
        </div>
      )}

      {/* && Operatörü Kullanımı */}
      {isLoggedIn && (
        <p style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--accent-blue)' }}>
          Bu mesaj sadece giriş yapıldığında (true) görünür (&& operatörü).
        </p>
      )}

    </div>
  );
};

export default ConditionalDemo;
