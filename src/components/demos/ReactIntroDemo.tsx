import React, { useState } from 'react';

const ReactIntroDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'hizli' | 'bilesen' | 'bildirimsel'>('hizli');
  const [count, setCount] = useState(0);

  return (
    <div className="glass-panel" style={{ padding: '20px', minHeight: '300px', display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button 
          className={`btn ${activeTab === 'hizli' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('hizli')}
        >
          ⚡ Hızlı (Virtual DOM)
        </button>
        <button 
          className={`btn ${activeTab === 'bilesen' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('bilesen')}
        >
          🧩 Bileşen Tabanlı
        </button>
        <button 
          className={`btn ${activeTab === 'bildirimsel' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('bildirimsel')}
        >
          🗣️ Bildirimsel
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '20px' }}>
        
        {activeTab === 'hizli' && (
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--accent-blue)', marginBottom: '15px' }}>Sadece Değişen Kısmı Günceller</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
              Aşağıdaki butona tıkladığınızda tüm sayfa değil, sadece sayı değişir. React bu hızı Virtual DOM'a borçludur.
            </p>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', marginBottom: '15px' }}>{count}</div>
            <button className="btn btn-primary" onClick={() => setCount(c => c + 1)}>Sayacı Artır</button>
          </div>
        )}

        {activeTab === 'bilesen' && (
          <div style={{ width: '100%', maxWidth: '400px' }}>
            <h3 style={{ color: 'var(--accent-pink)', marginBottom: '15px', textAlign: 'center' }}>Arayüzü Parçalara Böler</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ padding: '10px', background: 'rgba(14, 165, 233, 0.2)', border: '1px dashed #0ea5e9', borderRadius: '8px', textAlign: 'center' }}>
                &lt;Header /&gt;
              </div>
              <div style={{ display: 'flex', gap: '10px', height: '80px' }}>
                <div style={{ flex: 1, padding: '10px', background: 'rgba(139, 92, 246, 0.2)', border: '1px dashed #8b5cf6', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  &lt;Sidebar /&gt;
                </div>
                <div style={{ flex: 2, padding: '10px', background: 'rgba(217, 70, 239, 0.2)', border: '1px dashed #d946ef', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  &lt;Content /&gt;
                </div>
              </div>
              <div style={{ padding: '10px', background: 'rgba(39, 201, 63, 0.2)', border: '1px dashed #27c93f', borderRadius: '8px', textAlign: 'center' }}>
                &lt;Footer /&gt;
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bildirimsel' && (
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--accent-purple)', marginBottom: '15px' }}>Ne Yapılacağını Söylersiniz</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '15px', fontSize: '0.9rem' }}>
              Geleneksel JS'de DOM'u adım adım manipüle etmek gerekir (Nasıl yapılacağı). React'te ise ekranın o anki durumunu (State) tanımlarsınız, o kendisi çizer (Ne yapılacağı).
            </p>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '8px', fontFamily: 'monospace', color: '#7ee787', borderLeft: '3px solid #7ee787', textAlign: 'left' }}>
              // React'te her şey böylesine basittir:<br/>
              {`{ isLightOn ? <Sun /> : <Moon /> }`}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ReactIntroDemo;
