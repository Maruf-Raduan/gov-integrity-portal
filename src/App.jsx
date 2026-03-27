import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { ShieldCheck, AlertTriangle, Menu, X, User, LogOut, Sun, Moon, ShieldAlert } from 'lucide-react';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import SubmitComplaint from './pages/SubmitComplaint';
import StatusDashboard from './pages/StatusDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import ComplaintDetail from './pages/ComplaintDetail';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';

// ─── Theme Provider ────────────────────────────────────────────────────────────
function useTheme() {
    const [theme, setTheme] = useState(() => localStorage.getItem('govPortalTheme') || 'dark');
    useEffect(() => {
        document.body.classList.toggle('light', theme === 'light');
        localStorage.setItem('govPortalTheme', theme);
    }, [theme]);
    const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
    return { theme, toggle };
}

// ─── Admin Route Guard ──────────────────────────────────────────────────────────
function AdminRoute({ children }) {
    const { user } = useAuth();
    return user?.isAdmin ? children : <Navigate to="/" replace />;
}

// ─── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ theme, toggleTheme }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => { setMobileMenuOpen(false); }, [location]);

    const navLink = (to, label) => (
        <Link to={to} style={{
            color: location.pathname === to ? 'var(--text-primary)' : 'var(--text-secondary)',
            textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s'
        }}>{label}</Link>
    );

    return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
            padding: isScrolled ? '1rem 0' : '1.5rem 0',
            background: isScrolled ? 'var(--glass-bg)' : 'transparent',
            backdropFilter: isScrolled ? 'blur(12px)' : 'none',
            borderBottom: isScrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
            transition: 'all 0.3s ease'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'var(--text-primary)' }}>
                    <div style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', padding: '0.5rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShieldCheck size={28} color="white" />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
                        Gov<span style={{ color: 'var(--accent-primary)' }}>Integrity</span> Portal
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
                    {navLink('/', 'Home')}
                    {navLink('/track', 'Track Status')}
                    {user?.isAdmin && navLink('/admin', 'Admin Panel')}

                    {/* Theme Toggle */}
                    <button onClick={toggleTheme} title="Toggle theme" style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', padding: '0.25rem' }}>
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ color: 'var(--accent-secondary)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {user.isAdmin ? <ShieldAlert size={18} /> : <User size={18} />} {user.name?.split(' ')[0] || 'User'}
                            </span>
                            <button onClick={logout} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500' }}>Sign In</Link>
                    )}

                    {!user?.isAdmin && (
                        <Link to="/submit" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
                            <AlertTriangle size={18} /> File Report
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {mobileMenuOpen && (
                <div style={{
                    position: 'absolute', top: '100%', left: 0, right: 0,
                    background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)',
                    padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                }}>
                    <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px', background: location.pathname === '/' ? 'var(--bg-tertiary)' : 'transparent' }}>Home</Link>
                    <Link to="/track" style={{ color: 'var(--text-primary)', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px', background: location.pathname === '/track' ? 'var(--bg-tertiary)' : 'transparent' }}>Track Status</Link>
                    {user?.isAdmin && <Link to="/admin" style={{ color: 'var(--text-primary)', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px' }}>Admin Panel</Link>}
                    <button onClick={toggleTheme} style={{ textAlign: 'left', background: 'transparent', border: 'none', color: 'var(--text-primary)', padding: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />} {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </button>
                    {user ? (
                        <>
                            <div style={{ padding: '0.75rem', color: 'var(--accent-secondary)', fontWeight: '500' }}>Logged in as {user.name}</div>
                            <button onClick={logout} style={{ textAlign: 'left', background: 'transparent', border: 'none', color: 'var(--text-primary)', padding: '0.75rem', cursor: 'pointer' }}>Logout</button>
                        </>
                    ) : (
                        <Link to="/login" style={{ color: 'var(--text-primary)', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px' }}>Sign In</Link>
                    )}
                    {!user?.isAdmin && (
                        <Link to="/submit" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
                            <AlertTriangle size={18} /> File Report
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
}

// ─── App ───────────────────────────────────────────────────────────────────────
function AppContent() {
    const { theme, toggle } = useTheme();
    return (
        <Router>
            <Navbar theme={theme} toggleTheme={toggle} />
            <main style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/submit" element={<ProtectedRoute><SubmitComplaint /></ProtectedRoute>} />
                    <Route path="/track" element={<ProtectedRoute><StatusDashboard /></ProtectedRoute>} />
                    <Route path="/complaint/:trackingId" element={<ProtectedRoute><ComplaintDetail /></ProtectedRoute>} />
                    <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>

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
    );
}

export default function App() {
    return (
        <AuthProvider>
            <ToastProvider>
                <AppContent />
            </ToastProvider>
        </AuthProvider>
    );
}
