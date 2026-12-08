
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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
        const response = await fetch(
          'http://localhost:5000/api/claims/my',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (response.status === 401 || response.status === 403) {
          alert('Session expired or access denied. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
          return;
        }

        if (!response.ok) {
          throw new Error('Failed to fetch your claims');
        }

        const data = await response.json();
        setClaims(data);

      } catch (error) {
        console.error('Claims Error:', error);
        alert('Unable to load claims. Please check backend server.');
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, [navigate]);

  const pendingClaims = claims.filter(
    (claim) => claim.status === 'Pending'
  );

  const approvedClaims = claims.filter(
    (claim) => claim.status === 'Approved'
  );

  const rejectedClaims = claims.filter(
    (claim) => claim.status === 'Rejected'
  );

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
        <p>
          Keep track of your submitted claim requests and
          stay updated on their approval status.
        </p>
      </header>

      <main style={styles.content}>

        <div style={styles.welcomeSection}>
          <div>
            <span style={styles.sectionTag}>YOUR ACTIVITY</span>
            <h2>Claim Overview</h2>
            <p>Here is the summary of your claim requests.</p>
          </div>
        </div>

        <div style={styles.summaryGrid}>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>📦</span>
              <span style={styles.statCaption}>ALL REQUESTS</span>
            </div>
            <h2 style={styles.totalNumber}>{claims.length}</h2>
            <p style={styles.statLabel}>Total Claims</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>⏳</span>
              <span style={styles.statCaption}>IN REVIEW</span>
            </div>
            <h2 style={{ ...styles.totalNumber, color: '#d97706' }}>
              {pendingClaims.length}
            </h2>
            <p style={styles.statLabel}>Pending Claims</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>✅</span>
              <span style={styles.statCaption}>SUCCESSFUL</span>
            </div>
            <h2 style={{ ...styles.totalNumber, color: '#16a34a' }}>
              {approvedClaims.length}
            </h2>
            <p style={styles.statLabel}>Approved Claims</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>❌</span>
              <span style={styles.statCaption}>NOT APPROVED</span>
            </div>
            <h2 style={{ ...styles.totalNumber, color: '#dc2626' }}>
              {rejectedClaims.length}
            </h2>
            <p style={styles.statLabel}>Rejected Claims</p>
          </div>

        </div>

        <section style={styles.historySection}>
          <div style={styles.historyHeading}>
            <div>
              <span style={styles.sectionTag}>REQUEST DETAILS</span>
              <h2>Claim History</h2>
              <p>View all the claims you have submitted.</p>
            </div>

            <span style={styles.countBadge}>
              {claims.length} Requests
            </span>
          </div>

          {loading ? (
            <div style={styles.emptyState}>
              <div style={{ fontSize: '35px' }}>⏳</div>
              <p>Loading your claims...</p>
            </div>
          ) : claims.length > 0 ? (

            <div style={styles.claimList}>
              {claims.map((claim) => (
                <div style={styles.claimCard} key={claim._id}>

                  <div style={styles.claimHeader}>
                    <div>
                      <span style={styles.itemLabel}>CLAIMED ITEM</span>
                      <h3 style={styles.itemTitle}>
                        {claim.foundItem?.itemName || 'Item Unavailable'}
                      </h3>
                    </div>

                    <span style={{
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
                    }}>
                      {claim.status || 'Pending'}
                    </span>
                  </div>

                  {claim.foundItem?.image && (
                    <img
                      src={`http://localhost:5000${claim.foundItem.image}`}
                      alt={claim.foundItem.itemName}
                      style={styles.itemImage}
                    />
                  )}

                  <div style={styles.detailsGrid}>
                    <div style={styles.detailBox}>
                      <span>👤 Student Name</span>
                      <strong>{claim.studentName}</strong>
                    </div>

                    <div style={styles.detailBox}>
                      <span>🎓 Roll Number</span>
                      <strong>{claim.rollNumber}</strong>
                    </div>

                    <div style={styles.detailBox}>
                      <span>📅 Claim Date</span>
                      <strong>
                        {new Date(claim.createdAt).toLocaleDateString('en-IN')}
                      </strong>
                    </div>
                  </div>

                  <div style={styles.reasonBox}>
                    <strong>Claim Reason</strong>
                    <p>{claim.reason}</p>
                  </div>

                  {claim.status === 'Approved' && (
                    <p style={styles.approvedMessage}>
                      ✓ Your claim has been approved by the administrator.
                    </p>
                  )}

                  {claim.status === 'Rejected' && (
                    <p style={styles.rejectedMessage}>
                      ✕ Your claim was not approved by the administrator.
                    </p>
                  )}

                  {claim.status === 'Pending' && (
                    <p style={styles.pendingMessage}>
                      ⏳ Your claim is waiting for administrator review.
                    </p>
                  )}

                </div>
              ))}
            </div>

          ) : (
            <div style={styles.emptyState}>
              <div style={{ fontSize: '55px' }}>📭</div>
              <h3>No Claims Yet</h3>
              <p>
                You have not submitted any claim requests.
                Explore found items to find your belongings.
              </p>

              <button
                style={styles.exploreButton}
                onClick={() => navigate('/found-items')}
              >
                Explore Found Items →
              </button>
            </div>
          )}
        </section>

      </main>

      <footer style={styles.footer}>
        <strong>CampusFind</strong>
        <p>Helping campus belongings find their way home.</p>
        <span>© 2026 CampusFind | Campus Lost & Found Portal</span>
      </footer>

    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f8ff',
    fontFamily: 'Arial, sans-serif',
    color: '#172554'
  },

  navbar: {
    background: '#ffffff',
    padding: '16px 7%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    boxShadow: '0 2px 12px rgba(15,23,42,0.06)'
  },

  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#172554',
    fontSize: '22px',
    fontWeight: 'bold',
    textDecoration: 'none'
  },

  logoIcon: {
    background: '#2563eb',
    color: '#ffffff',
    padding: '8px 12px',
    borderRadius: '9px'
  },

  navLinks: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '22px'
  },

  navLink: {
    color: '#475569',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '14px'
  },

  hero: {
    background: 'linear-gradient(120deg, #172554, #2563eb)',
    color: '#ffffff',
    padding: '55px 20px',
    textAlign: 'center'
  },

  heroTag: {
    color: '#bfdbfe',
    fontSize: '12px',
    letterSpacing: '2px',
    fontWeight: 'bold'
  },

  content: {
    width: '90%',
    maxWidth: '1200px',
    margin: '45px auto 65px'
  },

  welcomeSection: {
    marginBottom: '25px'
  },

  sectionTag: {
    color: '#2563eb',
    fontSize: '11px',
    letterSpacing: '2px',
    fontWeight: 'bold'
  },

  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  },

  statCard: {
    background: '#ffffff',
    padding: '23px',
    borderRadius: '14px',
    border: '1px solid #e5edff',
    boxShadow: '0 5px 20px rgba(15,23,42,0.05)'
  },

  statTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  statIcon: {
    fontSize: '27px'
  },

  statCaption: {
    color: '#94a3b8',
    fontSize: '10px',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },

  totalNumber: {
    color: '#2563eb',
    fontSize: '34px',
    margin: '17px 0 5px'
  },

  statLabel: {
    color: '#64748b',
    fontSize: '14px',
    margin: 0
  },

  historySection: {
    background: '#ffffff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 5px 20px rgba(15,23,42,0.05)'
  },

  historyHeading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    marginBottom: '28px'
  },

  countBadge: {
    background: '#dbeafe',
    color: '#1d4ed8',
    padding: '9px 15px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '13px'
  },

  claimList: {
    display: 'grid',
    gap: '20px'
  },

  claimCard: {
    padding: '23px',
    border: '1px solid #e2e8f0',
    borderRadius: '13px',
    background: '#f8fbff'
  },

  claimHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '18px'
  },

  itemLabel: {
    color: '#64748b',
    fontSize: '10px',
    letterSpacing: '1px',
    fontWeight: 'bold'
  },

  itemTitle: {
    color: '#172554',
    margin: '7px 0 0',
    fontSize: '20px'
  },

  statusBadge: {
    padding: '8px 15px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap'
  },

  itemImage: {
    width: '120px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '9px',
    marginBottom: '18px'
  },

  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
    marginBottom: '18px'
  },

  detailBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    background: '#ffffff',
    padding: '14px',
    borderRadius: '9px',
    border: '1px solid #e5edff',
    fontSize: '13px',
    color: '#64748b'
  },

  reasonBox: {
    background: '#eff6ff',
    padding: '16px',
    borderRadius: '9px',
    color: '#334155',
    fontSize: '13px',
    lineHeight: '1.6'
  },

  approvedMessage: {
    background: '#dcfce7',
    color: '#15803d',
    padding: '11px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 'bold',
    marginBottom: 0
  },

  rejectedMessage: {
    background: '#fee2e2',
    color: '#b91c1c',
    padding: '11px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 'bold',
    marginBottom: 0
  },

  pendingMessage: {
    background: '#fef3c7',
    color: '#b45309',
    padding: '11px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 'bold',
    marginBottom: 0
  },

  emptyState: {
    textAlign: 'center',
    padding: '45px 15px',
    color: '#64748b'
  },

  exploreButton: {
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    padding: '13px 22px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '12px'
  },

  footer: {
    background: '#172554',
    color: '#bfdbfe',
    textAlign: 'center',
    padding: '28px 15px',
    fontSize: '13px'
  }
};

export default MyClaims;
