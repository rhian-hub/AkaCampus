import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import heroImage from '../assets/kalibo.jpg';

const shortcuts = [
  { to: '/schools', label: 'Colleges', icon: '🏫' },
  { to: '/tuition-fees', label: 'Tuition fees', icon: '💰' },
  { to: '/scholarships', label: 'Scholarships', icon: '🎓' },
  { to: '/compare', label: 'Compare', icon: '⚖️' },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (event) => {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `/schools?q=${encodeURIComponent(q)}` : '/schools');
  };

  return (
    <section className="home-hero" style={{ '--hero-image': `url(${heroImage})` }}>
      <div className="home-hero-inner">
        <p className="home-ghost" aria-hidden="true">AkaCampus</p>

        <div className="home-content">
          <p className="home-welcome">Welcome to AkaCampus</p>
          <h1>Find the right college in Aklan.</h1>
          <p className="home-lead">
            Browse colleges, compare tuition fees, and see each school's programs,
            curriculum and admission steps in one place.
          </p>

          <form className="home-search" role="search" onSubmit={handleSearch}>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by college name or municipality"
              aria-label="Search colleges"
            />
            <button type="submit">Search colleges</button>
          </form>

          <Link to="/scholarships" className="home-link">See scholarships</Link>
        </div>

        <nav className="home-shortcuts" aria-label="Quick links">
          {shortcuts.map(({ to, label, icon }) => (
            <Link key={to} to={to} className="home-shortcut">
              <span className="home-shortcut-icon" aria-hidden="true">{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
