import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Database,
  LogOut,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  fetchInquiries,
  generateDocId,
  removeArticle,
  removeProject,
  saveArticle,
  saveContactSettings,
  saveProgramme,
  saveProject,
  seedBaselineContentToFirestore,
  slugify,
  updateInquiryStatus,
} from '../lib/cmsService';
import {
  ArticleCategory,
  ArticleItem,
  InquiryItem,
  InquiryStatus,
  ProgrammeItem,
  ProjectCategory,
  ProjectItem,
  SiteContactSettings,
} from '../types/cms';

type AdminTab = 'projects' | 'programmes' | 'news' | 'inquiries' | 'settings';

const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Organisational Announcements',
  'Technology Education',
  'Innovation Stories',
  'Workshop Updates',
  'Project Highlights',
  'Youth Innovation',
  'Digital Transformation',
];

export function AdminPage() {
  const [searchParams] = useSearchParams();
  const {
    user,
    authReady,
    isAdmin,
    signInAdmin,
    signOutAdmin,
    projects,
    programmes,
    articles,
    contactSettings,
    hasFirestoreProjects,
    hasFirestoreSettings,
    refreshContent,
  } = useAppContext();

  const initialTab = (searchParams.get('tab') as AdminTab) || 'projects';
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // Project editor state
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [projIsNew, setProjIsNew] = useState(false);

  // Programme editor state
  const [editingProgramme, setEditingProgramme] = useState<ProgrammeItem | null>(null);

  // Article editor state
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [artIsNew, setArtIsNew] = useState(false);

  // Contact Settings editor state
  const [settingsForm, setSettingsForm] = useState<SiteContactSettings>(contactSettings);

  usePageMeta(
    'Administrator Portal',
    'Manage TechReform South Sudan projects, programmes, news articles, contact settings, and form submissions.',
  );

  useEffect(() => {
    setSettingsForm(contactSettings);
  }, [contactSettings]);

  useEffect(() => {
    if (isAdmin && activeTab === 'inquiries') {
      setLoadingInquiries(true);
      fetchInquiries()
        .then(setInquiries)
        .catch(() => setErrorMessage('Could not load submissions inbox.'))
        .finally(() => setLoadingInquiries(false));
    }
  }, [isAdmin, activeTab]);

  const handleSeedDatabase = async () => {
    if (!user) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await seedBaselineContentToFirestore(user.uid);
      await refreshContent();
      setStatusMessage('Baseline projects, programmes, news articles, and contact placeholders initialized in Firestore.');
    } catch {
      setErrorMessage('Failed to initialize baseline content in Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const openNewProject = () => {
    const id = generateDocId('proj');
    setProjIsNew(true);
    setEditingProject({
      id,
      slug: '',
      title: '',
      category: 'upcoming',
      focusArea: 'Education',
      overview: '',
      problemStatement: '',
      objectives: [''],
      activities: [''],
      targetBeneficiaries: '',
      location: 'Juba, South Sudan',
      timeline: 'Upcoming Initiative',
      imageUrl: '/src/assets/images/programme_digital_literacy_1796411513322.jpg',
      outcomes: '',
      isVerifiedOutcome: false,
    });
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editingProject) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const existsInDb = hasFirestoreProjects && !projIsNew;
      await saveProject(
        {
          ...editingProject,
          slug: editingProject.slug || slugify(editingProject.title) || editingProject.id,
        },
        user.uid,
        !existsInDb,
        editingProject.createdAt,
      );
      await refreshContent();
      setEditingProject(null);
      setStatusMessage('Project saved to Firestore.');
    } catch {
      setErrorMessage('Could not save project. Ensure all required fields meet length requirements.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    setBusy(true);
    setErrorMessage(null);
    try {
      await removeProject(projectId);
      await refreshContent();
      setStatusMessage('Project deleted from Firestore.');
    } catch {
      setErrorMessage('Could not delete project.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProgramme = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editingProgramme) return;
    setBusy(true);
    setErrorMessage(null);
    try {
      await saveProgramme(editingProgramme, user.uid, false);
      await refreshContent();
      setEditingProgramme(null);
      setStatusMessage('Programme updated in Firestore.');
    } catch {
      setErrorMessage('Could not save programme. Initialize baseline content in Firestore first if not yet seeded.');
    } finally {
      setBusy(false);
    }
  };

  const openNewArticle = () => {
    const id = generateDocId('art');
    setArtIsNew(true);
    setEditingArticle({
      id,
      slug: '',
      title: '',
      category: 'Organisational Announcements',
      excerpt: '',
      content: '',
      author: 'Mading Daniel, Founder & Executive Director',
      publishedDate: new Date().toISOString().slice(0, 10),
      readTime: '3 min read',
      imageUrl: '/src/assets/images/community_hackathon_hub_1796411514790.jpg',
    });
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editingArticle) return;
    setBusy(true);
    setErrorMessage(null);
    try {
      await saveArticle(
        {
          ...editingArticle,
          slug: editingArticle.slug || slugify(editingArticle.title) || editingArticle.id,
        },
        user.uid,
        artIsNew,
      );
      await refreshContent();
      setEditingArticle(null);
      setStatusMessage('Article published to Firestore.');
    } catch {
      setErrorMessage('Could not save article. Check field lengths and try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteArticle = async (articleId: string) => {
    setBusy(true);
    setErrorMessage(null);
    try {
      await removeArticle(articleId);
      await refreshContent();
      setStatusMessage('Article removed from Firestore.');
    } catch {
      setErrorMessage('Could not delete article.');
    } finally {
      setBusy(false);
    }
  };

  const handleInquiryStatus = async (inquiryId: string, status: InquiryStatus) => {
    try {
      await updateInquiryStatus(inquiryId, status);
      setInquiries((prev) =>
        prev.map((item) => (item.id === inquiryId ? { ...item, status } : item)),
      );
    } catch {
      setErrorMessage('Could not update inquiry status.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setBusy(true);
    setErrorMessage(null);
    try {
      await saveContactSettings(settingsForm, user.uid, hasFirestoreSettings);
      await refreshContent();
      setStatusMessage('Contact placeholders updated in Firestore.');
    } catch {
      setErrorMessage('Could not update contact settings.');
    } finally {
      setBusy(false);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-sm text-slate-500">
        Checking administrator authentication...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] bg-[#F7F9FC] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-5 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-[#174A8B]/10 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6 text-[#174A8B]" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-[#174A8B]">
              Administrator Portal
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Sign in with your authorised Google account to manage projects, programmes, news articles, contact settings, and volunteer/partner submissions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signInAdmin()}
            className="w-full px-5 py-3 text-sm font-semibold text-white bg-[#174A8B] rounded-lg hover:bg-[#0D2F60] transition-colors"
          >
            Sign In With Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] bg-[#F7F9FC] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
          <h1 className="font-display font-bold text-xl text-[#174A8B]">
            Access Restricted
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Signed in as <strong>{user.email}</strong>. This account does not have administrator privileges for TechReform South Sudan.
          </p>
          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F9FC] min-h-[80vh] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Admin Header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F28C28]">
              TechReform South Sudan CMS
            </p>
            <h1 className="font-display font-bold text-2xl text-[#174A8B] mt-1">
              Administrator Content &amp; Submissions Console
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Signed in as {user.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!hasFirestoreProjects && (
              <button
                type="button"
                disabled={busy}
                onClick={handleSeedDatabase}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816] disabled:opacity-60"
              >
                <Database className="w-4 h-4" />
                <span>Initialize Baseline Content in Firestore</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Feedback Banners */}
        {statusMessage && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
            {errorMessage}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 rounded-xl w-fit">
          {(
            [
              { id: 'projects', label: 'Projects' },
              { id: 'programmes', label: 'Programmes' },
              { id: 'news', label: 'News & Insights' },
              { id: 'inquiries', label: 'Form Submissions' },
              { id: 'settings', label: 'Contact Placeholders' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-[#174A8B] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-[#174A8B]">
                Manage Projects Portfolio
              </h2>
              <button
                type="button"
                onClick={openNewProject}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#174A8B] rounded-lg hover:bg-[#0D2F60]"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Project</span>
              </button>
            </div>

            {editingProject && (
              <form
                onSubmit={handleSaveProject}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-display font-bold text-lg text-[#174A8B]">
                  {projIsNew ? 'Create Project' : `Edit: ${editingProject.title}`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Category *
                    </label>
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          category: e.target.value as ProjectCategory,
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    >
                      <option value="ongoing">Ongoing Project</option>
                      <option value="upcoming">Upcoming Initiative</option>
                      <option value="completed">Completed Project</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Focus Area *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.focusArea}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, focusArea: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.location}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, location: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Timeline *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.timeline}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, timeline: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Target Beneficiaries *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.targetBeneficiaries}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          targetBeneficiaries: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Overview (min 10 chars) *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingProject.overview}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, overview: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Problem Statement (min 10 chars) *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingProject.problemStatement}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        problemStatement: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Objectives (one per line) *
                    </label>
                    <textarea
                      rows={3}
                      value={editingProject.objectives.join('\n')}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          objectives: e.target.value.split('\n'),
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Activities (one per line) *
                    </label>
                    <textarea
                      rows={3}
                      value={editingProject.activities.join('\n')}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          activities: e.target.value.split('\n'),
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="p-4 bg-[#F7F9FC] rounded-xl border border-slate-200 space-y-3">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-800">
                    <input
                      type="checkbox"
                      checked={editingProject.isVerifiedOutcome}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          isVerifiedOutcome: e.target.checked,
                        })
                      }
                    />
                    <span>Outcomes verified and ready for public publication</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Verified outcomes and measured impact summary (published only when checkbox above is enabled)"
                    value={editingProject.outcomes || ''}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, outcomes: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816]"
                  >
                    {busy ? 'Saving...' : 'Save Project'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#F28C28] uppercase">
                      {proj.category} · {proj.location}
                    </p>
                    <h3 className="font-display font-semibold text-base text-[#174A8B] mt-0.5">
                      {proj.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setProjIsNew(false);
                        setEditingProject(proj);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#174A8B] bg-[#F7F9FC] border border-slate-200 rounded-lg hover:bg-slate-100"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {hasFirestoreProjects && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteProject(proj.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 rounded-lg hover:bg-red-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: PROGRAMMES */}
        {activeTab === 'programmes' && (
          <div className="space-y-6">
            <h2 className="font-display font-bold text-xl text-[#174A8B]">
              Manage Organisational Programmes
            </h2>

            {editingProgramme && (
              <form
                onSubmit={handleSaveProgramme}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-display font-bold text-lg text-[#174A8B]">
                  Edit Programme: {editingProgramme.title}
                </h3>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProgramme.title}
                    onChange={(e) =>
                      setEditingProgramme({ ...editingProgramme, title: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={editingProgramme.shortDescription}
                    onChange={(e) =>
                      setEditingProgramme({
                        ...editingProgramme,
                        shortDescription: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Overview
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingProgramme.overview}
                    onChange={(e) =>
                      setEditingProgramme({
                        ...editingProgramme,
                        overview: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#F28C28] rounded-lg"
                  >
                    Save Programme
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProgramme(null)}
                    className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
              {programmes.map((prog) => (
                <div
                  key={prog.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#F28C28]">
                      Programme 0{prog.order}
                    </p>
                    <h3 className="font-display font-semibold text-base text-[#174A8B]">
                      {prog.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingProgramme(prog)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#174A8B] bg-[#F7F9FC] border border-slate-200 rounded-lg hover:bg-slate-100 self-start sm:self-auto"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: NEWS & INSIGHTS */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-[#174A8B]">
                Manage News &amp; Insights
              </h2>
              <button
                type="button"
                onClick={openNewArticle}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#174A8B] rounded-lg hover:bg-[#0D2F60]"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Article</span>
              </button>
            </div>

            {editingArticle && (
              <form
                onSubmit={handleSaveArticle}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-display font-bold text-lg text-[#174A8B]">
                  {artIsNew ? 'New Article' : `Edit: ${editingArticle.title}`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingArticle.title}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Category *
                    </label>
                    <select
                      value={editingArticle.category}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          category: e.target.value as ArticleCategory,
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    >
                      {ARTICLE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Author *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingArticle.author}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, author: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Publication Date (YYYY-MM-DD) *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingArticle.publishedDate}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          publishedDate: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Excerpt *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={editingArticle.excerpt}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, excerpt: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Article Content (separate paragraphs with blank line) *
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={editingArticle.content}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, content: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#F28C28] rounded-lg"
                  >
                    Save Article
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
              {articles.map((art) => (
                <div
                  key={art.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#F28C28]">
                      {art.category} · {art.publishedDate}
                    </p>
                    <h3 className="font-display font-semibold text-base text-[#174A8B]">
                      {art.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setArtIsNew(false);
                        setEditingArticle(art);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#174A8B] bg-[#F7F9FC] border border-slate-200 rounded-lg"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteArticle(art.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FORM SUBMISSIONS */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            <h2 className="font-display font-bold text-xl text-[#174A8B]">
              Volunteer, Partnership &amp; Contact Submissions
            </h2>
            {loadingInquiries ? (
              <div className="p-8 bg-white border border-slate-200 rounded-2xl text-sm text-slate-500 text-center">
                Loading submissions from Firestore...
              </div>
            ) : inquiries.length === 0 ? (
              <div className="p-8 bg-white border border-slate-200 rounded-2xl text-sm text-slate-600 text-center">
                No volunteer, partnership, or contact submissions have been received yet.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-slate-500">
                        <span className="font-semibold uppercase text-[#F28C28]">
                          {inq.type}
                        </span>
                        {' · '}
                        <span>{inq.areaOfInterest}</span>
                        {' · '}
                        <span>Status: {inq.status}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {(['new', 'reviewed', 'archived'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => void handleInquiryStatus(inq.id, st)}
                            className={`px-2.5 py-1 text-xs font-semibold rounded ${
                              inq.status === st
                                ? 'bg-[#174A8B] text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display font-semibold text-base text-[#174A8B]">
                        {inq.fullName}{' '}
                        {inq.organisation ? `(${inq.organisation})` : ''}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {inq.email}
                        {inq.phone ? ` · ${inq.phone}` : ''}
                      </p>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {inq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: CONTACT PLACEHOLDERS */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 max-w-2xl"
          >
            <h2 className="font-display font-bold text-xl text-[#174A8B]">
              Official Contact Details &amp; Placeholders
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Email (or Placeholder Label)
              </label>
              <input
                type="text"
                required
                value={settingsForm.officialEmail}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, officialEmail: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Telephone (or Placeholder Label)
              </label>
              <input
                type="text"
                required
                value={settingsForm.officialPhone}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, officialPhone: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Office Location
              </label>
              <input
                type="text"
                required
                value={settingsForm.officeLocation}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, officeLocation: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={settingsForm.isPlaceholderContact}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    isPlaceholderContact: e.target.checked,
                  })
                }
              />
              <span>Mark contact info as placeholder pending official activation</span>
            </label>
            <div>
              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816]"
              >
                Save Contact Settings
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
