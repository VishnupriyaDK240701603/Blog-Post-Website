import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Zap, Shield, Users } from 'lucide-react';

const features = [
  { icon: <Zap size={28} />, title: 'Blazing Fast', desc: 'Built on Spring Boot + React for lightning-fast performance.' },
  { icon: <Shield size={28} />, title: 'Secure by Design', desc: 'HttpOnly JWT cookies, BCrypt passwords, and token blacklisting.' },
  { icon: <Users size={28} />, title: 'Community Driven', desc: 'Comment, engage, and connect with writers from around the world.' },
];

export default function Landing() {
  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="container hero-content">
          <div className="hero-badge">✨ A modern blogging platform</div>
          <h1 className="hero-title">
            Where Ideas Come<br />
            <span className="gradient-text">to Life</span>
          </h1>
          <p className="hero-sub">
            Share your stories, insights, and knowledge with a growing community
            of readers and writers. Join BlogSphere today.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-lg">
              Start Writing <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features container">
        <h2 className="section-title">Why BlogSphere?</h2>
        <div className="features-grid">
          {features.map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container cta-inner">
          <h2>Ready to share your story?</h2>
          <p>Join thousands of writers on BlogSphere. It's free and takes seconds.</p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Create Your Account <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
