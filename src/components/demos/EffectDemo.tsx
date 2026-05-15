import React, { useState, useEffect } from 'react';

const EffectDemo: React.FC = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive) {
      interval = window.setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      window.clearInterval(interval);
    }

    // Cleanup function
    return () => window.clearInterval(interval);
  }, [isActive, seconds]);

  return (
    <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
      <div style={{ fontSize: '3rem', fontFamily: 'Space Grotesk', color: 'var(--accent-blue)', marginBottom: '20px' }}>
        {seconds}sn
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          className={`btn ${isActive ? 'btn-outline' : 'btn-primary'}`}
          onClick={() => setIsActive(!isActive)}
        >
          {isActive ? 'Durdur' : 'Başlat'}
        </button>
        <button 
          className="btn btn-outline"
          onClick={() => { setIsActive(false); setSeconds(0); }}
        >
          Sıfırla
        </button>
      </div>
      <p style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        useEffect hook'u her 1 saniyede bir sayacı artırır (Component Mount) ve bileşen ekrandan kalktığında interval temizlenir (Unmount).
      </p>
    </div>
  );
};

export default EffectDemo;
