import { Clock, Mic, Settings } from 'lucide-react';

interface NavigationBarProps {
  onHistoryClick: () => void;
  onSpeakClick: () => void;
  onSettingsClick: () => void;
  activeButton?: 'history' | 'speak' | 'settings';
}

export default function NavigationBar({
  onHistoryClick,
  onSpeakClick,
  onSettingsClick,
  activeButton
}: NavigationBarProps) {
  return (
    <nav className="navigation-bar">
      <button
        onClick={onHistoryClick}
        className={`nav-button ${activeButton === 'history' ? 'active' : ''}`}
        aria-label="View history"
      >
        <Clock className="w-6 h-6" />
        <span className="nav-button-label">History</span>
      </button>

      <button
        onClick={onSpeakClick}
        className={`nav-button main ${activeButton === 'speak' ? 'active' : ''}`}
        aria-label="Speak"
      >
        <Mic className="w-7 h-7" />
        <span className="nav-button-label">Speak</span>
      </button>

      <button
        onClick={onSettingsClick}
        className={`nav-button ${activeButton === 'settings' ? 'active' : ''}`}
        aria-label="Settings"
      >
        <Settings className="w-6 h-6" />
        <span className="nav-button-label">Settings</span>
      </button>
    </nav>
  );
}
