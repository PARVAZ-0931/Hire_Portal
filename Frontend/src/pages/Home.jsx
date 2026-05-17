import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to HirePortal</h1>
          <p>Your Gateway to Career Opportunities</p>
          <div className="cta-buttons">
            <Link to="/jobs" className="btn btn-primary">
              Browse Jobs
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose HirePortal?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📋 Browse Jobs</h3>
            <p>Explore thousands of job opportunities from top companies</p>
          </div>
          <div className="feature-card">
            <h3>🚀 Easy Application</h3>
            <p>Apply to jobs with just one click</p>
          </div>
          <div className="feature-card">
            <h3>📊 Track Progress</h3>
            <p>Monitor your applications in real-time</p>
          </div>
          <div className="feature-card">
            <h3>🏢 For Companies</h3>
            <p>Post jobs and find the best talent</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Your Journey?</h2>
        <div className="cta-buttons">
          <Link to="/register" className="btn btn-primary">
            Create Account
          </Link>
          <Link to="/jobs" className="btn btn-outline">
            View Jobs
          </Link>
        </div>
      </section>
    </div>
  );
}
