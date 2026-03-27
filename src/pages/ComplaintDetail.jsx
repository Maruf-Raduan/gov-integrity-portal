import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, Printer, ShieldCheck, MapPin, User, Building2, Calendar, Tag, FileText, Clock, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STATUS_CONFIG = {
    pending:       { color: 'var(--status-pending)',       icon: <Clock size={16}/>,        text: 'Pending Review' },
    review:        { color: 'var(--status-review)',        icon: <Info size={16}/>,         text: 'Under Initial Review' },
    investigating: { color: 'var(--status-investigating)', icon: <AlertCircle size={16}/>,  text: 'Active Investigation' },
    resolved:      { color: 'var(--status-resolved)',      icon: <CheckCircle2 size={16}/>, text: 'Resolved / Closed' },
};

const CATEGORY_LABELS = {
    misconduct: 'Professional Misconduct',
    bribery:    'Demand for Bribe',
    negligence: 'Dereliction of Duty',
    harassment: 'Harassment / Abuse',
    other:      'Other',
};

export default function ComplaintDetail() {
    const { trackingId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [complaint, setComplaint] = useState(null);

    useEffect(() => {
        const all = JSON.parse(localStorage.getItem('govPortalComplaints') || '[]');
        const found = all.find(c => c.trackingId === trackingId);
        // Allow own complaint or admin
        if (found && (found.userId === user?.id || user?.isAdmin)) {
            setComplaint(found);
        } else {
            navigate('/track');
        }
    }, [trackingId, user, navigate]);

    if (!complaint) return null;

    const status = STATUS_CONFIG[complaint.status] || STATUS_CONFIG.review;

    const handlePrint = () => window.print();

    return (
        <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>

            {/* Back button — hidden on print */}
            <div className="no-print" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ padding: '0.5rem 1.25rem', gap: '0.5rem' }}>
                    <ArrowLeft size={18} /> Back
                </button>
                <button onClick={handlePrint} className="btn btn-secondary" style={{ padding: '0.5rem 1.25rem', gap: '0.5rem' }}>
                    <Printer size={18} /> Print / Export
                </button>
            </div>

            <div className="glass-panel animate-fade-in" style={{ padding: '2.5rem' }}>

                {/* Print Header */}
                <div className="print-only" style={{ display: 'none', marginBottom: '2rem', textAlign: 'center', borderBottom: '2px solid #ccc', paddingBottom: '1rem' }}>
                    <h2 style={{ margin: 0 }}>🛡️ GovIntegrity Portal — Official Complaint Report</h2>
                </div>

                {/* Header */}
                <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                        <p className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '2px', margin: 0 }}>{complaint.trackingId}</p>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            background: `${status.color}22`, color: status.color,
                            padding: '0.4rem 1rem', borderRadius: '99px', fontWeight: '600', fontSize: '0.875rem'
                        }}>
                            {status.icon} {status.text}
                        </div>
                    </div>
                    <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{complaint.title}</h1>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Submitted on {complaint.submissionDate}</span>
                </div>

                {/* Info Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
                    {[
                        { icon: <Tag size={16}/>,       label: 'Category',   value: CATEGORY_LABELS[complaint.category] || complaint.category },
                        { icon: <Building2 size={16}/>, label: 'Department', value: complaint.department },
                        { icon: <User size={16}/>,      label: 'Employee',   value: complaint.employeeName || 'Not specified' },
                        { icon: <MapPin size={16}/>,    label: 'Location',   value: complaint.location },
                        { icon: <Calendar size={16}/>,  label: 'Incident Date', value: complaint.date },
                        { icon: <ShieldCheck size={16}/>, label: 'Submission Mode', value: complaint.isAnonymous ? 'Anonymous' : 'Identified' },
                    ].map(({ icon, label, value }) => (
                        <div key={label} style={{ background: 'var(--bg-tertiary)', borderRadius: '12px', padding: '1rem 1.25rem', border: '1px solid var(--border-color)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
                                {icon} {label}
                            </div>
                            <p style={{ fontWeight: '600', margin: 0, fontSize: '0.95rem' }}>{value}</p>
                        </div>
                    ))}
                </div>

                {/* Description */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        <FileText size={16}/> Detailed Description
                    </h3>
                    <p style={{ lineHeight: '1.8', background: 'var(--bg-tertiary)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                        {complaint.description}
                    </p>
                </div>

                {/* Timeline */}
                <div>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        <Clock size={16}/> Investigation Timeline
                    </h3>
                    <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                        <div style={{ position: 'absolute', left: '7px', top: 0, bottom: 0, width: '2px', background: 'var(--border-color)' }}></div>
                        {(complaint.updates || []).map((update, idx, arr) => {
                            const isLatest = idx === arr.length - 1;
                            return (
                                <div key={idx} style={{ position: 'relative', marginBottom: '1.75rem', display: 'flex', gap: '1.5rem', opacity: isLatest ? 1 : 0.55 }}>
                                    <div style={{ position: 'absolute', left: '-2rem', width: '16px', height: '16px', borderRadius: '50%', background: isLatest ? 'var(--accent-primary)' : 'var(--bg-tertiary)', border: `2px solid ${isLatest ? 'var(--accent-primary)' : 'var(--text-muted)'}`, zIndex: 2 }}></div>
                                    <div style={{ minWidth: '100px', fontWeight: '500', color: isLatest ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '0.875rem' }}>{update.date}</div>
                                    <div style={{ background: isLatest ? 'rgba(255,255,255,0.03)' : 'transparent', padding: isLatest ? '0.75rem 1rem' : '0', borderRadius: '10px', flex: 1 }}>
                                        <p style={{ margin: 0 }}>{update.text}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
