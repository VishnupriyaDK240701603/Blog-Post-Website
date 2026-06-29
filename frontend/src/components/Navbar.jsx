import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  BookOpen, PenSquare, LogOut, User, Menu, X, Rss, Home
} from 'lucide-react';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner container">
        {/* Logo */}
        <Link to={user ? '/feed' : '/'} className="navbar-logo" onClick={closeMenu}>
          <BookOpen size={22} />
          <span>BlogSphere</span>
        </Link>

        {/* Desktop links */}
        <div className="navbar-links">
          {user ? (
            <>
              <NavLink to="/feed" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <Rss size={16} /> Feed
              </NavLink>
              <NavLink to="/posts/create" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <PenSquare size={16} /> Write
              </NavLink>
              <NavLink to="/me" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <User size={16} /> {user.username}
              </NavLink>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Login
              </NavLink>
              <Link to="/register" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="navbar-hamburger" onClick={() => setMenuOpen(m => !m)} aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="navbar-drawer">
          {user ? (
            <>
              <NavLink to="/feed" className="drawer-link" onClick={closeMenu}><Rss size={16} /> Feed</NavLink>
              <NavLink to="/posts/create" className="drawer-link" onClick={closeMenu}><PenSquare size={16} /> Write</NavLink>
              <NavLink to="/me" className="drawer-link" onClick={closeMenu}><User size={16} /> Profile</NavLink>
              <button className="drawer-link" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }} onClick={() => { closeMenu(); handleLogout(); }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="drawer-link" onClick={closeMenu}>Login</NavLink>
              <NavLink to="/register" className="drawer-link" onClick={closeMenu}>Register</NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
