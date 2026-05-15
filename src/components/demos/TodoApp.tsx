import React, { useState, useEffect } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  // Local storage ops (Component Lifecycle simulation)
  useEffect(() => {
    const saved = localStorage.getItem('react-galaxy-todos');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing todos', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('react-galaxy-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="glass-panel" style={{ padding: '30px', maxWidth: '500px', margin: '0 auto' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--accent-pink)' }}>Mini Proje: Todo App</h3>
      
      <form onSubmit={addTodo} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Yeni görev ekle..."
          style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'white' }}
        />
        <button type="submit" className="btn btn-primary">+</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li 
            key={todo.id} 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '12px', 
              background: 'rgba(255,255,255,0.05)', 
              marginBottom: '8px', 
              borderRadius: '8px',
              opacity: todo.completed ? 0.5 : 1
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => toggleTodo(todo.id)}>
              <div style={{ 
                width: '20px', height: '20px', borderRadius: '50%', 
                border: `2px solid ${todo.completed ? 'var(--accent-pink)' : 'var(--glass-border)'}`,
                background: todo.completed ? 'var(--accent-pink)' : 'transparent'
              }}></div>
              <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.text}</span>
            </div>
            <button 
              onClick={() => deleteTodo(todo.id)}
              style={{ background: 'transparent', border: 'none', color: '#ff5f56', cursor: 'pointer', fontSize: '1.2rem' }}
            >
              ×
            </button>
          </li>
        ))}
        {todos.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '20px' }}>Henüz görev eklenmedi.</p>
        )}
      </ul>
    </div>
  );
};

export default TodoApp;
