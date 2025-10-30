import { Clock, X, Star, Plus } from 'lucide-react';
import { useState } from 'react';

interface HistoryItem {
  id: string;
  phrase: string;
  timestamp: Date;
  isFavorite?: boolean;
}

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelectPhrase: (phrase: string) => void;
  onToggleFavorite: (id: string) => void;
  onAddCustomPhrase: (phrase: string) => void;
}

export default function HistoryPanel({ isOpen, onClose, history, onSelectPhrase, onToggleFavorite, onAddCustomPhrase }: HistoryPanelProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'history' | 'favorites'>('history');
  const [isAddingPhrase, setIsAddingPhrase] = useState(false);
  const [newPhrase, setNewPhrase] = useState('');

  const favorites = history.filter(item => item.isFavorite);
  const displayItems = activeTab === 'favorites' ? favorites : history;

  const handleAddPhrase = () => {
    if (newPhrase.trim()) {
      onAddCustomPhrase(newPhrase.trim());
      setNewPhrase('');
      setIsAddingPhrase(false);
    }
  };

  const handlePhraseClick = (item: HistoryItem) => {
    setSelectedId(item.id);
    onSelectPhrase(item.phrase);
    setTimeout(() => setSelectedId(null), 1500);
  };

  return (
    <>
      <div
        className={`history-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      <div className={`history-panel ${isOpen ? 'open' : ''}`}>
        <div className="history-header">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6" />
            <h2 className="text-xl font-semibold">My Phrases</h2>
          </div>
          <button onClick={onClose} className="history-close-button">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="history-tabs">
          <button
            onClick={() => setActiveTab('history')}
            className={`history-tab ${activeTab === 'history' ? 'active' : ''}`}
          >
            <Clock size={18} />
            Recent
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`history-tab ${activeTab === 'favorites' ? 'active' : ''}`}
          >
            <Star size={18} />
            Favorites
          </button>
        </div>

        <div className="history-content">
          {activeTab === 'favorites' && (
            <button
              onClick={() => setIsAddingPhrase(!isAddingPhrase)}
              className="add-phrase-button"
            >
              <Plus size={20} strokeWidth={2.5} />
              Add Custom Phrase
            </button>
          )}

          {isAddingPhrase && (
            <div className="add-phrase-form">
              <input
                type="text"
                value={newPhrase}
                onChange={(e) => setNewPhrase(e.target.value)}
                placeholder="Type your phrase..."
                className="add-phrase-input"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleAddPhrase()}
              />
              <div className="add-phrase-actions">
                <button onClick={() => setIsAddingPhrase(false)} className="add-phrase-cancel">
                  Cancel
                </button>
                <button onClick={handleAddPhrase} className="add-phrase-save" disabled={!newPhrase.trim()}>
                  Save
                </button>
              </div>
            </div>
          )}

          {displayItems.length === 0 ? (
            <div className="history-empty">
              {activeTab === 'favorites' ? (
                <>
                  <Star className="w-12 h-12 opacity-30 mb-3" />
                  <p className="text-[#005F6B]/60">No favorites yet</p>
                  <p className="text-sm text-[#005F6B]/40 mt-1">
                    Star phrases to save them here
                  </p>
                </>
              ) : (
                <>
                  <Clock className="w-12 h-12 opacity-30 mb-3" />
                  <p className="text-[#005F6B]/60">No phrases yet</p>
                  <p className="text-sm text-[#005F6B]/40 mt-1">
                    Spoken phrases will appear here
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="history-list">
              {displayItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`history-item ${selectedId === item.id ? 'speaking' : ''}`}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <button
                    onClick={() => handlePhraseClick(item)}
                    className="history-item-content"
                  >
                    <span className="history-item-text">{item.phrase}</span>
                    <span className="history-item-time">
                      {item.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item.id);
                    }}
                    className="history-item-favorite"
                  >
                    <Star
                      size={20}
                      strokeWidth={2.5}
                      fill={item.isFavorite ? '#FF9E8C' : 'none'}
                      color={item.isFavorite ? '#FF9E8C' : '#005F6B'}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
