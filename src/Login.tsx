import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'infirmary' | 'nurse' | 'patient'>('patient');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation - in real app, you'd check against a backend
    if (email && password) {
      // Store user type and navigate
      localStorage.setItem('userType', userType);
      if (userType === 'infirmary') {
        navigate('/dashboard/infirmary');
      } else if (userType === 'nurse') {
        navigate('/dashboard/nurse');
      } else {
        navigate('/patient');
      }
    }
  };

  return (
    <div style={{
      backgroundColor: '#FAF8F1',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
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
          Services de Soins à Domicile
        </p>
      </div>

      {/* Login Form */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        padding: '40px',
        width: '100%',
        maxWidth: '400px',
        border: '2px solid #FAEAB1'
      }}>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#34656D',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              Email ou numéro de téléphone
            </label>
            <input
              type="text"
              placeholder="Votre email ou numéro"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px',
                fontSize: '16px',
                border: '2px solid #FAEAB1',
                borderRadius: '8px',
                outline: 'none',
                boxSizing: 'border-box',
                backgroundColor: '#FAF8F1',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#34656D'}
              onBlur={(e) => e.target.style.borderColor = '#FAEAB1'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#34656D',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Votre mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px',
                fontSize: '16px',
                border: '2px solid #FAEAB1',
                borderRadius: '8px',
                outline: 'none',
                boxSizing: 'border-box',
                backgroundColor: '#FAF8F1',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#34656D'}
              onBlur={(e) => e.target.style.borderColor = '#FAEAB1'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#34656D',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              Type de compte
            </label>
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value as 'infirmary' | 'nurse' | 'patient')}
              style={{
                width: '100%',
                padding: '14px 16px',
                fontSize: '16px',
                border: '2px solid #FAEAB1',
                borderRadius: '8px',
                outline: 'none',
                boxSizing: 'border-box',
                backgroundColor: '#FAF8F1',
                transition: 'border-color 0.3s ease',
                cursor: 'pointer'
              }}
              onFocus={(e) => e.target.style.borderColor = '#34656D'}
              onBlur={(e) => e.target.style.borderColor = '#FAEAB1'}
            >
              <option value="patient">👤 Patient - Recherche et réservation de soins</option>
              <option value="nurse">👩‍⚕️ Infirmier - Interventions et suivi patients</option>
              <option value="infirmary">🏥 Infirmerie - Gestion des soins et personnel</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              backgroundColor: '#34656D',
              color: '#FAEAB1',
              border: 'none',
              borderRadius: '8px',
              padding: '16px 0',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '20px',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 8px rgba(52, 101, 109, 0.3)'
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = '#FAEAB1';
              (e.target as HTMLElement).style.color = '#34656D';
              (e.target as HTMLElement).style.boxShadow = '0 6px 12px rgba(250, 234, 177, 0.4)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = '#34656D';
              (e.target as HTMLElement).style.color = '#FAEAB1';
              (e.target as HTMLElement).style.boxShadow = '0 4px 8px rgba(52, 101, 109, 0.3)';
            }}
          >
            Se Connecter
          </button>

          <div style={{
            textAlign: 'center',
            marginBottom: '20px'
          }}>
            <a
              href="#"
              style={{
                color: '#34656D',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Mot de passe oublié ?
            </a>
          </div>

          <hr style={{
            border: 'none',
            borderTop: '1px solid #FAEAB1',
            margin: '20px 0'
          }} />

          <div style={{ textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => navigate('/register')}
              style={{
                backgroundColor: '#FAEAB1',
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
                (e.target as HTMLElement).style.backgroundColor = '#FAEAB1';
                (e.target as HTMLElement).style.color = '#34656D';
              }}
            >
              Créer un Nouveau Compte
            </button>
          </div>
        </form>
      </div>

      {/* Patient Access Link */}
      <div style={{
        textAlign: 'center',
        marginTop: '30px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        border: '2px solid #FAEAB1',
        maxWidth: '500px'
      }}>
        <p style={{
          margin: '0',
          color: '#34656D',
          fontSize: '16px',
          fontWeight: 'bold'
        }}>
          🏥 <strong>Accès Patient:</strong>{' '}
          <a
            href="/patient"
            style={{
              color: '#34656D',
              textDecoration: 'underline',
              fontWeight: 'bold'
            }}
          >
            http://localhost:3001/patient
          </a>
        </p>
        <p style={{
          margin: '10px 0 0 0',
          color: '#666',
          fontSize: '14px'
        }}>
          Cliquez sur le lien ci-dessus pour accéder directement à la liste des infirmiers
        </p>
      </div>


    </div>
  );
};

export default Login;
