export interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
  room: string;
  nurseId: number;
  address?: string;
  phone?: string;
  email?: string;
  emergencyContact?: string;
  medicalHistory?: MedicalRecord[];
  currentMedications?: Medication[];
  allergies?: string[];
  insuranceInfo?: InsuranceInfo;
}

export interface Infirmary {
  id: number;
  name: string;
  location: string;
  capacity: number;
  currentPatients: number;
  coordinates?: { lat: number; lng: number };
  contactInfo?: ContactInfo;
  services?: string[];
}

export interface Nurse {
  id: number;
  name: string;
  specialization: string;
  infirmaryId: number;
  phone?: string;
  email?: string;
  schedule?: Schedule[];
  currentLocation?: { lat: number; lng: number };
  status: 'available' | 'busy' | 'off-duty';
  rating?: number;
  certifications?: string[];
}

export interface Intervention {
  id: number;
  patientId: number;
  nurseId: number;
  type: string;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'emergency';
  estimatedDuration?: number;
  actualDuration?: number;
  notes?: string;
  cost?: number;
}

export interface Appointment {
  id: number;
  patientId: number;
  nurseId: number;
  date: string;
  time: string;
  duration: number;
  type: string;
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  location: string;
  notes?: string;
  reminders?: Reminder[];
}

export interface Schedule {
  id: number;
  nurseId: number;
  date: string;
  startTime: string;
  endTime: string;
  appointments: number[];
  availability: 'available' | 'busy' | 'break';
}

export interface MedicalRecord {
  id: number;
  patientId: number;
  date: string;
  type: 'diagnosis' | 'treatment' | 'test_result' | 'prescription';
  description: string;
  provider: string;
  attachments?: string[];
}

export interface Medication {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  prescribedBy: string;
  instructions?: string;
}

export interface Notification {
  id: number;
  userId: number;
  type: 'appointment' | 'emergency' | 'reminder' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  actionRequired?: boolean;
}

export interface Reminder {
  id: number;
  type: 'appointment' | 'medication' | 'follow-up';
  message: string;
  scheduledTime: string;
  sent: boolean;
}

export interface Route {
  id: number;
  nurseId: number;
  date: string;
  appointments: number[];
  optimizedOrder: number[];
  totalDistance: number;
  estimatedTime: number;
  status: 'planned' | 'active' | 'completed';
}

export interface InventoryItem {
  id: number;
  name: string;
  category: 'medication' | 'equipment' | 'supplies';
  quantity: number;
  minQuantity: number;
  unit: string;
  cost: number;
  supplier?: string;
  expiryDate?: string;
  location: string;
}

export interface Bill {
  id: number;
  patientId: number;
  interventionIds: number[];
  totalAmount: number;
  paidAmount: number;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  dueDate: string;
  createdDate: string;
  paymentMethod?: string;
  insuranceCovered?: number;
}

export interface InsuranceInfo {
  provider: string;
  policyNumber: string;
  groupNumber?: string;
  coverageType: string;
  expiryDate: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  website?: string;
}

export interface Analytics {
  totalPatients: number;
  totalNurses: number;
  totalAppointments: number;
  completedInterventions: number;
  pendingInterventions: number;
  averageResponseTime: number;
  patientSatisfaction: number;
  nurseUtilization: number;
  revenue: number;
  expenses: number;
}

export interface EmergencyAlert {
  id: number;
  patientId: number;
  type: 'medical' | 'fall' | 'medication' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  timestamp: string;
  location?: string;
  status: 'active' | 'acknowledged' | 'resolved';
  assignedNurseId?: number;
  responseTime?: number;
}

export interface Company {
  id: number;
  name: string;
  description: string;
  services: string[];
  contactInfo: ContactInfo;
  rating: number;
  logo?: string;
  governorate: string;
  city: string;
  coordinates?: { lat: number; lng: number };
}

export interface InterventionRequest {
  id: number;
  patientId: number;
  companyId: number;
  interventionType: string;
  description: string;
  preferredDate: string;
  preferredTime: string;
  urgency: 'low' | 'medium' | 'high' | 'emergency';
  status: 'pending' | 'approved' | 'rejected' | 'modified';
  requestedAt: string;
  approvedAt?: string;
  assignedNurseId?: number;
  notes?: string;
  modifiedDate?: string;
  modifiedTime?: string;
}