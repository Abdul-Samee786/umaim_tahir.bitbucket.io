import { createContext, useContext, useState, useEffect } from 'react';

const PersonalizationContext = createContext(null);

const DEFAULT_PREFERENCES = {
  name: '',
  fitnessGoal: '',
  theme: 'dark',
  contentInterests: [],
  onboardingComplete: false,
};

export function PersonalizationProvider({ children }) {
  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem('userPreferences');
      return saved ? JSON.parse(saved) : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  useEffect(() => {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    document.documentElement.setAttribute('data-theme', preferences.theme);
  }, [preferences]);

  const updatePreferences = (updates) => {
    setPreferences((prev) => ({ ...prev, ...updates }));
  };

  const resetPreferences = () => {
    setPreferences(DEFAULT_PREFERENCES);
    localStorage.removeItem('userPreferences');
  };

  return (
    <PersonalizationContext.Provider value={{ preferences, updatePreferences, resetPreferences }}>
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext);
  if (!context) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider');
  }
  return context;
}
