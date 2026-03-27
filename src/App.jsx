import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShieldCheck, AlertTriangle, FileText, Menu, X, User, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import SubmitComplaint from './pages/SubmitComplaint';
import StatusDashboard from './pages/StatusDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Custom Navbar Component
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      padding: isScrolled ? '1rem 0' : '1.5rem 0',
      background: isScrolled ? 'var(--glass-bg)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      borderBottom: isScrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'white' }}>
          <div style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', padding: '0.5rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={28} color="white" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
            Gov<span style={{ color: 'var(--accent-primary)' }}>Integrity</span> Portal
          </span>
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
          <Link to="/" style={{ color: location.pathname === '/' ? 'var(--text-primary)' : 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Home</Link>
          <Link to="/track" style={{ color: location.pathname === '/track' ? 'var(--text-primary)' : 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Track Status</Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: 'var(--accent-secondary)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} /> {user.name?.split(' ')[0] || 'User'}
              </span>
              <button onClick={logout} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500' }}>Sign In</Link>
          )}

          <Link to="/submit" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
            <AlertTriangle size={18} /> File Report
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'block' }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px', background: location.pathname === '/' ? 'var(--bg-tertiary)' : 'transparent' }}>Home</Link>
          <Link to="/track" style={{ color: 'white', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px', background: location.pathname === '/track' ? 'var(--bg-tertiary)' : 'transparent' }}>Track Status</Link>

          {user ? (
            <>
              <div style={{ padding: '0.75rem', color: 'var(--accent-secondary)', fontWeight: '500' }}>Logged in as {user.name}</div>
              <button onClick={logout} style={{ textAlign: 'left', background: 'transparent', border: 'none', color: 'white', padding: '0.75rem', cursor: 'pointer' }}>Logout</button>
            </>
          ) : (
            <Link to="/login" style={{ color: 'white', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px', background: location.pathname === '/login' ? 'var(--bg-tertiary)' : 'transparent' }}>Sign In</Link>
          )}

          <Link to="/submit" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
            <AlertTriangle size={18} /> File Report
          </Link>
        </div>
      )}
    </nav>
  );
}

// Add some quick inline styles for media queries since we didn't add complex ones in index.css
const styleTag = document.createElement('style');
styleTag.textContent = `
  @media (min-width: 768px) {
    .desktop-menu { display: flex !important; }
    .mobile-toggle { display: none !important; }
  }
`;
document.head.appendChild(styleTag);


function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <main style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/submit" element={
              <ProtectedRoute>
                <SubmitComplaint />
              </ProtectedRoute>
            } />
            <Route path="/track" element={
              <ProtectedRoute>
                <StatusDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </main>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid var(--border-color)', padding: '3rem 0', marginTop: 'auto', background: 'var(--bg-secondary)' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.7 }}>
              <ShieldCheck size={20} />
              <span style={{ fontWeight: '600' }}>GovIntegrity Portal</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '500px' }}>
              A secure, anonymous platform for citizens to report professional misconduct and ensure accountability in public services.
            </p>
          </div>
        </footer>
      </Router>
    </AuthProvider>
  );
}

export default App;
