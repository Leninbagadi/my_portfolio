import { useEffect, useState } from 'react';
import { MessageSquarePlus, CheckCircle2, Star, Quote } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { fetchPublicProjects, submitPublicReview } from '../../services/api';
import SpotlightCard from '../ui/SpotlightCard';

export default function BentoGrid() {
  const [projects, setProjects] = useState(PROJECTS_DATA);
  const [selectedProject, setSelectedProject] = useState(null);
  const [reviewSent, setReviewSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', comment: '', rating: 5 });

  useEffect(() => {
    fetchPublicProjects()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const normalized = data.map((item) => ({
            ...item,
            id: item.slug || item.id,
            tags: typeof item.tags === 'string'
              ? item.tags.split(',').map((t) => t.trim()).filter(Boolean)
              : item.tags || [],
            reviews: (item.reviews || []).map((r) => ({
              name: r.clientName || r.name,
              role: r.companyOrRole || r.role,
              comment: r.comment,
              rating: r.rating,
            })),
          }));
          setProjects(normalized);
        }
      })
      .catch(() => {
        // Keeps static fallback data if API is offline
      });
  }, []);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitPublicReview({
        projectSlug: selectedProject.slug || selectedProject.id,
        name: form.name,
        role: form.role,
        rating: form.rating,
        comment: form.comment,
      });
      setReviewSent(true);
      setTimeout(() => {
        setReviewSent(false);
        setSelectedProject(null);
        setForm({ name: '', role: '', comment: '', rating: 5 });
      }, 1800);
    } catch {
      alert('Could not submit review. Please ensure the backend server is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="work" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
          Selected Work
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-2">
          Systems & Client Builds
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
          Enterprise applications and white-label platforms built for reliability, speed, and clean handoff.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <SpotlightCard key={project.id} className="p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-medium text-sky-300 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
                  {project.category}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5 text-sky-400" />
                  <span>Add Review</span>
                </button>
              </div>

              <h3 className="text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="text-sm text-slate-300/85 leading-relaxed mt-2.5 mb-6">
                {project.summary}
              </p>

              {project.reviews && project.reviews.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-slate-950/75 border border-slate-800/90">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-slate-200 flex items-center gap-1.5">
                      <Quote className="w-3 h-3 text-sky-400" />
                      {project.reviews[0].name}
                      {project.reviews[0].role && (
                        <span className="text-slate-400 font-normal">• {project.reviews[0].role}</span>
                      )}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(project.reviews[0].rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-300/80">"{project.reviews[0].comment}"</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20 flex items-center gap-2.5 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{project.metrics}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/70">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-950/85 text-slate-300 border border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
            <h4 className="text-lg font-semibold text-white">
              Review: {selectedProject.title}
            </h4>
            <p className="text-xs text-slate-400 mt-1 mb-5">
              Reviews appear on the project card after verification.
            </p>

            {reviewSent ? (
              <div className="py-8 text-center text-sm text-emerald-400">
                Thank you! Your review has been queued for approval.
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-400"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Role or Company
                  </label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-400"
                    placeholder="Founder / Engineering Manager"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setForm({ ...form, rating: star })}
                        className={`px-3 py-1.5 rounded-lg text-xs border cursor-pointer ${
                          form.rating >= star
                            ? 'bg-sky-400 border-sky-400 text-slate-950 font-semibold'
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                        }`}
                      >
                        {star} ★
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Feedback
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-400"
                    placeholder="Write your feedback..."
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 text-xs font-semibold bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 rounded-lg transition-opacity cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}