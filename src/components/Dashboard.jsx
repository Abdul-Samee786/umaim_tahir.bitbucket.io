import { useState, useMemo } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import { fitnessGoals, contentCategories, contentItems } from '../data/content';
import ContentCard from './ContentCard';
import ThemeToggle from './ThemeToggle';
import ProfileSettings from './ProfileSettings';

function Dashboard() {
  const { preferences } = usePersonalization();
  const [showSettings, setShowSettings] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const currentGoal = fitnessGoals.find((g) => g.id === preferences.fitnessGoal);

  const filteredContent = useMemo(() => {
    let items = contentItems.filter((item) => item.goal === preferences.fitnessGoal);

    if (activeFilter !== 'all') {
      items = items.filter((item) => item.category === activeFilter);
    }

    if (preferences.contentInterests.length > 0) {
      items = items.filter((item) => preferences.contentInterests.includes(item.category));
    }

    return items;
  }, [preferences.fitnessGoal, preferences.contentInterests, activeFilter]);

  const relevantCategories = useMemo(() => {
    return contentCategories.filter((cat) =>
      preferences.contentInterests.includes(cat.id)
    );
  }, [preferences.contentInterests]);

  const stats = useMemo(() => {
    const total = contentItems.filter((item) => item.goal === preferences.fitnessGoal).length;
    return {
      total,
      categories: relevantCategories.length,
      recommended: filteredContent.length,
    };
  }, [preferences.fitnessGoal, relevantCategories, filteredContent]);

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">FitFlow</span>
          </div>
        </div>
        <div className="header-right">
          <ThemeToggle />
          <button id="open-settings" className="avatar-btn" onClick={() => setShowSettings(true)} title="Settings">
            <span className="avatar-text">{preferences.name.charAt(0).toUpperCase()}</span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="dashboard-hero">
        <div className="hero-content">
          <h1 className="hero-greeting">
            {greeting}, <span className="highlight-name">{preferences.name}</span> 👋
          </h1>
          <p className="hero-subtitle">
            Your personalised <span style={{ color: currentGoal?.color }}>{currentGoal?.label}</span> dashboard is ready.
            Here's what we've curated for you today.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-number">{stats.recommended}</div>
            <div className="stat-label">Recommendations</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.categories}</div>
            <div className="stat-label">Categories</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Available</div>
          </div>
        </div>
      </section>

      {/* Goal Banner */}
      <section className="goal-banner" style={{ '--goal-accent': currentGoal?.color }}>
        <div className="goal-icon-large">{currentGoal?.icon}</div>
        <div className="goal-info">
          <div className="goal-label-small">YOUR FOCUS</div>
          <div className="goal-name-large">{currentGoal?.label}</div>
        </div>
        <button id="change-goal" className="btn btn-outline" onClick={() => setShowSettings(true)}>
          Change Goal
        </button>
      </section>

      {/* Content Filters */}
      <section className="content-section">
        <div className="section-header">
          <h2>Personalised For You</h2>
        </div>
        <div className="filter-bar">
          <button
            id="filter-all"
            className={`filter-chip ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          {relevantCategories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-${cat.id}`}
              className={`filter-chip ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        {filteredContent.length > 0 ? (
          <div className="content-grid">
            {filteredContent.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No content matches your filters</h3>
            <p>Try adjusting your filters or updating your content interests in settings.</p>
          </div>
        )}
      </section>

      {/* Settings Modal */}
      {showSettings && <ProfileSettings onClose={() => setShowSettings(false)} />}
    </div>
  );
}

export default Dashboard;
