import React, { useState } from 'react';

const FormDemo: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="glass-panel" style={{ padding: '30px' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>İsim</label>
          <input 
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }}
            required
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>E-posta</label>
          <input 
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Gönder</button>
      </form>

      {submitted && (
        <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(39, 201, 63, 0.2)', borderRadius: '8px', border: '1px solid #27c93f', color: '#7ee787' }}>
          Başarıyla gönderildi! Merhaba {formData.name}.
        </div>
      )}
      
      <div style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        <p>Canlı Önizleme: {formData.name} {formData.email && `- ${formData.email}`}</p>
      </div>
    </div>
  );
};

export default FormDemo;
