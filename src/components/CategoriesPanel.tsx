import { X, Heart, Hand, Droplet, Utensils, Home, Thermometer, User, Coffee } from 'lucide-react';

interface CategoriesPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSpeak: (text: string) => void;
}

const categories = [
  {
    name: 'Greetings',
    icon: Hand,
    color: '#FF9E8C',
    phrases: [
      'Hello',
      'Good morning',
      'Good afternoon',
      'Good evening',
      'How are you?',
      'Nice to meet you'
    ]
  },
  {
    name: 'Needs',
    icon: Heart,
    color: '#00798C',
    phrases: [
      'I need help',
      'Can you assist me?',
      'I need the bathroom',
      'I need a break',
      'I need some time',
      'Can you wait a moment?'
    ]
  },
  {
    name: 'Food & Drink',
    icon: Utensils,
    color: '#005F6B',
    phrases: [
      'I am hungry',
      'I am thirsty',
      'I would like water',
      'I would like food',
      'That looks delicious',
      'No thank you'
    ]
  },
  {
    name: 'Feelings',
    icon: Heart,
    color: '#FF9E8C',
    phrases: [
      'I am happy',
      'I am tired',
      'I am excited',
      'I am worried',
      'I feel good',
      'I need rest'
    ]
  },
  {
    name: 'Comfort',
    icon: Thermometer,
    color: '#00798C',
    phrases: [
      'I am cold',
      'I am hot',
      'I am comfortable',
      'Please adjust the temperature',
      'Can I have a blanket?',
      'Can you open the window?'
    ]
  },
  {
    name: 'Social',
    icon: User,
    color: '#005F6B',
    phrases: [
      'Yes',
      'No',
      'Maybe',
      'Thank you',
      'You are welcome',
      'I understand'
    ]
  }
];

export default function CategoriesPanel({ isOpen, onClose, onSpeak }: CategoriesPanelProps) {
  return (
    <div className={`categories-panel ${isOpen ? 'open' : ''}`}>
      <div className="panel-header">
        <h2 className="panel-title">Categories</h2>
        <button onClick={onClose} className="panel-close">
          <X size={28} strokeWidth={2.5} />
        </button>
      </div>

      <div className="categories-content">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.name} className="category-section">
              <div className="category-header">
                <div className="category-icon" style={{ backgroundColor: category.color }}>
                  <Icon size={20} strokeWidth={2.5} />
                </div>
                <h3 className="category-name">{category.name}</h3>
              </div>
              <div className="category-phrases">
                {category.phrases.map((phrase) => (
                  <button
                    key={phrase}
                    onClick={() => onSpeak(phrase)}
                    className="category-phrase-button"
                  >
                    {phrase}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
