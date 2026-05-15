import React from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  currentIndex: number;
  totalLessons: number;
}

const Header: React.FC<HeaderProps> = ({ currentIndex, totalLessons }) => {
  const progressPercent = Math.round(((currentIndex + 1) / totalLessons) * 100);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <a href="#" className={styles.logo}>
          <span className={styles.logoIcon}>⚛</span>
          <span className="text-gradient">React Galaxy</span>
        </a>
        
        <div className={styles.progressContainer}>
          <div className={styles.progressText}>
            İlerleme: %{progressPercent}
          </div>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
