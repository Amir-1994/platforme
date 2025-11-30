import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Company
} from './types';
import {
  mockCompanies,
  mockNurses
} from './mockData';

const PatientHome: React.FC = () => {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedGovernorate, setSelectedGovernorate] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedNurseSpecialization, setSelectedNurseSpecialization] = useState<string>('all');
  const [selectedInfirmary, setSelectedInfirmary] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'name'>('rating');
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home');
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false);
  const [showMapPopup, setShowMapPopup]   = useState(false);
  const [showAgendaPopup, setShowAgendaPopup] = useState(false);
  const [showAutoReservationPopup, setShowAutoReservationPopup] = useState(false);
  const [patientPhone, setPatientPhone] = useState('');
  const [nextAvailableSlot, setNextAvailableSlot] = useState<{date: string, time: string} | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [showBestNurseResult, setShowBestNurseResult] = useState(false);
  const [showNurseDetails, setShowNurseDetails] = useState(false);
  const [showTopNurses, setShowTopNurses] = useState(false);
  const [selectedNurseForDetails, setSelectedNurseForDetails] = useState<any>(null);
  const [bestNurseResult, setBestNurseResult] = useState<{
    company: Company;
    distance: number;
    nextAvailableTime: { date: string; time: string };
    score: number;
  } | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(1);
  const itemsPerPage = 10;
  const navigate = useNavigate();


  const companies = mockCompanies;

  // Filter, search and sort companies
  const filteredCompanies = companies
    .filter(company => {
      if (selectedGovernorate !== 'all' && company.governorate !== selectedGovernorate) return false;
      if (selectedCity !== 'all' && company.city !== selectedCity) return false;
      if (selectedInfirmary !== 'all' && company.name !== selectedInfirmary) return false;
      if (selectedNurseSpecialization !== 'all') {
        // Check if this company has nurses with the selected specialization
        const hasMatchingNurse = mockNurses.some(nurse =>
          nurse.specialization === selectedNurseSpecialization &&
          // For demo purposes, we'll assume nurses are associated with companies in the same governorate
          companies.find(c => c.governorate === company.governorate)
        );
        if (!hasMatchingNurse) return false;
      }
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
  }, [selectedGovernorate, selectedCity, selectedInfirmary, selectedNurseSpecialization, searchTerm, sortBy]);

  // Get unique governorates and cities
  const governorates = Array.from(new Set(companies.map(c => c.governorate)));
  const cities = Array.from(new Set(companies.map(c => c.city)));

  // Get unique nurse specializations and infirmary names
  const nurseSpecializations = Array.from(new Set(mockNurses.map(n => n.specialization)));
  const infirmaryNames = Array.from(new Set(companies.map(c => c.name)));

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Get user's current location
  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to Tunis coordinates if geolocation fails
          setUserLocation({ lat: 36.8065, lng: 10.1815 });
        }
      );
    } else {
      // Default to Tunis coordinates if geolocation is not supported
      setUserLocation({ lat: 36.8065, lng: 10.1815 });
    }
  };

  // Handle map popup opening
  const handleShowMap = () => {
    getUserLocation();
    setShowConfirmationPopup(false); // Close confirmation popup
    setShowMapPopup(true);
  };

  // Find best nurse based on distance, rating, and availability
  const findBestNurse = () => {
    getUserLocation(); // Get current location

    let bestScore = -1;
    let bestResult = null;

    companies.forEach(company => {
      if (!company.coordinates) return;

      // Calculate distance
      const distance = userLocation
        ? calculateDistance(
            userLocation.lat,
            userLocation.lng,
            company.coordinates.lat,
            company.coordinates.lng
          )
        : 10; // Default distance if location not available

      // Rating score (0-5 scale)
      const ratingScore = company.rating;

      // Availability score (simulate next available time)
      const now = new Date();
      const availableTimes = [
        { hours: 9, minutes: 0 },
        { hours: 11, minutes: 0 },
        { hours: 14, minutes: 0 },
        { hours: 16, minutes: 0 },
        { hours: 18, minutes: 0 }
      ];

      let nextAvailableTime = { date: '', time: '' };
      let availabilityScore = 24; // Hours until next available

      // Check today
      for (const time of availableTimes) {
        const todayTime = new Date(now);
        todayTime.setHours(time.hours, time.minutes, 0, 0);

        if (todayTime > now) {
          nextAvailableTime = {
            date: now.toLocaleDateString('fr-FR'),
            time: `${time.hours.toString().padStart(2, '0')}:${time.minutes.toString().padStart(2, '0')}`
          };
          availabilityScore = (todayTime.getTime() - now.getTime()) / (1000 * 60 * 60); // Hours
          break;
        }
      }

      // If no time today, check tomorrow
      if (!nextAvailableTime.date) {
        const tomorrow = new Date(now);
        tomorrow.setDate(now.getDate() + 1);
        nextAvailableTime = {
          date: tomorrow.toLocaleDateString('fr-FR'),
          time: '09:00'
        };
        availabilityScore = 24 + (9 - now.getHours()); // Tomorrow at 9 AM
      }

      // Calculate composite score
      // Formula: (rating * 0.4) + ((10 - distance) * 0.3) + ((24 - availabilityScore) * 0.3)
      // Higher score is better
      const score = (ratingScore * 0.4) + ((10 - Math.min(distance, 10)) * 0.3) + ((24 - availabilityScore) * 0.3);

      if (score > bestScore) {
        bestScore = score;
        bestResult = {
          company,
          distance,
          nextAvailableTime,
          score
        };
      }
    });

    setBestNurseResult(bestResult);
    setShowBestNurseResult(true);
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

        {/* Login Button */}
        <button
          onClick={() => navigate('/login')}
          style={{
            backgroundColor: '#FAEAB1',
            color: '#34656D',
            border: '2px solid #34656D',
            borderRadius: '6px',
            padding: '8px 16px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.backgroundColor = '#34656D';
            (e.target as HTMLElement).style.color = '#FAEAB1';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.backgroundColor = '#FAEAB1';
            (e.target as HTMLElement).style.color = '#34656D';
          }}
        >
          🔐 Connexion
        </button>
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
                Spécialisation Infirmiers:
              </label>
              <select
                value={selectedNurseSpecialization}
                onChange={(e) => setSelectedNurseSpecialization(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #FAEAB1',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: '#FAF8F1'
                }}
              >
                <option value="all">Toutes les spécialisations</option>
                {nurseSpecializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#34656D', fontSize: '14px' }}>
                Infirmerie:
              </label>
              <select
                value={selectedInfirmary}
                onChange={(e) => setSelectedInfirmary(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #FAEAB1',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: '#FAF8F1'
                }}
              >
                <option value="all">Toutes les infirmeries</option>
                {infirmaryNames.map(name => (
                  <option key={name} value={name}>{name}</option>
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
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <button
                        onClick={() => setShowTopNurses(true)}
                        style={{
                          backgroundColor: '#FFD700',
                          color: '#34656D',
                          border: '2px solid #FFA000',
                          borderRadius: '8px',
                          padding: '12px 20px',
                          fontSize: '16px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          boxShadow: '0 4px 8px rgba(255, 215, 0, 0.3)',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          (e.target as HTMLElement).style.backgroundColor = '#FFA000';
                          (e.target as HTMLElement).style.boxShadow = '0 6px 12px rgba(255, 215, 0, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          (e.target as HTMLElement).style.backgroundColor = '#FFD700';
                          (e.target as HTMLElement).style.boxShadow = '0 4px 8px rgba(255, 215, 0, 0.3)';
                        }}
                      >
                        ⭐⭐⭐⭐⭐ 5 Stars
                      </button>

                      <button
                        onClick={findBestNurse}
                        style={{
                          backgroundColor: '#9c27b0',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '12px 20px',
                          fontSize: '16px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          boxShadow: '0 4px 8px rgba(156, 39, 176, 0.3)',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          (e.target as HTMLElement).style.backgroundColor = '#7b1fa2';
                          (e.target as HTMLElement).style.boxShadow = '0 6px 12px rgba(156, 39, 176, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          (e.target as HTMLElement).style.backgroundColor = '#9c27b0';
                          (e.target as HTMLElement).style.boxShadow = '0 4px 8px rgba(156, 39, 176, 0.3)';
                        }}
                      >
                        🔍 Chercher infirmier
                      </button>
                    </div>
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
                        onClick={() => {
                          setSelectedCompany(company);
                          setShowConfirmationPopup(true);
                        }}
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
                  /* Map View with OpenStreetMap */
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    padding: '20px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}>
                    <h3 style={{ color: '#34656D', marginBottom: '20px' }}>
                      🗺️ Carte des Sociétés de Soins
                    </h3>

                    {/* OpenStreetMap Container */}
                    <div style={{
                      height: '500px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: '2px solid #FAEAB1',
                      marginBottom: '20px',
                      position: 'relative'
                    }}>
                      {/* Calculate map bounds to fit all companies and nurses */}
                      {(() => {
                        const validCompanies = filteredCompanies.filter(c => c.coordinates);
                        const validNurses = mockNurses.filter(n => n.currentLocation);

                        if (validCompanies.length === 0 && validNurses.length === 0) {
                          return (
                            <div style={{
                              width: '100%',
                              height: '100%',
                              backgroundColor: '#f5f5f5',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#666',
                              fontSize: '18px'
                            }}>
                              Aucune localisation disponible
                            </div>
                          );
                        }

                        // Combine all coordinates
                        const allCoords = [
                          ...validCompanies.map(c => c.coordinates!),
                          ...validNurses.map(n => n.currentLocation!)
                        ];

                        const lats = allCoords.map(coord => coord.lat);
                        const lngs = allCoords.map(coord => coord.lng);
                        const minLat = Math.min(...lats);
                        const maxLat = Math.max(...lats);
                        const minLng = Math.min(...lngs);
                        const maxLng = Math.max(...lngs);

                        // Add padding
                        const latPadding = (maxLat - minLat) * 0.1 || 0.01;
                        const lngPadding = (maxLng - minLng) * 0.1 || 0.01;

                        // Create markers for companies (🏥) and nurses (👩‍⚕️)
                        const companyMarkers = validCompanies.map(c =>
                          `${c.coordinates!.lat},${c.coordinates!.lng}`
                        ).join('&marker=');

                        const nurseMarkers = validNurses.map(n =>
                          `${n.currentLocation!.lat},${n.currentLocation!.lng}`
                        ).join('&marker=');

                        const allMarkers = companyMarkers +
                          (companyMarkers && nurseMarkers ? '&marker=' : '') +
                          nurseMarkers;

                        return (
                          <iframe
                            src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                              minLng - lngPadding
                            },${
                              minLat - latPadding
                            },${
                              maxLng + lngPadding
                            },${
                              maxLat + latPadding
                            }&layer=mapnik${
                              allMarkers ? `&marker=${allMarkers}` : ''
                            }`}
                            style={{
                              width: '100%',
                              height: '100%',
                              border: 'none',
                              borderRadius: '4px'
                            }}
                            title="OpenStreetMap - Infirmiers et Infirmeries"
                          />
                        );
                      })()}

                      {/* Custom Overlay for Info */}
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        backgroundColor: 'rgba(255,255,255,0.95)',
                        padding: '12px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#34656D',
                        zIndex: 1000,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        border: '1px solid #FAEAB1',
                        maxWidth: '220px'
                      }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '14px' }}>
                          📍 {filteredCompanies.filter(c => c.coordinates).length} infirmerie(s)
                        </div>
                        <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '14px' }}>
                          👩‍⚕️ {mockNurses.filter(n => n.currentLocation).length} infirmier(s)
                        </div>
                        <div style={{ marginBottom: '8px' }}>
                          Cliquez sur les marqueurs pour voir les détails
                        </div>
                        <div style={{ fontSize: '11px', color: '#666' }}>
                          🏥 = Infirmerie • 👩‍⚕️ = Infirmier individuel
                        </div>
                      </div>
                    </div>

                    {/* Combined List for Map View */}
                    <div style={{
                      maxHeight: '400px',
                      overflowY: 'auto',
                      border: '1px solid #FAEAB1',
                      borderRadius: '8px',
                      padding: '15px'
                    }}>
                      <h4 style={{ color: '#34656D', margin: '0 0 15px 0' }}>
                        🏥 Infirmeries et 👩‍⚕️ Infirmiers sur la carte
                      </h4>

                      {/* Companies Section */}
                      {filteredCompanies.filter(c => c.coordinates).length > 0 && (
                        <div style={{ marginBottom: '20px' }}>
                          <h5 style={{ color: '#34656D', margin: '0 0 10px 0', fontSize: '14px' }}>
                            🏥 Infirmeries ({filteredCompanies.filter(c => c.coordinates).length})
                          </h5>
                          <div style={{ display: 'grid', gap: '8px' }}>
                            {filteredCompanies.filter(c => c.coordinates).map(company => (
                              <div
                                key={`company-${company.id}`}
                                onClick={() => {
                                  setSelectedCompany(company);
                                  setShowConfirmationPopup(true);
                                }}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  padding: '10px',
                                  backgroundColor: selectedCompany?.id === company.id ? '#FAEAB1' : 'white',
                                  border: `2px solid ${selectedCompany?.id === company.id ? '#34656D' : '#e0e0e0'}`,
                                  borderRadius: '6px',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease'
                                }}
                              >
                                {company.logo && (
                                  <img
                                    src={company.logo}
                                    alt={`${company.name} logo`}
                                    style={{
                                      width: '35px',
                                      height: '35px',
                                      borderRadius: '4px',
                                      marginRight: '10px',
                                      objectFit: 'cover',
                                      border: '1px solid #FAEAB1'
                                    }}
                                  />
                                )}
                                {!company.logo && (
                                  <div style={{
                                    width: '35px',
                                    height: '35px',
                                    borderRadius: '4px',
                                    backgroundColor: '#34656D',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '16px',
                                    marginRight: '10px',
                                    border: '1px solid #FAEAB1'
                                  }}>
                                    🏥
                                  </div>
                                )}
                                <div style={{ flex: 1 }}>
                                  <div style={{
                                    fontWeight: 'bold',
                                    color: selectedCompany?.id === company.id ? '#34656D' : '#34656D',
                                    marginBottom: '2px',
                                    fontSize: '14px'
                                  }}>
                                    {company.name}
                                  </div>
                                  <div style={{
                                    fontSize: '11px',
                                    color: selectedCompany?.id === company.id ? '#34656D' : '#666',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                  }}>
                                    <span>⭐ {company.rating}</span>
                                    <span>📍 {company.governorate}, {company.city}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Nurses Section */}
                      {mockNurses.filter(n => n.currentLocation).length > 0 && (
                        <div>
                          <h5 style={{ color: '#34656D', margin: '0 0 10px 0', fontSize: '14px' }}>
                            👩‍⚕️ Infirmiers individuels ({mockNurses.filter(n => n.currentLocation).length})
                          </h5>
                          <div style={{ display: 'grid', gap: '8px' }}>
                            {mockNurses.filter(n => n.currentLocation).map(nurse => (
                              <div
                                key={`nurse-${nurse.id}`}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  padding: '10px',
                                  backgroundColor: 'white',
                                  border: '2px solid #e0e0e0',
                                  borderRadius: '6px',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                  (e.target as HTMLElement).style.borderColor = '#9c27b0';
                                  (e.target as HTMLElement).style.backgroundColor = '#f3e5f5';
                                }}
                                onMouseLeave={(e) => {
                                  (e.target as HTMLElement).style.borderColor = '#e0e0e0';
                                  (e.target as HTMLElement).style.backgroundColor = 'white';
                                }}
                              >
                                <div style={{
                                  width: '35px',
                                  height: '35px',
                                  borderRadius: '50%',
                                  backgroundColor: '#9c27b0',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '16px',
                                  marginRight: '10px',
                                  border: '2px solid #FAEAB1'
                                }}>
                                  👩‍⚕️
                                </div>
                                <div style={{ flex: 1 }}>
                                  <div style={{
                                    fontWeight: 'bold',
                                    color: '#34656D',
                                    marginBottom: '2px',
                                    fontSize: '14px'
                                  }}>
                                    {nurse.name}
                                  </div>
                                  <div style={{
                                    fontSize: '11px',
                                    color: '#666',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                  }}>
                                    <span>🏥 {nurse.specialization}</span>
                                    <span>⭐ {nurse.rating || 'N/A'}</span>
                                    <span style={{
                                      color: nurse.status === 'available' ? '#4caf50' :
                                             nurse.status === 'busy' ? '#ff9800' : '#f44336',
                                      fontWeight: 'bold'
                                    }}>
                                      {nurse.status === 'available' ? 'Disponible' :
                                       nurse.status === 'busy' ? 'Occupé' : 'Hors service'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {filteredCompanies.filter(c => c.coordinates).length === 0 &&
                       mockNurses.filter(n => n.currentLocation).length === 0 && (
                        <div style={{
                          textAlign: 'center',
                          color: '#666',
                          padding: '20px',
                          fontSize: '14px'
                        }}>
                          Aucun infirmier ou infirmerie avec localisation disponible
                        </div>
                      )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '10px',
                        marginTop: '20px',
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

</>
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


      </div>

      {/* Confirmation Popup */}
      {showConfirmationPopup && selectedCompany && (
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
            onClick={() => setShowConfirmationPopup(false)}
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
            maxWidth: '400px',
            width: '90%',
            zIndex: 1001,
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            textAlign: 'center'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: '#34656D', margin: 0, flex: 1 }}>
                Confirmation de Contact
              </h2>
              <button
                onClick={() => setShowConfirmationPopup(false)}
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

            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                <p style={{ color: '#666', margin: 0 }}>
                  Voulez-vous contacter <strong>{selectedCompany.name}</strong> ?
                </p>
                <button
                  onClick={() => {
                    // Find a nurse from this company for details
                    const nurseFromCompany = mockNurses.find(n =>
                      companies.find(c => c.governorate === n.currentLocation?.lat.toString().substring(0, 2))
                    ) || mockNurses[0]; // Fallback to first nurse

                    setSelectedNurseForDetails(nurseFromCompany);
                    setShowNurseDetails(true);
                  }}
                  style={{
                    backgroundColor: '#9c27b0',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '35px',
                    height: '35px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(156, 39, 176, 0.3)'
                  }}
                  title="Plus d'informations sur les infirmiers"
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.backgroundColor = '#7b1fa2';
                    (e.target as HTMLElement).style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.backgroundColor = '#9c27b0';
                    (e.target as HTMLElement).style.transform = 'scale(1)';
                  }}
                >
                  ℹ️
                </button>
              </div>
              <div style={{
                backgroundColor: '#f9f9f9',
                padding: '15px',
                borderRadius: '8px',
                border: '1px solid #FAEAB1'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '20px' }}>📞</span>
                    <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#34656D' }}>
                      {selectedCompany.contactInfo.phone}
                    </span>
                  </div>
                  <button
                    onClick={handleShowMap}
                    style={{
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      border: 'none',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      transition: 'all 0.3s ease'
                    }}
                    title="Voir la localisation sur la carte"
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = '#FAEAB1';
                      (e.target as HTMLElement).style.color = '#34656D';
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = '#34656D';
                      (e.target as HTMLElement).style.color = '#FAEAB1';
                    }}
                  >
                    📍
                  </button>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={() => {
                  setShowConfirmationPopup(false);
                  setShowAutoReservationPopup(true);
                }}
                style={{
                  width: '100%',
                  padding: '14px',
                  backgroundColor: '#4caf50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                ⚡ Réservation automatique
              </button>

              <button
                onClick={() => {
                  setShowConfirmationPopup(false);
                  setShowAgendaPopup(true);
                }}
                style={{
                  width: '100%',
                  padding: '14px',
                  backgroundColor: '#FF9800',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                📅 Voir l'Agenda
              </button>

              <div style={{ display: 'flex', gap: '15px' }}>
                <button
                  onClick={() => setShowConfirmationPopup(false)}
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
                    // Here you could add logic to call the phone number or redirect
                    alert(`Appel vers ${selectedCompany.contactInfo.phone}`);
                    setShowConfirmationPopup(false);
                  }}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: '#34656D',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '16px'
                  }}
                >
                  Confirmer
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Map Popup */}
      {showMapPopup && selectedCompany && (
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
            onClick={() => setShowMapPopup(false)}
          >
            {/* Modal */}
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '30px',
                maxWidth: '600px',
                width: '90%',
                maxHeight: '80vh',
                zIndex: 1001,
                border: '2px solid #FAEAB1',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0 }}>
                  📍 Localisation - {selectedCompany.name}
                </h2>
                <button
                  onClick={() => setShowMapPopup(false)}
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

              {/* OpenStreetMap Container */}
              <div style={{
                height: '400px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '2px solid #FAEAB1',
                marginBottom: '20px'
              }}>
                {selectedCompany && (
                  <iframe
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                      selectedCompany.coordinates
                        ? selectedCompany.coordinates.lng - 0.01
                        : 10.1815 - 0.01
                    },${
                      selectedCompany.coordinates
                        ? selectedCompany.coordinates.lat - 0.01
                        : 36.8065 - 0.01
                    },${
                      selectedCompany.coordinates
                        ? selectedCompany.coordinates.lng + 0.01
                        : 10.1815 + 0.01
                    },${
                      selectedCompany.coordinates
                        ? selectedCompany.coordinates.lat + 0.01
                        : 36.8065 + 0.01
                    }&layer=mapnik&marker=${
                      selectedCompany.coordinates
                        ? selectedCompany.coordinates.lat
                        : 36.8065
                    },${
                      selectedCompany.coordinates
                        ? selectedCompany.coordinates.lng
                        : 10.1815
                    }`}
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 'none',
                      borderRadius: '4px'
                    }}
                    title="OpenStreetMap"
                  />
                )}

                {/* Legend */}
                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  padding: '10px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  color: '#34656D',
                  zIndex: 1000
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
                    <span style={{ color: '#34656D', fontSize: '16px' }}>🏥</span>
                    <span>Infirmerie: {selectedCompany.name}</span>
                  </div>
                  {userLocation && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span style={{ color: '#4caf50', fontSize: '16px' }}>📍</span>
                      <span>Votre position</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Distance Information */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: '#34656D', marginBottom: '10px' }}>Informations de Distance</h3>
                <div style={{
                  backgroundColor: '#f9f9f9',
                  padding: '15px',
                  borderRadius: '8px',
                  border: '1px solid #FAEAB1'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <span style={{ fontSize: '18px' }}>📍</span>
                    <div>
                      <strong>Adresse:</strong><br />
                      {selectedCompany.contactInfo.address}
                    </div>
                  </div>

                  {userLocation && selectedCompany.coordinates && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '18px' }}>📏</span>
                      <div>
                        <strong>Distance:</strong><br />
                        {calculateDistance(
                          userLocation.lat,
                          userLocation.lng,
                          selectedCompany.coordinates.lat,
                          selectedCompany.coordinates.lng
                        ).toFixed(1)} km de votre position actuelle
                      </div>
                    </div>
                  )}

                  {!userLocation && (
                    <div style={{ color: '#666', fontSize: '14px', fontStyle: 'italic' }}>
                      Activez la géolocalisation pour voir la distance depuis votre position.
                    </div>
                  )}
                </div>
              </div>

              {/* Close Button */}
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={() => setShowMapPopup(false)}
                  style={{
                    backgroundColor: '#34656D',
                    color: '#FAEAB1',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '12px 24px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Fermer la Carte
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Auto Reservation Popup */}
      {showAutoReservationPopup && selectedCompany && (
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
            onClick={() => setShowAutoReservationPopup(false)}
          >
            {/* Modal */}
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '30px',
                maxWidth: '500px',
                width: '90%',
                zIndex: 1001,
                border: '2px solid #FAEAB1',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0 }}>
                  ⚡ Réservation Automatique
                </h2>
                <button
                  onClick={() => setShowAutoReservationPopup(false)}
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

              {!nextAvailableSlot ? (
                /* Phone Input Form */
                <div>
                  <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center' }}>
                    Entrez votre numéro de téléphone pour une réservation automatique
                  </p>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#34656D',
                      fontWeight: 'bold',
                      fontSize: '16px'
                    }}>
                      📞 Numéro de téléphone *
                    </label>
                    <input
                      type="tel"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="Ex: +216 XX XXX XXX"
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

                  <button
                    onClick={() => {
                      if (patientPhone.trim()) {
                        // Calculate next available slot (simulate finding next available time)
                        const now = new Date();
                        const tomorrow = new Date(now);
                        tomorrow.setDate(now.getDate() + 1);

                        // Find next available slot (simulate business logic)
                        const availableSlots = [
                          { time: '09:00', available: true },
                          { time: '11:00', available: true },
                          { time: '14:00', available: false },
                          { time: '16:00', available: true }
                        ];

                        const nextSlot = availableSlots.find(slot => slot.available);
                        if (nextSlot) {
                          setNextAvailableSlot({
                            date: tomorrow.toLocaleDateString('fr-FR'),
                            time: nextSlot.time
                          });
                        }
                      }
                    }}
                    disabled={!patientPhone.trim()}
                    style={{
                      width: '100%',
                      padding: '14px',
                      backgroundColor: patientPhone.trim() ? '#34656D' : '#ccc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: patientPhone.trim() ? 'pointer' : 'not-allowed',
                      fontSize: '16px',
                      fontWeight: 'bold'
                    }}
                  >
                    🔍 Rechercher le prochain créneau disponible
                  </button>
                </div>
              ) : (
                /* Confirmation Form */
                <div>
                  <div style={{
                    backgroundColor: '#e8f5e8',
                    padding: '20px',
                    borderRadius: '8px',
                    border: '2px solid #4caf50',
                    marginBottom: '20px',
                    textAlign: 'center'
                  }}>
                    <h3 style={{ color: '#2e7d32', margin: '0 0 10px 0' }}>
                      ✅ Créneau trouvé !
                    </h3>
                    <p style={{ color: '#2e7d32', margin: '0', fontSize: '18px', fontWeight: 'bold' }}>
                      📅 {nextAvailableSlot.date}
                    </p>
                    <p style={{ color: '#2e7d32', margin: '5px 0 0 0', fontSize: '16px' }}>
                      🕐 {nextAvailableSlot.time}
                    </p>
                    <p style={{ color: '#666', margin: '10px 0 0 0', fontSize: '14px' }}>
                      Avec {selectedCompany.name}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button
                      onClick={() => {
                        alert(`✅ Réservation confirmée !\n📅 ${nextAvailableSlot.date} à ${nextAvailableSlot.time}\n🏥 ${selectedCompany.name}\n📞 ${patientPhone}\n\nUn SMS de confirmation vous sera envoyé.`);
                        setShowAutoReservationPopup(false);
                        setNextAvailableSlot(null);
                        setPatientPhone('');
                      }}
                      style={{
                        width: '100%',
                        padding: '14px',
                        backgroundColor: '#4caf50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      ✅ Confirmer la réservation
                    </button>

                    <button
                      onClick={() => {
                        setShowAutoReservationPopup(false);
                        setNextAvailableSlot(null);
                        setShowAgendaPopup(true);
                      }}
                      style={{
                        width: '100%',
                        padding: '14px',
                        backgroundColor: '#FF9800',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      📅 Choisir manuellement
                    </button>

                    <button
                      onClick={() => {
                        setNextAvailableSlot(null);
                        setPatientPhone('');
                      }}
                      style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: 'transparent',
                        color: '#34656D',
                        border: '2px solid #34656D',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                      }}
                    >
                      🔄 Recommencer
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Agenda Popup */}
      {showAgendaPopup && selectedCompany && (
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
            onClick={() => setShowAgendaPopup(false)}
          >
            {/* Modal */}
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '30px',
                maxWidth: '700px',
                width: '90%',
                maxHeight: '80vh',
                zIndex: 1001,
                border: '2px solid #FAEAB1',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                overflowY: 'auto'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0 }}>
                  📅 Agenda - {selectedCompany.name}
                </h2>
                <button
                  onClick={() => setShowAgendaPopup(false)}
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

              {/* Week Navigation */}
              <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
                  <button
                    style={{
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '8px 12px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    ‹ Semaine précédente
                  </button>
                  <h3 style={{ color: '#34656D', margin: 0 }}>
                    Semaine du {new Date().toLocaleDateString('fr-FR')}
                  </h3>
                  <button
                    style={{
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '8px 12px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    Semaine suivante ›
                  </button>
                </div>
              </div>

              {/* Agenda Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '10px',
                marginBottom: '20px'
              }}>
                {/* Days Header */}
                {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map(day => (
                  <div
                    key={day}
                    style={{
                      backgroundColor: '#34656D',
                      color: '#FAEAB1',
                      padding: '10px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      borderRadius: '6px 6px 0 0'
                    }}
                  >
                    {day}
                  </div>
                ))}

                {/* Time Slots */}
                {Array.from({ length: 7 }, (_, dayIndex) => (
                  <div key={dayIndex} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {[
                      { time: '09:00', available: dayIndex < 5 && Math.random() > 0.3 },
                      { time: '11:00', available: dayIndex < 5 && Math.random() > 0.4 },
                      { time: '14:00', available: dayIndex < 5 && Math.random() > 0.3 },
                      { time: '16:00', available: dayIndex < 5 && Math.random() > 0.4 },
                      { time: '18:00', available: dayIndex < 6 && Math.random() > 0.5 }
                    ].map((slot, slotIndex) => (
                      <button
                        key={slotIndex}
                        disabled={!slot.available}
                        style={{
                          padding: '8px 4px',
                          border: slot.available ? '2px solid #4caf50' : '2px solid #ccc',
                          borderRadius: '4px',
                          backgroundColor: slot.available ? '#e8f5e8' : '#f5f5f5',
                          color: slot.available ? '#2e7d32' : '#666',
                          cursor: slot.available ? 'pointer' : 'not-allowed',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          transition: 'all 0.3s ease',
                          minHeight: '35px'
                        }}
                        onMouseEnter={(e) => {
                          if (slot.available) {
                            (e.target as HTMLElement).style.backgroundColor = '#4caf50';
                            (e.target as HTMLElement).style.color = 'white';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (slot.available) {
                            (e.target as HTMLElement).style.backgroundColor = '#e8f5e8';
                            (e.target as HTMLElement).style.color = '#2e7d32';
                          }
                        }}
                        onClick={() => {
                          if (slot.available) {
                            alert(`Créneau réservé pour ${slot.time} !\nL'infirmière vous contactera pour confirmer.`);
                            setShowAgendaPopup(false);
                          }
                        }}
                        title={slot.available ? `Disponible - ${slot.time}` : `Indisponible - ${slot.time}`}
                      >
                        {slot.available ? `✅ ${slot.time}` : `❌ ${slot.time}`}
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                marginBottom: '20px',
                padding: '15px',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                border: '1px solid #FAEAB1'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ color: '#4caf50', fontSize: '16px' }}>✅</span>
                  <span style={{ fontSize: '14px', color: '#34656D' }}>Disponible</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ color: '#666', fontSize: '16px' }}>❌</span>
                  <span style={{ fontSize: '14px', color: '#34656D' }}>Occupé</span>
                </div>
              </div>

              {/* Info */}
              <div style={{
                backgroundColor: '#e3f2fd',
                padding: '15px',
                borderRadius: '8px',
                border: '1px solid #2196f3',
                marginBottom: '20px'
              }}>
                <h4 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>ℹ️ Informations importantes</h4>
                <ul style={{ color: '#1976d2', margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
                  <li>Les créneaux disponibles sont mis à jour en temps réel</li>
                  <li>Une confirmation sera envoyée par SMS et email</li>
                  <li>Possibilité d'annulation jusqu'à 2h avant le rendez-vous</li>
                  <li>Les visites à domicile durent généralement 45-60 minutes</li>
                </ul>
              </div>

              {/* Close Button */}
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={() => setShowAgendaPopup(false)}
                  style={{
                    backgroundColor: '#34656D',
                    color: '#FAEAB1',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '12px 24px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Fermer l'Agenda
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Best Nurse Result Popup */}
      {showBestNurseResult && bestNurseResult && (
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
            onClick={() => setShowBestNurseResult(false)}
          >
            {/* Modal */}
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '30px',
                maxWidth: '600px',
                width: '90%',
                zIndex: 1001,
                border: '2px solid #FAEAB1',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0 }}>
                  🏆 Meilleur Infirmier Trouvé
                </h2>
                <button
                  onClick={() => setShowBestNurseResult(false)}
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

              {/* Result Card */}
              <div style={{
                backgroundColor: '#f3e5f5',
                borderRadius: '12px',
                padding: '25px',
                border: '2px solid #9c27b0',
                marginBottom: '20px'
              }}>
                {/* Company Info */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                  {bestNurseResult.company.logo && (
                    <img
                      src={bestNurseResult.company.logo}
                      alt={`${bestNurseResult.company.name} logo`}
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '12px',
                        marginRight: '20px',
                        objectFit: 'cover',
                        border: '3px solid #FAEAB1'
                      }}
                    />
                  )}
                  {!bestNurseResult.company.logo && (
                    <div style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '12px',
                      backgroundColor: '#9c27b0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '36px',
                      marginRight: '20px',
                      border: '3px solid #FAEAB1'
                    }}>
                      🏥
                    </div>
                  )}
                  <div>
                    <h3 style={{ color: '#34656D', margin: '0 0 10px 0', fontSize: '24px' }}>
                      {bestNurseResult.company.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span style={{ color: '#f57c00', marginRight: '5px' }}>
                          {'⭐'.repeat(Math.floor(bestNurseResult.company.rating))}
                        </span>
                        <span style={{ fontSize: '16px', color: '#666' }}>
                          ({bestNurseResult.company.rating})
                        </span>
                      </div>
                      <span style={{ fontSize: '16px', color: '#666' }}>
                        📍 {bestNurseResult.company.governorate}, {bestNurseResult.company.city}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '15px',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    backgroundColor: 'white',
                    padding: '15px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    border: '1px solid #FAEAB1'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '5px' }}>📏</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#34656D' }}>
                      {bestNurseResult.distance.toFixed(1)} km
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>Distance</div>
                  </div>

                  <div style={{
                    backgroundColor: 'white',
                    padding: '15px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    border: '1px solid #FAEAB1'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '5px' }}>⭐</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#34656D' }}>
                      {bestNurseResult.company.rating}/5
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>Évaluation</div>
                  </div>

                  <div style={{
                    backgroundColor: 'white',
                    padding: '15px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    border: '1px solid #FAEAB1'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '5px' }}>📅</div>
                    <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#34656D' }}>
                      {bestNurseResult.nextAvailableTime.date}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#34656D' }}>
                      {bestNurseResult.nextAvailableTime.time}
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>Prochaine dispo</div>
                  </div>
                </div>

                {/* Services */}
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ color: '#34656D', marginBottom: '10px' }}>Services proposés :</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {bestNurseResult.company.services.map(service => (
                      <span
                        key={service}
                        style={{
                          backgroundColor: '#e1bee7',
                          color: '#7b1fa2',
                          padding: '6px 12px',
                          borderRadius: '15px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Score */}
                <div style={{
                  backgroundColor: '#9c27b0',
                  color: 'white',
                  padding: '10px',
                  borderRadius: '6px',
                  textAlign: 'center',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  Score de correspondance : {bestNurseResult.score.toFixed(1)}/10
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '15px' }}>
                <button
                  onClick={() => {
                    setShowBestNurseResult(false);
                    setSelectedCompany(bestNurseResult.company);
                    setShowConfirmationPopup(true);
                  }}
                  style={{
                    flex: 1,
                    padding: '14px',
                    backgroundColor: '#4caf50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  ✅ Sélectionner cet infirmier
                </button>

                <button
                  onClick={() => setShowBestNurseResult(false)}
                  style={{
                    flex: 1,
                    padding: '14px',
                    backgroundColor: '#f5f5f5',
                    color: '#34656D',
                    border: '2px solid #FAEAB1',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}
                >
                  🔄 Nouvelle recherche
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Nurse Details Popup */}
      {showNurseDetails && selectedNurseForDetails && (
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
            onClick={() => setShowNurseDetails(false)}
          >
            {/* Modal */}
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '30px',
                maxWidth: '700px',
                width: '90%',
                maxHeight: '80vh',
                zIndex: 1001,
                border: '2px solid #FAEAB1',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                overflowY: 'auto'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0 }}>
                  👩‍⚕️ Détails de l'Infirmier
                </h2>
                <button
                  onClick={() => setShowNurseDetails(false)}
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

              {/* Nurse Info */}
              <div style={{
                backgroundColor: '#f3e5f5',
                borderRadius: '12px',
                padding: '20px',
                marginBottom: '20px',
                border: '2px solid #9c27b0'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: '#9c27b0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '30px',
                    marginRight: '15px',
                    border: '3px solid #FAEAB1'
                  }}>
                    👩‍⚕️
                  </div>
                  <div>
                    <h3 style={{ color: '#34656D', margin: '0 0 5px 0' }}>
                      {selectedNurseForDetails.name}
                    </h3>
                    <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>
                      {selectedNurseForDetails.specialization} • ⭐ {selectedNurseForDetails.rating || 'N/A'}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                  <div style={{
                    backgroundColor: 'white',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: selectedNurseForDetails.status === 'available' ? '#4caf50' :
                           selectedNurseForDetails.status === 'busy' ? '#ff9800' : '#f44336',
                    fontWeight: 'bold'
                  }}>
                    {selectedNurseForDetails.status === 'available' ? '✅ Disponible' :
                     selectedNurseForDetails.status === 'busy' ? '⏳ Occupé' : '❌ Hors service'}
                  </div>
                  {selectedNurseForDetails.certifications && (
                    <div style={{
                      backgroundColor: 'white',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      color: '#34656D',
                      fontWeight: 'bold'
                    }}>
                      🏆 {selectedNurseForDetails.certifications.length} certification(s)
                    </div>
                  )}
                </div>
              </div>

              {/* Tabs for different information */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', borderBottom: '2px solid #FAEAB1', marginBottom: '20px' }}>
                  <button
                    style={{
                      padding: '10px 20px',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '3px solid #9c27b0',
                      color: '#9c27b0',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    📋 Interventions Précédentes
                  </button>
                </div>

                {/* Previous Interventions */}
                <div style={{ marginBottom: '30px' }}>
                  <h4 style={{ color: '#34656D', marginBottom: '15px' }}>Interventions Récentes</h4>
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {[
                      { date: '2024-01-15', type: 'Contrôle tension', location: 'Tunis', rating: 5, notes: 'Patient stable, suivi régulier recommandé' },
                      { date: '2024-01-10', type: 'Injection médicamenteuse', location: 'Ariana', rating: 4, notes: 'Intervention réussie, patient satisfait' },
                      { date: '2024-01-05', type: 'Changement de pansement', location: 'Sfax', rating: 5, notes: 'Cicatrisation en bonne voie' },
                      { date: '2024-01-01', type: 'Prise de sang', location: 'Tunis', rating: 5, notes: 'Analyses transmises au laboratoire' },
                      { date: '2023-12-28', type: 'Contrôle glycémie', location: 'Bizerte', rating: 4, notes: 'Valeurs dans les normes' }
                    ].map((intervention, index) => (
                      <div key={index} style={{
                        backgroundColor: 'white',
                        border: '1px solid #FAEAB1',
                        borderRadius: '8px',
                        padding: '15px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                          <div>
                            <h5 style={{ color: '#34656D', margin: '0 0 5px 0' }}>
                              {intervention.type}
                            </h5>
                            <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>
                              📅 {new Date(intervention.date).toLocaleDateString('fr-FR')} • 📍 {intervention.location}
                            </p>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span style={{ color: '#f57c00', fontSize: '14px' }}>
                              {'⭐'.repeat(intervention.rating)}
                            </span>
                            <span style={{ fontSize: '12px', color: '#666' }}>
                              ({intervention.rating}/5)
                            </span>
                          </div>
                        </div>
                        <p style={{ color: '#666', margin: '0', fontSize: '14px', fontStyle: 'italic' }}>
                          "{intervention.notes}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Client Reviews */}
                <div style={{ marginBottom: '30px' }}>
                  <h4 style={{ color: '#34656D', marginBottom: '15px' }}>Avis des Patients</h4>
                  <div style={{ display: 'grid', gap: '15px' }}>
                    {[
                      { name: 'Marie L.', rating: 5, comment: 'Infirmière très professionnelle et attentionnée. Explique tout clairement.', date: '2024-01-16' },
                      { name: 'Ahmed B.', rating: 5, comment: 'Ponctuelle et douce. Ma mère l\'adore !', date: '2024-01-11' },
                      { name: 'Fatima K.', rating: 4, comment: 'Très compétente, mais un peu pressée parfois.', date: '2024-01-06' },
                      { name: 'Mohamed S.', rating: 5, comment: 'Excellente infirmière, recommande vivement.', date: '2024-01-02' },
                      { name: 'Leila M.', rating: 5, comment: 'Gentille et efficace. Parfaite pour les soins à domicile.', date: '2023-12-29' }
                    ].map((review, index) => (
                      <div key={index} style={{
                        backgroundColor: '#f9f9f9',
                        borderRadius: '8px',
                        padding: '15px',
                        border: '1px solid #e0e0e0'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                          <strong style={{ color: '#34656D' }}>{review.name}</strong>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span style={{ color: '#f57c00' }}>
                              {'⭐'.repeat(review.rating)}
                            </span>
                            <span style={{ fontSize: '12px', color: '#666' }}>
                              {new Date(review.date).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        </div>
                        <p style={{ color: '#666', margin: '0', fontSize: '14px' }}>
                          "{review.comment}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Performance Stats */}
                <div style={{
                  backgroundColor: '#e8f5e8',
                  borderRadius: '8px',
                  padding: '15px',
                  border: '1px solid #4caf50'
                }}>
                  <h4 style={{ color: '#2e7d32', margin: '0 0 15px 0' }}>📊 Statistiques de Performance</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32' }}>98%</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Taux de satisfaction</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32' }}>45</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Interventions ce mois</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32' }}>4.8</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Note moyenne</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32' }}>2 ans</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Expérience</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={() => setShowNurseDetails(false)}
                  style={{
                    backgroundColor: '#34656D',
                    color: '#FAEAB1',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '12px 24px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Top Nurses (5 Stars) Popup */}
      {showTopNurses && (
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
            onClick={() => setShowTopNurses(false)}
          >
            {/* Modal */}
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '30px',
                maxWidth: '800px',
                width: '90%',
                maxHeight: '80vh',
                zIndex: 1001,
                border: '2px solid #FFD700',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                overflowY: 'auto'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#34656D', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                  ⭐⭐⭐⭐⭐ <span>Top Infirmiers (5 Étoiles)</span>
                </h2>
                <button
                  onClick={() => setShowTopNurses(false)}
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

              {/* Top Nurses List */}
              <div style={{ marginBottom: '20px' }}>
                <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center' }}>
                  Découvrez nos infirmiers les mieux notés, élus par leurs patients !
                </p>

                <div style={{ display: 'grid', gap: '15px' }}>
                  {mockNurses.filter(nurse => nurse.rating === 5).map((nurse, index) => (
                    <div key={nurse.id} style={{
                      backgroundColor: index % 2 === 0 ? '#FFF9C4' : '#FFF3E0',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '2px solid #FFD700',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      {/* Crown for top nurse */}
                      {index === 0 && (
                        <div style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          fontSize: '24px',
                          color: '#FFD700',
                          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                        }}>
                          👑
                        </div>
                      )}

                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        {/* Nurse Avatar */}
                        <div style={{
                          width: '70px',
                          height: '70px',
                          borderRadius: '50%',
                          backgroundColor: '#FFD700',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '35px',
                          border: '3px solid #FFA000',
                          boxShadow: '0 4px 8px rgba(255, 215, 0, 0.3)'
                        }}>
                          👩‍⚕️
                        </div>

                        {/* Nurse Info */}
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                            <h3 style={{ color: '#34656D', margin: 0, fontSize: '20px' }}>
                              {nurse.name}
                            </h3>
                            <div style={{
                              backgroundColor: '#4caf50',
                              color: 'white',
                              padding: '4px 8px',
                              borderRadius: '12px',
                              fontSize: '12px',
                              fontWeight: 'bold'
                            }}>
                              #{index + 1} TOP
                            </div>
                          </div>

                          <p style={{ color: '#666', margin: '0 0 10px 0', fontSize: '16px' }}>
                            {nurse.specialization}
                          </p>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                              <span style={{ color: '#FFD700', fontSize: '18px' }}>
                                {'⭐'.repeat(5)}
                              </span>
                              <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#34656D' }}>
                                5.0/5
                              </span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                              <span style={{
                                color: nurse.status === 'available' ? '#4caf50' :
                                       nurse.status === 'busy' ? '#ff9800' : '#f44336',
                                fontSize: '14px',
                                fontWeight: 'bold'
                              }}>
                                ●
                              </span>
                              <span style={{ fontSize: '14px', color: '#666' }}>
                                {nurse.status === 'available' ? 'Disponible' :
                                 nurse.status === 'busy' ? 'Occupé' : 'Hors service'}
                              </span>
                            </div>

                            {nurse.certifications && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <span style={{ fontSize: '14px', color: '#666' }}>
                                  🏆 {nurse.certifications.length} certification(s)
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Button */}
                        <div style={{ textAlign: 'right' }}>
                          <button
                            onClick={() => {
                              setSelectedNurseForDetails(nurse);
                              setShowTopNurses(false);
                              setShowNurseDetails(true);
                            }}
                            style={{
                              backgroundColor: '#34656D',
                              color: '#FAEAB1',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '10px 15px',
                              fontSize: '14px',
                              fontWeight: 'bold',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px',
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
                            ℹ️ Détails
                          </button>
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div style={{
                        marginTop: '15px',
                        padding: '10px',
                        backgroundColor: 'rgba(255, 255, 255, 0.7)',
                        borderRadius: '6px',
                        display: 'flex',
                        justifyContent: 'space-around',
                        gap: '10px'
                      }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#2e7d32' }}>98%</div>
                          <div style={{ fontSize: '10px', color: '#666' }}>Satisfaction</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1976d2' }}>50+</div>
                          <div style={{ fontSize: '10px', color: '#666' }}>Patients</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#f57c00' }}>3 ans</div>
                          <div style={{ fontSize: '10px', color: '#666' }}>Expérience</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {mockNurses.filter(nurse => nurse.rating === 5).length === 0 && (
                  <div style={{
                    textAlign: 'center',
                    color: '#666',
                    padding: '40px',
                    fontSize: '16px'
                  }}>
                    Aucun infirmier avec 5 étoiles trouvé pour le moment.
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                <button
                  onClick={() => setShowTopNurses(false)}
                  style={{
                    backgroundColor: '#f5f5f5',
                    color: '#34656D',
                    border: '2px solid #FAEAB1',
                    borderRadius: '6px',
                    padding: '12px 24px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </>
      )}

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