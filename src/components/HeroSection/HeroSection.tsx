import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className="container fade-in">
        <h1 className={styles.title}>
          Modern Web'in Merkezi <br />
          <span className="text-gradient">React.js</span>'i Keşfedin
        </h1>
        <p className={styles.subtitle}>
          Bileşen tabanlı yapı, sanal DOM ve güçlü ekosistemiyle modern ve hızlı kullanıcı arayüzleri oluşturmanın en iyi yolu.
        </p>
        <div className={styles.actions}>
          <a href="#components" className="btn btn-primary">Öğrenmeye Başla</a>
          <a href="https://react.dev" target="_blank" rel="noreferrer" className="btn btn-outline">Resmi Dokümantasyon</a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
