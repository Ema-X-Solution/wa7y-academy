export type EnrollmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface CourseEnrollment {
  id: string;
  courseId: string;
  courseTitleAr: string;
  courseTitleEn: string;
  coursePrice: number;
  courseCurrency: string;
  
  // Student Info
  fullName: string;
  email: string;
  phone: string;
  country?: string;
  city?: string;
  preferredTime?: string;
  notes?: string;
  
  status: EnrollmentStatus;
  createdAt: string;
  updatedAt?: string;
}
