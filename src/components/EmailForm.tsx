'use client';

import { useState } from 'react';
import { generateEmail } from '@/app/actions';
import './EmailForm.css';

const EMAIL_TYPES = [
    'Professional Outreach',
    'Sales Pitch',
    'Collaboration Request',
    'Follow-Up Update',
    'Greeting / Thank You'
];

export default function EmailForm() {
    // Sender
    const [senderName, setSenderName] = useState('');
    const [senderEmail, setSenderEmail] = useState('');
    const [senderPosition, setSenderPosition] = useState('');
    const [senderCompany, setSenderCompany] = useState('');

    // Recipient
    const [recipientName, setRecipientName] = useState('');
    const [recipientEmail, setRecipientEmail] = useState('');
    const [recipientCompany, setRecipientCompany] = useState('');

    // Email Details
    const [emailType, setEmailType] = useState('Professional Outreach');
    const [subject, setSubject] = useState('');
    const [rawMessage, setRawMessage] = useState('');

    // Result states
    const [generatedEmail, setGeneratedEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setGeneratedEmail('');
        setLoading(true);

        const formData = new FormData();
        formData.append('senderName', senderName);
        formData.append('senderEmail', senderEmail);
        formData.append('senderPosition', senderPosition);
        formData.append('senderCompany', senderCompany);

        formData.append('recipientName', recipientName);
        formData.append('recipientEmail', recipientEmail);
        formData.append('recipientCompany', recipientCompany);

        formData.append('emailType', emailType);
        formData.append('subject', subject);
        formData.append('rawMessage', rawMessage);

        const result = await generateEmail(formData) as any;
        setLoading(false);

        if (result.success) {
            setGeneratedEmail(result.email || '');
        } else {
            setError(result.message || 'Something went wrong');
        }
    };

    return (
        <div className="email-generator-container">
            <div className="email-card">
                <h1 className="email-title">AI Email Generator</h1>
                <p className="email-subtitle">Create perfect, human-like emails instantly with AI.</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        {/* Sender Info */}
                        <div className="form-group">
                            <label className="form-label">Your Name</label>
                            <input
                                type="text"
                                placeholder="Alex"
                                value={senderName}
                                onChange={(e) => setSenderName(e.target.value)}
                                required
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Your Email</label>
                            <input
                                type="email"
                                placeholder="alex@gmail.com"
                                value={senderEmail}
                                onChange={(e) => setSenderEmail(e.target.value)}
                                required
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Your Position</label>
                            <input
                                type="text"
                                placeholder="Intern"
                                value={senderPosition}
                                onChange={(e) => setSenderPosition(e.target.value)}
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Your Company</label>
                            <input
                                type="text"
                                placeholder="abc"
                                value={senderCompany}
                                onChange={(e) => setSenderCompany(e.target.value)}
                                className="form-input"
                            />
                        </div>

                        {/* Recipient Info */}
                        <div className="form-group">
                            <label className="form-label">Recipient Name</label>
                            <input
                                type="text"
                                placeholder="Bob"
                                value={recipientName}
                                onChange={(e) => setRecipientName(e.target.value)}
                                required
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Recipient Email</label>
                            <input
                                type="email"
                                placeholder="bob@gmail.com"
                                value={recipientEmail}
                                onChange={(e) => setRecipientEmail(e.target.value)}
                                className="form-input"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Recipient Company</label>
                            <input
                                type="text"
                                placeholder="xyz"
                                value={recipientCompany}
                                onChange={(e) => setRecipientCompany(e.target.value)}
                                required
                                className="form-input"
                            />
                        </div>

                        {/* Email Details */}
                        <div className="form-group">
                            <label className="form-label">Email Type</label>
                            <select
                                className="form-select"
                                value={emailType}
                                onChange={(e) => setEmailType(e.target.value)}
                            >
                                {EMAIL_TYPES.map((type) => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group full-width">
                            <label className="form-label">Subject </label>
                            <input
                                type="text"
                                placeholder="Submission Title"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                required
                                className="form-input"
                            />
                        </div>

                        <div className="form-group full-width">
                            <label className="form-label">Raw Message (What you want to say)</label>
                            <textarea
                                value={rawMessage}
                                onChange={(e) => setRawMessage(e.target.value)}
                                placeholder="Enter your message for review."
                                className="w-full p-2 border"
                                rows={6}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="generate-button"
                    >
                        {loading ? 'Generating Perfect Email...' : 'Generate Email'}
                    </button>
                </form>

                {error && <div className="error-message">{error}</div>}

                {generatedEmail && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Generated Perfect Email:</h2>
                        <div className="preview-box">
                            {generatedEmail}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
