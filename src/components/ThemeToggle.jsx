import { usePersonalization } from '../context/PersonalizationContext';

function ThemeToggle() {
  const { preferences, updatePreferences } = usePersonalization();
  const isDark = preferences.theme === 'dark';

  const toggle = () => {
    updatePreferences({ theme: isDark ? 'light' : 'dark' });
  };

  return (
    <button id="theme-toggle" className="theme-toggle-btn" onClick={toggle} title="Toggle theme">
      <div className={`toggle-track ${isDark ? 'dark' : 'light'}`}>
        <div className="toggle-thumb">
          {isDark ? '🌙' : '☀️'}
        </div>
      </div>
    </button>
  );
}

export default ThemeToggle;
