import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Patient,
  Infirmary,
  Nurse,
  Intervention,
  Appointment,
  Notification,
  InventoryItem,
  Bill,
  EmergencyAlert,
  Analytics,
  Company,
  InterventionRequest
} from './types';
import {
  mockPatients,
  mockInfirmaries,
  mockNurses,
  mockInterventions,
  mockAppointments,
  mockNotifications,
  mockInventory,
  mockBills,
  mockEmergencyAlerts,
  mockAnalytics,
  mockCompanies,
  mockInterventionRequests
} from './mockData';
import { translations, Language, TranslationKey } from './translations';

const Dashboard: React.FC = () => {
  const location = useLocation();
  const [language, setLanguage] = useState<Language>('fr');
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [infirmaries] = useState<Infirmary[]>(mockInfirmaries);
  const [nurses, setNurses] = useState<Nurse[]>(mockNurses);
  const [activeTab, setActiveTab] = useState<'patients' | 'infirmaries' | 'nurses' | 'interventions' | 'appointments' | 'requests' | 'notifications' | 'inventory' | 'billing' | 'analytics' | 'account'>('patients');
  const [userType, setUserType] = useState<'admin' | 'infirmary' | 'nurse'>('admin');
  const [interventions, setInterventions] = useState<Intervention[]>(mockInterventions);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [bills, setBills] = useState<Bill[]>(mockBills);
  const [emergencyAlerts, setEmergencyAlerts] = useState<EmergencyAlert[]>(mockEmergencyAlerts);
  const [analytics] = useState<Analytics>(mockAnalytics);
  const [editingIntervention, setEditingIntervention] = useState<Intervention | null>(null);
  const [newIntervention, setNewIntervention] = useState<Partial<Intervention>>({});
  const [newAppointment, setNewAppointment] = useState<Partial<Appointment>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState<'patient' | 'intervention' | 'appointment' | 'mission'>('patient');
  const [infirmaryView, setInfirmaryView] = useState<'list' | 'map'>('list');
  const [selectedInfirmary, setSelectedInfirmary] = useState<Infirmary | null>(null);
  const [showInfirmaryPopup, setShowInfirmaryPopup] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({});
  const [appointmentView, setAppointmentView] = useState<'agenda' | 'list'>('agenda');
  const [companies] = useState<Company[]>(mockCompanies);
  const [interventionRequests, setInterventionRequests] = useState<InterventionRequest[]>(mockInterventionRequests);
  const [editingRequest, setEditingRequest] = useState<InterventionRequest | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [editingNurse, setEditingNurse] = useState<Nurse | null>(null);
  const [newNurse, setNewNurse] = useState<Partial<Nurse>>({});
  const [showNurseModal, setShowNurseModal] = useState(false);
  const [activeInfirmaryTab, setActiveInfirmaryTab] = useState<'overview' | 'nurses' | 'requests' | 'interventions' | 'completed' | 'account'>('overview');
  const [infirmaryInfo, setInfirmaryInfo] = useState({
    name: 'Infirmerie Centrale',
    location: 'Tunis, Tunisie',
    phone: '+216 71 123 456',
    email: 'contact@infirmerie.tn',
    capacity: 50,
    description: 'Plateforme de soins infirmiers à domicile en Tunisie. Connectant patients et professionnels de santé pour des soins de qualité.'
  });

  const t = (key: TranslationKey) => translations[language][key];

  const handleAddPatient = () => {
    if (newPatient.name && newPatient.age && newPatient.condition && newPatient.room) {
      const patient: Patient = {
        id: Math.max(...patients.map(p => p.id)) + 1,
        name: newPatient.name,
        age: newPatient.age,
        condition: newPatient.condition,
        room: newPatient.room,
        nurseId: newPatient.nurseId || 1
      };
      setPatients([...patients, patient]);
      setNewPatient({});
    }
  };

  const handleEditPatient = (patient: Patient) => {
    setEditingPatient(patient);
    setNewPatient(patient);
  };

  const handleUpdatePatient = () => {
    if (editingPatient && newPatient.name && newPatient.age && newPatient.condition && newPatient.room) {
      setPatients(patients.map(p => p.id === editingPatient.id ? { ...p, ...newPatient } as Patient : p));
      setEditingPatient(null);
      setNewPatient({});
    }
  };

  const handleDeletePatient = (id: number) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  const handleAddIntervention = () => {
    if (newIntervention.patientId && newIntervention.nurseId && newIntervention.type && newIntervention.description && newIntervention.date) {
      const intervention: Intervention = {
        id: Math.max(...interventions.map(i => i.id)) + 1,
        patientId: newIntervention.patientId,
        nurseId: newIntervention.nurseId,
        type: newIntervention.type,
        description: newIntervention.description,
        date: newIntervention.date,
        status: newIntervention.status || 'pending',
        priority: newIntervention.priority || 'medium'
      };
      setInterventions([...interventions, intervention]);
      setNewIntervention({});
    }
  };

  const handleEditIntervention = (intervention: Intervention) => {
    setEditingIntervention(intervention);
    setNewIntervention(intervention);
  };

  const handleUpdateIntervention = () => {
    if (editingIntervention && newIntervention.patientId && newIntervention.nurseId && newIntervention.type && newIntervention.description && newIntervention.date) {
      setInterventions(interventions.map(i => i.id === editingIntervention.id ? { ...i, ...newIntervention } as Intervention : i));
      setEditingIntervention(null);
      setNewIntervention({});
    }
  };

  const handleDeleteIntervention = (id: number) => {
    setInterventions(interventions.filter(i => i.id !== id));
  };

  const getNurseName = (nurseId: number) => {
    const nurse = nurses.find(n => n.id === nurseId);
    return nurse ? nurse.name : 'Unknown';
  };

  const handleInfirmaryClick = (infirmary: Infirmary, event: React.MouseEvent) => {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    setPopupPosition({
      x: rect.left + rect.width / 2,
      y: rect.top
    });
    setSelectedInfirmary(infirmary);
    setShowInfirmaryPopup(true);
  };

  const closePopup = () => {
    setShowInfirmaryPopup(false);
    setSelectedInfirmary(null);
  };

  const handleAddAppointment = () => {
    if (newAppointment.patientId && newAppointment.nurseId && newAppointment.date && newAppointment.time && newAppointment.type) {
      const appointment: Appointment = {
        id: Math.max(...appointments.map(a => a.id)) + 1,
        patientId: newAppointment.patientId,
        nurseId: newAppointment.nurseId,
        date: newAppointment.date,
        time: newAppointment.time,
        duration: newAppointment.duration || 30,
        type: newAppointment.type,
        status: 'scheduled',
        location: newAppointment.location || 'Patient Home',
        notes: newAppointment.notes
      };
      setAppointments([...appointments, appointment]);
      setNewAppointment({});
    }
  };

  const markNotificationAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const resolveEmergencyAlert = (id: number) => {
    setEmergencyAlerts(emergencyAlerts.map(alert =>
      alert.id === id ? { ...alert, status: 'resolved' } : alert
    ));
  };

  const handleAddNurse = () => {
    if (newNurse.name && newNurse.specialization && newNurse.phone && newNurse.email) {
      const nurse: Nurse = {
        id: Math.max(...nurses.map(n => n.id)) + 1,
        name: newNurse.name,
        specialization: newNurse.specialization,
        infirmaryId: 1, // Assuming current infirmary ID
        phone: newNurse.phone,
        email: newNurse.email,
        status: newNurse.status || 'available',
        rating: newNurse.rating || 5.0,
        certifications: newNurse.certifications || []
      };
      setNurses([...nurses, nurse]);
      setNewNurse({});
      setShowNurseModal(false);
    }
  };

  const handleEditNurse = (nurse: Nurse) => {
    setEditingNurse(nurse);
    setNewNurse(nurse);
    setShowNurseModal(true);
  };

  const handleUpdateNurse = () => {
    if (editingNurse && newNurse.name && newNurse.specialization && newNurse.phone && newNurse.email) {
      setNurses(nurses.map(n => n.id === editingNurse.id ? { ...n, ...newNurse } as Nurse : n));
      setEditingNurse(null);
      setNewNurse({});
      setShowNurseModal(false);
    }
  };

  const handleDeleteNurse = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet infirmier ?')) {
      setNurses(nurses.filter(n => n.id !== id));
    }
  };

  const getPatientName = (patientId: number) => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.name : 'Unknown';
  };

  const handleSaveInfirmaryInfo = () => {
    // Ici vous pouvez ajouter la logique pour sauvegarder les informations
    // Par exemple, faire un appel API ou mettre à jour le state global
    alert('Informations sauvegardées avec succès !');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'emergency': return '#d32f2f';
      case 'high': return '#f57c00';
      case 'medium': return '#1976d2';
      case 'low': return '#388e3c';
      default: return '#757575';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#4caf50';
      case 'pending': return '#ff9800';
      case 'cancelled': return '#f44336';
      case 'scheduled': return '#2196f3';
      case 'confirmed': return '#4caf50';
      case 'in-progress': return '#ff9800';
      default: return '#757575';
    }
  };

  // Set userType based on the current URL path
  useEffect(() => {
    if (location.pathname === '/dashboard/infirmary') {
      setUserType('infirmary');
    } else if (location.pathname === '/dashboard/nurse') {
      setUserType('nurse');
    } else {
      // Default to admin for /dashboard
      setUserType('admin');
    }
  }, [location.pathname]);

  // Get nurses for this infirmary (assuming infirmary ID 1 for demo)
  const infirmaryNurses = nurses.filter(nurse => nurse.infirmaryId === 1);
  const infirmaryInterventions = interventions.filter(intervention =>
    infirmaryNurses.some(nurse => nurse.id === intervention.nurseId)
  );
  const completedInterventions = infirmaryInterventions.filter(intervention => intervention.status === 'completed');
  const infirmaryRequests = interventionRequests.filter(request =>
    companies.find(c => c.id === request.companyId)?.name === 'Infirmerie Centrale' // Assuming this infirmary
  );

  if (userType === 'infirmary' || userType === 'nurse' || userType === 'admin') {
    return (
      <div style={{ backgroundColor: '#FAF8F1', minHeight: '100vh', color: '#34656D', display: 'flex' }}>
        {/* Sidebar Menu */}
        <div style={{
          width: '280px',
          backgroundColor: '#34656D',
          minHeight: '100vh',
          padding: '20px',
          boxShadow: '2px 0 5px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#FAEAB1', marginBottom: '30px', textAlign: 'center', fontSize: '20px' }}>
            🏥 Menu Infirmerie
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button
              onClick={() => setActiveInfirmaryTab('overview')}
              style={{
                padding: '15px 20px',
                backgroundColor: activeInfirmaryTab === 'overview' ? '#FAEAB1' : 'transparent',
                color: activeInfirmaryTab === 'overview' ? '#34656D' : '#FAEAB1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
            >
              📊 Vue d'ensemble
            </button>
            <button
              onClick={() => setActiveInfirmaryTab('nurses')}
              style={{
                padding: '15px 20px',
                backgroundColor: activeInfirmaryTab === 'nurses' ? '#FAEAB1' : 'transparent',
                color: activeInfirmaryTab === 'nurses' ? '#34656D' : '#FAEAB1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
            >
              👩‍⚕️ Infirmiers
              <span style={{
                backgroundColor: '#f44336',
                color: 'white',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {infirmaryNurses.length}
              </span>
            </button>
            <button
              onClick={() => setActiveInfirmaryTab('requests')}
              style={{
                padding: '15px 20px',
                backgroundColor: activeInfirmaryTab === 'requests' ? '#FAEAB1' : 'transparent',
                color: activeInfirmaryTab === 'requests' ? '#34656D' : '#FAEAB1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
            >
              📋 Demandes
              {infirmaryRequests.filter(r => r.status === 'pending').length > 0 && (
                <span style={{
                  backgroundColor: '#ff9800',
                  color: 'white',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {infirmaryRequests.filter(r => r.status === 'pending').length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveInfirmaryTab('interventions')}
              style={{
                padding: '15px 20px',
                backgroundColor: activeInfirmaryTab === 'interventions' ? '#FAEAB1' : 'transparent',
                color: activeInfirmaryTab === 'interventions' ? '#34656D' : '#FAEAB1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
            >
              💉 Interventions
              <span style={{
                backgroundColor: '#2196f3',
                color: 'white',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {infirmaryInterventions.filter(i => i.status !== 'completed').length}
              </span>
            </button>
            <button
              onClick={() => setActiveInfirmaryTab('completed')}
              style={{
                padding: '15px 20px',
                backgroundColor: activeInfirmaryTab === 'completed' ? '#FAEAB1' : 'transparent',
                color: activeInfirmaryTab === 'completed' ? '#34656D' : '#FAEAB1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
            >
              ✅ Terminées
              <span style={{
                backgroundColor: '#4caf50',
                color: 'white',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {completedInterventions.length}
              </span>
            </button>
            <button
              onClick={() => setActiveInfirmaryTab('account')}
              style={{
                padding: '15px 20px',
                backgroundColor: activeInfirmaryTab === 'account' ? '#FAEAB1' : 'transparent',
                color: activeInfirmaryTab === 'account' ? '#34656D' : '#FAEAB1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
            >
              ⚙️ Modifier les infos du compte
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1 }}>
          {/* Navbar */}
          <div style={{
            backgroundColor: '#34656D',
            padding: '15px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h1 style={{ color: '#FAEAB1', margin: 0, fontSize: '24px' }}>
              {activeInfirmaryTab === 'overview' && '🏥 Vue d\'ensemble'}
              {activeInfirmaryTab === 'nurses' && '👩‍⚕️ Gestion des Infirmiers'}
              {activeInfirmaryTab === 'requests' && '📋 Demandes d\'Intervention'}
              {activeInfirmaryTab === 'interventions' && '💉 Interventions en Cours'}
              {activeInfirmaryTab === 'completed' && '✅ Interventions Terminées'}
              {activeInfirmaryTab === 'account' && '⚙️ Modifier les infos du compte'}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#FAEAB1', fontSize: '16px' }}>👤 Infirmerie Centrale</span>
              <button
                onClick={() => window.location.href = '/'}
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#FAEAB1',
                  color: '#34656D',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Déconnexion
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div style={{ padding: '20px' }}>
            {activeInfirmaryTab === 'overview' && (
              <div>
                <h2 style={{ color: '#34656D', marginBottom: '20px' }}>Tableau de Bord - Vue d'ensemble</h2>

                {/* Overview Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                  <div style={{ backgroundColor: '#e8f5e8', padding: '25px', borderRadius: '12px', textAlign: 'center', border: '2px solid #4caf50' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>👩‍⚕️</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#2e7d32', fontSize: '18px' }}>Infirmiers Actifs</h3>
                    <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#2e7d32' }}>{infirmaryNurses.length}</span>
                    <p style={{ margin: '10px 0 0 0', color: '#666', fontSize: '14px' }}>Infirmiers sous votre gestion</p>
                  </div>
                  <div style={{ backgroundColor: '#e3f2fd', padding: '25px', borderRadius: '12px', textAlign: 'center', border: '2px solid #2196f3' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>📋</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#1976d2', fontSize: '18px' }}>Demandes en Attente</h3>
                    <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#1976d2' }}>{infirmaryRequests.filter(r => r.status === 'pending').length}</span>
                    <p style={{ margin: '10px 0 0 0', color: '#666', fontSize: '14px' }}>Demandes à traiter</p>
                  </div>
                  <div style={{ backgroundColor: '#fff3e0', padding: '25px', borderRadius: '12px', textAlign: 'center', border: '2px solid #ff9800' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>💉</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#f57c00', fontSize: '18px' }}>Interventions Actives</h3>
                    <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#f57c00' }}>{infirmaryInterventions.filter(i => i.status !== 'completed').length}</span>
                    <p style={{ margin: '10px 0 0 0', color: '#666', fontSize: '14px' }}>Interventions en cours</p>
                  </div>
                  <div style={{ backgroundColor: '#f3e5f5', padding: '25px', borderRadius: '12px', textAlign: 'center', border: '2px solid #9c27b0' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>✅</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#7b1fa2', fontSize: '18px' }}>Interventions Terminées</h3>
                    <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#7b1fa2' }}>{completedInterventions.length}</span>
                    <p style={{ margin: '10px 0 0 0', color: '#666', fontSize: '14px' }}>Ce mois-ci</p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #FAEAB1' }}>
                  <h3 style={{ color: '#34656D', marginBottom: '15px' }}>Actions Rapides</h3>
                  <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => setActiveInfirmaryTab('nurses')}
                      style={{
                        padding: '12px 20px',
                        backgroundColor: '#34656D',
                        color: '#FAEAB1',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      👩‍⚕️ Gérer Infirmiers
                    </button>
                    <button
                      onClick={() => setActiveInfirmaryTab('requests')}
                      style={{
                        padding: '12px 20px',
                        backgroundColor: '#ff9800',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      📋 Voir Demandes
                    </button>
                    <button
                      onClick={() => setActiveInfirmaryTab('interventions')}
                      style={{
                        padding: '12px 20px',
                        backgroundColor: '#2196f3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      💉 Suivre Interventions
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeInfirmaryTab === 'nurses' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h2 style={{ color: '#34656D', margin: 0 }}>👩‍⚕️ Gestion des Infirmiers</h2>
                  <button
                    onClick={() => {
                      setEditingNurse(null);
                      setNewNurse({});
                      setShowNurseModal(true);
                    }}
                    style={{
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '12px 24px',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    ➕ Ajouter Infirmier
                  </button>
                </div>

                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #FAEAB1' }}>
                  <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f9f9f9' }}>
                          <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #FAEAB1', fontWeight: 'bold' }}>Nom</th>
                          <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #FAEAB1', fontWeight: 'bold' }}>Spécialisation</th>
                          <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #FAEAB1', fontWeight: 'bold' }}>Téléphone</th>
                          <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #FAEAB1', fontWeight: 'bold' }}>Statut</th>
                          <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #FAEAB1', fontWeight: 'bold' }}>Évaluation</th>
                          <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #FAEAB1', fontWeight: 'bold' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {infirmaryNurses.map((nurse, index) => (
                          <tr key={nurse.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                            <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                              <strong>{nurse.name}</strong>
                            </td>
                            <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                              {nurse.specialization}
                            </td>
                            <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                              {nurse.phone}
                            </td>
                            <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                              <span style={{
                                padding: '6px 12px',
                                borderRadius: '6px',
                                backgroundColor: nurse.status === 'available' ? '#4caf50' : nurse.status === 'busy' ? '#ff9800' : '#757575',
                                color: 'white',
                                fontSize: '14px',
                                fontWeight: 'bold'
                              }}>
                                {nurse.status === 'available' ? 'Disponible' : nurse.status === 'busy' ? 'Occupé' : 'Hors service'}
                              </span>
                            </td>
                            <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                              {nurse.rating} ⭐
                            </td>
                            <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
                              <button
                                onClick={() => handleEditNurse(nurse)}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: '#34656D',
                                  cursor: 'pointer',
                                  fontSize: '18px',
                                  marginRight: '15px'
                                }}
                                title="Modifier"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => handleDeleteNurse(nurse.id)}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: '#f44336',
                                  cursor: 'pointer',
                                  fontSize: '18px'
                                }}
                                title="Supprimer"
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeInfirmaryTab === 'requests' && (
              <div>
                <h2 style={{ color: '#34656D', marginBottom: '20px' }}>📋 Demandes d'Intervention</h2>

                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #FAEAB1' }}>
                  <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                    {infirmaryRequests.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        <div style={{ fontSize: '48px', marginBottom: '20px' }}>📋</div>
                        <p>Aucune demande d'intervention pour le moment.</p>
                      </div>
                    ) : (
                      infirmaryRequests.map((request, index) => (
                        <div key={request.id} style={{
                          padding: '20px',
                          borderBottom: index < infirmaryRequests.length - 1 ? '1px solid #eee' : 'none',
                          backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                                <h3 style={{ margin: 0, color: '#34656D' }}>{request.interventionType}</h3>
                                <span style={{
                                  padding: '4px 12px',
                                  borderRadius: '15px',
                                  fontSize: '12px',
                                  fontWeight: 'bold',
                                  backgroundColor: request.urgency === 'emergency' ? '#d32f2f' : request.urgency === 'high' ? '#f57c00' : '#1976d2',
                                  color: 'white'
                                }}>
                                  {request.urgency === 'emergency' ? '🚨 URGENCE' : request.urgency === 'high' ? '⚠️ ÉLEVÉ' : '📋 NORMAL'}
                                </span>
                                <span style={{
                                  padding: '4px 12px',
                                  borderRadius: '15px',
                                  fontSize: '12px',
                                  fontWeight: 'bold',
                                  backgroundColor: request.status === 'approved' ? '#4caf50' : request.status === 'rejected' ? '#f44336' : '#ff9800',
                                  color: 'white'
                                }}>
                                  {request.status === 'approved' ? '✅ Approuvé' : request.status === 'rejected' ? '❌ Rejeté' : '⏳ En attente'}
                                </span>
                              </div>
                              <div style={{ color: '#666', marginBottom: '15px' }}>
                                <strong>Patient:</strong> {getPatientName(request.patientId)}<br />
                                <strong>Date souhaitée:</strong> {request.modifiedDate || request.preferredDate}<br />
                                <strong>Heure souhaitée:</strong> {request.modifiedTime || request.preferredTime}
                              </div>
                              {request.description && (
                                <div style={{ color: '#666', marginBottom: '15px' }}>
                                  <strong>Description:</strong> {request.description}
                                </div>
                              )}
                            </div>
                            {request.status === 'pending' && (
                              <div style={{ display: 'flex', gap: '10px' }}>
                                <button
                                  onClick={() => {
                                    setInterventionRequests(interventionRequests.map(r =>
                                      r.id === request.id ? { ...r, status: 'approved', approvedAt: new Date().toISOString(), assignedNurseId: 1 } : r
                                    ));
                                  }}
                                  style={{
                                    padding: '8px 16px',
                                    backgroundColor: '#4caf50',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                  }}
                                >
                                  ✅ Approuver
                                </button>
                                <button
                                  onClick={() => setEditingRequest(request)}
                                  style={{
                                    padding: '8px 16px',
                                    backgroundColor: '#ff9800',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                  }}
                                >
                                  ✏️ Modifier
                                </button>
                                <button
                                  onClick={() => {
                                    setInterventionRequests(interventionRequests.map(r =>
                                      r.id === request.id ? { ...r, status: 'rejected' } : r
                                    ));
                                  }}
                                  style={{
                                    padding: '8px 16px',
                                    backgroundColor: '#f44336',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                  }}
                                >
                                  ❌ Rejeter
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeInfirmaryTab === 'interventions' && (
              <div>
                <h2 style={{ color: '#34656D', marginBottom: '20px' }}>💉 Interventions en Cours</h2>

                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #FAEAB1' }}>
                  <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                    {infirmaryInterventions.filter(i => i.status !== 'completed').length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        <div style={{ fontSize: '48px', marginBottom: '20px' }}>💉</div>
                        <p>Aucune intervention en cours.</p>
                      </div>
                    ) : (
                      infirmaryInterventions.filter(i => i.status !== 'completed').map((intervention, index) => (
                        <div key={intervention.id} style={{
                          padding: '20px',
                          borderBottom: index < infirmaryInterventions.filter(i => i.status !== 'completed').length - 1 ? '1px solid #eee' : 'none',
                          backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                                <h3 style={{ margin: 0, color: '#34656D' }}>{intervention.type}</h3>
                                <span style={{
                                  padding: '4px 12px',
                                  borderRadius: '15px',
                                  fontSize: '12px',
                                  fontWeight: 'bold',
                                  backgroundColor: intervention.status === 'completed' ? '#4caf50' : intervention.status === 'pending' ? '#ff9800' : '#f44336',
                                  color: 'white'
                                }}>
                                  {intervention.status === 'completed' ? '✅ Terminée' : intervention.status === 'pending' ? '⏳ En attente' : '❌ Annulée'}
                                </span>
                                <span style={{
                                  padding: '4px 12px',
                                  borderRadius: '15px',
                                  fontSize: '12px',
                                  fontWeight: 'bold',
                                  backgroundColor: getPriorityColor(intervention.priority),
                                  color: 'white'
                                }}>
                                  {intervention.priority === 'emergency' ? '🚨 Urgence' : intervention.priority === 'high' ? '⚠️ Élevé' : intervention.priority === 'medium' ? '📋 Moyen' : '📝 Faible'}
                                </span>
                              </div>
                              <div style={{ color: '#666', marginBottom: '15px' }}>
                                <strong>Patient:</strong> {getPatientName(intervention.patientId)}<br />
                                <strong>Infirmier:</strong> {getNurseName(intervention.nurseId)}<br />
                                <strong>Date:</strong> {intervention.date}
                              </div>
                              <div style={{ color: '#666' }}>
                                <strong>Description:</strong> {intervention.description}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeInfirmaryTab === 'completed' && (
              <div>
                <h2 style={{ color: '#34656D', marginBottom: '20px' }}>✅ Interventions Terminées</h2>

                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #FAEAB1' }}>
                  <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                    {completedInterventions.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        <div style={{ fontSize: '48px', marginBottom: '20px' }}>✅</div>
                        <p>Aucune intervention terminée.</p>
                      </div>
                    ) : (
                      completedInterventions.map((intervention, index) => (
                        <div key={intervention.id} style={{
                          padding: '20px',
                          borderBottom: index < completedInterventions.length - 1 ? '1px solid #eee' : 'none',
                          backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                                <h3 style={{ margin: 0, color: '#34656D' }}>{intervention.type}</h3>
                                <span style={{
                                  padding: '4px 12px',
                                  borderRadius: '15px',
                                  fontSize: '12px',
                                  fontWeight: 'bold',
                                  backgroundColor: '#4caf50',
                                  color: 'white'
                                }}>
                                  ✅ Terminée
                                </span>
                              </div>
                              <div style={{ color: '#666', marginBottom: '15px' }}>
                                <strong>Patient:</strong> {getPatientName(intervention.patientId)}<br />
                                <strong>Infirmier:</strong> {getNurseName(intervention.nurseId)}<br />
                                <strong>Date:</strong> {intervention.date}
                              </div>
                              <div style={{ color: '#666' }}>
                                <strong>Description:</strong> {intervention.description}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Nurse CRUD Modal */}
          {showNurseModal && (
            <>
              {/* Backdrop */}
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  zIndex: 1000,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onClick={() => setShowNurseModal(false)}
              >
                {/* Modal */}
                <div
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '30px',
                    maxWidth: '500px',
                    width: '90%',
                    maxHeight: '80vh',
                    overflowY: 'auto',
                    zIndex: 1001,
                    border: '2px solid #FAEAB1',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ color: '#34656D', margin: 0 }}>
                      {editingNurse ? 'Modifier l\'Infirmier' : 'Ajouter un Infirmier'}
                    </h2>
                    <button
                      onClick={() => setShowNurseModal(false)}
                      style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '24px',
                        cursor: 'pointer',
                        color: '#34656D',
                        padding: '0',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      ✕
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        value={newNurse.name || ''}
                        onChange={(e) => setNewNurse({ ...newNurse, name: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                        Spécialisation *
                      </label>
                      <select
                        value={newNurse.specialization || ''}
                        onChange={(e) => setNewNurse({ ...newNurse, specialization: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      >
                        <option value="">Sélectionnez une spécialisation</option>
                        <option value="general">Soins Généraux</option>
                        <option value="pediatric">Pédiatrie</option>
                        <option value="geriatric">Gériatrie</option>
                        <option value="oncology">Oncologie</option>
                        <option value="emergency">Urgences</option>
                        <option value="home_care">Soins à Domicile</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        value={newNurse.phone || ''}
                        onChange={(e) => setNewNurse({ ...newNurse, phone: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        value={newNurse.email || ''}
                        onChange={(e) => setNewNurse({ ...newNurse, email: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                        Statut
                      </label>
                      <select
                        value={newNurse.status || 'available'}
                        onChange={(e) => setNewNurse({ ...newNurse, status: e.target.value as Nurse['status'] })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      >
                        <option value="available">Disponible</option>
                        <option value="busy">Occupé</option>
                        <option value="off-duty">Hors service</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                        Évaluation (1-5)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        step="0.1"
                        value={newNurse.rating || 5.0}
                        onChange={(e) => setNewNurse({ ...newNurse, rating: parseFloat(e.target.value) })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                        Certifications
                      </label>
                      <textarea
                        rows={3}
                        value={newNurse.certifications?.join(', ') || ''}
                        onChange={(e) => setNewNurse({ ...newNurse, certifications: e.target.value.split(',').map(s => s.trim()) })}
                        placeholder="Liste des certifications (séparées par des virgules)"
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box',
                          resize: 'vertical'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '20px' }}>
                    <button
                      onClick={() => setShowNurseModal(false)}
                      style={{
                        padding: '12px 20px',
                        backgroundColor: '#f5f5f5',
                        color: '#34656D',
                        border: '1px solid #FAEAB1',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px'
                      }}
                    >
                      Annuler
                    </button>
                    <button
                      onClick={editingNurse ? handleUpdateNurse : handleAddNurse}
                      style={{
                        padding: '12px 20px',
                        backgroundColor: '#34656D',
                        color: '#FAEAB1',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                      }}
                    >
                      {editingNurse ? 'Modifier' : 'Ajouter'}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#FAF8F1', minHeight: '100vh', color: '#34656D', display: 'flex' }}>
      <div style={{
        width: '250px',
        backgroundColor: '#34656D',
        padding: '20px',
        minHeight: '100vh',
        boxShadow: '2px 0 5px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#FAEAB1', marginBottom: '30px', textAlign: 'center' }}>{t('navigation')}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            onClick={() => setActiveTab('patients')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'patients' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'patients' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            👥 {t('patients')}
          </button>
          <button
            onClick={() => setActiveTab('infirmaries')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'infirmaries' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'infirmaries' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            🏥 {t('infirmaries')}
          </button>
          <button
            onClick={() => setActiveTab('nurses')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'nurses' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'nurses' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            👩‍⚕️ {t('nurses')}
          </button>
          <button
            onClick={() => setActiveTab('interventions')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'interventions' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'interventions' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            💉 {t('interventions')}
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'appointments' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'appointments' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            📅 {t('appointments')}
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'requests' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'requests' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px',
              position: 'relative'
            }}
          >
            📋 {language === 'fr' ? 'Demandes' : 'Requests'}
            {interventionRequests.filter(r => r.status === 'pending').length > 0 && (
              <span style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                backgroundColor: '#f44336',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {interventionRequests.filter(r => r.status === 'pending').length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'notifications' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'notifications' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px',
              position: 'relative'
            }}
          >
            🔔 {t('notifications')}
            {notifications.filter(n => !n.read).length > 0 && (
              <span style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                backgroundColor: '#f44336',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'inventory' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'inventory' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            📦 {t('inventory')}
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'billing' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'billing' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            💰 {t('billing')}
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'analytics' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'analytics' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            📊 {t('analytics')}
          </button>
          <button
            onClick={() => setActiveTab('account')}
            style={{
              padding: '12px 20px',
              backgroundColor: activeTab === 'account' ? '#FAEAB1' : 'transparent',
              color: activeTab === 'account' ? '#34656D' : '#FAEAB1',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textAlign: 'left',
              fontSize: '16px'
            }}
          >
            ⚙️ Modifier les infos du compte
          </button>
        </div>
      </div>

      <div style={{ flex: 1 }}>
        {/* Navbar */}
        <div style={{
          backgroundColor: '#34656D',
          padding: '15px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ color: '#FAEAB1', margin: 0, fontSize: '24px' }}>🏥 {t('dashboardTitle')}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              style={{
                padding: '4px 8px',
                backgroundColor: '#34656D',
                color: '#FAEAB1',
                border: '1px solid #FAEAB1',
                borderRadius: '4px',
                fontSize: '12px'
              }}
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
            </select>
            <span style={{ color: '#FAEAB1', fontSize: '16px' }}>👤 {t('userName')}</span>
            <button
              onClick={() => window.location.href = '/'}
              style={{
                padding: '8px 12px',
                backgroundColor: '#FAEAB1',
                color: '#34656D',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              {t('logout')}
            </button>
          </div>
        </div>

        <div style={{ padding: '20px' }}>
        {activeTab === 'patients' && (
          <div>
            <h2 style={{ color: '#34656D' }}>{t('patientManagement')}</h2>

            <div style={{ padding: '20px' }}>
              <h3 style={{ color: '#34656D' }}>{t('patientList')}</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('name')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('age')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('condition')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('room')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('nurse')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('actions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient, index) => (
                    <tr key={patient.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                      <td style={{ padding: '10px' }}>{patient.name}</td>
                      <td style={{ padding: '10px' }}>{patient.age}</td>
                      <td style={{ padding: '10px' }}>{patient.condition}</td>
                      <td style={{ padding: '10px' }}>{patient.room}</td>
                      <td style={{ padding: '10px' }}>{getNurseName(patient.nurseId)}</td>
                      <td style={{ padding: '10px' }}>
                        <select
                          value={patient.nurseId}
                          onChange={(e) => {
                            const newNurseId = parseInt(e.target.value);
                            setPatients(patients.map(p =>
                              p.id === patient.id ? { ...p, nurseId: newNurseId } : p
                            ));
                          }}
                          style={{
                            padding: '5px',
                            backgroundColor: '#334443',
                            color: '#FAEAB1',
                            border: 'none',
                            borderRadius: '4px',
                            marginRight: '10px'
                          }}
                        >
                          {nurses.map(nurse => (
                            <option key={nurse.id} value={nurse.id}>{nurse.name}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleEditPatient(patient)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#34656D',
                            cursor: 'pointer',
                            fontSize: '18px',
                            marginRight: '10px'
                          }}
                          title={t('edit')}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDeletePatient(patient.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#34656D',
                            cursor: 'pointer',
                            fontSize: '18px'
                          }}
                          title={t('delete')}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'nurses' && (
          <div>
            <h2 style={{ color: '#34656D' }}>{t('nurseManagement')}</h2>

            <div style={{ padding: '20px' }}>
              <h3 style={{ color: '#34656D' }}>{t('nurseList')}</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('name')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('specialization')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('infirmary')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('status')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('rating')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('phone')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('actions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {nurses.map((nurse, index) => (
                    <tr key={nurse.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                      <td style={{ padding: '10px' }}>{nurse.name}</td>
                      <td style={{ padding: '10px' }}>{nurse.specialization}</td>
                      <td style={{ padding: '10px' }}>{infirmaries.find(i => i.id === nurse.infirmaryId)?.name}</td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          backgroundColor: nurse.status === 'available' ? '#4caf50' : nurse.status === 'busy' ? '#ff9800' : '#757575',
                          color: 'white',
                          fontSize: '12px'
                        }}>
                          {t(nurse.status)}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>{nurse.rating} ⭐</td>
                      <td style={{ padding: '10px' }}>{nurse.phone}</td>
                      <td style={{ padding: '10px' }}>
                        <button
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#34656D',
                            cursor: 'pointer',
                            fontSize: '18px',
                            marginRight: '10px'
                          }}
                          title={t('assignToPatient')}
                        >
                          👥
                        </button>
                        <button
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#34656D',
                            cursor: 'pointer',
                            fontSize: '18px'
                          }}
                          title={t('createMission')}
                        >
                          📅
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div>
            <h2 style={{ color: '#34656D' }}>{language === 'fr' ? 'Gestion des Demandes d\'Intervention' : 'Intervention Requests Management'}</h2>

            <div style={{ padding: '20px' }}>
              <h3 style={{ color: '#34656D' }}>{language === 'fr' ? 'Demandes en Attente' : 'Pending Requests'}</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('patient')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{language === 'fr' ? 'Société' : 'Company'}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('type')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('date')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('time')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{language === 'fr' ? 'Urgence' : 'Urgency'}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('status')}</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('actions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {interventionRequests.map((request, index) => (
                    <tr key={request.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                      <td style={{ padding: '10px' }}>{getPatientName(request.patientId)}</td>
                      <td style={{ padding: '10px' }}>{companies.find(c => c.id === request.companyId)?.name}</td>
                      <td style={{ padding: '10px' }}>{request.interventionType}</td>
                      <td style={{ padding: '10px' }}>{request.modifiedDate || request.preferredDate}</td>
                      <td style={{ padding: '10px' }}>{request.modifiedTime || request.preferredTime}</td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          backgroundColor: request.urgency === 'emergency' ? '#d32f2f' : request.urgency === 'high' ? '#f57c00' : request.urgency === 'medium' ? '#1976d2' : '#388e3c',
                          color: 'white',
                          fontSize: '12px'
                        }}>
                          {request.urgency === 'emergency' ? (language === 'fr' ? 'Urgence' : 'Emergency') :
                           request.urgency === 'high' ? (language === 'fr' ? 'Élevé' : 'High') :
                           request.urgency === 'medium' ? (language === 'fr' ? 'Moyen' : 'Medium') :
                           (language === 'fr' ? 'Faible' : 'Low')}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          backgroundColor: request.status === 'approved' ? '#4caf50' : request.status === 'rejected' ? '#f44336' : request.status === 'modified' ? '#ff9800' : '#334443',
                          color: 'white',
                          fontSize: '12px'
                        }}>
                          {request.status === 'approved' ? (language === 'fr' ? 'Approuvé' : 'Approved') :
                           request.status === 'rejected' ? (language === 'fr' ? 'Rejeté' : 'Rejected') :
                           request.status === 'modified' ? (language === 'fr' ? 'Modifié' : 'Modified') :
                           (language === 'fr' ? 'En Attente' : 'Pending')}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>
                        {request.status === 'pending' && (
                          <>
                            <button
                              onClick={() => {
                                setInterventionRequests(interventionRequests.map(r =>
                                  r.id === request.id ? { ...r, status: 'approved', approvedAt: new Date().toISOString(), assignedNurseId: 1 } : r
                                ));
                              }}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#4caf50',
                                cursor: 'pointer',
                                fontSize: '18px',
                                marginRight: '10px'
                              }}
                              title={language === 'fr' ? 'Approuver' : 'Approve'}
                            >
                              ✅
                            </button>
                            <button
                              onClick={() => setEditingRequest(request)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#ff9800',
                                cursor: 'pointer',
                                fontSize: '18px',
                                marginRight: '10px'
                              }}
                              title={language === 'fr' ? 'Modifier' : 'Modify'}
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() => {
                                setInterventionRequests(interventionRequests.map(r =>
                                  r.id === request.id ? { ...r, status: 'rejected' } : r
                                ));
                              }}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#f44336',
                                cursor: 'pointer',
                                fontSize: '18px'
                              }}
                              title={language === 'fr' ? 'Rejeter' : 'Reject'}
                            >
                              ❌
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'infirmaries' && (
          <div>
            <h2 style={{ color: '#34656D' }}>Infirmary Management</h2>

            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'flex-start' }}>
              <button
                onClick={() => setInfirmaryView('list')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: infirmaryView === 'list' ? '#FAEAB1' : '#34656D',
                  color: infirmaryView === 'list' ? '#34656D' : '#FAEAB1',
                  border: '1px solid #FAEAB1',
                  borderRadius: '5px 0 0 5px',
                  cursor: 'pointer'
                }}
              >
                📋 List
              </button>
              <button
                onClick={() => setInfirmaryView('map')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: infirmaryView === 'map' ? '#FAEAB1' : '#34656D',
                  color: infirmaryView === 'map' ? '#34656D' : '#FAEAB1',
                  border: '1px solid #FAEAB1',
                  borderRadius: '0 5px 5px 0',
                  cursor: 'pointer'
                }}
              >
                🗺️ Map
              </button>
            </div>

            {infirmaryView === 'list' && (
              <div style={{ padding: '20px' }}>
                <h3 style={{ color: '#34656D' }}>Infirmary List</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Name</th>
                      <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Location</th>
                      <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Capacity</th>
                      <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Current Patients</th>
                      <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Occupancy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {infirmaries.map((infirmary, index) => (
                      <tr key={infirmary.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                        <td style={{ padding: '10px' }}>{infirmary.name}</td>
                        <td style={{ padding: '10px' }}>{infirmary.location}</td>
                        <td style={{ padding: '10px' }}>{infirmary.capacity}</td>
                        <td style={{ padding: '10px' }}>{infirmary.currentPatients}</td>
                        <td style={{ padding: '10px' }}>
                          {Math.round((infirmary.currentPatients / infirmary.capacity) * 100)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {infirmaryView === 'map' && (
              <div style={{ height: 'calc(100vh - 200px)', position: 'relative' }}>
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=9.5,36.5,10.5,37.5&layer=mapnik&zoom=10"
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  title="OpenStreetMap"
                ></iframe>

                {/* Infirmary markers with 3D effects */}
                <div
                  onClick={(e) => handleInfirmaryClick(infirmaries[0], e)}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%) perspective(1000px) rotateX(15deg) rotateY(-10deg)',
                    fontSize: '30px',
                    color: '#34656D',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    zIndex: 10,
                    filter: 'drop-shadow(4px 8px 12px rgba(0,0,0,0.4)) drop-shadow(0px 2px 4px rgba(0,0,0,0.2))',
                    textShadow: `
                      2px 2px 0px rgba(255,255,255,0.8),
                      4px 4px 8px rgba(0,0,0,0.3),
                      -1px -1px 0px rgba(255,255,255,0.6)
                    `,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.1) 100%)',
                    borderRadius: '50%',
                    padding: '8px',
                    border: '2px solid rgba(255,255,255,0.4)',
                    backdropFilter: 'blur(2px)'
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.transform = 'translate(-50%, -50%) perspective(1000px) rotateX(20deg) rotateY(-15deg) scale(1.3)';
                    (e.target as HTMLElement).style.filter = 'drop-shadow(6px 12px 20px rgba(0,0,0,0.5)) drop-shadow(0px 4px 8px rgba(0,0,0,0.3))';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.transform = 'translate(-50%, -50%) perspective(1000px) rotateX(15deg) rotateY(-10deg) scale(1)';
                    (e.target as HTMLElement).style.filter = 'drop-shadow(4px 8px 12px rgba(0,0,0,0.4)) drop-shadow(0px 2px 4px rgba(0,0,0,0.2))';
                  }}
                  title={infirmaries[0]?.name}
                >
                  🏥
                </div>
                <div
                  onClick={(e) => handleInfirmaryClick(infirmaries[1], e)}
                  style={{
                    position: 'absolute',
                    top: '30%',
                    left: '40%',
                    transform: 'perspective(800px) rotateX(12deg) rotateY(-8deg)',
                    fontSize: '25px',
                    color: '#34656D',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    zIndex: 10,
                    filter: 'drop-shadow(3px 6px 10px rgba(0,0,0,0.4)) drop-shadow(0px 2px 4px rgba(0,0,0,0.2))',
                    textShadow: `
                      2px 2px 0px rgba(255,255,255,0.8),
                      3px 3px 6px rgba(0,0,0,0.3),
                      -1px -1px 0px rgba(255,255,255,0.6)
                    `,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.1) 100%)',
                    borderRadius: '50%',
                    padding: '6px',
                    border: '2px solid rgba(255,255,255,0.4)',
                    backdropFilter: 'blur(2px)'
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.transform = 'perspective(800px) rotateX(18deg) rotateY(-12deg) scale(1.3)';
                    (e.target as HTMLElement).style.filter = 'drop-shadow(5px 10px 16px rgba(0,0,0,0.5)) drop-shadow(0px 4px 8px rgba(0,0,0,0.3))';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.transform = 'perspective(800px) rotateX(12deg) rotateY(-8deg) scale(1)';
                    (e.target as HTMLElement).style.filter = 'drop-shadow(3px 6px 10px rgba(0,0,0,0.4)) drop-shadow(0px 2px 4px rgba(0,0,0,0.2))';
                  }}
                  title={infirmaries[1]?.name}
                >
                  🏥
                </div>
                <div
                  onClick={(e) => handleInfirmaryClick(infirmaries[2], e)}
                  style={{
                    position: 'absolute',
                    top: '70%',
                    left: '60%',
                    transform: 'perspective(800px) rotateX(10deg) rotateY(8deg)',
                    fontSize: '25px',
                    color: '#34656D',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    zIndex: 10,
                    filter: 'drop-shadow(3px 6px 10px rgba(0,0,0,0.4)) drop-shadow(0px 2px 4px rgba(0,0,0,0.2))',
                    textShadow: `
                      2px 2px 0px rgba(255,255,255,0.8),
                      3px 3px 6px rgba(0,0,0,0.3),
                      -1px -1px 0px rgba(255,255,255,0.6)
                    `,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.1) 100%)',
                    borderRadius: '50%',
                    padding: '6px',
                    border: '2px solid rgba(255,255,255,0.4)',
                    backdropFilter: 'blur(2px)'
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.transform = 'perspective(800px) rotateX(15deg) rotateY(12deg) scale(1.3)';
                    (e.target as HTMLElement).style.filter = 'drop-shadow(5px 10px 16px rgba(0,0,0,0.5)) drop-shadow(0px 4px 8px rgba(0,0,0,0.3))';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.transform = 'perspective(800px) rotateX(10deg) rotateY(8deg) scale(1)';
                    (e.target as HTMLElement).style.filter = 'drop-shadow(3px 6px 10px rgba(0,0,0,0.4)) drop-shadow(0px 2px 4px rgba(0,0,0,0.2))';
                  }}
                  title={infirmaries[2]?.name}
                >
                  🏥
                </div>

                {/* Infirmary Popup */}
                {showInfirmaryPopup && selectedInfirmary && (
                  <>
                    {/* Backdrop */}
                    <div
                      onClick={closePopup}
                      style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        zIndex: 999
                      }}
                    />
                    {/* Popup */}
                    <div style={{
                      position: 'fixed',
                      left: `${popupPosition.x}px`,
                      top: `${popupPosition.y - 10}px`,
                      transform: 'translate(-50%, -100%)',
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      padding: '20px',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                      zIndex: 1000,
                      minWidth: '250px',
                      border: '2px solid #FAEAB1'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <h3 style={{ margin: 0, color: '#FAEAB1', fontSize: '18px' }}>
                          🏥 {selectedInfirmary.name}
                        </h3>
                        <button
                          onClick={closePopup}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#FAEAB1',
                            cursor: 'pointer',
                            fontSize: '18px',
                            padding: '0',
                            width: '24px',
                            height: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Close"
                        >
                          ✕
                        </button>
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '16px' }}>📍</span>
                          <span><strong>Location:</strong> {selectedInfirmary.location}</span>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '16px' }}>🛏️</span>
                          <span><strong>Capacity:</strong> {selectedInfirmary.capacity} beds</span>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '16px' }}>👥</span>
                          <span><strong>Current Patients:</strong> {selectedInfirmary.currentPatients}</span>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '16px' }}>📊</span>
                          <span><strong>Occupancy:</strong> {Math.round((selectedInfirmary.currentPatients / selectedInfirmary.capacity) * 100)}%</span>
                        </div>
                        
                        <div style={{
                          marginTop: '10px',
                          padding: '8px',
                          backgroundColor: selectedInfirmary.currentPatients / selectedInfirmary.capacity > 0.8 ? '#d32f2f' : selectedInfirmary.currentPatients / selectedInfirmary.capacity > 0.6 ? '#f57c00' : '#388e3c',
                          borderRadius: '4px',
                          textAlign: 'center',
                          color: 'white',
                          fontSize: '14px',
                          fontWeight: 'bold'
                        }}>
                          {selectedInfirmary.currentPatients / selectedInfirmary.capacity > 0.8 ? '🔴 High Occupancy' :
                           selectedInfirmary.currentPatients / selectedInfirmary.capacity > 0.6 ? '🟡 Medium Occupancy' :
                           '🟢 Low Occupancy'}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {activeInfirmaryTab === 'account' && (
              <div>
                <h2 style={{ color: '#34656D', marginBottom: '20px' }}>⚙️ Modifier les infos du compte</h2>

                <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', border: '1px solid #FAEAB1', maxWidth: '600px' }}>
                  <h3 style={{ color: '#34656D', marginBottom: '20px' }}>Informations de l'Infirmerie</h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                        Nom de l'Infirmerie
                      </label>
                      <input
                        type="text"
                        value={infirmaryInfo.name}
                        onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, name: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                        Localisation
                      </label>
                      <input
                        type="text"
                        value={infirmaryInfo.location}
                        onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, location: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        value={infirmaryInfo.phone}
                        onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, phone: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                        Email
                      </label>
                      <input
                        type="email"
                        value={infirmaryInfo.email}
                        onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, email: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                        Capacité Totale
                      </label>
                      <input
                        type="number"
                        value={infirmaryInfo.capacity}
                        onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, capacity: parseInt(e.target.value) || 1 })}
                        min="1"
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                        Description
                      </label>
                      <textarea
                        rows={4}
                        value={infirmaryInfo.description}
                        onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, description: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '6px',
                          fontSize: '16px',
                          backgroundColor: '#FAF8F1',
                          boxSizing: 'border-box',
                          resize: 'vertical'
                        }}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '20px' }}>
                      <button
                        style={{
                          padding: '12px 24px',
                          backgroundColor: '#f5f5f5',
                          color: '#34656D',
                          border: '1px solid #FAEAB1',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '16px'
                        }}
                      >
                        Annuler
                      </button>
                      <button
                        onClick={handleSaveInfirmaryInfo}
                        style={{
                          padding: '12px 24px',
                          backgroundColor: '#34656D',
                          color: '#FAEAB1',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '16px',
                          fontWeight: 'bold'
                        }}
                      >
                        Sauvegarder les Modifications
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'interventions' && (
          <div>
            <h2 style={{ color: '#34656D' }}>Intervention Management</h2>

            <div style={{ padding: '20px' }}>
              <h3 style={{ color: '#34656D' }}>Intervention List</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Patient</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Nurse</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Type</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Description</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Date</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Status</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {interventions.map((intervention, index) => (
                    <tr key={intervention.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                      <td style={{ padding: '10px' }}>{patients.find(p => p.id === intervention.patientId)?.name}</td>
                      <td style={{ padding: '10px' }}>{nurses.find(n => n.id === intervention.nurseId)?.name}</td>
                      <td style={{ padding: '10px' }}>{intervention.type}</td>
                      <td style={{ padding: '10px' }}>{intervention.description}</td>
                      <td style={{ padding: '10px' }}>{intervention.date}</td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          backgroundColor: intervention.status === 'completed' ? '#FAEAB1' : intervention.status === 'pending' ? '#334443' : '#FAF8F1',
                          color: intervention.status === 'completed' ? '#34656D' : '#FAEAB1'
                        }}>
                          {intervention.status}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>
                        <button
                          onClick={() => handleEditIntervention(intervention)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#34656D',
                            cursor: 'pointer',
                            fontSize: '18px',
                            marginRight: '10px'
                          }}
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDeleteIntervention(intervention.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#34656D',
                            cursor: 'pointer',
                            fontSize: '18px'
                          }}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div>
            <h2 style={{ color: '#34656D' }}>Appointment Management</h2>

            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'flex-start' }}>
              <button
                onClick={() => setAppointmentView('agenda')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: appointmentView === 'agenda' ? '#FAEAB1' : '#34656D',
                  color: appointmentView === 'agenda' ? '#34656D' : '#FAEAB1',
                  border: '1px solid #FAEAB1',
                  borderRadius: '5px 0 0 5px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                📅 {t('agendaView')}
              </button>
              <button
                onClick={() => setAppointmentView('list')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: appointmentView === 'list' ? '#FAEAB1' : '#34656D',
                  color: appointmentView === 'list' ? '#34656D' : '#FAEAB1',
                  border: '1px solid #FAEAB1',
                  borderRadius: '0 5px 5px 0',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                📋 {t('listView')}
              </button>
            </div>

            <div style={{ padding: '20px' }}>
              {appointmentView === 'agenda' ? (
                <>
                  <h3 style={{ color: '#34656D' }}>{t('scheduledAppointments')} - {t('agendaView')}</h3>

                  {/* Calendar-like view */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', marginBottom: '20px' }}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <div key={day} style={{
                        padding: '10px',
                        backgroundColor: '#34656D',
                        color: '#FAEAB1',
                        textAlign: 'center',
                        fontWeight: 'bold',
                        borderRadius: '5px'
                      }}>
                        {day}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px' }}>
                    {Array.from({ length: 35 }, (_, i) => {
                      const date = new Date();
                      date.setDate(date.getDate() - date.getDay() + i + 1);
                      const dateStr = date.toISOString().split('T')[0];
                      const dayAppointments = appointments.filter(app => app.date === dateStr);

                      return (
                        <div key={i} style={{
                          minHeight: '100px',
                          padding: '10px',
                          backgroundColor: '#f9f9f9',
                          border: '1px solid #FAEAB1',
                          borderRadius: '5px',
                          position: 'relative'
                        }}>
                          <div style={{ fontWeight: 'bold', color: '#34656D', marginBottom: '5px' }}>
                            {date.getDate()}
                          </div>
                          {dayAppointments.map(appointment => (
                            <div key={appointment.id} style={{
                              padding: '5px',
                              marginBottom: '5px',
                              backgroundColor: getStatusColor(appointment.status),
                              color: 'white',
                              borderRadius: '3px',
                              fontSize: '12px',
                              cursor: 'pointer'
                            }}>
                              {appointment.time} - {getPatientName(appointment.patientId)}
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <h3 style={{ color: '#34656D' }}>{t('scheduledAppointments')} - {t('listView')}</h3>
                  <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                    <thead>
                      <tr>
                        <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('patient')}</th>
                        <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('nurse')}</th>
                        <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('date')}</th>
                        <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('time')}</th>
                        <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('type')}</th>
                        <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('status')}</th>
                        <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>{t('location')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map((appointment, index) => (
                        <tr key={appointment.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                          <td style={{ padding: '10px' }}>{getPatientName(appointment.patientId)}</td>
                          <td style={{ padding: '10px' }}>{getNurseName(appointment.nurseId)}</td>
                          <td style={{ padding: '10px' }}>{appointment.date}</td>
                          <td style={{ padding: '10px' }}>{appointment.time}</td>
                          <td style={{ padding: '10px' }}>{appointment.type}</td>
                          <td style={{ padding: '10px' }}>
                            <span style={{
                              padding: '4px 8px',
                              borderRadius: '4px',
                              backgroundColor: getStatusColor(appointment.status),
                              color: 'white',
                              fontSize: '12px'
                            }}>
                              {t(appointment.status)}
                            </span>
                          </td>
                          <td style={{ padding: '10px' }}>{appointment.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div>
            <h2 style={{ color: '#34656D' }}>Notifications & Alerts</h2>
            
            {emergencyAlerts.filter(alert => alert.status === 'active').length > 0 && (
              <div style={{ padding: '20px', backgroundColor: '#ffebee', borderRadius: '8px', margin: '20px', border: '2px solid #f44336' }}>
                <h3 style={{ color: '#d32f2f', margin: '0 0 15px 0' }}>🚨 Emergency Alerts</h3>
                {emergencyAlerts.filter(alert => alert.status === 'active').map(alert => (
                  <div key={alert.id} style={{
                    backgroundColor: 'white',
                    padding: '15px',
                    borderRadius: '5px',
                    marginBottom: '10px',
                    border: '1px solid #f44336'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong style={{ color: '#d32f2f' }}>{alert.type.toUpperCase()} - {alert.severity.toUpperCase()}</strong>
                        <p style={{ margin: '5px 0', color: '#34656D' }}>{getPatientName(alert.patientId)}: {alert.description}</p>
                        <small style={{ color: '#666' }}>{alert.location} - {new Date(alert.timestamp).toLocaleString()}</small>
                      </div>
                      <button
                        onClick={() => resolveEmergencyAlert(alert.id)}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: '#4caf50',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Resolve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ padding: '20px' }}>
              <h3 style={{ color: '#34656D' }}>Recent Notifications</h3>
              <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {notifications.map(notification => (
                  <div key={notification.id} style={{
                    backgroundColor: notification.read ? '#f5f5f5' : '#e3f2fd',
                    padding: '15px',
                    borderRadius: '8px',
                    marginBottom: '10px',
                    border: `1px solid ${notification.read ? '#ddd' : '#2196f3'}`,
                    cursor: 'pointer'
                  }}
                  onClick={() => markNotificationAsRead(notification.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ fontSize: '18px' }}>
                            {notification.type === 'appointment' ? '📅' :
                             notification.type === 'emergency' ? '🚨' :
                             notification.type === 'reminder' ? '⏰' : '📢'}
                          </span>
                          <strong style={{ color: '#34656D' }}>{notification.title}</strong>
                          {!notification.read && (
                            <span style={{
                              width: '8px',
                              height: '8px',
                              backgroundColor: '#2196f3',
                              borderRadius: '50%'
                            }}></span>
                          )}
                        </div>
                        <p style={{ margin: '5px 0', color: '#666' }}>{notification.message}</p>
                        <small style={{ color: '#999' }}>{new Date(notification.timestamp).toLocaleString()}</small>
                      </div>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        backgroundColor: getPriorityColor(notification.priority),
                        color: 'white'
                      }}>
                        {notification.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div>
            <h2 style={{ color: '#34656D' }}>Inventory Management</h2>
            
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div style={{
                  backgroundColor: '#e8f5e8',
                  padding: '15px',
                  borderRadius: '8px',
                  flex: 1,
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#2e7d32' }}>Total Items</h4>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32' }}>
                    {inventory.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </div>
                <div style={{
                  backgroundColor: '#fff3e0',
                  padding: '15px',
                  borderRadius: '8px',
                  flex: 1,
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#f57c00' }}>Low Stock Items</h4>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57c00' }}>
                    {inventory.filter(item => item.quantity <= item.minQuantity).length}
                  </span>
                </div>
                <div style={{
                  backgroundColor: '#e3f2fd',
                  padding: '15px',
                  borderRadius: '8px',
                  flex: 1,
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#1976d2' }}>Total Value</h4>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1976d2' }}>
                    ${inventory.reduce((sum, item) => sum + (item.quantity * item.cost), 0).toFixed(2)}
                  </span>
                </div>
              </div>

              <h3 style={{ color: '#34656D' }}>Inventory Items</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Item</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Category</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Quantity</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Min Qty</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Unit Cost</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Location</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item, index) => (
                    <tr key={item.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                      <td style={{ padding: '10px' }}>{item.name}</td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          backgroundColor: item.category === 'medication' ? '#e8f5e8' :
                                         item.category === 'equipment' ? '#e3f2fd' : '#fff3e0',
                          color: item.category === 'medication' ? '#2e7d32' :
                                item.category === 'equipment' ? '#1976d2' : '#f57c00'
                        }}>
                          {item.category}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>{item.quantity} {item.unit}</td>
                      <td style={{ padding: '10px' }}>{item.minQuantity} {item.unit}</td>
                      <td style={{ padding: '10px' }}>${item.cost}</td>
                      <td style={{ padding: '10px' }}>{item.location}</td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          backgroundColor: item.quantity <= item.minQuantity ? '#f44336' : '#4caf50',
                          color: 'white'
                        }}>
                          {item.quantity <= item.minQuantity ? 'Low Stock' : 'In Stock'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div>
            <h2 style={{ color: '#34656D' }}>Billing & Payments</h2>
            
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div style={{
                  backgroundColor: '#e8f5e8',
                  padding: '15px',
                  borderRadius: '8px',
                  flex: 1,
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#2e7d32' }}>Total Revenue</h4>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32' }}>
                    ${bills.reduce((sum, bill) => sum + bill.totalAmount, 0).toFixed(2)}
                  </span>
                </div>
                <div style={{
                  backgroundColor: '#e3f2fd',
                  padding: '15px',
                  borderRadius: '8px',
                  flex: 1,
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#1976d2' }}>Paid Amount</h4>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1976d2' }}>
                    ${bills.reduce((sum, bill) => sum + bill.paidAmount, 0).toFixed(2)}
                  </span>
                </div>
                <div style={{
                  backgroundColor: '#fff3e0',
                  padding: '15px',
                  borderRadius: '8px',
                  flex: 1,
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#f57c00' }}>Outstanding</h4>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57c00' }}>
                    ${bills.reduce((sum, bill) => sum + (bill.totalAmount - bill.paidAmount), 0).toFixed(2)}
                  </span>
                </div>
              </div>

              <h3 style={{ color: '#34656D' }}>Recent Bills</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#34656D' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Bill ID</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Patient</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Total Amount</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Paid Amount</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Status</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Due Date</th>
                    <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #FAEAB1' }}>Insurance</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.map((bill, index) => (
                    <tr key={bill.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'transparent' }}>
                      <td style={{ padding: '10px' }}>#{bill.id}</td>
                      <td style={{ padding: '10px' }}>{getPatientName(bill.patientId)}</td>
                      <td style={{ padding: '10px' }}>${bill.totalAmount.toFixed(2)}</td>
                      <td style={{ padding: '10px' }}>${bill.paidAmount.toFixed(2)}</td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          backgroundColor: getStatusColor(bill.status),
                          color: 'white'
                        }}>
                          {bill.status}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>{bill.dueDate}</td>
                      <td style={{ padding: '10px' }}>${bill.insuranceCovered?.toFixed(2) || '0.00'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 style={{ color: '#34656D' }}>Analytics Dashboard</h2>

            <div style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ backgroundColor: '#e8f5e8', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>👥 Total Patients</h4>
                  <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#2e7d32' }}>{analytics.totalPatients}</span>
                </div>
                <div style={{ backgroundColor: '#e3f2fd', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>👩‍⚕️ Total Nurses</h4>
                  <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#1976d2' }}>{analytics.totalNurses}</span>
                </div>
                <div style={{ backgroundColor: '#fff3e0', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#f57c00' }}>📅 Appointments</h4>
                  <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#f57c00' }}>{analytics.totalAppointments}</span>
                </div>
                <div style={{ backgroundColor: '#f3e5f5', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#7b1fa2' }}>✅ Completed</h4>
                  <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#7b1fa2' }}>{analytics.completedInterventions}</span>
                </div>
                <div style={{ backgroundColor: '#ffebee', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#d32f2f' }}>⏳ Pending</h4>
                  <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#d32f2f' }}>{analytics.pendingInterventions}</span>
                </div>
                <div style={{ backgroundColor: '#e0f2f1', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#00695c' }}>💰 Revenue</h4>
                  <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#00695c' }}>${analytics.revenue}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                  <h4 style={{ color: '#34656D', marginBottom: '15px' }}>📊 Performance Metrics</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Average Response Time:</span>
                      <strong>{analytics.averageResponseTime} min</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Patient Satisfaction:</span>
                      <strong>{analytics.patientSatisfaction}/5.0 ⭐</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Nurse Utilization:</span>
                      <strong>{analytics.nurseUtilization}%</strong>
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                  <h4 style={{ color: '#34656D', marginBottom: '15px' }}>💼 Financial Overview</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Total Revenue:</span>
                      <strong style={{ color: '#4caf50' }}>${analytics.revenue}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Total Expenses:</span>
                      <strong style={{ color: '#f44336' }}>${analytics.expenses}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ddd', paddingTop: '10px' }}>
                      <span>Net Profit:</span>
                      <strong style={{ color: analytics.revenue - analytics.expenses > 0 ? '#4caf50' : '#f44336' }}>
                        ${analytics.revenue - analytics.expenses}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'account' && (
          <div>
            <h2 style={{ color: '#34656D', marginBottom: '20px' }}>⚙️ Modifier les infos du compte</h2>

            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', border: '1px solid #FAEAB1', maxWidth: '600px' }}>
              <h3 style={{ color: '#34656D', marginBottom: '20px' }}>Informations de l'Infirmerie</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                    Nom de l'Infirmerie
                  </label>
                  <input
                    type="text"
                    value={infirmaryInfo.name}
                    onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                    Localisation
                  </label>
                  <input
                    type="text"
                    value={infirmaryInfo.location}
                    onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, location: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={infirmaryInfo.phone}
                    onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={infirmaryInfo.email}
                    onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                    Capacité Totale
                  </label>
                  <input
                    type="number"
                    value={infirmaryInfo.capacity}
                    onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, capacity: parseInt(e.target.value) || 1 })}
                    min="1"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#34656D', fontWeight: 'bold', fontSize: '16px' }}>
                    Description
                  </label>
                  <textarea
                    rows={4}
                    value={infirmaryInfo.description}
                    onChange={(e) => setInfirmaryInfo({ ...infirmaryInfo, description: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1',
                      boxSizing: 'border-box',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '20px' }}>
                  <button
                    style={{
                      padding: '12px 24px',
                      backgroundColor: '#f5f5f5',
                      color: '#34656D',
                      border: '1px solid #FAEAB1',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSaveInfirmaryInfo}
                    style={{
                      padding: '12px 24px',
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: 'bold'
                    }}
                  >
                    Sauvegarder les Modifications
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Add Button */}
        <button
          onClick={() => {
            if (activeTab === 'patients') {
              setModalType('patient');
            } else if (activeTab === 'interventions') {
              setModalType('intervention');
            } else if (activeTab === 'appointments') {
              setModalType('appointment');
            } else if (activeTab === 'nurses') {
              setModalType('mission');
            }
            setShowAddModal(true);
          }}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#FAEAB1',
            color: '#34656D',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            zIndex: 1000
          }}
          title="Add New"
        >
          +
        </button>

        {/* Request Modification Modal */}
        {editingRequest && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1001
          }}>
            <div style={{
              backgroundColor: '#34656D',
              padding: '30px',
              borderRadius: '8px',
              width: '500px',
              maxWidth: '90%',
              color: '#FAEAB1'
            }}>
              <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>
                {language === 'fr' ? 'Modifier la Demande' : 'Modify Request'}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                  <strong>{language === 'fr' ? 'Patient:' : 'Patient:'}</strong> {getPatientName(editingRequest.patientId)}
                </div>
                <div>
                  <strong>{language === 'fr' ? 'Type:' : 'Type:'}</strong> {editingRequest.interventionType}
                </div>
                <input
                  type="date"
                  value={editingRequest.modifiedDate || editingRequest.preferredDate}
                  onChange={(e) => setEditingRequest({ ...editingRequest, modifiedDate: e.target.value })}
                  style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                />
                <input
                  type="time"
                  value={editingRequest.modifiedTime || editingRequest.preferredTime}
                  onChange={(e) => setEditingRequest({ ...editingRequest, modifiedTime: e.target.value })}
                  style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                />
                <textarea
                  placeholder={language === 'fr' ? 'Notes administrateur' : 'Admin Notes'}
                  value={editingRequest.notes || ''}
                  onChange={(e) => setEditingRequest({ ...editingRequest, notes: e.target.value })}
                  style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px', minHeight: '80px' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
                <button
                  onClick={() => setEditingRequest(null)}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#334443',
                    color: '#FAEAB1',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={() => {
                    setInterventionRequests(interventionRequests.map(r =>
                      r.id === editingRequest.id ? { ...editingRequest, status: 'modified' } : r
                    ));
                    setEditingRequest(null);
                  }}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#FAEAB1',
                    color: '#34656D',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {language === 'fr' ? 'Modifier et Approuver' : 'Modify & Approve'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal */}
        {showAddModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1001
          }}>
            <div style={{
              backgroundColor: '#34656D',
              padding: '30px',
              borderRadius: '8px',
              width: '500px',
              maxWidth: '90%',
              color: '#FAEAB1'
            }}>
              <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>
                 {t('addNew')} {modalType === 'patient' ? t('addNewPatient') : modalType === 'intervention' ? t('addNewIntervention') : modalType === 'appointment' ? t('addNewAppointment') : t('addNewMission')}
               </h3>

              {modalType === 'mission' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <select
                    value={newAppointment.nurseId || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, nurseId: parseInt(e.target.value) })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  >
                    <option value="">{t('selectNurse')}</option>
                    {nurses.map(nurse => (
                      <option key={nurse.id} value={nurse.id}>{nurse.name} - {nurse.specialization}</option>
                    ))}
                  </select>
                  <select
                    value={newAppointment.patientId || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, patientId: parseInt(e.target.value) })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  >
                    <option value="">{t('selectPatient')}</option>
                    {patients.map(patient => (
                      <option key={patient.id} value={patient.id}>{patient.name} - {patient.condition}</option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={newAppointment.date || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="time"
                    value={newAppointment.time || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="text"
                    placeholder={t('missionType')}
                    value={newAppointment.type || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, type: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="number"
                    placeholder={t('duration')}
                    value={newAppointment.duration || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, duration: parseInt(e.target.value) || 30 })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="text"
                    placeholder={t('location')}
                    value={newAppointment.location || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, location: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <textarea
                    placeholder={t('notes')}
                    value={newAppointment.notes || ''}
                    onChange={(e) => setNewAppointment({ ...newAppointment, notes: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px', minHeight: '80px' }}
                  />
                </div>
              ) : modalType === 'patient' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <input
                    type="text"
                    placeholder="Name"
                    value={newPatient.name || ''}
                    onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="number"
                    placeholder="Age"
                    value={newPatient.age || ''}
                    onChange={(e) => setNewPatient({ ...newPatient, age: parseInt(e.target.value) || 0 })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="text"
                    placeholder="Condition"
                    value={newPatient.condition || ''}
                    onChange={(e) => setNewPatient({ ...newPatient, condition: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="text"
                    placeholder="Room"
                    value={newPatient.room || ''}
                    onChange={(e) => setNewPatient({ ...newPatient, room: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <select
                    value={newPatient.nurseId || 1}
                    onChange={(e) => setNewPatient({ ...newPatient, nurseId: parseInt(e.target.value) })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  >
                    {nurses.map(nurse => (
                      <option key={nurse.id} value={nurse.id}>{nurse.name}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <select
                    value={newIntervention.patientId || ''}
                    onChange={(e) => setNewIntervention({ ...newIntervention, patientId: parseInt(e.target.value) })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  >
                    <option value="">Select Patient</option>
                    {patients.map(patient => (
                      <option key={patient.id} value={patient.id}>{patient.name}</option>
                    ))}
                  </select>
                  <select
                    value={newIntervention.nurseId || ''}
                    onChange={(e) => setNewIntervention({ ...newIntervention, nurseId: parseInt(e.target.value) })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  >
                    <option value="">Select Nurse</option>
                    {nurses.map(nurse => (
                      <option key={nurse.id} value={nurse.id}>{nurse.name}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Type"
                    value={newIntervention.type || ''}
                    onChange={(e) => setNewIntervention({ ...newIntervention, type: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={newIntervention.description || ''}
                    onChange={(e) => setNewIntervention({ ...newIntervention, description: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <input
                    type="date"
                    value={newIntervention.date || ''}
                    onChange={(e) => setNewIntervention({ ...newIntervention, date: e.target.value })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  />
                  <select
                    value={newIntervention.status || 'pending'}
                    onChange={(e) => setNewIntervention({ ...newIntervention, status: e.target.value as Intervention['status'] })}
                    style={{ padding: '10px', backgroundColor: '#334443', color: '#FAEAB1', border: 'none', borderRadius: '4px' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewPatient({});
                    setNewIntervention({});
                  }}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#334443',
                    color: '#FAEAB1',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={() => {
                    if (modalType === 'patient') {
                      handleAddPatient();
                    } else if (modalType === 'intervention') {
                      handleAddIntervention();
                    } else if (modalType === 'appointment' || modalType === 'mission') {
                      handleAddAppointment();
                    }
                    setShowAddModal(false);
                    setNewPatient({});
                    setNewIntervention({});
                    setNewAppointment({});
                  }}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#FAEAB1',
                    color: '#34656D',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {t('add')}
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;