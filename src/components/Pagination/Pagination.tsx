import React from 'react';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentIndex: number;
  totalLessons: number;
  onNext: () => void;
  onPrev: () => void;
  nextLabel?: React.ReactNode;
  prevLabel?: React.ReactNode;
}

const Pagination: React.FC<PaginationProps> = ({ currentIndex, totalLessons, onNext, onPrev, nextLabel, prevLabel }) => {
  return (
    <div className={styles.pagination}>
      <div className={styles.btnGroup}>
        {currentIndex > 0 && (
          <>
            <div className={styles.btnLabel}>Önceki Konu</div>
            <button className={styles.btnPrev} onClick={() => { onPrev(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              ⬅️ <span>{prevLabel || 'Geri'}</span>
            </button>
          </>
        )}
      </div>

      <div className={styles.btnGroup} style={{ alignItems: 'flex-end' }}>
        {currentIndex < totalLessons - 1 && (
          <>
            <div className={styles.btnLabel}>Sonraki Konu</div>
            <button className={styles.btnNext} onClick={() => { onNext(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <span>{nextLabel || 'İleri'}</span> ➡️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Pagination;
