import React, { useState, useEffect } from 'react';
import {
  Company,
  InterventionRequest
} from './types';
import {
  mockCompanies
} from './mockData';

const PatientHome: React.FC = () => {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [selectedIntervention, setSelectedIntervention] = useState<string>('');
  const [requestForm, setRequestForm] = useState({
    patientName: '',
    phone: '',
    address: '',
    preferredDate: '',
    preferredTime: '',
    urgency: 'medium' as 'low' | 'medium' | 'high' | 'emergency',
    description: ''
  });
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [submittedRequests, setSubmittedRequests] = useState<InterventionRequest[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedGovernorate, setSelectedGovernorate] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'name'>('rating');
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home');
  const [showInterventionModal, setShowInterventionModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(1);
  const itemsPerPage = 10;

  // Auto-open intervention modal when company is selected
  useEffect(() => {
    if (selectedCompany && !showInterventionModal && !showRequestModal) {
      const timer = setTimeout(() => {
        setShowInterventionModal(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [selectedCompany, showInterventionModal, showRequestModal]);

  const companies = mockCompanies;

  // Filter, search and sort companies
  const filteredCompanies = companies
    .filter(company => {
      if (selectedGovernorate !== 'all' && company.governorate !== selectedGovernorate) return false;
      if (selectedCity !== 'all' && company.city !== selectedCity) return false;
      if (searchTerm && !company.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !company.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !company.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()))) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return a.name.localeCompare(b.name);
    });

  // Pagination
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIndex = (currentPageIndex - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCompanies = filteredCompanies.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPageIndex(1);
  }, [selectedGovernorate, selectedCity, searchTerm, sortBy]);

  // Get unique governorates and cities
  const governorates = Array.from(new Set(companies.map(c => c.governorate)));
  const cities = Array.from(new Set(companies.map(c => c.city)));

  const handleSubmitRequest = () => {
    if (!selectedCompany || !selectedIntervention || !requestForm.patientName) return;

    const newRequest: InterventionRequest = {
      id: Date.now(),
      patientId: 1, // Would be actual patient ID in real app
      companyId: selectedCompany.id,
      interventionType: selectedIntervention,
      description: requestForm.description,
      preferredDate: requestForm.preferredDate,
      preferredTime: requestForm.preferredTime,
      urgency: requestForm.urgency,
      status: 'pending',
      requestedAt: new Date().toISOString()
    };

    setSubmittedRequests([...submittedRequests, newRequest]);
    setShowRequestForm(false);
    setRequestForm({
      patientName: '',
      phone: '',
      address: '',
      preferredDate: '',
      preferredTime: '',
      urgency: 'medium',
      description: ''
    });
  };

  return (
    <div style={{ backgroundColor: '#FAF8F1', minHeight: '100vh', color: '#34656D' }}>
      {/* Fixed Navbar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: '#34656D',
        padding: '15px 30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: '#34656D',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '25px',
            border: '2px solid #FAEAB1'
          }}>
            👩‍⚕️
          </div>
          <span style={{
            color: '#FAEAB1',
            fontSize: '24px',
            fontWeight: 'bold'
          }}>
            Infirmerie
          </span>
        </div>

        {/* Navigation Menu */}
        <ul style={{
          display: 'flex',
          listStyle: 'none',
          margin: 0,
          padding: 0,
          gap: '30px'
        }}>
          <li>
            <button
              onClick={() => setCurrentPage('home')}
              style={{
                color: currentPage === 'home' ? '#34656D' : '#FAEAB1',
                backgroundColor: currentPage === 'home' ? '#FAEAB1' : 'transparent',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '500',
                padding: '8px 16px',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
            >
              Accueil
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentPage('about')}
              style={{
                color: currentPage === 'about' ? '#34656D' : '#FAEAB1',
                backgroundColor: currentPage === 'about' ? '#FAEAB1' : 'transparent',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '500',
                padding: '8px 16px',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
            >
              À Propos
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentPage('contact')}
              style={{
                color: currentPage === 'contact' ? '#34656D' : '#FAEAB1',
                backgroundColor: currentPage === 'contact' ? '#FAEAB1' : 'transparent',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '500',
                padding: '8px 16px',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>

      {/* Main Content with top padding for fixed navbar */}
      <div style={{ paddingTop: '80px' }}>
        {currentPage === 'home' && (
          <div style={{ display: 'flex', minHeight: 'calc(100vh - 120px)' }}>
        {/* Sidebar Filters */}
        <div style={{
          width: '300px',
          backgroundColor: 'white',
          padding: '20px',
          boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
          borderRadius: '0 8px 8px 0'
        }}>
          <h2 style={{ color: '#34656D', marginBottom: '20px', fontSize: '18px' }}>
            🔍 Rechercher des Sociétés de Soins
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#34656D', fontSize: '14px' }}>
                Gouvernorat:
              </label>
              <select
                value={selectedGovernorate}
                onChange={(e) => setSelectedGovernorate(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #FAEAB1',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: '#FAF8F1'
                }}
              >
                <option value="all">Tous les gouvernorats</option>
                {governorates.map(gov => (
                  <option key={gov} value={gov}>{gov}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#34656D', fontSize: '14px' }}>
                Ville:
              </label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #FAEAB1',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: '#FAF8F1'
                }}
              >
                <option value="all">Toutes les villes</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#34656D', fontSize: '14px' }}>
                Trier par:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'rating' | 'name')}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #FAEAB1',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: '#FAF8F1'
                }}
              >
                <option value="rating">Évaluation</option>
                <option value="name">Nom</option>
              </select>
            </div>

          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: '20px' }}>
          {showRequestForm ? (
            /* Request Form */
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '30px',
              maxWidth: '600px',
              margin: '0 auto',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ color: '#34656D', marginBottom: '20px', textAlign: 'center' }}>
                📝 Nouvelle Demande d'Intervention
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    value={requestForm.patientName}
                    onChange={(e) => setRequestForm({ ...requestForm, patientName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px'
                    }}
                    placeholder="Votre nom complet"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    value={requestForm.phone}
                    onChange={(e) => setRequestForm({ ...requestForm, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px'
                    }}
                    placeholder="+216 XX XXX XXX"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Adresse complète *
                  </label>
                  <textarea
                    value={requestForm.address}
                    onChange={(e) => setRequestForm({ ...requestForm, address: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px',
                      minHeight: '80px'
                    }}
                    placeholder="Votre adresse complète"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                      Date souhaitée *
                    </label>
                    <input
                      type="date"
                      value={requestForm.preferredDate}
                      onChange={(e) => setRequestForm({ ...requestForm, preferredDate: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid #FAEAB1',
                        borderRadius: '4px',
                        fontSize: '16px'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                      Heure souhaitée *
                    </label>
                    <input
                      type="time"
                      value={requestForm.preferredTime}
                      onChange={(e) => setRequestForm({ ...requestForm, preferredTime: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid #FAEAB1',
                        borderRadius: '4px',
                        fontSize: '16px'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Niveau d'urgence
                  </label>
                  <select
                    value={requestForm.urgency}
                    onChange={(e) => setRequestForm({ ...requestForm, urgency: e.target.value as any })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px'
                    }}
                  >
                    <option value="low">Faible</option>
                    <option value="medium">Moyen</option>
                    <option value="high">Élevé</option>
                    <option value="emergency">Urgence</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Description détaillée
                  </label>
                  <textarea
                    value={requestForm.description}
                    onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px',
                      minHeight: '100px'
                    }}
                    placeholder="Décrivez votre besoin médical et toute information importante..."
                  />
                </div>

                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                  <button
                    onClick={() => setShowRequestForm(false)}
                    style={{
                      flex: 1,
                      padding: '12px',
                      backgroundColor: '#f5f5f5',
                      color: '#34656D',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSubmitRequest}
                    disabled={!requestForm.patientName || !requestForm.phone || !requestForm.address || !requestForm.preferredDate || !requestForm.preferredTime}
                    style={{
                      flex: 1,
                      padding: '12px',
                      backgroundColor: requestForm.patientName && requestForm.phone && requestForm.address && requestForm.preferredDate && requestForm.preferredTime ? '#34656D' : '#ccc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: requestForm.patientName && requestForm.phone && requestForm.address && requestForm.preferredDate && requestForm.preferredTime ? 'pointer' : 'not-allowed',
                      fontSize: '16px'
                    }}
                  >
                    Soumettre la Demande
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>

              {/* Search Bar */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  padding: '10px 15px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  maxWidth: '500px'
                }}>
                  <span style={{ fontSize: '18px', marginRight: '10px', color: '#34656D' }}>🔍</span>
                  <input
                    type="text"
                    placeholder="Rechercher des sociétés, services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      flex: 1,
                      border: 'none',
                      outline: 'none',
                      fontSize: '16px',
                      backgroundColor: 'transparent',
                      color: '#34656D'
                    }}
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#34656D',
                        cursor: 'pointer',
                        fontSize: '18px',
                        padding: '0',
                        marginLeft: '10px'
                      }}
                      title="Effacer la recherche"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Company Selection */}
              <div style={{ marginBottom: '30px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px',
                  flexWrap: 'wrap',
                  gap: '15px'
                }}>
                  {/* View Toggle at Left */}
                  <div style={{ display: 'flex', gap: '10px', backgroundColor: 'white', padding: '10px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <button
                      onClick={() => setViewMode('list')}
                      style={{
                        padding: '12px 20px',
                        backgroundColor: viewMode === 'list' ? '#34656D' : '#f5f5f5',
                        color: viewMode === 'list' ? '#FAEAB1' : '#34656D',
                        border: '1px solid #FAEAB1',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      📋 Liste
                    </button>
                    <button
                      onClick={() => setViewMode('map')}
                      style={{
                        padding: '12px 20px',
                        backgroundColor: viewMode === 'map' ? '#34656D' : '#f5f5f5',
                        color: viewMode === 'map' ? '#FAEAB1' : '#34656D',
                        border: '1px solid #FAEAB1',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      🗺️ Carte
                    </button>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#34656D'
                  }}>
                  </div>
                </div>

                {viewMode === 'list' ? (
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '25px',
                    maxWidth: '1400px',
                    margin: '0 auto'
                  }}>
                    {currentCompanies.map(company => (
                      <div
                        key={company.id}
                        onClick={() => setSelectedCompany(company)}
                        style={{
                          backgroundColor: selectedCompany?.id === company.id ? '#FAEAB1' : 'white',
                          border: `2px solid ${selectedCompany?.id === company.id ? '#34656D' : '#FAEAB1'}`,
                          borderRadius: '12px',
                          padding: '25px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          boxShadow: selectedCompany?.id === company.id ? '0 6px 12px rgba(0,0,0,0.2)' : '0 2px 4px rgba(0,0,0,0.1)',
                          minHeight: '200px',
                          display: 'flex',
                          flexDirection: 'column'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                          {company.logo && (
                            <img
                              src={company.logo}
                              alt={`${company.name} logo`}
                              style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '8px',
                                marginRight: '15px',
                                objectFit: 'cover',
                                border: '2px solid #FAEAB1'
                              }}
                            />
                          )}
                          {!company.logo && <span style={{ fontSize: '24px', marginRight: '10px' }}>🏥</span>}
                          <div>
                            <h3 style={{
                              margin: '0 0 5px 0',
                              color: selectedCompany?.id === company.id ? '#34656D' : '#34656D'
                            }}>
                              {company.name}
                            </h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: '#f57c00', marginRight: '5px' }}>
                                  {'⭐'.repeat(Math.floor(company.rating))}
                                </span>
                                <span style={{ fontSize: '14px', color: '#666' }}>
                                  ({company.rating})
                                </span>
                              </div>
                              <span style={{ fontSize: '14px', color: '#666' }}>
                                📍 {company.governorate}, {company.city}
                              </span>
                            </div>
                          </div>
                        </div>
                        <p style={{
                          margin: '0 0 15px 0',
                          color: selectedCompany?.id === company.id ? '#34656D' : '#666',
                          fontSize: '14px'
                        }}>
                          {company.description}
                        </p>
                        <div style={{ marginBottom: '15px' }}>
                          <h4 style={{
                            margin: '0 0 10px 0',
                            color: selectedCompany?.id === company.id ? '#34656D' : '#34656D',
                            fontSize: '16px'
                          }}>
                            Services proposés:
                          </h4>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                            {company.services.map(service => (
                              <span
                                key={service}
                                style={{
                                  backgroundColor: selectedCompany?.id === company.id ? '#34656D' : '#e3f2fd',
                                  color: selectedCompany?.id === company.id ? '#FAEAB1' : '#1976d2',
                                  padding: '4px 8px',
                                  borderRadius: '12px',
                                  fontSize: '12px'
                                }}
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div style={{
                          fontSize: '14px',
                          color: selectedCompany?.id === company.id ? '#34656D' : '#666'
                        }}>
                          📞 {company.contactInfo.phone}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Map View */
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    padding: '20px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}>
                    <h3 style={{ color: '#34656D', marginBottom: '20px' }}>
                      🗺️ Carte des Sociétés de Soins
                    </h3>
                    <div style={{
                      height: '400px',
                      backgroundColor: '#f5f5f5',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      border: '2px solid #FAEAB1'
                    }}>
                      {/* Simulated Map */}
                      <div style={{
                        position: 'absolute',
                        top: '20px',
                        left: '20px',
                        right: '20px',
                        bottom: '20px',
                        backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        borderRadius: '4px',
                        opacity: 0.8
                      }} />

                      {/* Company markers on map */}
                      {filteredCompanies.map((company, index) => (
                        <div
                          key={company.id}
                          onClick={() => setSelectedCompany(company)}
                          style={{
                            position: 'absolute',
                            top: `${20 + (index * 15) % 60}%`,
                            left: `${20 + (index * 20) % 60}%`,
                            backgroundColor: selectedCompany?.id === company.id ? '#FAEAB1' : '#34656D',
                            color: selectedCompany?.id === company.id ? '#34656D' : '#FAEAB1',
                            borderRadius: '50%',
                            width: '40px',
                            height: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                            border: '2px solid white',
                            fontSize: '16px',
                            zIndex: 10
                          }}
                          title={`${company.name} - ${company.governorate}, ${company.city} (${company.rating}⭐)`}
                        >
                          🏥
                        </div>
                      ))}

                      <div style={{
                        position: 'absolute',
                        bottom: '10px',
                        left: '10px',
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        padding: '10px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: '#34656D'
                      }}>
                        Cliquez sur les marqueurs pour sélectionner une société
                      </div>
                    </div>

                    {/* Selected company info */}
                    {selectedCompany && (
                      <div style={{
                        marginTop: '20px',
                        padding: '15px',
                        backgroundColor: '#f9f9f9',
                        borderRadius: '8px',
                        border: '1px solid #FAEAB1'
                      }}>
                        <h4 style={{ color: '#34656D', margin: '0 0 10px 0' }}>
                          🏥 {selectedCompany.name}
                        </h4>
                        <p style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px' }}>
                          📍 {selectedCompany.governorate}, {selectedCompany.city} • ⭐ {selectedCompany.rating}
                        </p>
                        <p style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px' }}>
                          {selectedCompany.description}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                          {selectedCompany.services.map(service => (
                            <span
                              key={service}
                              style={{
                                backgroundColor: '#e3f2fd',
                                color: '#1976d2',
                                padding: '4px 8px',
                                borderRadius: '12px',
                                fontSize: '12px'
                              }}
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
    
                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '10px',
                        marginTop: '30px',
                        padding: '20px'
                      }}>
                        <button
                          onClick={() => setCurrentPageIndex(prev => Math.max(1, prev - 1))}
                          disabled={currentPageIndex === 1}
                          style={{
                            padding: '8px 12px',
                            backgroundColor: currentPageIndex === 1 ? '#ccc' : '#34656D',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: currentPageIndex === 1 ? 'not-allowed' : 'pointer',
                            fontSize: '14px'
                          }}
                        >
                          ‹ Précédent
                        </button>
    
                        <div style={{ display: 'flex', gap: '5px' }}>
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                              key={page}
                              onClick={() => setCurrentPageIndex(page)}
                              style={{
                                padding: '8px 12px',
                                backgroundColor: currentPageIndex === page ? '#34656D' : '#f5f5f5',
                                color: currentPageIndex === page ? '#FAEAB1' : '#34656D',
                                border: `1px solid ${currentPageIndex === page ? '#34656D' : '#FAEAB1'}`,
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: currentPageIndex === page ? 'bold' : 'normal'
                              }}
                            >
                              {page}
                            </button>
                          ))}
                        </div>
    
                        <button
                          onClick={() => setCurrentPageIndex(prev => Math.min(totalPages, prev + 1))}
                          disabled={currentPageIndex === totalPages}
                          style={{
                            padding: '8px 12px',
                            backgroundColor: currentPageIndex === totalPages ? '#ccc' : '#34656D',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: currentPageIndex === totalPages ? 'not-allowed' : 'pointer',
                            fontSize: '14px'
                          }}
                        >
                          Suivant ›
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>


              {/* Submitted Requests */}
              {submittedRequests.length > 0 && (
                <div style={{ marginTop: '30px' }}>
                  <h2 style={{ color: '#34656D', marginBottom: '20px' }}>
                    📋 Mes Demandes
                  </h2>
                  <div style={{ display: 'grid', gap: '15px' }}>
                    {submittedRequests.map(request => (
                      <div
                        key={request.id}
                        style={{
                          backgroundColor: 'white',
                          border: '1px solid #FAEAB1',
                          borderRadius: '8px',
                          padding: '20px',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h3 style={{ margin: '0 0 10px 0', color: '#34656D' }}>
                              {request.interventionType}
                            </h3>
                            <p style={{ margin: '0 0 10px 0', color: '#666' }}>
                              {companies.find(c => c.id === request.companyId)?.name}
                            </p>
                            <p style={{ margin: '0 0 10px 0', color: '#666' }}>
                              📅 {request.preferredDate} à {request.preferredTime}
                            </p>
                            <p style={{ margin: '0', color: '#666' }}>
                              {request.description}
                            </p>
                          </div>
                          <span style={{
                            padding: '4px 12px',
                            borderRadius: '12px',
                            backgroundColor: request.status === 'pending' ? '#ff9800' : request.status === 'approved' ? '#4caf50' : request.status === 'rejected' ? '#f44336' : '#757575',
                            color: 'white',
                            fontSize: '12px',
                            fontWeight: 'bold'
                          }}>
                            {request.status === 'pending' ? 'En Attente' : request.status === 'approved' ? 'Approuvé' : request.status === 'rejected' ? 'Rejeté' : 'Modifié'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
        </div>
        )}

        {currentPage === 'about' && (
          <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ color: '#34656D', textAlign: 'center', marginBottom: '40px', fontSize: '36px' }}>
              À Propos de Notre Service
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginBottom: '60px' }}>
              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <span style={{ fontSize: '48px' }}>🏥</span>
                </div>
                <h3 style={{ color: '#34656D', textAlign: 'center', marginBottom: '15px' }}>Notre Mission</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>
                  Fournir des soins de santé de qualité à domicile, en garantissant l'accès aux services médicaux
                  pour tous les patients, partout en Tunisie. Notre plateforme connecte les patients avec les
                  meilleures sociétés de soins infirmiers.
                </p>
              </div>

              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <span style={{ fontSize: '48px' }}>👩‍⚕️</span>
                </div>
                <h3 style={{ color: '#34656D', textAlign: 'center', marginBottom: '15px' }}>Nos Infirmiers</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>
                  Nos infirmiers qualifiés et expérimentés sont sélectionnés selon des critères stricts.
                  Ils offrent une large gamme de services médicaux à domicile, garantissant des soins
                  personnalisés et de qualité.
                </p>
              </div>

              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <span style={{ fontSize: '48px' }}>⭐</span>
                </div>
                <h3 style={{ color: '#34656D', textAlign: 'center', marginBottom: '15px' }}>Notre Engagement</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>
                  Nous nous engageons à maintenir les plus hauts standards de qualité et de sécurité.
                  Chaque intervention est soigneusement planifiée et supervisée pour assurer
                  votre satisfaction et votre bien-être.
                </p>
              </div>
            </div>

            <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
              <h2 style={{ color: '#34656D', textAlign: 'center', marginBottom: '30px' }}>Pourquoi Choisir Notre Service ?</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '36px', marginBottom: '15px' }}>⚡</div>
                  <h4 style={{ color: '#34656D', marginBottom: '10px' }}>Rapidité</h4>
                  <p style={{ color: '#666' }}>Intervention rapide selon vos besoins urgents</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '36px', marginBottom: '15px' }}>💼</div>
                  <h4 style={{ color: '#34656D', marginBottom: '10px' }}>Professionnalisme</h4>
                  <p style={{ color: '#666' }}>Équipe médicale hautement qualifiée</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '36px', marginBottom: '15px' }}>🏠</div>
                  <h4 style={{ color: '#34656D', marginBottom: '10px' }}>Confort</h4>
                  <p style={{ color: '#666' }}>Soins à domicile sans déplacement</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '36px', marginBottom: '15px' }}>📱</div>
                  <h4 style={{ color: '#34656D', marginBottom: '10px' }}>Accessibilité</h4>
                  <p style={{ color: '#666' }}>Réservation facile via notre plateforme</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'contact' && (
          <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ color: '#34656D', textAlign: 'center', marginBottom: '40px', fontSize: '36px' }}>
              Contactez-Nous
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#34656D', marginBottom: '20px' }}>📞 Informations de Contact</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px' }}>📞</span>
                    <div>
                      <strong>Téléphone:</strong><br />
                      +216 71 123 456
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px' }}>✉️</span>
                    <div>
                      <strong>Email:</strong><br />
                      contact@infirmerie.tn
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px' }}>📍</span>
                    <div>
                      <strong>Adresse:</strong><br />
                      Tunis, Tunisie
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px' }}>🕒</span>
                    <div>
                      <strong>Horaires:</strong><br />
                      24h/24 - 7j/7
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#34656D', marginBottom: '20px' }}>💬 Envoyez-nous un Message</h3>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <input
                    type="text"
                    placeholder="Votre nom"
                    style={{
                      padding: '12px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1'
                    }}
                  />
                  <input
                    type="email"
                    placeholder="Votre email"
                    style={{
                      padding: '12px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1'
                    }}
                  />
                  <textarea
                    placeholder="Votre message"
                    rows={5}
                    style={{
                      padding: '12px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '6px',
                      fontSize: '16px',
                      backgroundColor: '#FAF8F1',
                      resize: 'vertical'
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '12px',
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = '#FAEAB1';
                      (e.target as HTMLElement).style.color = '#34656D';
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = '#34656D';
                      (e.target as HTMLElement).style.color = '#FAEAB1';
                    }}
                  >
                    Envoyer le Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Intervention Selection Modal */}
        {showInterventionModal && (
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
                zIndex: 1000
              }}
              onClick={() => setShowInterventionModal(false)}
            />
            {/* Modal */}
            <div style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '30px',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '80vh',
              overflowY: 'auto',
              zIndex: 1001,
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0 }}>
                  💉 Choisissez le Type d'Intervention
                </h2>
                <button
                  onClick={() => setShowInterventionModal(false)}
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

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '15px',
                marginBottom: '30px'
              }}>
                {[
                  'Contrôle Tension Artérielle',
                  'Injection Médicamenteuse',
                  'Changement de Pansement',
                  'Rééducation Physique',
                  'Prise de Sang',
                  'Vaccination',
                  'Surveillance Vital Signs',
                  'Administration Médicaments'
                ].map(intervention => (
                  <div
                    key={intervention}
                    onClick={() => {
                      setSelectedIntervention(intervention);
                      setShowInterventionModal(false);
                      setShowRequestModal(true);
                    }}
                    style={{
                      backgroundColor: selectedIntervention === intervention ? '#FAEAB1' : '#f9f9f9',
                      border: `2px solid ${selectedIntervention === intervention ? '#34656D' : '#FAEAB1'}`,
                      borderRadius: '8px',
                      padding: '15px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      textAlign: 'center'
                    }}
                  >
                    <span style={{ fontSize: '24px', marginBottom: '10px', display: 'block' }}>
                      {intervention === 'Contrôle Tension Artérielle' ? '🩺' :
                        intervention === 'Injection Médicamenteuse' ? '💉' :
                        intervention === 'Changement de Pansement' ? '🩹' :
                        intervention === 'Rééducation Physique' ? '🦵' :
                        intervention === 'Prise de Sang' ? '🩸' :
                        intervention === 'Vaccination' ? '💉' :
                        intervention === 'Surveillance Vital Signs' ? '📊' :
                        '💊'}
                    </span>
                    <span style={{
                      color: selectedIntervention === intervention ? '#34656D' : '#34656D',
                      fontWeight: selectedIntervention === intervention ? 'bold' : 'normal',
                      fontSize: '14px'
                    }}>
                      {intervention}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Request Form Modal */}
        {showRequestModal && (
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
                zIndex: 1000
              }}
              onClick={() => setShowRequestModal(false)}
            />
            {/* Modal */}
            <div style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '30px',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '80vh',
              overflowY: 'auto',
              zIndex: 1001,
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0 }}>
                  📝 Nouvelle Demande d'Intervention
                </h2>
                <button
                  onClick={() => setShowRequestModal(false)}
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    value={requestForm.patientName}
                    onChange={(e) => setRequestForm({ ...requestForm, patientName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px'
                    }}
                    placeholder="Votre nom complet"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    value={requestForm.phone}
                    onChange={(e) => setRequestForm({ ...requestForm, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px'
                    }}
                    placeholder="+216 XX XXX XXX"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Adresse complète *
                  </label>
                  <textarea
                    value={requestForm.address}
                    onChange={(e) => setRequestForm({ ...requestForm, address: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px',
                      minHeight: '80px'
                    }}
                    placeholder="Votre adresse complète"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                      Date souhaitée *
                    </label>
                    <input
                      type="date"
                      value={requestForm.preferredDate}
                      onChange={(e) => setRequestForm({ ...requestForm, preferredDate: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid #FAEAB1',
                        borderRadius: '4px',
                        fontSize: '16px'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                      Heure souhaitée *
                    </label>
                    <input
                      type="time"
                      value={requestForm.preferredTime}
                      onChange={(e) => setRequestForm({ ...requestForm, preferredTime: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid #FAEAB1',
                        borderRadius: '4px',
                        fontSize: '16px'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Niveau d'urgence
                  </label>
                  <select
                    value={requestForm.urgency}
                    onChange={(e) => setRequestForm({ ...requestForm, urgency: e.target.value as any })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px'
                    }}
                  >
                    <option value="low">Faible</option>
                    <option value="medium">Moyen</option>
                    <option value="high">Élevé</option>
                    <option value="emergency">Urgence</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34656D' }}>
                    Description détaillée
                  </label>
                  <textarea
                    value={requestForm.description}
                    onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      fontSize: '16px',
                      minHeight: '100px'
                    }}
                    placeholder="Décrivez votre besoin médical et toute information importante..."
                  />
                </div>

                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                  <button
                    onClick={() => setShowRequestModal(false)}
                    style={{
                      flex: 1,
                      padding: '12px',
                      backgroundColor: '#f5f5f5',
                      color: '#34656D',
                      border: '1px solid #FAEAB1',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    Annuler
                  </button>
                  <button
                    onClick={() => {
                      handleSubmitRequest();
                      setShowRequestModal(false);
                    }}
                    disabled={!requestForm.patientName || !requestForm.phone || !requestForm.address || !requestForm.preferredDate || !requestForm.preferredTime}
                    style={{
                      flex: 1,
                      padding: '12px',
                      backgroundColor: requestForm.patientName && requestForm.phone && requestForm.address && requestForm.preferredDate && requestForm.preferredTime ? '#34656D' : '#ccc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: requestForm.patientName && requestForm.phone && requestForm.address && requestForm.preferredDate && requestForm.preferredTime ? 'pointer' : 'not-allowed',
                      fontSize: '16px'
                    }}
                  >
                    Soumettre la Demande
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#34656D',
        color: '#FAEAB1',
        padding: '40px 20px 20px 20px',
        marginTop: 'auto',
        borderTop: '3px solid #FAEAB1'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px'
        }}>
          {/* Company Info */}
          <div>
            <h3 style={{
              color: '#FAEAB1',
              marginBottom: '15px',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span style={{ fontSize: '24px' }}>🏥</span>
              Infirmerie à Domicile
            </h3>
            <p style={{
              color: '#FAEAB1',
              lineHeight: '1.6',
              marginBottom: '15px',
              opacity: 0.9
            }}>
              Plateforme de soins infirmiers à domicile en Tunisie.
              Connectant patients et professionnels de santé pour des soins de qualité.
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>📘</span>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>📷</span>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>🐦</span>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>💼</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              color: '#FAEAB1',
              marginBottom: '15px',
              fontSize: '18px'
            }}>
              Liens Rapides
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{ marginBottom: '8px' }}>
                <a
                  href="#home"
                  style={{
                    color: '#FAEAB1',
                    textDecoration: 'none',
                    opacity: 0.8,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.opacity = '1'}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.opacity = '0.8'}
                >
                  Accueil
                </a>
              </li>
              <li style={{ marginBottom: '8px' }}>
                <a
                  href="#about"
                  style={{
                    color: '#FAEAB1',
                    textDecoration: 'none',
                    opacity: 0.8,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.opacity = '1'}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.opacity = '0.8'}
                >
                  À Propos
                </a>
              </li>
              <li style={{ marginBottom: '8px' }}>
                <a
                  href="#contact"
                  style={{
                    color: '#FAEAB1',
                    textDecoration: 'none',
                    opacity: 0.8,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.opacity = '1'}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.opacity = '0.8'}
                >
                  Contact
                </a>
              </li>
              <li style={{ marginBottom: '8px' }}>
                <a
                  href="#privacy"
                  style={{
                    color: '#FAEAB1',
                    textDecoration: 'none',
                    opacity: 0.8,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.opacity = '1'}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.opacity = '0.8'}
                >
                  Politique de Confidentialité
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              color: '#FAEAB1',
              marginBottom: '15px',
              fontSize: '18px'
            }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>📞</span>
                <span style={{ opacity: 0.9 }}>+216 71 123 456</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>✉️</span>
                <span style={{ opacity: 0.9 }}>contact@infirmerie.tn</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>📍</span>
                <span style={{ opacity: 0.9 }}>Tunis, Tunisie</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>🕒</span>
                <span style={{ opacity: 0.9 }}>24h/24 - 7j/7</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              color: '#FAEAB1',
              marginBottom: '15px',
              fontSize: '18px'
            }}>
              Services
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <li style={{ opacity: 0.9 }}>💉 Injections Médicamenteuses</li>
              <li style={{ opacity: 0.9 }}>🩺 Contrôle Tension Artérielle</li>
              <li style={{ opacity: 0.9 }}>🩹 Changement de Pansement</li>
              <li style={{ opacity: 0.9 }}>🦵 Rééducation Physique</li>
              <li style={{ opacity: 0.9 }}>🩸 Prise de Sang</li>
              <li style={{ opacity: 0.9 }}>💊 Administration Médicaments</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div style={{
          borderTop: '1px solid rgba(250, 234, 177, 0.3)',
          marginTop: '30px',
          paddingTop: '20px',
          textAlign: 'center',
          opacity: 0.8
        }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            © {new Date().getFullYear()} Infirmerie à Domicile. Tous droits réservés.
            <br />
            Développé par <strong>Amir Maalaoui</strong>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PatientHome;