import { useState } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import { fitnessGoals, contentCategories } from '../data/content';

function ProfileSettings({ onClose }) {
  const { preferences, updatePreferences, resetPreferences } = usePersonalization();
  const [name, setName] = useState(preferences.name);
  const [goal, setGoal] = useState(preferences.fitnessGoal);
  const [interests, setInterests] = useState([...preferences.contentInterests]);

  const toggleInterest = (id) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    updatePreferences({
      name,
      fitnessGoal: goal,
      contentInterests: interests,
    });
    onClose();
  };

  const handleReset = () => {
    resetPreferences();
  };

  return (
    <div className="settings-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="settings-panel">
        <div className="settings-header">
          <h2>⚙️ Preferences</h2>
          <button id="settings-close" className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="settings-body">
          <div className="setting-group">
            <label htmlFor="settings-name">Name</label>
            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="name-input"
            />
          </div>

          <div className="setting-group">
            <label>Fitness Goal</label>
            <div className="goal-grid compact">
              {fitnessGoals.map((g) => (
                <button
                  key={g.id}
                  className={`goal-card compact ${goal === g.id ? 'selected' : ''}`}
                  onClick={() => setGoal(g.id)}
                  style={{ '--goal-color': g.color }}
                >
                  <span>{g.icon}</span>
                  <span>{g.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label>Content Interests</label>
            <div className="interest-grid compact">
              {contentCategories.map((cat) => (
                <button
                  key={cat.id}
                  className={`interest-chip ${interests.includes(cat.id) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <button id="settings-reset" className="btn btn-danger" onClick={handleReset}>
            Reset All
          </button>
          <button id="settings-save" className="btn btn-primary" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileSettings;
