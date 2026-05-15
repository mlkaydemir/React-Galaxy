import React, { useState } from 'react';

interface User {
  id: number;
  name: string;
  role: string;
}

const initialUsers: User[] = [
  { id: 1, name: 'Ahmet Yılmaz', role: 'Frontend Developer' },
  { id: 2, name: 'Ayşe Kaya', role: 'UX Designer' },
  { id: 3, name: 'Mehmet Demir', role: 'Backend Developer' }
];

const ListDemo: React.FC = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');

  const addUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newUser: User = {
      id: Date.now(),
      name: newName,
      role: newRole || 'Öğrenci' // Varsayılan rol
    };
    setUsers([...users, newUser]);
    setNewName('');
    setNewRole('');
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="glass-panel" style={{ padding: '20px' }}>
      
      <form onSubmit={addUser} style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="İsim Soyisim..." 
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ flex: 2, minWidth: '150px', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }}
        />
        <input 
          type="text" 
          placeholder="Meslek / Rol..." 
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          style={{ flex: 2, minWidth: '150px', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }}
        />
        <button type="submit" className="btn btn-primary" style={{ flex: 1, minWidth: '80px', padding: '10px' }}>+ Ekle</button>
      </form>
      
      <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
        {users.map((user) => (
          <li 
            key={user.id} 
            className="fade-in"
            style={{ 
              padding: '15px', 
              background: 'rgba(255,255,255,0.05)', 
              marginBottom: '10px', 
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderLeft: '4px solid var(--accent-purple)'
            }}
          >
            <div>
              <strong style={{ display: 'block' }}>{user.name}</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{user.role}</span>
            </div>
            <button 
              onClick={() => deleteUser(user.id)}
              style={{ background: 'rgba(255, 95, 86, 0.1)', border: '1px solid rgba(255, 95, 86, 0.3)', color: '#ff5f56', borderRadius: '6px', padding: '5px 10px', cursor: 'pointer' }}
            >
              Sil
            </button>
          </li>
        ))}
        {users.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Liste boş.</p>
        )}
      </ul>
    </div>
  );
};

export default ListDemo;
