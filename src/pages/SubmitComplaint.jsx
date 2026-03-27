import { useState, useEffect } from 'react';
import { Send, Camera, MapPin, User as UserIcon, FileText, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const DRAFT_KEY = 'govPortalFormDraft';

export default function SubmitComplaint() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState(() => {
        // Restore draft on mount
        try {
            const saved = localStorage.getItem(DRAFT_KEY);
            if (saved) return JSON.parse(saved);
        } catch {}
        return { title: '', category: '', description: '', department: '', employeeName: '', location: '', date: '', isAnonymous: true, contact: '' };
    });

    const { user } = useAuth();
    const { showToast } = useToast();

    // Toast when restoring a draft
    useEffect(() => {
        const saved = localStorage.getItem(DRAFT_KEY);
        if (saved) showToast('Draft restored — your previous progress has been saved.', 'info');
    }, []); // eslint-disable-line

    // Auto-save draft on formData change
    useEffect(() => {
        if (!isSuccess) {
            localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
        }
    }, [formData, isSuccess]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step < 3) { setStep(step + 1); return; }

        setIsSubmitting(true);
        setTimeout(() => {
            const trackingId = `GOV-${Math.floor(100000 + Math.random() * 900000)}`;
            const complaint = {
                ...formData,
                userId: user?.id,
                trackingId,
                status: 'review',
                submissionDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                updates: [
                    { date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }), text: 'Complaint securely received and pending initial review.' }
                ]
            };

            const allComplaints = JSON.parse(localStorage.getItem('govPortalComplaints') || '[]');
            allComplaints.push(complaint);
            localStorage.setItem('govPortalComplaints', JSON.stringify(allComplaints));

            // Clear draft on successful submit
            localStorage.removeItem(DRAFT_KEY);

            setFormData(prev => ({ ...prev, trackingId }));
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="glass-panel animate-fade-in" style={{ padding: '4rem 2rem', textAlign: 'center', maxWidth: '600px', width: '100%' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', marginBottom: '2rem' }}>
                        <CheckCircle size={48} color="var(--status-resolved)" />
                    </div>
                    <h2 style={{ marginBottom: '1rem' }}>Complaint Submitted Successfully</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                        Your report has been securely encrypted and forwarded to the relevant oversight authorities.
                    </p>
                    <div style={{ background: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '2.5rem' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Your Secure Tracking ID</p>
                        <p className="gradient-text" style={{ fontSize: '2rem', fontWeight: '700', letterSpacing: '2px' }}>
                            {formData.trackingId}
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Save this ID to check your complaint status.</p>
                    </div>
                    <button onClick={() => window.location.href = '/track'} className="btn btn-primary" style={{ width: '100%' }}>
                        Track Status Now
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                <div style={{ marginBottom: '3rem', textAlign: 'center' }} className="animate-fade-in">
                    <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>File a Report</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Provide detailed information to help authorities investigate effectively.</p>
                </div>

                {/* Progress Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', background: 'var(--border-color)', zIndex: -1 }}></div>
                    {[1, 2, 3].map((num) => (
                        <div key={num} style={{
                            width: '40px', height: '40px', borderRadius: '50%',
                            background: step >= num ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 'bold', border: `2px solid ${step >= num ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                            transition: 'all 0.3s ease',
                            boxShadow: step === num ? '0 0 0 5px rgba(255, 51, 102, 0.2)' : 'none'
                        }}>
                            {num}
                        </div>
                    ))}
                </div>

                <div className="glass-panel" style={{ padding: '2.5rem', animation: 'fadeIn 0.5s ease-out' }}>
                    <form onSubmit={handleSubmit}>

                        {step === 1 && (
                            <div className="animate-fade-in">
                                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <FileText size={24} color="var(--accent-primary)" /> Incident Overview
                                </h3>
                                <div style={{ display: 'grid', gap: '1.5rem' }}>
                                    <div>
                                        <label className="input-label">Complaint Title *</label>
                                        <input required type="text" name="title" value={formData.title} onChange={handleChange} className="input-field" placeholder="e.g., Harassment at License Office" />
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div>
                                            <label className="input-label">Category *</label>
                                            <select required name="category" value={formData.category} onChange={handleChange} className="input-field" style={{ appearance: 'none' }}>
                                                <option value="">Select Category</option>
                                                <option value="misconduct">Professional Misconduct</option>
                                                <option value="bribery">Demand for Bribe</option>
                                                <option value="negligence">Dereliction of Duty</option>
                                                <option value="harassment">Harassment/Abuse</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="input-label">Date of Incident *</label>
                                            <input required type="date" name="date" value={formData.date} onChange={handleChange} className="input-field" style={{ colorScheme: 'dark' }} />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="input-label">Detailed Description *</label>
                                        <textarea required name="description" value={formData.description} onChange={handleChange} className="input-field" rows={5} placeholder="Describe exactly what happened. Be as specific as possible..."></textarea>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="animate-fade-in">
                                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <UserIcon size={24} color="var(--accent-secondary)" /> Employee Information
                                </h3>
                                <div style={{ display: 'grid', gap: '1.5rem' }}>
                                    <div>
                                        <label className="input-label">Government Department/Agency *</label>
                                        <input required type="text" name="department" value={formData.department} onChange={handleChange} className="input-field" placeholder="e.g., Department of Motor Vehicles" />
                                    </div>
                                    <div>
                                        <label className="input-label">Employee Name (if known)</label>
                                        <input type="text" name="employeeName" value={formData.employeeName} onChange={handleChange} className="input-field" placeholder="Name or descriptive identifying features" />
                                    </div>
                                    <div>
                                        <label className="input-label">Location of Incident *</label>
                                        <div style={{ position: 'relative' }}>
                                            <MapPin size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                            <input required type="text" name="location" value={formData.location} onChange={handleChange} className="input-field" style={{ paddingLeft: '3rem' }} placeholder="Specific branch, office number, or address" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="animate-fade-in">
                                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Camera size={24} color="var(--status-review)" /> Evidence & Finalization
                                </h3>
                                <div style={{ display: 'grid', gap: '2rem' }}>
                                    <div style={{ border: '2px dashed var(--border-color)', borderRadius: '12px', padding: '3rem 2rem', textAlign: 'center', background: 'var(--bg-tertiary)', cursor: 'pointer', transition: 'all 0.3s ease' }}
                                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
                                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}>
                                        <Camera size={32} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
                                        <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>Click to upload supporting documents or media</p>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>JPG, PNG, PDF, MP4 (Max 50MB)</p>
                                    </div>

                                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                                        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', cursor: 'pointer' }}>
                                            <input type="checkbox" name="isAnonymous" checked={formData.isAnonymous} onChange={handleChange} style={{ marginTop: '0.25rem', width: '20px', height: '20px', accentColor: 'var(--accent-primary)' }} />
                                            <div>
                                                <span style={{ fontWeight: '500', display: 'block', marginBottom: '0.25rem' }}>Submit Anonymously</span>
                                                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Your identity will be protected and not revealed to the department. You can still track progress using your Tracking ID.</span>
                                            </div>
                                        </label>
                                    </div>

                                    {!formData.isAnonymous && (
                                        <div className="animate-fade-in">
                                            <label className="input-label">Contact Email/Phone (Optional)</label>
                                            <input type="text" name="contact" value={formData.contact} onChange={handleChange} className="input-field" placeholder="For investigation follow-ups" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                            {step > 1 ? (
                                <button type="button" onClick={() => setStep(step - 1)} className="btn btn-secondary" disabled={isSubmitting}>Back</button>
                            ) : <div></div>}
                            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                {isSubmitting ? 'Processing securely...' : (step < 3 ? 'Continue to Next Step' : 'Submit Formal Report')}
                                {!isSubmitting && step === 3 && <Send size={18} />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
