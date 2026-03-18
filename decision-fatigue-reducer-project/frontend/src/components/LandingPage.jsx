import { useState } from 'react';
import { loginUser, registerUser } from '../api';
import './LandingPage.css';

const LandingPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let data;
      if (isLogin) {
        data = await loginUser(formData.email, formData.password);
      } else {
        data = await registerUser(formData.name, formData.email, formData.password);
      }
      // Pass the JWT token back to App
      onLogin(data.token);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  return (
    <div className="landing-page">
      {/* Animated Space Background */}
      <div className="space-background">
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>

      {/* Content Container */}
      <div className="landing-content">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="cosmic-title">
            <img src="https://imgs.search.brave.com/Ee4D9GnUYVdfBrk3qN51Qw4ls8yXclk71OcaxleamIY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbmRp/YW5tZW1ldGVtcGxh/dGVzLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvY2hpbGwtZ3V5/LnBuZw" width="150px" alt="Logo" className="glow-text" />
            <h1 className="main-title">
              Decision Fatigue
              <span className="gradient-text"> Reducer</span>
            </h1>
          </div>
          
          <p className="hero-tagline">
            Your Mental Energy is Precious. Spend it Wisely.
          </p>

          {/* About Paragraph */}
          <div className="about-section">
            <p className="about-text">
              Every day, you make dozens of small decisions that drain your mental energy. 
              What to eat, what to wear, which task to tackle first—these seemingly minor 
              choices accumulate into <strong>decision fatigue</strong>, leaving you exhausted 
              and stressed.
            </p>
            <p className="about-text">
              We built this platform to help you <strong>reclaim your clarity</strong>. 
              By intelligently prioritizing your tasks based on deadlines and importance, 
              and by tracking your routine decisions, we eliminate the noise so you can 
              focus on what truly matters. No overwhelming notifications. No guilt. 
              Just a calm, systematic approach to reducing cognitive overload.
            </p>
            <p className="about-highlight">
              ✨ Automate the small. Focus on the big. Live stress-free. ✨
            </p>
          </div>

          {/* Features Grid */}
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Smart Prioritization</h3>
              <p>Tasks sorted by deadlines and importance automatically</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Routine Automation</h3>
              <p>Track habits and get insights to eliminate repetitive decisions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Visual Insights</h3>
              <p>Calendar and list views to see what matters most</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">😌</div>
              <h3>Stress-Free Design</h3>
              <p>Calm interface, no pressure, positive feedback only</p>
            </div>
          </div>
        </div>

        {/* Login/Signup Form */}
        <div className="auth-container">
          <div className="auth-card">
            <div className="auth-tabs">
              <button 
                className={`auth-tab ${isLogin ? 'active' : ''}`}
                onClick={() => { setIsLogin(true); setError(''); }}
              >
                Login
              </button>
              <button 
                className={`auth-tab ${!isLogin ? 'active' : ''}`}
                onClick={() => { setIsLogin(false); setError(''); }}
              >
                Sign Up
              </button>
            </div>

            {error && (
              <div className="auth-error">
                ⚠️ {error}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required={!isLogin}
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? '⏳ Please wait...' : (isLogin ? 'Login' : 'Create Account')}
                {!loading && <span className="btn-arrow">→</span>}
              </button>
            </form>

            <p className="auth-footer">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                className="link-btn"
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
              >
                {isLogin ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer Quote */}
        <div className="landing-footer">
          <p className="footer-quote">
            "The key is not to prioritize what's on your schedule, but to schedule your priorities."
          </p>
          <p className="footer-author">— Stephen Covey</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
