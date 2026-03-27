import { Link } from 'react-router-dom';
import { ShieldCheck, Home } from 'lucide-react';

export default function NotFound() {
    return (
        <div style={{
            minHeight: 'calc(100vh - 80px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div className="glass-panel animate-fade-in" style={{
                padding: '4rem 3rem',
                textAlign: 'center',
                maxWidth: '520px',
                width: '100%'
            }}>
                {/* Icon */}
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'rgba(255, 51, 102, 0.1)',
                    marginBottom: '2rem'
                }}>
                    <ShieldCheck size={40} color="var(--accent-primary)" />
                </div>

                {/* Error Code */}
                <p className="gradient-text" style={{
                    fontSize: '5rem',
                    fontWeight: '800',
                    lineHeight: 1,
                    marginBottom: '1rem'
                }}>
                    404
                </p>

                <h2 style={{ marginBottom: '1rem' }}>Page Not Found</h2>
                <p style={{
                    color: 'var(--text-secondary)',
                    marginBottom: '2.5rem',
                    lineHeight: '1.6'
                }}>
                    The page you're looking for doesn't exist or has been moved. Please return to the portal home page.
                </p>

                <Link to="/" className="btn btn-primary">
                    <Home size={18} />
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
