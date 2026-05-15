import React, { useState } from 'react';
import styles from './AdvancedLessonCard.module.css';

interface AdvancedLessonCardProps {
  title: React.ReactNode;
  shortDesc: string;
  useCases: string[];
  logicSchema: React.ReactNode;
  codeSnippet: React.ReactNode;
  codeExplanation?: React.ReactNode;
  demo?: React.ReactNode;
  mistakeWrong?: string;
  mistakeCorrect?: string;
  summary: string[];
  challenge: string;
}

const AdvancedLessonCard: React.FC<AdvancedLessonCardProps> = ({
  title,
  shortDesc,
  useCases,
  logicSchema,
  codeSnippet,
  codeExplanation,
  demo,
  mistakeWrong,
  mistakeCorrect,
  summary,
  challenge
}) => {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className={styles.card}>
      {/* 1. Konu Başlığı */}
      <div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.shortDesc}>{shortDesc}</p>
      </div>

      {/* 2. Ne İşe Yarar? */}
      {useCases.length > 0 && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>🎯 Bu Konu Ne İşe Yarar?</h3>
          <ul className={styles.useCasesList}>
            {useCases.map((useCase, idx) => (
              <li key={idx}>✅ {useCase}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 3. Mantık Şeması */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>🧠 Mantık Şeması</h3>
        <div className={styles.logicBox}>
          {logicSchema}
        </div>
      </div>

      {/* 4. Kod Örneği */}
      <div className={styles.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3 className={styles.sectionTitle} style={{ margin: 0 }}>💻 Kod Örneği</h3>
          <button 
            onClick={() => setShowCode(!showCode)}
            className={styles.toggleCodeBtn}
          >
            {showCode ? 'Kodu Gizle' : 'Kodu Göster'}
          </button>
        </div>
        
        {showCode && (
          <div className="fade-in">
            {codeSnippet}
            {codeExplanation && (
              <div style={{ marginTop: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {codeExplanation}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5. Canlı Demo */}
      {demo && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>✨ Canlı Etkileşimli Demo</h3>
          <div className={styles.demoContainer}>
            {demo}
          </div>
        </div>
      )}

      {/* 6. Sık Yapılan Hata */}
      {mistakeWrong && mistakeCorrect && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>⚠️ Sık Yapılan Hata</h3>
          <div className={styles.mistakeBox}>
            <div className={styles.wrong}>
              <div className={styles.mistakeTitle}>❌ Yanlış</div>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{mistakeWrong}</pre>
            </div>
            <div className={styles.correct}>
              <div className={styles.mistakeTitle}>✅ Doğru</div>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{mistakeCorrect}</pre>
            </div>
          </div>
        </div>
      )}

      {/* 7. Özet Kutusu */}
      <div className={styles.section}>
        <div className={styles.summaryBox}>
          <h3 className={styles.mistakeTitle} style={{ color: 'var(--accent-purple)' }}>📝 Kısa Özet</h3>
          <ul>
            {summary.map((item, idx) => (
              <li key={idx}>✓ {item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 8. Mini Challenge */}
      <div className={styles.section}>
        <div className={styles.challengeBox}>
          <div className={styles.challengeTitle}>🚀 Mini Görev (Challenge)</div>
          <p>{challenge}</p>
        </div>
      </div>

    </div>
  );
};

export default AdvancedLessonCard;
