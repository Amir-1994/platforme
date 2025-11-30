import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Registration: React.FC = () => {
  const [registrationType, setRegistrationType] = useState<'nurse' | 'infirmary' | null>(null);
  const [showAgendaPopup, setShowAgendaPopup] = useState(false);
  const [schedule, setSchedule] = useState<{[key: string]: {start: string, end: string, enabled: boolean}}>({
    'Lundi': { start: '09:00', end: '17:00', enabled: true },
    'Mardi': { start: '09:00', end: '17:00', enabled: true },
    'Mercredi': { start: '09:00', end: '17:00', enabled: true },
    'Jeudi': { start: '09:00', end: '17:00', enabled: true },
    'Vendredi': { start: '09:00', end: '17:00', enabled: true },
    'Samedi': { start: '09:00', end: '17:00', enabled: false },
    'Dimanche': { start: '09:00', end: '17:00', enabled: false }
  });
  const navigate = useNavigate();

  return (
    <div style={{
      backgroundColor: '#FAF8F1',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '30px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <div style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          marginBottom: '20px',
          border: '4px solid #FAEAB1',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          backgroundColor: '#34656D',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '50px'
        }}>
          👩‍⚕️
        </div>
        <h1 style={{
          color: '#34656D',
          fontSize: '48px',
          fontWeight: 'bold',
          margin: '0 0 10px 0',
          textShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          Infirmerie
        </h1>
        <p style={{
          color: '#34656D',
          fontSize: '20px',
          margin: '0',
          fontWeight: '300'
        }}>
          Créer un Nouveau Compte
        </p>
      </div>

      {/* Registration Form */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        padding: '40px',
        width: '100%',
        maxWidth: '600px',
        border: '2px solid #FAEAB1'
      }}>
        {!registrationType ? (
          /* Type Selection */
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#666', marginBottom: '30px', fontSize: '16px' }}>
              Choisissez le type de compte que vous souhaitez créer :
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <button
                onClick={() => setRegistrationType('nurse')}
                style={{
                  backgroundColor: '#34656D',
                  color: '#FAEAB1',
                  border: '2px solid #FAEAB1',
                  borderRadius: '8px',
                  padding: '20px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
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
                👩‍⚕️ Infirmier
              </button>

              <button
                onClick={() => setRegistrationType('infirmary')}
                style={{
                  backgroundColor: '#34656D',
                  color: '#FAEAB1',
                  border: '2px solid #FAEAB1',
                  borderRadius: '8px',
                  padding: '20px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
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
                🏥 Infirmerie
              </button>
            </div>

            <div style={{ marginTop: '30px' }}>
              <button
                onClick={() => navigate('/')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#34656D',
                  border: '2px solid #34656D',
                  borderRadius: '8px',
                  padding: '12px 20px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = '#34656D';
                  (e.target as HTMLElement).style.color = '#FAEAB1';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = 'transparent';
                  (e.target as HTMLElement).style.color = '#34656D';
                }}
              >
                ← Retour à la Connexion
              </button>
            </div>
          </div>
        ) : (
          /* Registration Forms */
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <button
                onClick={() => setRegistrationType(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#34656D',
                  cursor: 'pointer',
                  fontSize: '16px',
                  padding: '5px'
                }}
              >
                ← Retour
              </button>
              <h3 style={{ color: '#34656D', margin: 0 }}>
                {registrationType === 'nurse' ? 'Inscription Infirmier' : 'Inscription Infirmerie'}
              </h3>
            </div>

            {registrationType === 'nurse' ? (
              /* Nurse Registration Form */
              <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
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
                    required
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
                    required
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
                    required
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
                    placeholder="Liste de vos certifications (séparées par des virgules)"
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

                <div>
                  <label style={{ display: 'block', marginBottom: '10px', color: '#34656D', fontWeight: 'bold' }}>
                    Agenda de Travail
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowAgendaPopup(true)}
                    style={{
                      backgroundColor: '#FAEAB1',
                      color: '#34656D',
                      border: '2px solid #34656D',
                      borderRadius: '6px',
                      padding: '12px 20px',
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
                    📅 Définir l'Agenda
                  </button>
                  <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
                    {Object.entries(schedule).filter(([_, day]) => day.enabled).length > 0 ? (
                      <div>
                        <strong>Jours travaillés:</strong> {Object.entries(schedule).filter(([_, day]) => day.enabled).map(([day, _]) => day).join(', ')}
                      </div>
                    ) : (
                      <div style={{ color: '#999', fontStyle: 'italic' }}>Aucun jour défini</div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: '#34656D',
                    color: '#FAEAB1',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '14px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    marginTop: '10px',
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
                  Créer Compte Infirmier
                </button>
              </form>
            ) : (
              /* Infirmary Registration Form */
              <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                    Nom de l'Infirmerie *
                  </label>
                  <input
                    type="text"
                    required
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
                    Localisation *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ville, Gouvernorat"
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
                    Capacité *
                  </label>
                  <input
                    type="number"
                    required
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
                  <label style={{ display: 'block', marginBottom: '5px', color: '#34656D', fontWeight: 'bold' }}>
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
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
                    required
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
                    Services proposés
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Liste des services (séparés par des virgules)"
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

                <div>
                  <label style={{ display: 'block', marginBottom: '10px', color: '#34656D', fontWeight: 'bold' }}>
                    Agenda de Travail
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowAgendaPopup(true)}
                    style={{
                      backgroundColor: '#FAEAB1',
                      color: '#34656D',
                      border: '2px solid #34656D',
                      borderRadius: '6px',
                      padding: '12px 20px',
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
                    📅 Définir l'Agenda
                  </button>
                  <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
                    {Object.entries(schedule).filter(([_, day]) => day.enabled).length > 0 ? (
                      <div>
                        <strong>Jours travaillés:</strong> {Object.entries(schedule).filter(([_, day]) => day.enabled).map(([day, _]) => day).join(', ')}
                      </div>
                    ) : (
                      <div style={{ color: '#999', fontStyle: 'italic' }}>Aucun jour défini</div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: '#34656D',
                    color: '#FAEAB1',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '14px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    marginTop: '10px',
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
                  Créer Compte Infirmerie
                </button>
              </form>
            )}
          </div>
        )}

        {/* Agenda Popup */}
        {showAgendaPopup && (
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
                  maxWidth: '600px',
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
                    📅 Définir l'Agenda de Travail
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

                <div style={{ marginBottom: '20px' }}>
                  <p style={{ color: '#666', marginBottom: '20px' }}>
                    Sélectionnez les jours travaillés et définissez les horaires pour chaque jour :
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {Object.entries(schedule).map(([day, daySchedule]) => (
                      <div
                        key={day}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '15px',
                          padding: '15px',
                          border: '2px solid #FAEAB1',
                          borderRadius: '8px',
                          backgroundColor: daySchedule.enabled ? '#FAF8F1' : '#f9f9f9',
                          opacity: daySchedule.enabled ? 1 : 0.7
                        }}
                      >
                        <label style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontWeight: 'bold',
                          color: '#34656D',
                          minWidth: '120px'
                        }}>
                          <input
                            type="checkbox"
                            checked={daySchedule.enabled}
                            onChange={(e) => setSchedule(prev => ({
                              ...prev,
                              [day]: { ...prev[day], enabled: e.target.checked }
                            }))}
                            style={{ transform: 'scale(1.2)' }}
                          />
                          {day}
                        </label>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                          <div>
                            <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '2px' }}>
                              Début
                            </label>
                            <input
                              type="time"
                              value={daySchedule.start}
                              onChange={(e) => setSchedule(prev => ({
                                ...prev,
                                [day]: { ...prev[day], start: e.target.value }
                              }))}
                              disabled={!daySchedule.enabled}
                              style={{
                                padding: '8px',
                                border: '1px solid #FAEAB1',
                                borderRadius: '4px',
                                fontSize: '14px',
                                backgroundColor: daySchedule.enabled ? '#FAF8F1' : '#e9e9e9',
                                opacity: daySchedule.enabled ? 1 : 0.5
                              }}
                            />
                          </div>

                          <span style={{ color: '#666', fontSize: '16px' }}>à</span>

                          <div>
                            <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '2px' }}>
                              Fin
                            </label>
                            <input
                              type="time"
                              value={daySchedule.end}
                              onChange={(e) => setSchedule(prev => ({
                                ...prev,
                                [day]: { ...prev[day], end: e.target.value }
                              }))}
                              disabled={!daySchedule.enabled}
                              style={{
                                padding: '8px',
                                border: '1px solid #FAEAB1',
                                borderRadius: '4px',
                                fontSize: '14px',
                                backgroundColor: daySchedule.enabled ? '#FAF8F1' : '#e9e9e9',
                                opacity: daySchedule.enabled ? 1 : 0.5
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setShowAgendaPopup(false)}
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
                    onClick={() => setShowAgendaPopup(false)}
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
                    Enregistrer l'Agenda
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Registration;