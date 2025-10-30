import { useState } from 'react';
import { Camera, MessageSquare, History, Settings, ArrowRight, Check } from 'lucide-react';

interface OnboardingTutorialProps {
  onComplete: () => void;
}

export default function OnboardingTutorial({ onComplete }: OnboardingTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: Camera,
      title: 'Welcome to ChromaChat',
      description: 'Point your camera at any object and get instant communication phrases powered by AI.',
      color: '#FF9E8C'
    },
    {
      icon: MessageSquare,
      title: 'Tap to Speak',
      description: 'Choose from AI-generated phrases that match what you see. Tap any button to speak it aloud.',
      color: '#00798C'
    },
    {
      icon: History,
      title: 'Save Your Favorites',
      description: 'Access your phrase history and save favorites for quick access anytime.',
      color: '#FF9E8C'
    },
    {
      icon: Settings,
      title: 'Customize Your Experience',
      description: 'Adjust voice settings, text size, and AI response style to match your needs.',
      color: '#005F6B'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = steps[currentStep];
  const Icon = step.icon;
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-content">
        <button onClick={handleSkip} className="onboarding-skip">
          Skip
        </button>

        <div className="onboarding-icon-container">
          <div className="onboarding-icon" style={{ backgroundColor: step.color }}>
            <Icon size={64} strokeWidth={2} />
          </div>
        </div>

        <h1 className="onboarding-title">{step.title}</h1>
        <p className="onboarding-description">{step.description}</p>

        <div className="onboarding-dots">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`onboarding-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
              style={{
                backgroundColor: index === currentStep ? step.color : undefined
              }}
            />
          ))}
        </div>

        <button onClick={handleNext} className="onboarding-button" style={{ backgroundColor: step.color }}>
          {isLastStep ? (
            <>
              <Check size={24} strokeWidth={2.5} />
              Get Started
            </>
          ) : (
            <>
              Next
              <ArrowRight size={24} strokeWidth={2.5} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
