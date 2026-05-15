import React, { useState } from 'react';
import styles from './InteractiveTab.module.css';

interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface InteractiveTabProps {
  tabs: TabItem[];
}

const InteractiveTab: React.FC<InteractiveTabProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className={styles.tabContainer}>
      <div className={styles.tabHeader}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={styles.tabContent}>
        {tabs.find(t => t.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default InteractiveTab;
