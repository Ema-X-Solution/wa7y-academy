import { db } from '@/firebase/firestore';
import {
  collection,
  getDocs,
  query,
  orderBy,
  where,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { logActivity } from '@/shared/services/activity-logs/activityLogs.service';
import type { Course } from './types';

const COLLECTIONS = {
  COURSES: 'courses',
} as const;

export const getCourses = async (): Promise<Course[]> => {
  const q = query(
    collection(db, COLLECTIONS.COURSES),
    orderBy('order', 'asc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Course);
};

export const getFeaturedCourses = async (): Promise<Course[]> => {
  const q = query(
    collection(db, COLLECTIONS.COURSES),
    where('isFeatured', '==', true)
  );
  const snap = await getDocs(q);
  const courses = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Course);
  return courses.sort((a, b) => (a.order || 0) - (b.order || 0));
};

export const addCourse = async (
  data: Omit<Course, 'id'>,
  user: { id: string; name: string }
): Promise<string> => {
  const docRef = await addDoc(collection(db, COLLECTIONS.COURSES), data);
  await logActivity({
    action: 'create',
    entity: 'courses',
    userId: user.id,
    userName: user.name,
    newData: data,
  });
  return docRef.id;
};

export const updateCourse = async (
  id: string,
  data: Partial<Course>,
  user: { id: string; name: string },
  previousData?: any
): Promise<void> => {
  const docRef = doc(db, COLLECTIONS.COURSES, id);
  await updateDoc(docRef, data);
  await logActivity({
    action: 'update',
    entity: 'courses',
    userId: user.id,
    userName: user.name,
    previousData,
    newData: data,
  });
};

export const deleteCourse = async (
  id: string,
  user: { id: string; name: string },
  previousData?: any
): Promise<void> => {
  const docRef = doc(db, COLLECTIONS.COURSES, id);
  await deleteDoc(docRef);
  await logActivity({
    action: 'delete',
    entity: 'courses',
    userId: user.id,
    userName: user.name,
    previousData,
  });
};
