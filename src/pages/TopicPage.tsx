import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  HelpCircle,
  PenLine,
  Video,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LessonRenderer } from '../components/LessonRenderer';
import { TryItCard } from '../components/TryItCard';
import { VideoSection } from '../components/VideoSection';
import { WorkedExampleCard } from '../components/WorkedExampleCard';
import { getAllTopics, getChapterMeta, getTopicContent } from '../data/content';
import { getVideosForTopic } from '../data/videos';
import { getUI } from '../i18n/ui';
import type { Language, ProgressState } from '../types/curriculum';

interface TopicPageProps {
  progress: ProgressState;
  lang: Language;
  onToggleCompleted: (topicId: string) => void;
  onToggleTryItSolved: (questionId: string) => void;
  onVisit: (path: string) => void;
}

export function TopicPage({
  progress,
  lang,
  onToggleCompleted,
  onToggleTryItSolved,
  onVisit,
}: TopicPageProps) {
  const ui = getUI(lang);
  const { topicId = '' } = useParams();
  const topic = getTopicContent(topicId, lang);
  const chapter = topic ? getChapterMeta(topic.chapterId, lang) : undefined;
  const allTopics = getAllTopics(lang);
  const videos = topic ? getVideosForTopic(topic.id, lang) : [];

  useEffect(() => {
    if (topic) {
      onVisit(`/konu/${topic.id}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, onVisit]);

  if (!topic || !chapter) {
    return (
      <div className="content-container">
        <h1>{ui.topicNotFoundTitle}</h1>
        <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>
          {ui.topicNotFoundDesc}
        </p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>
          {ui.backHomeBtn}
        </Link>
      </div>
    );
  }

  const isCompleted = progress.completedTopics.includes(topic.id);
  const topicIndexInAll = allTopics.findIndex((t) => t.id === topic.id);
  const topicIndexInChapter = chapter.topics.findIndex((t) => t.id === topic.id);

  let prevLink: { to: string; label: string; title: string } | null = null;
  if (topicIndexInChapter > 0) {
    const prevTopic = chapter.topics[topicIndexInChapter - 1];
    prevLink = {
      to: `/konu/${prevTopic.id}`,
      label: ui.prevTopic,
      title: `${prevTopic.number} ${prevTopic.title}`,
    };
  } else if (chapter.number > 1) {
    prevLink = {
      to: `/pratik/ch${chapter.number - 1}`,
      label: ui.prevChapter,
      title: ui.chapterPracticeFullTitle(chapter.number - 1),
    };
  }

  let nextLink: { to: string; label: string; title: string } | null = null;
  if (topicIndexInChapter < chapter.topics.length - 1) {
    const nextTopic = chapter.topics[topicIndexInChapter + 1];
    nextLink = {
      to: `/konu/${nextTopic.id}`,
      label: ui.nextTopic,
      title: `${nextTopic.number} ${nextTopic.title}`,
    };
  } else if (topicIndexInAll >= 0) {
    nextLink = {
      to: `/pratik/${chapter.id}`,
      label: ui.chapterEnd,
      title: ui.chapterPracticeFullTitle(chapter.number),
    };
  }

  return (
    <article className="content-container">
      <div className="breadcrumb">
        <Link to="/">{ui.homeBreadcrumb}</Link>
        <span aria-hidden="true">/</span>
        <span>{ui.chapterBreadcrumb(chapter.number, chapter.shortTitle)}</span>
      </div>

      <header className="topic-header">
        <h1 className="topic-title">
          {topic.number} {topic.title}
        </h1>
        <p className="topic-summary">{topic.shortSummary}</p>
        <div className="topic-meta-row">
          {ui.sourcePagesPrefix} {topic.pdfPages}
        </div>
      </header>

      <section className="topic-section" aria-labelledby="heading-lesson">
        <h2 id="heading-lesson" className="topic-section-title">
          <BookOpen size={20} aria-hidden="true" style={{ color: 'var(--primary)' }} />
          <span>{ui.sectionLesson}</span>
        </h2>
        <div className="lesson-sheet">
          <LessonRenderer blocks={topic.blocks} lang={lang} />
        </div>
      </section>

      <section className="topic-section" aria-labelledby="heading-examples">
        <h2 id="heading-examples" className="topic-section-title">
          <PenLine size={20} aria-hidden="true" style={{ color: 'var(--primary)' }} />
          <span>{ui.sectionExamples}</span>
        </h2>
        <div className="card-stack">
          {topic.workedExamples.map((example, idx) => (
            <WorkedExampleCard key={example.id} example={example} index={idx} lang={lang} />
          ))}
        </div>
      </section>

      <section className="topic-section" aria-labelledby="heading-tryit">
        <h2 id="heading-tryit" className="topic-section-title">
          <HelpCircle size={20} aria-hidden="true" style={{ color: 'var(--primary)' }} />
          <span>{ui.sectionTryIt}</span>
        </h2>
        <div className="card-stack">
          {topic.tryIt.map((item, idx) => (
            <TryItCard
              key={item.id}
              label={ui.tryItLabel(idx + 1)}
              difficulty={item.difficulty}
              prompt={item.prompt}
              hint={item.hint}
              answer={item.answer}
              steps={item.steps}
              solved={progress.solvedTryIt.includes(item.id)}
              onToggleSolved={() => onToggleTryItSolved(item.id)}
              lang={lang}
            />
          ))}
        </div>
      </section>

      <section className="topic-section" aria-labelledby="heading-videos">
        <h2 id="heading-videos" className="topic-section-title">
          <Video size={20} aria-hidden="true" style={{ color: 'var(--primary)' }} />
          <span>{ui.sectionVideos}</span>
        </h2>
        <VideoSection videos={videos} lang={lang} />
      </section>

      <div className="topic-complete-bar">
        <div>
          <strong style={{ display: 'block' }}>
            {isCompleted ? ui.completedTopicTitle : ui.uncompletedTopicTitle}
          </strong>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {ui.progressSavedNote}
          </span>
        </div>
        <button
          type="button"
          className={`btn ${isCompleted ? 'btn-success' : 'btn-primary'}`}
          onClick={() => onToggleCompleted(topic.id)}
          aria-pressed={isCompleted}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>{ui.completedBtn}</span>
            </>
          ) : (
            <>
              <Circle size={17} aria-hidden="true" />
              <span>{ui.markCompletedBtn}</span>
            </>
          )}
        </button>
      </div>

      <nav className="prev-next-nav" aria-label={ui.topicNavAria}>
        {prevLink ? (
          <Link to={prevLink.to} className="prev-next-link">
            <span className="prev-next-label">
              <ArrowLeft
                size={13}
                aria-hidden="true"
                style={{ verticalAlign: '-2px', marginRight: '0.25rem' }}
              />
              {prevLink.label}
            </span>
            <span className="prev-next-title">{prevLink.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextLink && (
          <Link to={nextLink.to} className="prev-next-link is-next">
            <span className="prev-next-label">
              {nextLink.label}
              <ArrowRight
                size={13}
                aria-hidden="true"
                style={{ verticalAlign: '-2px', marginLeft: '0.25rem' }}
              />
            </span>
            <span className="prev-next-title">{nextLink.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
