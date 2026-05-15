import React from 'react';
import styles from './Sidebar.module.css';

interface Lesson {
  id: string;
  title: React.ReactNode;
}

interface SidebarProps {
  lessons: Lesson[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ lessons, currentIndex, setCurrentIndex }) => {
  // A helper to strip JSX from title if needed, but since titles have gradients, we can just render them or use a simpler string.
  // We'll pass a stripped string from App.tsx or just render the JSX.
  return (
    <aside className={styles.sidebar}>
      <div className={styles.title}>İçindekiler</div>
      <ul className={styles.menuList}>
        {lessons.map((lesson, idx) => (
          <li 
            key={lesson.id} 
            className={`${styles.menuItem} ${idx === currentIndex ? styles.activeItem : ''}`}
            onClick={() => {
              setCurrentIndex(idx);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className={styles.itemIndex}>{idx + 1}</span>
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {/* We'll render a simplified text here in App.tsx or map it */}
              {lesson.title}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
