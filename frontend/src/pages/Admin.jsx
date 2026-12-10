import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://campusfind-odc7.onrender.com';

function Admin() {
  const navigate = useNavigate();

  const [claims, setClaims] = useState([]);
  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');

    if (!token || !savedUser) {
      navigate('/login');
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      if (user.role !== 'admin') {
        alert('Access denied! Admin only.');
        navigate('/dashboard');
        return;
      }

      fetchAdminData();
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  }, []);

  // FETCH ADMIN DATA
  const fetchAdminData = async () => {
    try {
      const [claimsRes, lostRes, foundRes] = await Promise.all([
        fetch(`${API_URL}/api/claims`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }),
        fetch(`${API_URL}/api/lost-items`),
        fetch(`${API_URL}/api/found-items`)
      ]);

      if (claimsRes.status === 401 || claimsRes.status === 403) {
        alert('Session expired or access denied. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        return;
      }

      if (!claimsRes.ok || !lostRes.ok || !foundRes.ok) {
        throw new Error('Failed to fetch admin data');
      }

      const claimsData = await claimsRes.json();
      const lostData = await lostRes.json();
      const foundData = await foundRes.json();

      setClaims(claimsData);
      setLostItems(lostData);
      setFoundItems(foundData);

    } catch (error) {
      console.error('Admin Error:', error);
      alert('Unable to load admin dashboard.');
    } finally {
      setLoading(false);
    }
  };

  // APPROVE / REJECT CLAIM
  const updateClaimStatus = async (id, status) => {
    try {
      const response = await fetch(
        `${API_URL}/api/claims/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update claim');
      }

      alert(data.message);
      await fetchAdminData();

    } catch (error) {
      console.error('Update Error:', error);
      alert(error.message);
    }
  };

  // MARK FOUND ITEM AS RETURNED
  const markAsReturned = async (id) => {
    const confirmReturn = window.confirm(
      'Are you sure this item has been returned to its owner?'
    );

    if (!confirmReturn) return;

    try {
      const response = await fetch(
        `${API_URL}/api/found-items/${id}/return`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to mark item as returned');
      }

      alert(data.message);
      await fetchAdminData();

    } catch (error) {
      console.error('Return Error:', error);
      alert(error.message);
    }
  };

  // MARK LOST ITEM AS RESOLVED
  const markAsResolved = async (id) => {
    const confirmResolve = window.confirm(
      'Are you sure this lost item has been resolved?'
    );

    if (!confirmResolve) return;

    try {
      const response = await fetch(
        `${API_URL}/api/lost-items/${id}/resolve`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to resolve lost item');
      }

      alert(data.message);
      await fetchAdminData();

    } catch (error) {
      console.error('Resolve Error:', error);
      alert(error.message);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const pendingClaims = claims.filter(
    claim => claim.status === 'Pending'
  ).length;

  const approvedClaims = claims.filter(
    claim => claim.status === 'Approved'
  ).length;

  const rejectedClaims = claims.filter(
    claim => claim.status === 'Rejected'
  ).length;

  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.loadingIcon}>🛡️</div>
        <h2>Loading Admin Dashboard...</h2>
        <p>Please wait while we prepare your dashboard.</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>

      <nav style={styles.navbar}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>C</span>
          CampusFind
          <span style={styles.adminLabel}>ADMIN</span>
        </Link>

        <div style={styles.navActions}>
          <button style={styles.refreshButton} onClick={fetchAdminData}>
            ↻ Refresh Data
          </button>

          <button style={styles.logoutButton} onClick={handleLogout}>
            Logout →
          </button>
        </div>
      </nav>

      <header style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroTag}>ADMINISTRATION PANEL</span>
          <h1>Welcome, Administrator! 🛡️</h1>
          <p>
            Manage campus lost and found reports, review student claims,
            and keep track of item recovery.
          </p>
        </div>

        <div style={styles.heroIcon}>📊</div>
      </header>

      <main style={styles.content}>

        <div style={styles.sectionHeading}>
          <div>
            <span style={styles.sectionTag}>OVERVIEW</span>
            <h2>Dashboard Statistics</h2>
            <p>Quick summary of CampusFind activities.</p>
          </div>
        </div>

        <div style={styles.statsGrid}>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>🔍</span>
              <span style={styles.statCaption}>LOST REPORTS</span>
            </div>
            <h2 style={styles.statNumber}>{lostItems.length}</h2>
            <p style={styles.statLabel}>Total Lost Items</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>🎒</span>
              <span style={styles.statCaption}>FOUND REPORTS</span>
            </div>
            <h2 style={styles.statNumber}>{foundItems.length}</h2>
            <p style={styles.statLabel}>Total Found Items</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>📋</span>
              <span style={styles.statCaption}>ALL REQUESTS</span>
            </div>
            <h2 style={styles.statNumber}>{claims.length}</h2>
            <p style={styles.statLabel}>Total Claims</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>⏳</span>
              <span style={styles.statCaption}>IN REVIEW</span>
            </div>
            <h2 style={{ ...styles.statNumber, color: '#d97706' }}>
              {pendingClaims}
            </h2>
            <p style={styles.statLabel}>Pending Claims</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>✅</span>
              <span style={styles.statCaption}>SUCCESSFUL</span>
            </div>
            <h2 style={{ ...styles.statNumber, color: '#16a34a' }}>
              {approvedClaims}
