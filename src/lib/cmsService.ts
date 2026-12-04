import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_CONTACT_SETTINGS,
  SEED_ARTICLES,
  SEED_PROGRAMMES,
  SEED_PROJECTS,
} from '../data/seedContent';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  ArticleItem,
  InquiryItem,
  InquiryStatus,
  InquiryType,
  ProgrammeItem,
  ProjectItem,
  SiteContactSettings,
} from '../types/cms';

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export function generateDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

export async function fetchProjects(): Promise<ProjectItem[]> {
  try {
    const q = query(collection(db, 'projects'), orderBy('updatedAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ProjectItem);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'projects');
  }
}

export async function fetchProgrammes(): Promise<ProgrammeItem[]> {
  try {
    const q = query(collection(db, 'programmes'), orderBy('order', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ProgrammeItem);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'programmes');
  }
}

export async function fetchArticles(): Promise<ArticleItem[]> {
  try {
    const q = query(collection(db, 'articles'), orderBy('publishedDate', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ArticleItem);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'articles');
  }
}

export async function fetchContactSettings(): Promise<SiteContactSettings | null> {
  try {
    const snap = await getDocs(collection(db, 'site_settings'));
    const contactDoc = snap.docs.find((d) => d.id === 'contact');
    return contactDoc ? (contactDoc.data() as SiteContactSettings) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'site_settings');
  }
}

export async function fetchInquiries(): Promise<InquiryItem[]> {
  try {
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as InquiryItem);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'inquiries');
  }
}

