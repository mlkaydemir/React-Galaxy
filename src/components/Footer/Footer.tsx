import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div className={styles.copyright}>
          © 2026 React Galaxy. Grafik Arayüz Tasarımı Final Projesi.
        </div>
        <div className={styles.links}>
          <a href="https://react.dev" target="_blank" rel="noreferrer">React Docs</a>
          <a href="https://www.typescriptlang.org/" target="_blank" rel="noreferrer">TypeScript</a>
          <a href="#">Yukarı Çık</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
