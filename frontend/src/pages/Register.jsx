import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://campusfind-odc7.onrender.com';

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const fullName = form.elements.fullName.value.trim();
    const email = form.elements.email.value.trim();
    const phone = form.elements.phone.value.trim();
    const rollNumber = form.elements.rollNumber.value.trim();
    const password = form.elements.password.value;
    const confirmPassword = form.elements.confirmPassword.value;

    if (password !== confirmPassword) {
      setMessage('Passwords do not match!');
      setMessageType('error');
      return;
    }

    setLoading(true);
    setMessage('Connecting to server...');
    setMessageType('info');

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          rollNumber,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || data.error || `HTTP ${response.status}`);
        setMessageType('error');
        return;
      }

      setMessage('Registration successful! Redirecting to login...');
      setMessageType('success');

      form.reset();

      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      console.error('Registration error:', error);
      setMessage('Server connection failed. Please check backend.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.leftPanel}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>C</span>
          CampusFind
        </Link>

        <div style={styles.leftContent}>
          <div style={styles.illustration}>🎓</div>

          <h1>
            Join the
            <br />
            <span style={{ color: '#93c5fd' }}>CampusFind</span>
            <br />
            Community!
          </h1>

          <p>
            Create your student account and become part
            of a campus community that helps people
            find and return their lost belongings.
          </p>

          <div style={styles.points}>
            <p>✓ Report Lost or Found Items</p>
            <p>✓ Submit and Track Claims</p>
            <p>✓ Connect With Your Campus Community</p>
          </div>
        </div>

        <p style={styles.leftFooter}>
          Campus Lost & Found Portal
        </p>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.registerCard}>
          <div style={styles.mobileLogo}>
            <span style={styles.logoIcon}>C</span>
            CampusFind
          </div>

          <div style={styles.heading}>
            <div style={styles.headingIcon}>✨</div>
            <h2>Create Your Account</h2>
            <p>Fill in your details to get started.</p>
          </div>

          <form onSubmit={handleRegister}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              required
              style={styles.input}
            />

            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              style={styles.input}
            />

            <label style={styles.label}>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter 10 digit phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              required
              style={styles.input}
            />

            <label style={styles.label}>Student ID / Roll Number</label>
            <input
              type="text"
              name="rollNumber"
              placeholder="Enter your student ID"
              required
              style={styles.input}
            />

            <div style={styles.passwordHeading}>
              <label style={styles.label}>Password</label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showButton}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Create password (minimum 6 characters)"
              minLength="6"
              required
              style={styles.input}
            />

            <label style={styles.label}>Confirm Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirm your password"
              minLength="6"
              required
              style={styles.input}
            />

            {message && (
              <p
                role="status"
                style={{
                  color:
                    messageType === 'error'
                      ? '#dc2626'
                      : messageType === 'success'
                        ? '#15803d'
                        : '#2563eb',
                  background: '#eff6ff',
                  padding: '12px',
                  borderRadius: '8px',
                  fontSize: '13px'
                }}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.submitButton,
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>

          <div style={styles.divider}>
            <span>ALREADY A MEMBER?</span>
          </div>

          <p style={styles.loginText}>
            Already have an account?{' '}
            <Link to="/login" style={styles.link}>
              Login
            </Link>
          </p>

          <div style={styles.homeLink}>
            <Link to="/" style={styles.backLink}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    fontFamily: 'Arial, sans-serif',
    background: '#f8fafc'
  },

  leftPanel: {
    width: '42%',
    background: 'linear-gradient(145deg, #172554, #1d4ed8)',
    color: '#ffffff',
    padding: '35px 6%',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },

  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#ffffff',
    fontSize: '23px',
    fontWeight: 'bold',
    textDecoration: 'none'
  },

  logoIcon: {
    background: '#ffffff',
    color: '#2563eb',
    padding: '9px 13px',
    borderRadius: '10px',
    fontWeight: 'bold'
  },

  leftContent: {
    maxWidth: '430px',
    margin: '35px auto'
  },

  illustration: {
    fontSize: '55px',
    background: 'rgba(255,255,255,0.12)',
    width: '100px',
    height: '100px',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '23px',
    marginBottom: '20px'
  },

  leftFooter: {
    color: '#bfdbfe',
    fontSize: '13px'
  },

  rightPanel: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '25px 20px',
    boxSizing: 'border-box'
  },

  registerCard: {
    width: '100%',
    maxWidth: '440px',
    background: '#ffffff',
    padding: '34px',
    borderRadius: '18px',
    boxShadow: '0 12px 40px rgba(15,23,42,0.08)',
    boxSizing: 'border-box'
  },

  mobileLogo: {
    display: 'none',
    alignItems: 'center',
    gap: '10px',
    color: '#172554',
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '20px'
  },

  heading: {
    textAlign: 'center',
    marginBottom: '24px'
  },

  headingIcon: {
    fontSize: '36px'
  },

  label: {
    display: 'block',
    color: '#334155',
    fontWeight: 'bold',
    fontSize: '14px',
    marginBottom: '7px'
  },

  input: {
    width: '100%',
    padding: '13px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '14px',
    boxSizing: 'border-box',
    marginBottom: '18px',
    outlineColor: '#2563eb'
  },

  passwordHeading: {
    display: 'flex',
    justifyContent: 'space-between'
  },

  showButton: {
    border: 'none',
    background: 'none',
    color: '#2563eb',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginBottom: '6px'
  },

  submitButton: {
    width: '100%',
    background: '#2563eb',
    color: '#ffffff',
    padding: '14px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },

  divider: {
    borderTop: '1px solid #e2e8f0',
    textAlign: 'center',
    marginTop: '24px',
    paddingTop: '18px',
    color: '#94a3b8',
    fontSize: '11px',
    letterSpacing: '1px'
  },

  loginText: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: '14px'
  },

  link: {
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: 'bold'
  },

  homeLink: {
    textAlign: 'center',
    marginTop: '20px'
  },

  backLink: {
    color: '#64748b',
    textDecoration: 'none',
    fontSize: '14px'
  }
};

export default Register;
