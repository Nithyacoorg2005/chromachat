import { useState, useEffect } from 'react';
import CameraView from './components/CameraView';
import IntentButton from './components/IntentButton';
import HistoryPanel from './components/HistoryPanel';
import NavigationBar from './components/NavigationBar';
import OnboardingTutorial from './components/OnboardingTutorial';
import CategoriesPanel from './components/CategoriesPanel';
import { savePhrase, getRecentPhrases, toggleFavorite } from './services/historyService';

interface HistoryItem {
  id: string;
  phrase: string;
  timestamp: Date;
  isFavorite?: boolean;
}

const intentPhrases = [
  "I would like some water",
  "Can you help me?",
  "I need to use the restroom",
  "Thank you"
];

function App() {
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('chromachat_onboarding_completed');
  });
  const [detectedObject, setDetectedObject] = useState<string | null>(null);
  const [currentIntents, setCurrentIntents] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<'history' | 'speak' | 'settings' | undefined>();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const phrases = await getRecentPhrases();
    const historyItems: HistoryItem[] = phrases.map(p => ({
      id: p.id,
      phrase: p.phrase,
      timestamp: new Date(p.created_at),
      isFavorite: p.is_favorite
    }));
    setHistory(historyItems);
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('chromachat_onboarding_completed', 'true');
    setShowOnboarding(false);
  };

  const handleObjectDetected = (object: string) => {
    setDetectedObject(object);
    const relevantIntents = intentPhrases.filter((_, index) => index < 2);
    setCurrentIntents(relevantIntents);
  };

  const speakPhrase = async (phrase: string, isCustom = false) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }

    await savePhrase(phrase, detectedObject || undefined, isCustom);
    await loadHistory();
  };

  const handleToggleFavorite = async (id: string) => {
    const item = history.find(h => h.id === id);
    if (item) {
      const newFavoriteState = !item.isFavorite;
      const success = await toggleFavorite(id, newFavoriteState);
      if (success) {
        setHistory(prev => prev.map(h =>
          h.id === id ? { ...h, isFavorite: newFavoriteState } : h
        ));
      }
    }
  };

  const handleAddCustomPhrase = async (phrase: string) => {
    await speakPhrase(phrase, true);
    const phrases = await getRecentPhrases();
    const newPhrase = phrases.find(p => p.phrase === phrase);
    if (newPhrase) {
      await toggleFavorite(newPhrase.id, true);
      await loadHistory();
    }
  };

  const handleHistoryClick = () => {
    setIsHistoryOpen(true);
    setIsCategoriesOpen(false);
    setActiveNav('history');
  };

  const handleHistoryClose = () => {
    setIsHistoryOpen(false);
    setActiveNav(undefined);
  };

  const handleSpeakClick = () => {
    setIsCategoriesOpen(true);
    setIsHistoryOpen(false);
    setActiveNav('speak');
  };

  const handleCategoriesClose = () => {
    setIsCategoriesOpen(false);
    setActiveNav(undefined);
  };

  const handleSettingsClick = () => {
    setActiveNav('settings');
    setTimeout(() => setActiveNav(undefined), 300);
  };

  if (showOnboarding) {
    return <OnboardingTutorial onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <CameraView
        onObjectDetected={handleObjectDetected}
        isBlurred={isHistoryOpen || isCategoriesOpen}
      />

      {currentIntents.length > 0 && !isHistoryOpen && !isCategoriesOpen && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-4 z-30 pointer-events-none">
          {currentIntents.map((intent, index) => (
            <div key={intent} className="pointer-events-auto">
              <IntentButton
                text={intent}
                onSpeak={() => speakPhrase(intent)}
                index={index}
              />
            </div>
          ))}
        </div>
      )}

      <HistoryPanel
        isOpen={isHistoryOpen}
        onClose={handleHistoryClose}
        history={history}
        onSelectPhrase={(phrase) => speakPhrase(phrase)}
        onToggleFavorite={handleToggleFavorite}
        onAddCustomPhrase={handleAddCustomPhrase}
      />

      <CategoriesPanel
        isOpen={isCategoriesOpen}
        onClose={handleCategoriesClose}
        onSpeak={(phrase) => speakPhrase(phrase)}
      />

      <NavigationBar
        onHistoryClick={handleHistoryClick}
        onSpeakClick={handleSpeakClick}
        onSettingsClick={handleSettingsClick}
        activeButton={activeNav}
      />
    </div>
  );
}

export default App;
