import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HomePage.css';

export default function HomePage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-content">
          <h2 className="nav-title">Welcome to MyApp</h2>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="home-content">
        {user && <h1>Hello, {user.email}!</h1>}
        
        <section className="hero">
          <h2>Welcome to Your Dashboard</h2>
          <p>Explore all the amazing features we have to offer</p>
        </section>

        <section className="features">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>📊 Analytics</h3>
              <p>Track your progress with detailed analytics and insights</p>
            </div>
            <div className="feature-card">
              <h3>🔒 Security</h3>
              <p>Your data is protected with enterprise-grade security</p>
            </div>
            <div className="feature-card">
              <h3>⚡ Performance</h3>
              <p>Lightning-fast performance optimized for your needs</p>
            </div>
            <div className="feature-card">
              <h3>🎨 Customization</h3>
              <p>Customize your experience to match your preferences</p>
            </div>
          </div>
        </section>

        <section className="cta">
          <h2>Get Started Today</h2>
          <p>Start using our platform and achieve your goals</p>
          <button className="cta-btn">Learn More</button>
        </section>
      </div>
    </div>
  );
}
