import './Navbar.css';

const Navbar = ({ activeTab, setActiveTab, darkMode, setDarkMode, onLogout }) => {
  return (
    <nav className={`navbar ${darkMode ? 'dark' : 'light'}`}>
      <div className="navbar-container">
        <div className="navbar-brand">
          <img src="https://imgs.search.brave.com/Ee4D9GnUYVdfBrk3qN51Qw4ls8yXclk71OcaxleamIY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbmRp/YW5tZW1ldGVtcGxh/dGVzLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvY2hpbGwtZ3V5/LnBuZw" alt="Logo" className="brand-icon" />
          <span className="brand-name">Decision Reducer</span>
        </div>

        <div className="navbar-tabs">
          <button
            className={`nav-tab ${activeTab === 'logging' ? 'active' : ''}`}
            onClick={() => setActiveTab('logging')}
          >
            <span className="tab-icon">📝</span>
            <span>Data Logging</span>
          </button>
          <button
            className={`nav-tab ${activeTab === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('insights')}
          >
            <span className="tab-icon">📊</span>
            <span>Insights</span>
          </button>
        </div>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className="logout-btn" onClick={onLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
