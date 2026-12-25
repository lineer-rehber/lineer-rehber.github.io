import { Languages, Menu, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Theme } from '../hooks/useTheme';
import { getUI } from '../i18n/ui';
import type { Language } from '../types/curriculum';
import { BrandLogo } from './BrandLogo';

interface TopBarProps {
  theme: Theme;
  onToggleTheme: () => void;
  lang: Language;
  onToggleLang: () => void;
  completedCount: number;
  totalCount: number;
  menuOpen: boolean;
  onOpenMenu: () => void;
}

export function TopBar({
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
  completedCount,
  totalCount,
  menuOpen,
  onOpenMenu,
}: TopBarProps) {
  const ui = getUI(lang);

  return (
    <header className="topbar">
      <Link to="/" className="topbar-brand" aria-label={ui.brandAriaLabel}>
        <BrandLogo className="brand-logo-svg" />
        <span className="brand-name">{ui.brandName}</span>
      </Link>

      <div className="topbar-actions">
        <span className="topbar-progress-text">{ui.completedOf(completedCount, totalCount)}</span>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleLang}
          aria-label={ui.switchLangAria}
        >
          <Languages size={16} aria-hidden="true" />
          <span>{lang === 'tr' ? 'EN' : 'TR'}</span>
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? ui.switchToDark : ui.switchToLight}
        >
          {theme === 'light' ? (
            <>
              <Moon size={16} aria-hidden="true" />
              <span className="theme-label">{ui.darkModeLabel}</span>
            </>
          ) : (
            <>
              <Sun size={16} aria-hidden="true" />
              <span className="theme-label">{ui.lightModeLabel}</span>
            </>
          )}
        </button>
        <button
          type="button"
          className="icon-btn menu-toggle-btn"
          onClick={onOpenMenu}
          aria-label={ui.openMenuAria}
          aria-expanded={menuOpen}
          aria-controls="curriculum-sidebar"
        >
          <Menu size={18} aria-hidden="true" />
          <span className="menu-label">{ui.topicsBtn}</span>
        </button>
      </div>
    </header>
  );
}
