export type Frequency = 'MONTHLY' | 'QUARTERLY' | 'ANNUAL' | 'ONE_TIME';
export type ComplianceStatus = 'DRAFT' | 'ASSIGNED' | 'IN_PROGRESS' | 'SUBMITTED' | 'VERIFIED' | 'CLOSED';

export interface ComplianceType {
  id: string;
  name: string;
  frequency: Frequency;
  enabled: boolean;
  severity: number;
  remindDays1: number;
  remindDays2: number;
  remindDays3: number;
  createdAt: string;
}

export interface ComplianceItem {
  id: string;
  complianceTypeId: string;
  title: string;
  notes?: string;
  dueDate: string;
  status: ComplianceStatus;
  owner?: string;
  reviewer?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface DocumentMeta {
  id: string;
  complianceItemId: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  uploadedAt: string;
  uploadedBy: string;
}

export interface Notification {
  id: string;
  message: string;
  createdAt: string;
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  details?: string;
  createdAt: string;
}
