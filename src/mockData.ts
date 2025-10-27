import {
  Patient,
  Infirmary,
  Nurse,
  Intervention,
  Appointment,
  Schedule,
  MedicalRecord,
  Medication,
  Notification,
  Route,
  InventoryItem,
  Bill,
  EmergencyAlert,
  Analytics,
  Company,
  InterventionRequest
} from './types';

export const mockPatients: Patient[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    age: 65,
    condition: 'Hypertension',
    room: '101',
    nurseId: 1,
    address: '123 Oak Street, Downtown',
    phone: '+1-555-0101',
    email: 'alice.johnson@email.com',
    emergencyContact: 'John Johnson - +1-555-0102',
    allergies: ['Penicillin'],
    currentMedications: [
      { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', startDate: '2025-01-15', prescribedBy: 'Dr. Smith' }
    ]
  },
  {
    id: 2,
    name: 'Bob Smith',
    age: 72,
    condition: 'Diabetes',
    room: '102',
    nurseId: 2,
    address: '456 Pine Avenue, Midtown',
    phone: '+1-555-0201',
    email: 'bob.smith@email.com',
    emergencyContact: 'Mary Smith - +1-555-0202',
    allergies: ['Sulfa drugs'],
    currentMedications: [
      { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', startDate: '2025-02-01', prescribedBy: 'Dr. Johnson' }
    ]
  },
  {
    id: 3,
    name: 'Carol Williams',
    age: 58,
    condition: 'Post-surgery recovery',
    room: '103',
    nurseId: 1,
    address: '789 Elm Drive, Uptown',
    phone: '+1-555-0301',
    email: 'carol.williams@email.com',
    emergencyContact: 'David Williams - +1-555-0302'
  },
  {
    id: 4,
    name: 'David Brown',
    age: 45,
    condition: 'Fractured leg',
    room: '104',
    nurseId: 3,
    address: '321 Maple Lane, Suburbs',
    phone: '+1-555-0401',
    email: 'david.brown@email.com',
    emergencyContact: 'Lisa Brown - +1-555-0402'
  },
  {
    id: 5,
    name: 'Eva Davis',
    age: 80,
    condition: 'Pneumonia',
    room: '105',
    nurseId: 2,
    address: '654 Cedar Court, Riverside',
    phone: '+1-555-0501',
    email: 'eva.davis@email.com',
    emergencyContact: 'Michael Davis - +1-555-0502',
    allergies: ['Aspirin']
  },
];

export const mockInfirmaries: Infirmary[] = [
  {
    id: 1,
    name: 'General Ward',
    location: 'Floor 1',
    capacity: 50,
    currentPatients: 35,
    coordinates: { lat: 36.8065, lng: 10.1815 },
    contactInfo: {
      phone: '+216-71-123-456',
      email: 'general@hospital.tn',
      address: '123 Hospital Street, Tunis'
    },
    services: ['General Care', 'Routine Checkups', 'Medication Management']
  },
  {
    id: 2,
    name: 'ICU',
    location: 'Floor 2',
    capacity: 20,
    currentPatients: 18,
    coordinates: { lat: 36.8165, lng: 10.1915 },
    contactInfo: {
      phone: '+216-71-123-457',
      email: 'icu@hospital.tn',
      address: '456 Medical Center, Tunis'
    },
    services: ['Critical Care', 'Life Support', '24/7 Monitoring']
  },
  {
    id: 3,
    name: 'Emergency',
    location: 'Ground Floor',
    capacity: 30,
    currentPatients: 22,
    coordinates: { lat: 36.7965, lng: 10.1715 },
    contactInfo: {
      phone: '+216-71-123-458',
      email: 'emergency@hospital.tn',
      address: '789 Emergency Plaza, Tunis'
    },
    services: ['Emergency Care', 'Trauma Treatment', 'Urgent Care']
  },
];

export const mockNurses: Nurse[] = [
  {
    id: 1,
    name: 'Sarah Connor',
    specialization: 'General Care',
    infirmaryId: 1,
    phone: '+216-71-234-567',
    email: 'sarah.connor@hospital.tn',
    status: 'available',
    rating: 4.8,
    certifications: ['RN', 'CPR', 'First Aid'],
    currentLocation: { lat: 36.8065, lng: 10.1815 }
  },
  {
    id: 2,
    name: 'Mike Johnson',
    specialization: 'Critical Care',
    infirmaryId: 2,
    phone: '+216-71-234-568',
    email: 'mike.johnson@hospital.tn',
    status: 'busy',
    rating: 4.9,
    certifications: ['RN', 'ICU Specialist', 'ACLS'],
    currentLocation: { lat: 36.8165, lng: 10.1915 }
  },
  {
    id: 3,
    name: 'Lisa Chen',
    specialization: 'Emergency Care',
    infirmaryId: 3,
    phone: '+216-71-234-569',
    email: 'lisa.chen@hospital.tn',
    status: 'available',
    rating: 4.7,
    certifications: ['RN', 'Emergency Medicine', 'Trauma Care'],
    currentLocation: { lat: 36.7965, lng: 10.1715 }
  },
];

export const mockInterventions: Intervention[] = [
  {
    id: 1,
    patientId: 1,
    nurseId: 1,
    type: 'Blood Pressure Check',
    description: 'Routine blood pressure monitoring',
    date: '2025-10-26',
    status: 'completed',
    priority: 'medium',
    estimatedDuration: 30,
    actualDuration: 25,
    cost: 50
  },
  {
    id: 2,
    patientId: 2,
    nurseId: 2,
    type: 'Medication Administration',
    description: 'Insulin injection',
    date: '2025-10-26',
    status: 'pending',
    priority: 'high',
    estimatedDuration: 15,
    cost: 25
  },
  {
    id: 3,
    patientId: 3,
    nurseId: 1,
    type: 'Wound Care',
    description: 'Post-surgery wound dressing',
    date: '2025-10-25',
    status: 'completed',
    priority: 'high',
    estimatedDuration: 45,
    actualDuration: 50,
    cost: 75
  },
  {
    id: 4,
    patientId: 4,
    nurseId: 3,
    type: 'Physical Therapy',
    description: 'Leg rehabilitation exercises',
    date: '2025-10-26',
    status: 'pending',
    priority: 'medium',
    estimatedDuration: 60,
    cost: 100
  },
  {
    id: 5,
    patientId: 5,
    nurseId: 2,
    type: 'Vital Signs Monitoring',
    description: 'Temperature and oxygen saturation check',
    date: '2025-10-25',
    status: 'completed',
    priority: 'low',
    estimatedDuration: 20,
    actualDuration: 18,
    cost: 30
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 1,
    patientId: 1,
    nurseId: 1,
    date: '2025-10-27',
    time: '09:00',
    duration: 30,
    type: 'Routine Checkup',
    status: 'scheduled',
    location: 'Patient Home',
    notes: 'Regular blood pressure monitoring'
  },
  {
    id: 2,
    patientId: 2,
    nurseId: 2,
    date: '2025-10-27',
    time: '10:30',
    duration: 45,
    type: 'Medication Review',
    status: 'confirmed',
    location: 'Patient Home',
    notes: 'Diabetes medication adjustment'
  },
  {
    id: 3,
    patientId: 3,
    nurseId: 1,
    date: '2025-10-27',
    time: '14:00',
    duration: 60,
    type: 'Wound Care',
    status: 'scheduled',
    location: 'Patient Home',
    notes: 'Post-surgery follow-up'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 1,
    userId: 1,
    type: 'appointment',
    title: 'Upcoming Appointment',
    message: 'You have an appointment with Alice Johnson at 09:00',
    timestamp: '2025-10-26T08:00:00Z',
    read: false,
    priority: 'medium'
  },
  {
    id: 2,
    userId: 2,
    type: 'emergency',
    title: 'Emergency Alert',
    message: 'Patient Eva Davis requires immediate attention',
    timestamp: '2025-10-26T07:30:00Z',
    read: false,
    priority: 'critical',
    actionRequired: true
  },
  {
    id: 3,
    userId: 1,
    type: 'reminder',
    title: 'Medication Reminder',
    message: 'Time to administer medication to Bob Smith',
    timestamp: '2025-10-26T06:00:00Z',
    read: true,
    priority: 'high'
  }
];

export const mockInventory: InventoryItem[] = [
  {
    id: 1,
    name: 'Blood Pressure Monitor',
    category: 'equipment',
    quantity: 15,
    minQuantity: 5,
    unit: 'pieces',
    cost: 150,
    supplier: 'MedEquip Inc.',
    location: 'Storage Room A'
  },
  {
    id: 2,
    name: 'Insulin Syringes',
    category: 'supplies',
    quantity: 200,
    minQuantity: 50,
    unit: 'pieces',
    cost: 0.5,
    supplier: 'Medical Supplies Co.',
    location: 'Pharmacy'
  },
  {
    id: 3,
    name: 'Wound Dressing Kit',
    category: 'supplies',
    quantity: 30,
    minQuantity: 10,
    unit: 'kits',
    cost: 25,
    supplier: 'Healthcare Solutions',
    location: 'Treatment Room'
  }
];

export const mockBills: Bill[] = [
  {
    id: 1,
    patientId: 1,
    interventionIds: [1],
    totalAmount: 50,
    paidAmount: 50,
    status: 'paid',
    dueDate: '2025-11-26',
    createdDate: '2025-10-26',
    paymentMethod: 'Credit Card',
    insuranceCovered: 40
  },
  {
    id: 2,
    patientId: 2,
    interventionIds: [2],
    totalAmount: 25,
    paidAmount: 0,
    status: 'pending',
    dueDate: '2025-11-15',
    createdDate: '2025-10-26',
    insuranceCovered: 20
  }
];

export const mockEmergencyAlerts: EmergencyAlert[] = [
  {
    id: 1,
    patientId: 5,
    type: 'medical',
    severity: 'high',
    description: 'Patient experiencing difficulty breathing',
    timestamp: '2025-10-26T07:30:00Z',
    location: '654 Cedar Court, Riverside',
    status: 'active',
    assignedNurseId: 2
  }
];

export const mockCompanies: Company[] = [
  {
    id: 1,
    name: 'MediCare Plus',
    description: 'Services de soins à domicile complets',
    services: ['Soins infirmiers', 'Rééducation', 'Suivi médical'],
    contactInfo: {
      phone: '+216-71-123-456',
      email: 'contact@medicare.tn',
      address: '123 Rue de la Santé, Tunis'
    },
    rating: 4.8,
    governorate: 'Tunis',
    city: 'Tunis',
    coordinates: { lat: 36.8065, lng: 10.1815 },
    logo: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400'
  },
  {
    id: 2,
    name: 'HomeCare Tunisia',
    description: 'Spécialistes des soins à domicile',
    services: ['Injections', 'Pansements', 'Surveillance'],
    contactInfo: {
      phone: '+216-71-234-567',
      email: 'info@homecare.tn',
      address: '456 Avenue des Soins, Tunis'
    },
    rating: 4.6,
    governorate: 'Tunis',
    city: 'Ariana',
    coordinates: { lat: 36.8667, lng: 10.1833 },
    logo: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400'
  },
  {
    id: 3,
    name: 'Santé Domestique',
    description: 'Soins infirmiers personnalisés',
    services: ['Visites médicales', 'Prise de sang', 'Vaccinations'],
    contactInfo: {
      phone: '+216-71-345-678',
      email: 'service@santedomestique.tn',
      address: '789 Boulevard Médical, Tunis'
    },
    rating: 4.7,
    governorate: 'Sfax',
    city: 'Sfax',
    coordinates: { lat: 34.7406, lng: 10.7603 },
    logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400'
  },
  {
    id: 4,
    name: 'MediHome Sousse',
    description: 'Soins à domicile spécialisés',
    services: ['Soins post-opératoires', 'Dialyse', 'Nutrition'],
    contactInfo: {
      phone: '+216-73-123-456',
      email: 'contact@medihome.tn',
      address: '321 Avenue Habib Bourguiba, Sousse'
    },
    rating: 4.5,
    governorate: 'Sousse',
    city: 'Sousse',
    coordinates: { lat: 35.8256, lng: 10.6369 },
    logo: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400'
  },
  {
    id: 5,
    name: 'CarePlus Bizerte',
    description: 'Services de santé mobiles',
    services: ['Consultations', 'Soins d\'urgence', 'Suivi chronique'],
    contactInfo: {
      phone: '+216-72-456-789',
      email: 'info@careplus.tn',
      address: '654 Rue de la Mer, Bizerte'
    },
    rating: 4.9,
    governorate: 'Bizerte',
    city: 'Bizerte',
    coordinates: { lat: 37.2744, lng: 9.8739 },
    logo: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400'
  }
];

export const mockInterventionRequests: InterventionRequest[] = [
  {
    id: 1,
    patientId: 1,
    companyId: 1,
    interventionType: 'Blood Pressure Check',
    description: 'Contrôle tension artérielle régulier',
    preferredDate: '2025-10-28',
    preferredTime: '10:00',
    urgency: 'medium',
    status: 'pending',
    requestedAt: '2025-10-26T09:00:00Z',
    notes: 'Patient diabétique'
  },
  {
    id: 2,
    patientId: 2,
    companyId: 2,
    interventionType: 'Insulin Injection',
    description: 'Injection d\'insuline quotidienne',
    preferredDate: '2025-10-27',
    preferredTime: '08:30',
    urgency: 'high',
    status: 'approved',
    requestedAt: '2025-10-25T14:30:00Z',
    approvedAt: '2025-10-26T10:15:00Z',
    assignedNurseId: 2,
    notes: 'Insuline Lantus 20 unités'
  },
  {
    id: 3,
    patientId: 3,
    companyId: 1,
    interventionType: 'Wound Care',
    description: 'Changement de pansement post-opératoire',
    preferredDate: '2025-10-29',
    preferredTime: '14:00',
    urgency: 'high',
    status: 'modified',
    requestedAt: '2025-10-26T11:20:00Z',
    modifiedDate: '2025-10-30',
    modifiedTime: '15:30',
    notes: 'Pansement chirurgical - plaie propre'
  },
  {
    id: 4,
    patientId: 4,
    companyId: 3,
    interventionType: 'Physical Therapy',
    description: 'Rééducation jambe fracturée',
    preferredDate: '2025-10-28',
    preferredTime: '16:00',
    urgency: 'medium',
    status: 'rejected',
    requestedAt: '2025-10-26T08:45:00Z',
    notes: 'Rééducation non disponible - redirection vers kinésithérapeute'
  }
];

export const mockAnalytics: Analytics = {
  totalPatients: 5,
  totalNurses: 3,
  totalAppointments: 3,
  completedInterventions: 3,
  pendingInterventions: 2,
  averageResponseTime: 15,
  patientSatisfaction: 4.6,
  nurseUtilization: 75,
  revenue: 280,
  expenses: 150
};