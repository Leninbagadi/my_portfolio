import { useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  CheckCircle2,
  EyeOff,
  Trash2,
  Star,
  Mail,
  Plus,
  ArrowLeft,
  Layers,
} from 'lucide-react';
import {
  loginAdmin,
  fetchAdminReviews,
  toggleReviewApproval,
  deleteAdminReview,
  fetchAdminInquiries,
  updateInquiryStatus,
  deleteAdminInquiry,
  saveAdminProject,
  fetchPublicProjects,
  deleteAdminProject,
  fetchSiteSettings,
  toggleWhiteLabelSetting,
} from '../../services/api';
import SpotlightCard from '../ui/SpotlightCard';

export default function AdminPanel({ onExitAdmin }) {
  const [token, setToken] = useState(() => sessionStorage.getItem('lb_admin_token') || '');
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('reviews');
  const [showWhiteLabel, setShowWhiteLabel] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [projects, setProjects] = useState([]);

  const [newProject, setNewProject] = useState({
    slug: '',
    title: '',
    category: 'Freelance & White-Label',
    summary: '',
    metrics: '',
    tags: '',
    displayOrder: 5,
  });

  useEffect(() => {
    return () => {
      sessionStorage.removeItem('lb_admin_token');
    };
  }, []);

  const loadDashboardData = async () => {
    try {
      const [revData, inqData, projData, settingsData] = await Promise.all([
        fetchAdminReviews(),
        fetchAdminInquiries(),
        fetchPublicProjects(),
        fetchSiteSettings(),
      ]);
      setReviews(revData);
      setInquiries(inqData);
      setProjects(projData);
      setShowWhiteLabel(Boolean(settingsData?.showWhiteLabel));
    } catch {
      sessionStorage.removeItem('lb_admin_token');
      setToken('');
    }
  };

  useEffect(() => {
    if (token) {
      loadDashboardData();
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const data = await loginAdmin(credentials.username, credentials.password);
      sessionStorage.setItem('lb_admin_token', data.token);
      setToken(data.token);
    } catch {
      setLoginError('Invalid admin credentials.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('lb_admin_token');
    setToken('');
  };

  const handleToggleWhiteLabel = async () => {
    const updated = await toggleWhiteLabelSetting();
    setShowWhiteLabel(Boolean(updated.showWhiteLabel));
  };

  const handleToggleReview = async (id) => {
    const updated = await toggleReviewApproval(id);
    setReviews((prev) => prev.map((r) => (r.id === id ? updated : r)));
  };

  const handleDeleteReview = async (id) => {
    await deleteAdminReview(id);
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const handleInquiryStatus = async (id, status) => {
    const updated = await updateInquiryStatus(id, status);
    setInquiries((prev) => prev.map((i) => (i.id === id ? updated : i)));
  };

  const handleDeleteInquiry = async (id) => {
    await deleteAdminInquiry(id);
    setInquiries((prev) => prev.filter((i) => i.id !== id));
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    const saved = await saveAdminProject(newProject);
    setProjects((prev) => [...prev, saved]);
    setNewProject({
      slug: '',
      title: '',
      category: 'Freelance & White-Label',
      summary: '',
      metrics: '',
      tags: '',
      displayOrder: projects.length + 2,
    });
  };

  const handleDeleteProject = async (id) => {
    await deleteAdminProject(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <SpotlightCard className="w-full max-w-md p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300">
              <Lock className="w-5 h-5" />
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </button>
          </div>

          <h1 className="text-xl font-semibold text-white">Studio Admin Access</h1>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            Sign in to moderate client reviews, manage inquiries, and update projects.
          </p>

          {loginError && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Username</label>
              <input
                required
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <input
                required
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              Sign In
            </button>
          </form>
        </SpotlightCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-800/70">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
            Control Center
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
            Portfolio & Review Moderation
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExitAdmin}
            className="px-4 py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            View Live Site
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs text-rose-300 hover:bg-rose-500/20 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Site Feature Toggle: White-Label Visibility */}
      <SpotlightCard className="p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-300 shrink-0 mt-0.5">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-white">White-Label Offering</h2>
              <span
                className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${
                  showWhiteLabel
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {showWhiteLabel ? 'Visible on Portfolio' : 'Hidden (Open to Work & Freelance Only)'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Controls whether White-Labeling appears in the Hero switcher, Services cards, and Contact form.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleWhiteLabel}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
            showWhiteLabel
              ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
              : 'bg-sky-400 border-sky-400 text-slate-950'
          }`}
        >
          {showWhiteLabel ? 'Hide White-Label' : 'Show White-Label'}
        </button>
      </SpotlightCard>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {[
          { id: 'reviews', label: `Reviews (${reviews.length})` },
          { id: 'inquiries', label: `Inquiries (${inquiries.length})` },
          { id: 'projects', label: `Projects (${projects.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-sky-400 text-slate-950 border-sky-400 font-semibold'
                : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-sm text-slate-400">No reviews submitted yet.</p>
          ) : (
            reviews.map((rev) => (
              <SpotlightCard key={rev.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-white">{rev.clientName}</span>
                    {rev.companyOrRole && (
                      <span className="text-xs text-slate-400">• {rev.companyOrRole}</span>
                    )}
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-sky-300">
                      {rev.projectTitle}
                    </span>
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${
                        rev.approved
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-400/25'
                      }`}
                    >
                      {rev.approved ? 'Visible on Site' : 'Pending Approval'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-sm text-slate-300 pt-1">"{rev.comment}"</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleReview(rev.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                      rev.approved
                        ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
                        : 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/25'
                    }`}
                  >
                    {rev.approved ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve & Publish</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteReview(rev.id)}
                    className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                    title="Delete review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </SpotlightCard>
            ))
          )}
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          {inquiries.length === 0 ? (
            <p className="text-sm text-slate-400">No inquiries received yet.</p>
          ) : (
            inquiries.map((inq) => (
              <SpotlightCard key={inq.id} className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-base font-semibold text-white">{inq.senderName}</span>
                    <a
                      href={`mailto:${inq.senderEmail}`}
                      className="inline-flex items-center gap-1 text-xs text-sky-400 hover:underline"
                    >
                      <Mail className="w-3 h-3" />
                      {inq.senderEmail}
                    </a>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                      {inq.engagementType}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300">
                      {inq.budgetTier}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{inq.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={inq.status}
                    onChange={(e) => handleInquiryStatus(inq.id, e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 cursor-pointer"
                  >
                    <option value="NEW">NEW</option>
                    <option value="REPLIED">REPLIED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDeleteInquiry(inq.id)}
                    className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </SpotlightCard>
            ))
          )}
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <SpotlightCard className="lg:col-span-5 p-6 h-fit">
            <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-sky-400" />
              Add New Project
            </h3>
            <form onSubmit={handleCreateProject} className="space-y-3.5">
              <input
                required
                placeholder="Slug (e.g. ai-poster-studio)"
                value={newProject.slug}
                onChange={(e) => setNewProject({ ...newProject, slug: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <input
                required
                placeholder="Project Title"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <input
                required
                placeholder="Category (e.g. Enterprise System)"
                value={newProject.category}
                onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <textarea
                required
                rows={3}
                placeholder="Summary"
                value={newProject.summary}
                onChange={(e) => setNewProject({ ...newProject, summary: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <input
                required
                placeholder="Key Metric / Outcome"
                value={newProject.metrics}
                onChange={(e) => setNewProject({ ...newProject, metrics: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <input
                required
                placeholder="Tags (comma separated: React, Spring Boot, SQL)"
                value={newProject.tags}
                onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-sky-400 text-slate-950 font-semibold text-xs cursor-pointer"
              >
                Publish Project
              </button>
            </form>
          </SpotlightCard>

          <div className="lg:col-span-7 space-y-4">
            {projects.map((p) => (
              <SpotlightCard key={p.id} className="p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono text-sky-400">{p.category}</span>
                  <h4 className="text-base font-semibold text-white">{p.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{p.metrics}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(p.id)}
                  className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}