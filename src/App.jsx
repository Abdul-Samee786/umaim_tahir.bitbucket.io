import { PersonalizationProvider, usePersonalization } from './context/PersonalizationContext';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import './index.css';

function AppContent() {
  const { preferences } = usePersonalization();

  return preferences.onboardingComplete ? <Dashboard /> : <Onboarding />;
}

function App() {
  return (
    <PersonalizationProvider>
      <AppContent />
    </PersonalizationProvider>
  );
}

export default App;
