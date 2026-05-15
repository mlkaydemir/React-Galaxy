import { useState } from 'react';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import AdvancedLessonCard from './components/AdvancedLessonCard/AdvancedLessonCard';
import Footer from './components/Footer/Footer';
import Sidebar from './components/Sidebar/Sidebar';
import Pagination from './components/Pagination/Pagination';
import { lessonsData } from './data/lessonsData';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentLesson = lessonsData[currentIndex];

  const handleNext = () => {
    if (currentIndex < lessonsData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <>
      <div className="galaxy-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      
      <Header currentIndex={currentIndex} totalLessons={lessonsData.length} />
      
      <main>
        {currentIndex === 0 && <HeroSection />}
        
        <div id="components" className="container" style={{ display: 'flex', gap: '30px', marginTop: currentIndex === 0 ? '0' : '40px' }}>
          
          <div style={{ flexShrink: 0 }}>
            <Sidebar 
              lessons={lessonsData.map(l => ({ id: l.id, title: l.menuTitle }))} 
              currentIndex={currentIndex} 
              setCurrentIndex={setCurrentIndex} 
            />
          </div>

          <div style={{ flexGrow: 1, minWidth: 0 }}>
            <div key={currentLesson.id} className="fade-in">
              <AdvancedLessonCard 
                title={currentLesson.title}
                shortDesc={currentLesson.shortDesc}
                useCases={currentLesson.useCases}
                logicSchema={currentLesson.logicSchema}
                codeSnippet={currentLesson.codeSnippet}
                codeExplanation={currentLesson.codeExplanation}
                demo={currentLesson.demo}
                mistakeWrong={currentLesson.mistakeWrong}
                mistakeCorrect={currentLesson.mistakeCorrect}
                summary={currentLesson.summary}
                challenge={currentLesson.challenge}
              />
            </div>

            <Pagination 
              currentIndex={currentIndex}
              totalLessons={lessonsData.length}
              onNext={handleNext}
              onPrev={handlePrev}
              nextLabel={lessonsData[currentIndex + 1]?.menuTitle}
              prevLabel={lessonsData[currentIndex - 1]?.menuTitle}
            />
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
