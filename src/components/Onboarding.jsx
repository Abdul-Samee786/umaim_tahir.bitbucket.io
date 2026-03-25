import { useState } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import { fitnessGoals, contentCategories } from '../data/content';

function Onboarding() {
  const { updatePreferences } = usePersonalization();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [selectedTheme, setSelectedTheme] = useState('dark');

  const toggleInterest = (id) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    updatePreferences({
      name,
      fitnessGoal: selectedGoal,
      theme: selectedTheme,
      contentInterests: selectedInterests,
      onboardingComplete: true,
    });
  };

  const canAdvance = () => {
    if (step === 0) return name.trim().length > 0;
    if (step === 1) return selectedGoal !== '';
    if (step === 2) return selectedInterests.length > 0;
    return true;
  };

  const steps = [
    // Step 0: Name
    <div key="name" className="onboarding-step">
      <div className="step-icon">👋</div>
      <h2>Welcome to FitFlow</h2>
      <p className="step-description">Let's personalise your wellness experience. What should we call you?</p>
      <div className="input-group">
        <input
          id="onboarding-name"
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="name-input"
          autoFocus
        />
      </div>
    </div>,

    // Step 1: Fitness Goal
    <div key="goal" className="onboarding-step">
      <div className="step-icon">🎯</div>
      <h2>What's your primary goal?</h2>
      <p className="step-description">We'll tailor your content and recommendations based on your focus area.</p>
      <div className="goal-grid">
        {fitnessGoals.map((goal) => (
          <button
            key={goal.id}
            id={`goal-${goal.id}`}
            className={`goal-card ${selectedGoal === goal.id ? 'selected' : ''}`}
            onClick={() => setSelectedGoal(goal.id)}
            style={{ '--goal-color': goal.color }}
          >
            <span className="goal-icon">{goal.icon}</span>
            <span className="goal-label">{goal.label}</span>
          </button>
        ))}
      </div>
    </div>,

    // Step 2: Content Interests
    <div key="interests" className="onboarding-step">
      <div className="step-icon">✨</div>
      <h2>What are you interested in?</h2>
      <p className="step-description">Select the types of content you'd like to see on your dashboard.</p>
      <div className="interest-grid">
        {contentCategories.map((cat) => (
          <button
            key={cat.id}
            id={`interest-${cat.id}`}
            className={`interest-chip ${selectedInterests.includes(cat.id) ? 'selected' : ''}`}
            onClick={() => toggleInterest(cat.id)}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>,

    // Step 3: Theme
    <div key="theme" className="onboarding-step">
      <div className="step-icon">🎨</div>
      <h2>Choose your look</h2>
      <p className="step-description">Pick a theme that feels right for you.</p>
      <div className="theme-grid">
        <button
          id="theme-dark"
          className={`theme-card dark-preview ${selectedTheme === 'dark' ? 'selected' : ''}`}
          onClick={() => setSelectedTheme('dark')}
        >
          <div className="theme-preview dark">
            <div className="preview-bar"></div>
            <div className="preview-content">
              <div className="preview-line"></div>
              <div className="preview-line short"></div>
            </div>
          </div>
          <span>Dark Mode</span>
        </button>
        <button
          id="theme-light"
          className={`theme-card light-preview ${selectedTheme === 'light' ? 'selected' : ''}`}
          onClick={() => setSelectedTheme('light')}
        >
          <div className="theme-preview light">
            <div className="preview-bar"></div>
            <div className="preview-content">
              <div className="preview-line"></div>
              <div className="preview-line short"></div>
            </div>
          </div>
          <span>Light Mode</span>
        </button>
      </div>
    </div>,
  ];

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((step + 1) / steps.length) * 100}%` }}></div>
        </div>
        <div className="step-counter">Step {step + 1} of {steps.length}</div>

        <div className="step-content">
          {steps[step]}
        </div>

        <div className="onboarding-actions">
          {step > 0 && (
            <button id="onboarding-back" className="btn btn-secondary" onClick={() => setStep((s) => s - 1)}>
              Back
            </button>
          )}
          {step < steps.length - 1 ? (
            <button
              id="onboarding-next"
              className="btn btn-primary"
              disabled={!canAdvance()}
              onClick={() => setStep((s) => s + 1)}
            >
              Continue
            </button>
          ) : (
            <button id="onboarding-finish" className="btn btn-primary glow" onClick={handleComplete}>
              Start My Journey ✨
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
