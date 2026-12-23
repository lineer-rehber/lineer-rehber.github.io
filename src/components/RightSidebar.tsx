import {
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardCheck,
  PenTool,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getAllTopics, getChapters } from '../data/content';
import { getUI } from '../i18n/ui';
import type { Language } from '../types/curriculum';

interface RightSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  completedTopics: string[];
  lang: Language;
}

export function RightSidebar({ isOpen, onClose, completedTopics, lang }: RightSidebarProps) {
  const ui = getUI(lang);
  const chapters = getChapters(lang);
  const allTopics = getAllTopics(lang);
  const location = useLocation();
  const asideRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false,
  );
  const completedSet = new Set(completedTopics);
  const totalCount = allTopics.length;
  const completedCount = allTopics.filter((t) => completedSet.has(t.id)).length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const activeChapterId = (() => {
    const topicMatch = location.pathname.match(/^\/konu\/(ch\d+)-/);
    if (topicMatch) return topicMatch[1];
    const practiceMatch = location.pathname.match(/^\/pratik\/(ch\d+)$/);
    if (practiceMatch) return practiceMatch[1];
    return 'ch1';
  })();

  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const ch of chapters) {
      initial[ch.id] = ch.id === activeChapterId;
    }
    return initial;
  });

  useEffect(() => {
    if (activeChapterId) {
      setOpenChapters((prev) => ({ ...prev, [activeChapterId]: true }));
    }
  }, [activeChapterId]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = asideRef.current;
    if (!el) return;
    el.inert = isMobile && !isOpen;
  }, [isMobile, isOpen]);

  useEffect(() => {
    if (!isMobile || !isOpen) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (asideRef.current) {
      asideRef.current.inert = false;
    }
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocusRef.current?.focus();
    };
  }, [isMobile, isOpen, onClose]);

  const toggleChapter = (chapterId: string) => {
    setOpenChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  return (
    <>
      <div
        className={`sidebar-backdrop${isOpen ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="curriculum-sidebar"
        ref={asideRef}
        className={`sidebar${isOpen ? ' is-open' : ''}`}
        aria-label={ui.sidebarAria}
      >
        <div className="sidebar-header">
          <div className="sidebar-title-row">
            <span className="sidebar-heading">{ui.sidebarTitle}</span>
            <button
              ref={closeBtnRef}
              type="button"
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label={ui.closeMenuAria}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="progress-meta">
            <span>
              {ui.overallProgress} <strong>{lang === 'tr' ? `%${percent}` : `${percent}%`}</strong>
            </span>
            <span>
              {completedCount}/{totalCount}
            </span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={ui.progressBarAria}
          >
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <nav className="sidebar-scroll" aria-label={ui.sidebarNavAria}>
          {chapters.map((chapter) => {
            const expanded = Boolean(openChapters[chapter.id]);
            const chDone = chapter.topics.filter((t) => completedSet.has(t.id)).length;
            const listId = `sidebar-list-${chapter.id}`;
            const practicePath = `/pratik/${chapter.id}`;
            const isPracticeActive = location.pathname === practicePath;

            return (
              <div key={chapter.id} className="sidebar-chapter">
                <button
                  type="button"
                  className="chapter-trigger"
                  aria-expanded={expanded}
                  aria-controls={listId}
                  onClick={() => toggleChapter(chapter.id)}
                >
                  <span className="chapter-trigger-main">
                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className={`chapter-chevron${expanded ? ' is-open' : ''}`}
                    />
                    <span className="chapter-trigger-title">
                      {chapter.number}. {chapter.shortTitle}
                    </span>
                  </span>
                  <span className="chapter-trigger-count">
                    {chDone}/{chapter.topics.length}
                  </span>
                </button>

                {expanded && (
                  <ul id={listId} className="chapter-topic-list">
                    {chapter.topics.map((topic) => {
                      const path = `/konu/${topic.id}`;
                      const isActive = location.pathname === path;
                      const isDone = completedSet.has(topic.id);

                      return (
                        <li key={topic.id}>
                          <Link
                            to={path}
                            className="sidebar-link"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={onClose}
                          >
                            {isDone ? (
                              <CheckCircle2
                                size={15}
                                aria-hidden="true"
                                className="topic-status-icon is-done"
                              />
                            ) : (
                              <Circle
                                size={15}
                                aria-hidden="true"
                                className="topic-status-icon"
                              />
                            )}
                            <span>
                              {topic.number} {topic.title}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                    <li>
                      <Link
                        to={practicePath}
                        className="sidebar-link sidebar-link-practice"
                        aria-current={isPracticeActive ? 'page' : undefined}
                        onClick={onClose}
                      >
                        <PenTool size={14} aria-hidden="true" className="topic-status-icon" />
                        <span>{ui.chapterPracticeLink}</span>
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            );
          })}

          <div className="sidebar-footer-link-wrap">
            <Link
              to="/genel-tekrar"
              className="sidebar-quiz-link"
              aria-current={location.pathname === '/genel-tekrar' ? 'page' : undefined}
              onClick={onClose}
            >
              <span className="sidebar-quiz-link-inner">
                <ClipboardCheck size={17} aria-hidden="true" />
                <span>{ui.generalQuizTitle}</span>
              </span>
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
}
