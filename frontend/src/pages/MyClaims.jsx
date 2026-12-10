import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://onrender.com';

function MyClaims() {
  const navigate = useNavigate();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClaims = async () => {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');

      if (!token || !user) {
        alert('Please login first.');
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/claims/my`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.status === 401 || response.status === 403) {
          alert('Session expired or access denied. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
          return;
        }

        if (!response.ok) throw new Error('Failed to fetch your claims');
        setClaims(await response.json());
      } catch (error) {
        console.error('Claims Error:', error);
        alert('Unable to load claims. Please check backend server.');
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, [navigate]);

  const pendingClaims = claims.filter((c) => c.status === 'Pending');
  const approvedClaims = claims.filter((c) => c.status === 'Approved');
  const rejectedClaims = claims.filter((c) => c.status === 'Rejected');

  return (
    <div style={styles.page}>
      <nav style={styles.navbar}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>C</span>
          CampusFind
        </Link>
        <div style={styles.navLinks}>
          <Link to="/dashboard" style={styles.navLink}>Dashboard</Link>
          <Link to="/lost-items" style={styles.navLink}>Lost Items</Link>
          <Link to="/found-items" style={styles.navLink}>Found Items</Link>
        </div>
      </nav>

      <header style={styles.hero}>
        <span style={styles.heroTag}>STUDENT PORTAL</span>
        <h1>📋 My Claims</h1>
        <p>Keep track of your submitted claim requests and their status.</p>
      </header>

      <main style={styles.content}>
        <div style={styles.summaryGrid}>
          <div style={styles.statCard}>
            <h2 style={styles.totalNumber}>{claims.length}</h2>
            <p style={styles.statLabel}>Total Claims</p>
          </div>
          <div style={styles.statCard}>
            <h2 style={{ ...styles.totalNumber, color: '#d97706' }}>{pendingClaims.length}</h2>
            <p style={styles.statLabel}>Pending</p>
          </div>
          <div style={styles.statCard}>
            <h2 style={{ ...styles.totalNumber, color: '#16a34a' }}>{approvedClaims.length}</h2>
            <p style={styles.statLabel}>Approved</p>
          </div>
          <div style={styles.statCard}>
            <h2 style={{ ...styles.totalNumber, color: '#dc2626' }}>{rejectedClaims.length}</h2>
            <p style={styles.statLabel}>Rejected</p>
          </div>
        </div>

        <section style={styles.historySection}>
          <h2>Claim History ({claims.length})</h2>
          {loading ? (
            <p style={styles.emptyText}>Loading your claims...</p>
          ) : claims.length > 0 ? (
            <div style={styles.claimList}>
              {claims.map((claim) => (
                <div style={styles.claimCard} key={claim._id}>
                  <div style={styles.claimHeader}>
                    <h3 style={styles.itemTitle}>
                      {claim.foundItem?.itemName || 'Item Unavailable'}
                    </h3>
                    <span
                      style={{
                        ...styles.statusBadge,
                        background:
                          claim.status === 'Approved'
                            ? '#dcfce7'
                            : claim.status === 'Rejected'
                              ? '#fee2e2'
                              : '#fef3c7',
                        color:
                          claim.status === 'Approved'
                            ? '#15803d'
                            : claim.status === 'Rejected'
                              ? '#b91c1c'
                              : '#b45309'
                      }}
                    >
                      {claim.status || 'Pending'}
                    </span>
                  </div>

                  {claim.foundItem?.image && (
                    <img
                      src={
                        claim.foundItem.image.startsWith('http')
                          ? claim.foundItem.image
                          : `${API_URL}${claim.foundItem.image.startsWith('/') ? '' : '/uploads/'}${claim.foundItem.image}`
                      }
                      alt={claim.foundItem.itemName}
                      style={styles.itemImage}
                    />
                  )}

                  <div style={styles.detailsGrid}>
                    <div style={styles.detailBox}>
                      <span>Student</span>
                      <strong>{claim.studentName}</strong>
                    </div>
                    <div style={styles.detailBox}>
                      <span>Roll Number</span>
                      <strong>{claim.rollNumber}</strong>
                    </div>
                    <div style={styles.detailBox}>
                      <span>Date</span>
                      <strong>
                        {new Date(claim.createdAt).toLocaleDateString('en-IN')}
                      </strong>
                    </div>
                  </div>

                  <div style={styles.reasonBox}>
                    <strong>Claim Reason</strong>
                    <p>{claim.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={styles.emptyText}>You haven't submitted any claims yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#f5f8ff', fontFamily: 'Arial, sans-serif', color: '#172554' },
  navbar: { background: '#ffffff', padding: '17px 7%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', boxShadow: '0 2px 12px rgba(15,23,42,0.06)' },
  logo: { display: 'flex', alignItems: 'center', gap: '10px', color: '#172554', fontSize: '22px', fontWeight: 'bold', textDecoration: 'none' },
  logoIcon: { background: '#2563eb', color: '#ffffff', padding: '8px 12px', borderRadius: '9px' },
  navLinks: { display: 'flex', gap: '20px', flexWrap: 'wrap' },
  navLink: { color: '#334155', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px' },
  hero: { background: 'linear-gradient(120deg, #172554, #1d4ed8)', color: '#ffffff', padding: '45px 7%', textAlign: 'center' },
  heroTag: { display: 'inline-block', color: '#bfdbfe', fontSize: '12px', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '10px' },
  content: { width: '86%', maxWidth: '1100px', margin: '35px auto 60px' },
  summaryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '30px' },
  statCard: { background: '#ffffff', padding: '20px', borderRadius: '14px', boxShadow: '0 6px 20px rgba(15,23,42,0.05)' },
  totalNumber: { margin: '0 0 6px', fontSize: '28px' },
  statLabel: { margin: 0, color: '#64748b', fontSize: '13px' },
  historySection: { background: '#ffffff', padding: '26px', borderRadius: '16px', boxShadow: '0 6px 24px rgba(15,23,42,0.05)' },
  claimList: { display: 'grid', gap: '18px', marginTop: '16px' },
  claimCard: { border: '1px solid #e2e8f0', borderRadius: '12px', padding: '18px' },
  claimHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' },
  itemTitle: { margin: 0, fontSize: '18px' },
  statusBadge: { padding: '5px 12px', borderRadius: '14px', fontSize: '12px', fontWeight: 'bold' },
  itemImage: { width: '100%', maxHeight: '220px', objectFit: 'cover', borderRadius: '10px', marginBottom: '12px' },
  detailsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', marginBottom: '12px' },
  detailBox: { background: '#f8fafc', padding: '10px 12px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px' },
  reasonBox: { background: '#eff6ff', padding: '12px', borderRadius: '8px', fontSize: '14px' },
  emptyText: { color: '#64748b', fontSize: '15px' }
};

export default MyClaims;
