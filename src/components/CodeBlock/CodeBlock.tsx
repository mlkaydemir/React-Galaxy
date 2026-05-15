import React from 'react';
import styles from './CodeBlock.module.css';

interface CodeBlockProps {
  language?: string;
  children: React.ReactNode;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ language = 'tsx', children }) => {
  return (
    <div className={styles.codeWrapper}>
      <div className={styles.codeHeader}>
        <div className={styles.macButtons}>
          <div className={styles.btnRed}></div>
          <div className={styles.btnYellow}></div>
          <div className={styles.btnGreen}></div>
        </div>
        <div className={styles.languageLabel}>{language}</div>
      </div>
      <div className={styles.codeContent}>
        <pre>
          <code>
            {children}
          </code>
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;
