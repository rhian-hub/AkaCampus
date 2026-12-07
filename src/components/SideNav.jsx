import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './SideNav.css';

const links = [
  { to: '/', label: 'Home', icon: '🏠', end: true },
  { to: '/for-you', label: 'For You', icon: '✨' },
  { to: '/schools', label: 'Schools', icon: '🏫' },
  { to: '/tuition-fees', label: 'Tuition Fees', icon: '💰' },
  { to: '/scholarships', label: 'Scholarships', icon: '🎓' },
  { to: '/compare', label: 'Compare', icon: '⚖️' },
];

export default function SideNav() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <header className="topbar">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          aria-expanded={isOpen}
        >
          ☰
        </button>

        <Link to="/" className="top-logo">
          Aka<span>Campus</span>
        </Link>
      </header>

      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <Link to="/" className="sidebar-brand" onClick={close}>
          <span className="sidebar-eyebrow">Aklan Guide</span>
          <span className="sidebar-title">AkaCampus</span>
        </Link>

        <nav>
          <ul>
            {links.map(({ to, label, icon, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="nav-link" onClick={close}>
                  <span aria-hidden="true">{icon}</span>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-stripes" aria-hidden="true" />
      </aside>
    </>
  );
}