
export enum ValidationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  NEEDS_REVISION = 'NEEDS_REVISION'
}

export interface User {
  id?: string;
  name: string;
  email: string;
  role: 'AUDITOR' | 'CONSULTANT' | 'ADMIN';
  consultancy?: string;
  licenseNumber?: string;
  avatar?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user?: User; // Optional: Backend might return user info too
}

export interface Detection {
  label: string;
  confidence: number;
  box: [number, number, number, number]; // [x, y, w, h]
}

export interface Violation {
  code: string;
  category: string;
  description: string;
  severity: 'Critical' | 'Major' | 'Minor';
  suggestion: string;
}

export interface ValidationReport {
  id: string;
  projectName: string;
  applicant: string;
  date: string;
  status: ValidationStatus;
  score: number;
  violations: Violation[];
  summary: string;
  normsChecked: string[];
  detections?: Detection[];
}

export interface PlanRecord {
  id: string;
  name: string;
  type: string;
  uploadedAt: string;
  status: ValidationStatus;
  imageUrl: string;
}
