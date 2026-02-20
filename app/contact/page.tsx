'use client';

import { FormEvent, useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please complete all fields.');
      return;
    }

    const mailto = `mailto:gowtham@example.com?subject=Portfolio Inquiry from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + '\n\nFrom: ' + form.email)}`;
    window.location.href = mailto;
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-4xl font-bold">Contact</h1>
      <p className="text-slate-300">Let’s discuss your product, platform, or transformation goals.</p>

      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
        <label className="block text-sm">Name
          <input className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900/70 p-3 outline-none focus:border-cyan-300" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
        </label>
        <label className="block text-sm">Email
          <input type="email" className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900/70 p-3 outline-none focus:border-cyan-300" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
        </label>
        <label className="block text-sm">Message
          <textarea rows={5} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900/70 p-3 outline-none focus:border-cyan-300" value={form.message} onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))} />
        </label>
        {error && <p className="text-sm text-rose-300">{error}</p>}
        <button type="submit" className="rounded-full bg-gradient-to-r from-blue-500 to-teal-400 px-5 py-3 font-semibold text-white shadow-glow">Send Message</button>
      </form>

      <div className="flex gap-4 text-slate-300">
        <a href="https://github.com" className="hover:text-cyan-200" aria-label="GitHub"><Github /></a>
        <a href="https://linkedin.com" className="hover:text-cyan-200" aria-label="LinkedIn"><Linkedin /></a>
        <a href="mailto:gowtham@example.com" className="hover:text-cyan-200" aria-label="Email"><Mail /></a>
      </div>
    </div>
  );
}