export async function saveProject(
  project: Omit<ProjectItem, 'createdAt' | 'updatedAt' | 'updatedBy'>,
  adminUid: string,
  isNew: boolean,
  existingCreatedAt?: unknown,
): Promise<void> {
  const path = `projects/${project.id}`;
  try {
    const cleanObjectives = project.objectives.map((s) => s.trim()).filter(Boolean).slice(0, 10);
    const cleanActivities = project.activities.map((s) => s.trim()).filter(Boolean).slice(0, 12);

    const payload: Record<string, unknown> = {
      id: project.id,
      slug: slugify(project.slug || project.title) || project.id,
      title: project.title.trim().slice(0, 160),
      category: project.category,
      focusArea: project.focusArea.trim().slice(0, 80),
      overview: project.overview.trim().slice(0, 1500),
      problemStatement: project.problemStatement.trim().slice(0, 1500),
      objectives: cleanObjectives.length ? cleanObjectives : ['Define project objectives'],
      activities: cleanActivities.length ? cleanActivities : ['Define project activities'],
      targetBeneficiaries: project.targetBeneficiaries.trim().slice(0, 500),
      location: project.location.trim().slice(0, 160),
      timeline: project.timeline.trim().slice(0, 160),
      imageUrl: (project.imageUrl || '').trim().slice(0, 400),
      outcomes: (project.outcomes || '').trim().slice(0, 1200),
      isVerifiedOutcome: Boolean(project.isVerifiedOutcome),
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
      createdAt: isNew ? serverTimestamp() : existingCreatedAt || serverTimestamp(),
    };

    if (isNew) {
      await setDoc(doc(db, 'projects', project.id), payload);
    } else {
      const updatePayload = { ...payload };
      delete updatePayload.id;
      delete updatePayload.createdAt;
      await updateDoc(doc(db, 'projects', project.id), updatePayload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function removeProject(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveProgramme(
  programme: Omit<ProgrammeItem, 'createdAt' | 'updatedAt' | 'updatedBy'>,
  adminUid: string,
  isNew: boolean,
): Promise<void> {
  const path = `programmes/${programme.id}`;
  try {
    const cleanObjectives = programme.objectives.map((s) => s.trim()).filter(Boolean).slice(0, 10);
    const cleanActivities = programme.keyActivities.map((s) => s.trim()).filter(Boolean).slice(0, 12);
    const cleanOutcomes = programme.expectedOutcomes.map((s) => s.trim()).filter(Boolean).slice(0, 10);

    const baseData: Record<string, unknown> = {
      order: programme.order,
      title: programme.title.trim().slice(0, 160),
      shortDescription: programme.shortDescription.trim().slice(0, 400),
      overview: programme.overview.trim().slice(0, 1500),
      objectives: cleanObjectives.length ? cleanObjectives : ['Define programme objective'],
      targetBeneficiaries: programme.targetBeneficiaries.trim().slice(0, 500),
      keyActivities: cleanActivities.length ? cleanActivities : ['Define key activity'],
      expectedOutcomes: cleanOutcomes.length ? cleanOutcomes : ['Define expected outcome'],
      ctaLabel: programme.ctaLabel.trim().slice(0, 80),
      imageUrl: (programme.imageUrl || '').trim().slice(0, 400),
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    };

    if (isNew) {
      await setDoc(doc(db, 'programmes', programme.id), {
        id: programme.id,
        ...baseData,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'programmes', programme.id), baseData);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function saveArticle(
  article: Omit<ArticleItem, 'createdAt' | 'updatedAt' | 'updatedBy'>,
  adminUid: string,
  isNew: boolean,
): Promise<void> {
  const path = `articles/${article.id}`;
  try {
    const baseData: Record<string, unknown> = {
      slug: slugify(article.slug || article.title) || article.id,
      title: article.title.trim().slice(0, 180),
      category: article.category,
      excerpt: article.excerpt.trim().slice(0, 500),
      content: article.content.trim().slice(0, 12000),
      author: article.author.trim().slice(0, 120),
      publishedDate: article.publishedDate.trim().slice(0, 32),
      readTime: article.readTime.trim().slice(0, 32),
      imageUrl: (article.imageUrl || '').trim().slice(0, 400),
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    };

    if (isNew) {
      await setDoc(doc(db, 'articles', article.id), {
        id: article.id,
        ...baseData,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'articles', article.id), baseData);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function removeArticle(articleId: string): Promise<void> {
  const path = `articles/${articleId}`;
  try {
    await deleteDoc(doc(db, 'articles', articleId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitInquiry(input: {
  type: InquiryType;
  fullName: string;
  email: string;
  phone?: string;
  organisation?: string;
  areaOfInterest: string;
  message: string;
}): Promise<string> {
  const id = generateDocId(`inq-${input.type}`);
  const path = `inquiries/${id}`;
  try {
    const payload: Record<string, unknown> = {
      id,
      type: input.type,
      fullName: input.fullName.trim().slice(0, 120),
      email: input.email.trim().slice(0, 200),
      phone: (input.phone || '').trim().slice(0, 40),
      organisation: (input.organisation || '').trim().slice(0, 160),
      areaOfInterest: input.areaOfInterest.trim().slice(0, 160),
      message: input.message.trim().slice(0, 3000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'inquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateInquiryStatus(inquiryId: string, status: InquiryStatus): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveContactSettings(
  settings: SiteContactSettings,
  adminUid: string,
  existsInDb: boolean,
): Promise<void> {
  const path = 'site_settings/contact';
  try {
    const payload = {
      id: 'contact',
      officialEmail: settings.officialEmail.trim().slice(0, 200),
      officialPhone: settings.officialPhone.trim().slice(0, 80),
      officeLocation: settings.officeLocation.trim().slice(0, 200),
      isPlaceholderContact: Boolean(settings.isPlaceholderContact),
      socialLinks: settings.socialLinks || {},
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    };
    if (existsInDb) {
      const updatePayload: Record<string, unknown> = { ...payload };
      delete updatePayload.id;
      await updateDoc(doc(db, 'site_settings', 'contact'), updatePayload);
    } else {
      await setDoc(doc(db, 'site_settings', 'contact'), payload);
    }
  } catch (error) {
    handleFirestoreError(error, existsInDb ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function seedBaselineContentToFirestore(adminUid: string): Promise<void> {
  try {
    const batch = writeBatch(db);

    for (const proj of SEED_PROJECTS) {
      batch.set(doc(db, 'projects', proj.id), {
        ...proj,
        updatedBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const prog of SEED_PROGRAMMES) {
      batch.set(doc(db, 'programmes', prog.id), {
        ...prog,
        updatedBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const art of SEED_ARTICLES) {
      batch.set(doc(db, 'articles', art.id), {
        ...art,
        updatedBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    batch.set(doc(db, 'site_settings', 'contact'), {
      ...DEFAULT_CONTACT_SETTINGS,
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}
