import { useState } from 'react';
import { Send, CheckCircle2, Clock, Mail } from 'lucide-react';
import { submitPublicInquiry } from '../../services/api';
import SpotlightCard from '../ui/SpotlightCard';

const ALL_PROJECT_TYPES = [
  'Full-Time Software Role',
  'Freelance Web Application / MVP',
  'White-Label Agency Partnership',
  '3D / Interactive Website',
];

const BUDGET_TIERS = [
  '< $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000+',
  'Full-Time Role',
];

export default function Contact({ showWhiteLabel = false }) {
  const projectTypes = showWhiteLabel
    ? ALL_PROJECT_TYPES
    : ALL_PROJECT_TYPES.filter((type) => !type.toLowerCase().includes('white-label'));

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: projectTypes[0],
    budget: BUDGET_TIERS[1],
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitPublicInquiry(formData);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: projectTypes[0],
        budget: BUDGET_TIERS[1],
        message: '',
      });
    } catch {
      alert('Failed to send message. Make sure the Spring Boot backend is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
            Direct Inquiry
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-2">
            Let’s Build Something Extraordinary
          </h2>
          <p className="text-slate-300/85 text-sm mt-3 leading-relaxed">
            {showWhiteLabel
              ? 'Reach out for full-time opportunities, freelance builds, or white-label collaboration with your startup or agency.'
              : 'Reach out for full-time software engineering opportunities or custom freelance web application builds.'}
          </p>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/55 border border-slate-800 text-slate-200 text-xs backdrop-blur-md">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Typical response time: under 12 hours</span>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/55 border border-slate-800 text-slate-200 text-xs backdrop-blur-md">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <span>leninsivamani@gmail.com</span>
            </div>
          </div>
        </div>

        <SpotlightCard className="lg:col-span-7 p-8">
          {submitted ? (
            <div className="py-14 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-semibold text-white">Message Sent</h3>
              <p className="text-sm text-slate-300 max-w-sm mx-auto">
                Thanks for reaching out! Your inquiry is saved and I will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950/85 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950/85 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Engagement Type
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950/85 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-sky-400 cursor-pointer"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Estimated Budget / Scope
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BUDGET_TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setFormData({ ...formData, budget: tier })}
                      className={`px-3 py-2 text-xs rounded-lg border font-mono transition-colors cursor-pointer ${
                        formData.budget === tier
                          ? 'border-sky-400 bg-sky-400/15 text-sky-300'
                          : 'border-slate-800 bg-slate-950/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Project Details
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share your goals, timeline, or role requirements..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950/85 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer shadow-lg shadow-sky-500/20 disabled:opacity-50"
              >
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </SpotlightCard>
      </div>
    </section>
  );
}