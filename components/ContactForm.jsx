"use client";
import { useState } from 'react';

export default function ContactForm() {
    const [status, setStatus] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => setStatus('success'), 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl space-y-6 max-w-xl mx-auto">
            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
                <input
                    type="text"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white"
                    placeholder="John Doe"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
                <input
                    type="email"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white"
                    placeholder="john@example.com"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                <textarea
                    rows="4"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white resize-none"
                    placeholder="How can we help you?"
                ></textarea>
            </div>
            <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-premium w-full"
            >
                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
            </button>
            {status === 'success' && (
                <p className="text-center text-secondary text-sm animate-pulse">We'll get back to you soon!</p>
            )}
        </form>
    );
}
