import { ExternalLink, PlayCircle } from 'lucide-react';
import { getUI } from '../i18n/ui';
import type { Language, VideoResource } from '../types/curriculum';

interface VideoSectionProps {
  videos: VideoResource[];
  lang: Language;
}

export function VideoSection({ videos, lang }: VideoSectionProps) {
  const ui = getUI(lang);

  if (videos.length === 0) {
    return <p style={{ color: 'var(--text-secondary)' }}>{ui.noVideosText}</p>;
  }

  return (
    <div className="video-grid">
      {videos.map((video) => {
        const displayNote = lang === 'en' ? video.noteEn : video.note;
        return (
          <a
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="video-card"
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  marginBottom: '0.4rem',
                  color: 'var(--primary)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                <PlayCircle size={16} aria-hidden="true" />
                <span>{ui.videoLang[video.language]}</span>
              </div>
              <div className="video-title">{video.title}</div>
              {displayNote && (
                <p className="video-note" style={{ marginTop: '0.35rem' }}>
                  {displayNote}
                </p>
              )}
            </div>
            <div className="video-meta">
              <span>{video.channel}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </div>
          </a>
        );
      })}
    </div>
  );
}
