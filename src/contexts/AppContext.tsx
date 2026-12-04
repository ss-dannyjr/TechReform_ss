import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  DEFAULT_CONTACT_SETTINGS,
  SEED_ARTICLES,
  SEED_PROGRAMMES,
  SEED_PROJECTS,
} from '../data/seedContent';
import {
  fetchArticles,
  fetchContactSettings,
  fetchProgrammes,
  fetchProjects,
} from '../lib/cmsService';
import { auth, db, googleProvider } from '../lib/firebase';
import {
  ArticleItem,
  ProgrammeItem,
  ProjectItem,
  SiteContactSettings,
} from '../types/cms';

const BOOTSTRAP_ADMIN_EMAIL = 'madingdaniel8@gmail.com';

interface AppContextValue {
  projects: ProjectItem[];
  programmes: ProgrammeItem[];
  articles: ArticleItem[];
  contactSettings: SiteContactSettings;
  hasFirestoreProjects: boolean;
  hasFirestoreProgrammes: boolean;
  hasFirestoreArticles: boolean;
  hasFirestoreSettings: boolean;
  loadingContent: boolean;
  contentError: string | null;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshContent: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<ProjectItem[]>(SEED_PROJECTS);
  const [programmes, setProgrammes] = useState<ProgrammeItem[]>(SEED_PROGRAMMES);
  const [articles, setArticles] = useState<ArticleItem[]>(SEED_ARTICLES);
  const [contactSettings, setContactSettings] = useState<SiteContactSettings>(
    DEFAULT_CONTACT_SETTINGS,
  );

  const [hasFirestoreProjects, setHasFirestoreProjects] = useState(false);
  const [hasFirestoreProgrammes, setHasFirestoreProgrammes] = useState(false);
  const [hasFirestoreArticles, setHasFirestoreArticles] = useState(false);
  const [hasFirestoreSettings, setHasFirestoreSettings] = useState(false);

  const [loadingContent, setLoadingContent] = useState(true);
  const [contentError, setContentError] = useState<string | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const refreshContent = useCallback(async () => {
    setLoadingContent(true);
    setContentError(null);
    try {
      const [dbProjects, dbProgrammes, dbArticles, dbSettings] = await Promise.all([
        fetchProjects(),
        fetchProgrammes(),
        fetchArticles(),
        fetchContactSettings(),
      ]);

      setHasFirestoreProjects(dbProjects.length > 0);
      setHasFirestoreProgrammes(dbProgrammes.length > 0);
      setHasFirestoreArticles(dbArticles.length > 0);
      setHasFirestoreSettings(Boolean(dbSettings));

      setProjects(dbProjects.length > 0 ? dbProjects : SEED_PROJECTS);
      setProgrammes(dbProgrammes.length > 0 ? dbProgrammes : SEED_PROGRAMMES);
      setArticles(dbArticles.length > 0 ? dbArticles : SEED_ARTICLES);
      setContactSettings(dbSettings || DEFAULT_CONTACT_SETTINGS);
    } catch (err) {
      setContentError(
        err instanceof Error
          ? 'Unable to sync live organisational records right now. Displaying verified baseline content.'
          : 'Unable to load live records.',
      );
      setProjects(SEED_PROJECTS);
      setProgrammes(SEED_PROGRAMMES);
      setArticles(SEED_ARTICLES);
      setContactSettings(DEFAULT_CONTACT_SETTINGS);
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    void refreshContent();
  }, [refreshContent]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser || !nextUser.emailVerified) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (nextUser.email === BOOTSTRAP_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(adminSnap.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInAdmin = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <AppContext.Provider
      value={{
        projects,
        programmes,
        articles,
        contactSettings,
        hasFirestoreProjects,
        hasFirestoreProgrammes,
        hasFirestoreArticles,
        hasFirestoreSettings,
        loadingContent,
        contentError,
        user,
        authReady,
        isAdmin,
        signInAdmin,
        signOutAdmin,
        refreshContent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return ctx;
}
