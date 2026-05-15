import React, { useState } from 'react';

interface ChildButtonProps {
  text: string;
  color: string;
  size: 'small' | 'medium' | 'large';
}

// 1. Child Component: Sadece propları alır ve ekrana çizer
const ChildButton: React.FC<ChildButtonProps> = ({ text, color, size }) => {
  const paddingMap = {
    small: '8px 16px',
    medium: '12px 24px',
    large: '16px 32px'
  };

  const fontSizeMap = {
    small: '0.8rem',
    medium: '1rem',
    large: '1.2rem'
  };

  return (
    <button 
      style={{ 
        backgroundColor: color, 
        padding: paddingMap[size],
        fontSize: fontSizeMap[size],
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 'bold',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        boxShadow: `0 4px 15px ${color}80` // Dinamik gölge
      }}
    >
      {text || 'Boş Buton'}
    </button>
  );
};

// 2. Parent Component: Propları kontrol eden ve gönderen ana yer
const PropsDemo: React.FC = () => {
  const [btnText, setBtnText] = useState('Merhaba React');
  const [btnColor, setBtnColor] = useState('#0ea5e9');
  const [btnSize, setBtnSize] = useState<'small' | 'medium' | 'large'>('medium');

  return (
    <div className="glass-panel" style={{ padding: '20px', display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
      
      {/* Sol Taraf: Kontrol Paneli (Parent State) */}
      <div style={{ flex: 1, minWidth: '250px', background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px' }}>
        <h4 style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>🎮 Parent (Gönderici)</h4>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '5px' }}>Buton Yazısı (text prop):</label>
          <input 
            type="text" 
            value={btnText} 
            onChange={(e) => setBtnText(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '6px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', color: 'white' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '5px' }}>Buton Rengi (color prop):</label>
          <input 
            type="color" 
            value={btnColor} 
            onChange={(e) => setBtnColor(e.target.value)}
            style={{ width: '100%', height: '40px', borderRadius: '6px', background: 'transparent', border: 'none', cursor: 'pointer' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '5px' }}>Buton Boyutu (size prop):</label>
          <select 
            value={btnSize} 
            onChange={(e) => setBtnSize(e.target.value as any)}
            style={{ width: '100%', padding: '8px', borderRadius: '6px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', color: 'white' }}
          >
            <option value="small" style={{ color: 'black' }}>Küçük</option>
            <option value="medium" style={{ color: 'black' }}>Orta</option>
            <option value="large" style={{ color: 'black' }}>Büyük</option>
          </select>
        </div>
      </div>

      {/* Sağ Taraf: Sonuç Alanı (Child Component) */}
      <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h4 style={{ color: 'var(--accent-pink)', marginBottom: '20px' }}>📦 Child (Alıcı)</h4>
        
        {/* Child bileşeni çağırıyor ve state'leri prop olarak gönderiyoruz */}
        <ChildButton 
          text={btnText} 
          color={btnColor} 
          size={btnSize} 
        />
        
        <div style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'monospace', background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '6px' }}>
          {`<ChildButton text="${btnText}" color="${btnColor}" size="${btnSize}" />`}
        </div>
      </div>

    </div>
  );
};

export default PropsDemo;
