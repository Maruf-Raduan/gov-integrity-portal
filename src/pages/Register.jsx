import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { UserPlus, ArrowRight } from 'lucide-react';

function getPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score; // 0-4
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = ['', '#ef4444', '#f59e0b', '#3b82f6', '#10b981'];

export default function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', idNumber: '' });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const strength = getPasswordStrength(formData.password);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (strength < 2) {
            setError('Password is too weak. Add uppercase letters, numbers, or special characters.');
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            const { confirmPassword, ...userData } = formData;
            const result = register(userData);
            if (result.success) {
                showToast(`Welcome, ${formData.name.split(' ')[0]}! Account created.`, 'success');
                navigate('/track', { replace: true });
            } else {
                setError(result.error);
            }
        }, 1000);
    };

    return (
        <div className="container" style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
            <div className="glass-panel animate-fade-in" style={{ maxWidth: '500px', width: '100%', padding: '2.5rem', animationDelay: '0.1s' }}>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(255,51,102,0.1)', border: '1px solid rgba(255,51,102,0.2)', marginBottom: '1rem' }}>
                        <UserPlus size={32} color="var(--accent-primary)" />
                    </div>
                    <h2>Create Account</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Register securely to track your reports and maintain anonymity preferences.</p>
                </div>

                {error && (
                    <div style={{ background: 'rgba(255,51,102,0.1)', border: '1px solid var(--accent-primary)', color: '#ff809f', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                        <label className="input-label" htmlFor="name">Full Name</label>
                        <input id="name" name="name" type="text" required className="input-field" placeholder="John Doe" value={formData.name} onChange={handleChange} />
                    </div>

                    <div>
                        <label className="input-label" htmlFor="email">Email Address</label>
                        <input id="email" name="email" type="email" required className="input-field" placeholder="citizen@example.com" value={formData.email} onChange={handleChange} />
                    </div>

                    <div>
                        <label className="input-label" htmlFor="idNumber">Citizenship/Gov ID Number (Mock)</label>
                        <input id="idNumber" name="idNumber" type="text" className="input-field" placeholder="XXX-XX-XXXX" value={formData.idNumber} onChange={handleChange} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label className="input-label" htmlFor="password">Password</label>
                            <input id="password" name="password" type="password" required className="input-field" placeholder="••••••••••" value={formData.password} onChange={handleChange} />
                            {/* Password Strength Bar */}
                            {formData.password.length > 0 && (
                                <div style={{ marginTop: '0.5rem' }}>
                                    <div style={{ display: 'flex', gap: '4px', marginBottom: '0.3rem' }}>
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} style={{
                                                flex: 1, height: '4px', borderRadius: '99px',
                                                background: i <= strength ? STRENGTH_COLORS[strength] : 'var(--border-color)',
                                                transition: 'background 0.3s'
                                            }} />
                                        ))}
                                    </div>
                                    <p style={{ fontSize: '0.75rem', color: STRENGTH_COLORS[strength], fontWeight: '600' }}>
                                        {STRENGTH_LABELS[strength]}
                                    </p>
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="input-label" htmlFor="confirmPassword">Confirm Password</label>
                            <input id="confirmPassword" name="confirmPassword" type="password" required className="input-field" placeholder="••••••••••" value={formData.confirmPassword} onChange={handleChange} />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ marginTop: '1rem' }}>
                        {isSubmitting ? 'Creating Secure Account...' : 'Register Now'} <ArrowRight size={18} />
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Already registered? <Link to="/login" style={{ color: 'var(--accent-secondary)', textDecoration: 'none', fontWeight: '500' }}>Sign in here</Link>
                </div>
            </div>
        </div>
    );
}
