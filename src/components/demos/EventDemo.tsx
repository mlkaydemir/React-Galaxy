import React, { useState } from 'react';

const EventDemo: React.FC = () => {
  const [lastAction, setLastAction] = useState<string>('Henüz işlem yapılmadı');

  return (
    <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
      <h3 style={{ marginBottom: '20px', color: 'var(--accent-blue)' }}>Son İşlem: {lastAction}</h3>
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button 
          className="btn btn-primary" 
          onClick={() => setLastAction('Tıklandı! (onClick)')}
        >
          Bana Tıkla
        </button>
        <button 
          className="btn btn-outline" 
          onMouseEnter={() => setLastAction('Üzerine Gelindi! (onMouseEnter)')}
          onMouseLeave={() => setLastAction('Fare Ayrıldı! (onMouseLeave)')}
        >
          Üzerime Gel
        </button>
        <input 
          type="text" 
          placeholder="Bir şeyler yazın... (onChange)" 
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'transparent', color: 'white' }}
          onChange={(e) => setLastAction(`Yazıldı: ${e.target.value}`)}
        />
      </div>
    </div>
  );
};

export default EventDemo;
