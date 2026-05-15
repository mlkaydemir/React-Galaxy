import React, { useState } from 'react';
import styles from './InteractiveCounter.module.css';

const InteractiveCounter: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.counterBox}>
      <div className={styles.count}>{count}</div>
      <div className={styles.controls}>
        <button className={styles.controlBtn} onClick={() => setCount(c => c - 1)}>-</button>
        <button className={styles.controlBtn} onClick={() => setCount(0)}>↺</button>
        <button className={styles.controlBtn} onClick={() => setCount(c => c + 1)}>+</button>
      </div>
    </div>
  );
};

export default InteractiveCounter;
