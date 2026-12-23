import { useCallback, useEffect, useState } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { RightSidebar } from './components/RightSidebar';
import { TopBar } from './components/TopBar';
import { getAllTopics } from './data/content';
import { useLanguage } from './hooks/useLanguage';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';
import { getUI } from './i18n/ui';
import { ChapterPracticePage } from './pages/ChapterPracticePage';
import { GeneralQuizPage } from './pages/GeneralQuizPage';
import { HomePage } from './pages/HomePage';
import { TopicPage } from './pages/TopicPage';
import type { Language } from './types/curriculum';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundView({ lang }: { lang: Language }) {
  const ui = getUI(lang);
  return (
    <div className="content-container">
      <h1>{ui.notFoundTitle}</h1>
      <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>{ui.notFoundDesc}</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>
        {ui.backHomeBtn}
      </Link>
    </div>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage } = useLanguage();
  const {
    progress,
    toggleTopicCompleted,
    toggleTryItSolved,
    togglePracticeSolved,
    recordQuizAnswer,
    resetQuizAnswers,
    setLastVisitedPath,
    resetAllProgress,
  } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  const ui = getUI(lang);
  const allTopics = getAllTopics(lang);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openMenu = useCallback(() => setMenuOpen(true), []);

  const completedCount = allTopics.filter((t) =>
    progress.completedTopics.includes(t.id),
  ).length;

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="app-shell">
        <TopBar
          theme={theme}
          onToggleTheme={toggleTheme}
          lang={lang}
          onToggleLang={toggleLanguage}
          completedCount={completedCount}
          totalCount={allTopics.length}
          menuOpen={menuOpen}
          onOpenMenu={openMenu}
        />

        <div className="workspace">
          <main className="main-column">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    progress={progress}
                    lang={lang}
                    onResetAllProgress={resetAllProgress}
                  />
                }
              />
              <Route
                path="/konu/:topicId"
                element={
                  <TopicPage
                    progress={progress}
                    lang={lang}
                    onToggleCompleted={toggleTopicCompleted}
                    onToggleTryItSolved={toggleTryItSolved}
                    onVisit={setLastVisitedPath}
                  />
                }
              />
              <Route
                path="/pratik/:chapterId"
                element={
                  <ChapterPracticePage
                    progress={progress}
                    lang={lang}
                    onTogglePracticeSolved={togglePracticeSolved}
                    onVisit={setLastVisitedPath}
                  />
                }
              />
              <Route
                path="/genel-tekrar"
                element={
                  <GeneralQuizPage
                    progress={progress}
                    lang={lang}
                    onRecordAnswer={recordQuizAnswer}
                    onResetAnswers={resetQuizAnswers}
                    onVisit={setLastVisitedPath}
                  />
                }
              />
              <Route path="*" element={<NotFoundView lang={lang} />} />
            </Routes>

            <footer className="site-footer content-container">
              <div className="site-footer-credits">
                <span>{ui.footerAuthor}</span>
                <span>{ui.footerInspiration}</span>
              </div>
              <span>{ui.footerStorage}</span>
            </footer>
          </main>

          <RightSidebar
            isOpen={menuOpen}
            onClose={closeMenu}
            completedTopics={progress.completedTopics}
            lang={lang}
          />
        </div>
      </div>
    </HashRouter>
  );
}

export default App;
