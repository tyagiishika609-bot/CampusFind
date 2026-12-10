import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://onrender.com';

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
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  }, []);

  const fetchAdminData = async () => {
    try {
      const [claimsRes, lostRes, foundRes] = await Promise.all([
        fetch(`${API_URL}/api/claims`, {
          headers: { Authorization: `Bearer ${token}` }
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

      setClaims(await claimsRes.json());
      setLostItems(await lostRes.json());
      setFoundItems(await foundRes.json());
    } catch (error) {
      console.error('Admin Error:', error);
      alert('Unable to load admin dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const updateClaimStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/api/claims/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update claim');
      alert(data.message);
      await fetchAdminData();
    } catch (error) {
      alert(error.message);
    }
  };

  const markAsReturned = async (id) => {
    if (!window.confirm('Mark this found item as returned?')) return;
    try {
      const response = await fetch(`${API_URL}/api/found-items/${id}/return`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update item');
      alert(data.message);
      await fetchAdminData();
    } catch (error) {
      alert(error.message);
    }
  };

  const markAsResolved = async (id) => {
    if (!window.confirm('Mark this lost item as resolved?')) return;
    try {
      const response = await fetch(`${API_URL}/api/lost-items/${id}/resolve`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to resolve item');
      alert(data.message);
      await fetchAdminData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const pendingClaims = claims.filter((c) => c.status === 'Pending').length;
  const approvedClaims = claims.filter((c) => c.status === 'Approved').length;
  const rejectedClaims = claims.filter((c) => c.status === 'Rejected').length;

  if (loading) {
    return (
      <div style={styles.loading}>
        <h2>Loading Admin Dashboard...</h2>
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
          <button style={styles.refreshButton} onClick={fetchAdminData}>↻ Refresh</button>
          <button style={styles.logoutButton} onClick={handleLogout}>Logout →</button>
        </div>
      </nav>

      <main style={styles.content}>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}><h2>{lostItems.length}</h2><p>Lost Items</p></div>
          <div style={styles.statCard}><h2>{foundItems.length}</h2><p>Found Items</p></div>
          <div style={styles.statCard}><h2 style={{ color: '#d97706' }}>{pendingClaims}</h2><p>Pending Claims</p></div>
          <div style={styles.statCard}><h2 style={{ color: '#16a34a' }}>{approvedClaims}</h2><p>Approved Claims</p></div>
          <div style={styles.statCard}><h2 style={{ color: '#dc2626' }}>{rejectedClaims}</h2><p>Rejected Claims</p></div>
        </div>

        <section style={styles.section}>
          <h2>Claims</h2>
          {claims.map((claim) => (
            <div key={claim._id} style={styles.row}>
              <div>
                <strong>{claim.foundItem?.itemName || 'Item'}</strong> — {claim.studentName} ({claim.status})
                <p style={styles.subText}>{claim.reason}</p>
              </div>
              <div style={styles.actions}>
                <button style={styles.approveBtn} onClick={() => updateClaimStatus(claim._id, 'Approved')}>Approve</button>
                <button style={styles.rejectBtn} onClick={() => updateClaimStatus(claim._id, 'Rejected')}>Reject</button>
              </div>
            </div>
          ))}
        </section>

        <section style={styles.section}>
          <h2>Found Items</h2>
          {foundItems.map((item) => (
            <div key={item._id} style={styles.row}>
              <div>
                <strong>{item.itemName}</strong> — {item.status}
              </div>
              {item.status !== 'Returned' && (
                <button style={styles.approveBtn} onClick={() => markAsReturned(item._id)}>Mark Returned</button>
              )}
            </div>
          ))}
        </section>

        <section style={styles.section}>
          <h2>Lost Items</h2>
          {lostItems.map((item) => (
            <div key={item._id} style={styles.row}>
              <div>
                <strong>{item.itemName}</strong> — {item.status}
              </div>
              {item.status !== 'Resolved' && (
                <button style={styles.approveBtn} onClick={() => markAsResolved(item._id)}>Mark Resolved</button>
              )}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

const styles = {
  loading: { minHeight: '100vh', display: 'grid', placeItems: 'center', fontFamily: 'Arial, sans-serif' },
  page: { minHeight: '100vh', background: '#f5f8ff', fontFamily: 'Arial, sans-serif', color: '#172554' },
  navbar: { background: '#ffffff', padding: '17px 7%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', boxShadow: '0 2px 12px rgba(15,23,42,0.06)' },
  logo: { display: 'flex', alignItems: 'center', gap: '10px', color: '#172554', fontSize: '20px', fontWeight: 'bold', textDecoration: 'none' },
  logoIcon: { background: '#2563eb', color: '#ffffff', padding: '7px 11px', borderRadius: '8px' },
  adminLabel: { background: '#eff6ff', color: '#1d4ed8', fontSize: '11px', padding: '4px 8px', borderRadius: '10px' },
  navActions: { display: 'flex', gap: '10px' },
  refreshButton: { background: '#eff6ff', color: '#1d4ed8', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  logoutButton: { background: '#fee2e2', color: '#b91c1c', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  content: { width: '86%', maxWidth: '1150px', margin: '30px auto 60px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px', marginBottom: '26px' },
  statCard: { background: '#ffffff', padding: '18px', borderRadius: '12px', boxShadow: '0 4px 16px rgba(15,23,42,0.05)' },
  section: { background: '#ffffff', padding: '22px', borderRadius: '14px', marginBottom: '20px', boxShadow: '0 4px 16px rgba(15,23,42,0.05)' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', padding: '12px 0', borderTop: '1px solid #f1f5f9' },
  subText: { margin: '4px 0 0', color: '#64748b', fontSize: '13px' },
  actions: { display: 'flex', gap: '8px' },
  approveBtn: { background: '#16a34a', color: '#ffffff', border: 'none', padding: '8px 12px', borderRadius: '7px', fontWeight: 'bold', cursor: 'pointer' },
  rejectBtn: { background: '#dc2626', color: '#ffffff', border: 'none', padding: '8px 12px', borderRadius: '7px', fontWeight: 'bold', cursor: 'pointer' }
};

export default Admin;
