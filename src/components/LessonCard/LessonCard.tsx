import React from 'react';
import styles from './LessonCard.module.css';

interface LessonCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  visual: React.ReactNode;
  reverse?: boolean;
}

const LessonCard: React.FC<LessonCardProps> = ({ title, description, visual, reverse = false }) => {
  return (
    <div className={`${styles.card} ${reverse ? styles.cardReverse : ''}`}>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.description}>{description}</div>
      </div>
      <div className={styles.visual}>
        <div className={styles.visualInner}>
          {visual}
        </div>
      </div>
    </div>
  );
};

export default LessonCard;
