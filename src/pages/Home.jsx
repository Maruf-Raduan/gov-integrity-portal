import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Search, Shield, Users, ArrowRight, CheckCircle2, TrendingUp, Building2, FileCheck } from 'lucide-react';

function useStats() {
    const [stats, setStats] = useState({ total: 0, resolved: 0, investigating: 0, departments: 0 });
    useEffect(() => {
        const all = JSON.parse(localStorage.getItem('govPortalComplaints') || '[]');
        setStats({
            total: all.length,
            resolved: all.filter(c => c.status === 'resolved').length,
            investigating: all.filter(c => c.status === 'investigating').length,
            departments: new Set(all.map(c => c.department).filter(Boolean)).size,
        });
    }, []);
    return stats;
}

export default function Home() {
    const stats = useStats();

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section style={{ position: 'relative', padding: '6rem 0 8rem 0', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,51,102,0.15) 0%, rgba(10,10,10,0) 70%)', zIndex: -1 }}></div>
                <div style={{ position: 'absolute', bottom: '10%', left: '-10%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(112,0,255,0.1) 0%, rgba(10,10,10,0) 70%)', zIndex: -1 }}></div>

                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '99px', marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--status-resolved)', display: 'inline-block' }}></span>
                            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Ensuring Accountability in Public Service</span>
                        </div>
                        <h1 style={{ marginBottom: '1.5rem' }}>
                            Empowering Citizens, <br />
                            <span className="gradient-text">Demanding Integrity.</span>
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                            A secure, transparent platform to report misconduct, negligence, or abuse of power by government employees. Your voice matters.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/submit" className="btn btn-primary pulse-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                                <AlertTriangle size={20} /> File a Complaint
                            </Link>
                            <Link to="/track" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                                <Search size={20} /> Track Status
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            {stats.total > 0 && (
                <section style={{ padding: '3rem 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
                    <div className="container">
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
                            {[
                                { icon: <TrendingUp size={24} color="var(--accent-primary)" />, value: stats.total,        label: 'Complaints Filed' },
                                { icon: <FileCheck size={24} color="var(--status-resolved)" />, value: stats.resolved,     label: 'Cases Resolved' },
                                { icon: <AlertTriangle size={24} color="var(--status-investigating)" />, value: stats.investigating, label: 'Under Investigation' },
                                { icon: <Building2 size={24} color="var(--accent-secondary)" />, value: stats.departments, label: 'Departments Reported' },
                            ].map(({ icon, value, label }) => (
                                <div key={label} className="glass-panel" style={{ padding: '1.75rem 1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>{icon}</div>
                                    <p className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: 1, margin: '0 0 0.4rem 0' }}>{value}</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>{label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Features Section */}
            <section style={{ padding: '5rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ marginBottom: '1rem' }}>How It Works</h2>
                        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>Our platform ensures your report is handled securely and efficiently by the relevant oversight departments.</p>
                    </div>
                    <div className="grid-cols-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {[
                            { icon: <Shield size={32} color="var(--accent-primary)" />, title: 'Secure & Anonymous', desc: 'Submit evidence safely. You have the option to remain completely anonymous throughout the investigation process.' },
                            { icon: <CheckCircle2 size={32} color="var(--status-resolved)" />, title: 'Trackable Progress', desc: 'Receive a unique Tracking ID to monitor the status of your complaint in real-time.' },
                            { icon: <Users size={32} color="var(--accent-secondary)" />, title: 'Direct Action', desc: 'Reports are routed directly to independent oversight committees bypassing local departmental biases.' },
                        ].map((feature, idx) => (
                            <div key={idx} className="glass-panel" style={{ padding: '2rem', transition: 'transform 0.3s ease', cursor: 'default' }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                <div style={{ background: 'rgba(255,255,255,0.03)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{feature.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ padding: '6rem 0' }}>
                <div className="container">
                    <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', background: 'linear-gradient(to right, rgba(20,20,20,0.8), rgba(30,30,30,0.8))', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}></div>
                        <h2 style={{ marginBottom: '1.5rem' }}>Ready to make a difference?</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto', fontSize: '1.125rem' }}>
                            If you have experienced or witnessed misconduct, don't stay silent. Report it today.
                        </p>
                        <Link to="/submit" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
                            Start Report <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
