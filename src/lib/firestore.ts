// Firestore data access layer
// Falls back gracefully if Firebase is not configured

import { db } from './firebase';
import {
  collection, getDocs, addDoc, serverTimestamp,
  query, orderBy, limit, DocumentData,
} from 'firebase/firestore';
import { BLOG_POSTS, PROJECTS } from '@/data/defaults';

/* ── Blog Posts ────────────────────────────────── */
export async function getBlogPosts() {
  try {
    const q = query(collection(db, 'posts'), orderBy('date', 'desc'), limit(20));
    const snap = await getDocs(q);
    if (snap.empty) return BLOG_POSTS;
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as typeof BLOG_POSTS[0]));
  } catch {
    // Firebase not configured or offline — use static data
    return BLOG_POSTS;
  }
}

/* ── Projects / Apps ───────────────────────────── */
export async function getProjects() {
  try {
    const snap = await getDocs(collection(db, 'apps'));
    if (snap.empty) return PROJECTS;
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as typeof PROJECTS[0]));
  } catch {
    return PROJECTS;
  }
}

/* ── Contact Form ──────────────────────────────── */
export async function submitContact(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  await addDoc(collection(db, 'messages'), {
    ...data,
    createdAt: serverTimestamp(),
    read: false,
  });
}

/* ── Analytics Event ────────────────────────────── */
export async function logEvent(eventName: string, params?: Record<string, unknown>) {
  try {
    const { getFirebaseAnalytics } = await import('./firebase');
    const analytics = await getFirebaseAnalytics();
    if (analytics) {
      const { logEvent: fbLogEvent } = await import('firebase/analytics');
      fbLogEvent(analytics, eventName, params);
    }
  } catch { /* silent */ }
}
