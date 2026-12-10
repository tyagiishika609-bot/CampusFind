import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://campusfind-odc7.onrender.com';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Login failed!');
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      alert('Login successful!');

      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }

    } catch (error) {
      console.error('Login Error:', error);
      alert('Server connection failed. Please try again.');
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
          <div style={styles.illustration}>🔐</div>

          <h1>
            Welcome Back to
            <br />
            <span style={{ color: '#93c5fd' }}>CampusFind!</span>
          </h1>

          <p>
            Your campus community is here to help you
            find what matters. Sign in and reconnect
            with your belongings.
          </p>

          <div style={styles.points}>
            <p>✓ Easy Lost & Found Reporting</p>
            <p>✓ Track Your Claim Requests</p>
            <p>✓ Reconnect With Your Belongings</p>
          </div>
        </div>

        <p style={styles.leftFooter}>
          Campus Lost & Found Portal
        </p>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.loginCard}>

          <div style={styles.mobileLogo}>
            <span style={styles.logoIcon}>C</span>
            CampusFind
          </div>

          <div style={styles.heading}>
            <div style={styles.headingIcon}>👋</div>
            <h2>Welcome Back!</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleLogin}>

            <label style={styles.label}>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.submitButton,
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? 'Logging in...' : 'Login to Account →'}
            </button>

          </form>

          <div style={styles.divider}>
            <span>NEW TO CAMPUSFIND?</span>
          </div>

          <p style={styles.registerText}>
            Don't have an account?{' '}
            <Link to="/register" style={styles.link}>
              Create Account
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
    width: '48%',
    background: 'linear-gradient(145deg, #172554, #1d4ed8)',
    color: '#ffffff',
    padding: '40px 7%',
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
    maxWidth: '480px',
    margin: '45px auto'
  },

  illustration: {
    fontSize: '65px',
    background: 'rgba(255,255,255,0.12)',
    width: '110px',
    height: '110px',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '25px',
    marginBottom: '25px'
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
    padding: '35px 20px',
    boxSizing: 'border-box'
  },

  loginCard: {
    width: '100%',
    maxWidth: '420px',
    background: '#ffffff',
    padding: '38px',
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
    marginBottom: '25px'
  },

  heading: {
    textAlign: 'center',
    marginBottom: '30px'
  },

  headingIcon: {
    fontSize: '40px'
  },

  label: {
    display: 'block',
    color: '#334155',
    fontWeight: 'bold',
    fontSize: '14px',
    marginBottom: '9px'
  },

  input: {
    width: '100%',
    padding: '14px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '15px',
    boxSizing: 'border-box',
    marginBottom: '22px',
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
    marginBottom: '8px'
  },

  submitButton: {
    width: '100%',
    background: '#2563eb',
    color: '#ffffff',
    padding: '15px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },

  divider: {
    borderTop: '1px solid #e2e8f0',
    textAlign: 'center',
    marginTop: '30px',
    paddingTop: '20px',
    color: '#94a3b8',
    fontSize: '11px',
    letterSpacing: '1px'
  },

  registerText: {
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
    marginTop: '25px'
  },

  backLink: {
    color: '#64748b',
    textDecoration: 'none',
    fontSize: '14px'
  }
};

export default Login;
