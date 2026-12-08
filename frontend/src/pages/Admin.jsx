
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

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
        fetch('http://localhost:5000/api/claims', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }),
        fetch('http://localhost:5000/api/lost-items'),
        fetch('http://localhost:5000/api/found-items')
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
        `http://localhost:5000/api/claims/${id}`,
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
        `http://localhost:5000/api/found-items/${id}/return`,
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
        `http://localhost:5000/api/lost-items/${id}/resolve`,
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
            </h2>
            <p style={styles.statLabel}>Approved Claims</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statIcon}>❌</span>
              <span style={styles.statCaption}>NOT APPROVED</span>
            </div>
            <h2 style={{ ...styles.statNumber, color: '#dc2626' }}>
              {rejectedClaims}
            </h2>
            <p style={styles.statLabel}>Rejected Claims</p>
          </div>

        </div>

        {/* MANAGE CLAIMS */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>
            <div>
              <span style={styles.sectionTag}>STUDENT REQUESTS</span>
              <h2>📋 Manage Claim Requests</h2>
            </div>
            <span style={styles.countBadge}>{claims.length} Claims</span>
          </div>

          {claims.length === 0 ? (
            <p style={styles.empty}>No claim requests available.</p>
          ) : (
            claims.map(claim => (
              <div style={styles.recordCard} key={claim._id}>
                <div style={styles.recordContent}>
                  <div style={styles.recordHeader}>
                    <h3 style={styles.itemHeading}>
                      {claim.foundItem?.itemName || 'Item Unavailable'}
                    </h3>
                    <Status status={claim.status || 'Pending'} />
                  </div>

                  <div style={styles.detailsGrid}>
                    <p><strong>Student:</strong> {claim.studentName}</p>
                    <p><strong>Email:</strong> {claim.email}</p>
                    <p><strong>Roll Number:</strong> {claim.rollNumber}</p>
                    <p><strong>Claim Date:</strong> {new Date(claim.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>

                  <div style={styles.reasonBox}>
                    <strong>Claim Reason</strong>
                    <p>{claim.reason}</p>
                  </div>
                </div>

                {claim.status === 'Pending' && (
                  <div style={styles.actionGroup}>
                    <button
                      style={styles.approveButton}
                      onClick={() => updateClaimStatus(claim._id, 'Approved')}
                    >
                      ✓ Approve
                    </button>

                    <button
                      style={styles.rejectButton}
                      onClick={() => updateClaimStatus(claim._id, 'Rejected')}
                    >
                      ✕ Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </section>

        {/* MANAGE FOUND ITEMS */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>
            <div>
              <span style={styles.sectionTag}>RECOVERED BELONGINGS</span>
              <h2>🎒 Manage Found Items</h2>
            </div>
            <span style={styles.countBadge}>{foundItems.length} Items</span>
          </div>

          {foundItems.length === 0 ? (
            <p style={styles.empty}>No found items available.</p>
          ) : (
            foundItems.map(item => (
              <div style={styles.recordCard} key={item._id}>
                <div style={styles.recordContent}>
                  <div style={styles.recordHeader}>
                    <h3 style={styles.itemHeading}>{item.itemName}</h3>
                    <Status status={item.status || 'Found'} />
                  </div>

                  {item.image && (
                    <img
                      src={`http://localhost:5000${item.image}`}
                      alt={item.itemName}
                      style={styles.image}
                    />
                  )}

                  <div style={styles.detailsGrid}>
                    <p><strong>Category:</strong> {item.category}</p>
                    <p><strong>Location:</strong> {item.location}</p>
                    <p><strong>Date Found:</strong> {new Date(item.dateFound).toLocaleDateString('en-IN')}</p>
                  </div>

                  <div style={styles.reasonBox}>
                    <strong>Description</strong>
                    <p>{item.description}</p>
                  </div>
                </div>

                {item.status !== 'Returned' ? (
                  <button
                    style={styles.approveButton}
                    onClick={() => markAsReturned(item._id)}
                  >
                    ✓ Mark as Returned
                  </button>
                ) : (
                  <p style={styles.successMessage}>
                    ✓ Item successfully returned.
                  </p>
                )}
              </div>
            ))
          )}
        </section>

        {/* MANAGE LOST ITEMS */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>
            <div>
              <span style={styles.sectionTag}>MISSING BELONGINGS</span>
              <h2>🔍 Manage Lost Items</h2>
            </div>
            <span style={styles.countBadge}>{lostItems.length} Items</span>
          </div>

          {lostItems.length === 0 ? (
            <p style={styles.empty}>No lost items available.</p>
          ) : (
            lostItems.map(item => (
              <div style={styles.recordCard} key={item._id}>
                <div style={styles.recordContent}>
                  <div style={styles.recordHeader}>
                    <h3 style={styles.itemHeading}>{item.itemName}</h3>
                    <Status status={item.status || 'Lost'} />
                  </div>

                  {item.image && (
                    <img
                      src={`http://localhost:5000${item.image}`}
                      alt={item.itemName}
                      style={styles.image}
                    />
                  )}

                  <div style={styles.detailsGrid}>
                    <p><strong>Category:</strong> {item.category}</p>
                    <p><strong>Location:</strong> {item.location}</p>
                    <p><strong>Date Lost:</strong> {new Date(item.dateLost).toLocaleDateString('en-IN')}</p>
                    <p><strong>Contact:</strong> {item.contactName}</p>
                    <p><strong>Email:</strong> {item.contactEmail}</p>
                  </div>

                  <div style={styles.reasonBox}>
                    <strong>Description</strong>
                    <p>{item.description}</p>
                  </div>
                </div>

                {item.status !== 'Resolved' ? (
                  <button
                    style={styles.approveButton}
                    onClick={() => markAsResolved(item._id)}
                  >
                    ✓ Mark as Resolved
                  </button>
                ) : (
                  <p style={styles.successMessage}>
                    ✓ Lost item resolved.
                  </p>
                )}
              </div>
            ))
          )}
        </section>

      </main>

      <footer style={styles.footer}>
        <strong>CampusFind Admin Panel</strong>
        <p>Manage reports. Review claims. Reunite belongings.</p>
        <span>© 2026 CampusFind | Administration</span>
      </footer>

    </div>
  );
}

// STATUS BADGE
function Status({ status }) {
  let background = '#e2e8f0';
  let color = '#334155';

  if (
    status === 'Approved' ||
    status === 'Returned' ||
    status === 'Resolved'
  ) {
    background = '#dcfce7';
    color = '#15803d';
  } else if (status === 'Rejected') {
    background = '#fee2e2';
    color = '#b91c1c';
  } else if (status === 'Pending') {
    background = '#fef3c7';
    color = '#b45309';
  } else {
    background = '#dbeafe';
    color = '#1d4ed8';
  }

  return (
    <span style={{
      background,
      color,
      padding: '7px 13px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 'bold',
      whiteSpace: 'nowrap'
    }}>
      {status}
    </span>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f8ff',
    fontFamily: 'Arial, sans-serif',
    color: '#172554'
  },

  loading: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f5f8ff',
    color: '#172554',
    textAlign: 'center'
  },

  loadingIcon: {
    fontSize: '45px'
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
    fontSize: '21px',
    fontWeight: 'bold',
    textDecoration: 'none'
  },

  logoIcon: {
    background: '#2563eb',
    color: '#ffffff',
    padding: '8px 12px',
    borderRadius: '9px'
  },

  adminLabel: {
    background: '#dbeafe',
    color: '#1d4ed8',
    padding: '5px 9px',
    borderRadius: '6px',
    fontSize: '10px'
  },

  navActions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },

  refreshButton: {
    background: '#eff6ff',
    color: '#1d4ed8',
    border: '1px solid #bfdbfe',
    padding: '11px 17px',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },

  logoutButton: {
    background: '#dc2626',
    color: '#ffffff',
    border: 'none',
    padding: '11px 20px',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },

  hero: {
    background: 'linear-gradient(120deg, #172554, #2563eb)',
    color: '#ffffff',
    padding: '48px 7%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px'
  },

  heroContent: {
    maxWidth: '700px'
  },

  heroTag: {
    color: '#bfdbfe',
    fontSize: '11px',
    letterSpacing: '2px',
    fontWeight: 'bold'
  },

  heroIcon: {
    fontSize: '75px',
    opacity: 0.9
  },

  content: {
    width: '90%',
    maxWidth: '1250px',
    margin: '45px auto 65px'
  },

  sectionHeading: {
    marginBottom: '22px'
  },

  sectionTag: {
    color: '#2563eb',
    fontSize: '11px',
    letterSpacing: '2px',
    fontWeight: 'bold'
  },

  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '18px',
    marginBottom: '42px'
  },

  statCard: {
    background: '#ffffff',
    padding: '22px',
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

  statNumber: {
    color: '#2563eb',
    fontSize: '33px',
    margin: '16px 0 5px'
  },

  statLabel: {
    color: '#64748b',
    fontSize: '13px',
    margin: 0
  },

  section: {
    background: '#ffffff',
    marginBottom: '30px',
    padding: '28px',
    borderRadius: '16px',
    boxShadow: '0 5px 20px rgba(15,23,42,0.05)'
  },

  sectionTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '25px'
  },

  countBadge: {
    background: '#dbeafe',
    color: '#1d4ed8',
    padding: '8px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold'
  },

  recordCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '18px',
    padding: '22px',
    marginBottom: '17px',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    background: '#f8fbff'
  },

  recordContent: {
    flex: '1 1 350px',
    minWidth: 0
  },

  recordHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '15px'
  },

  itemHeading: {
    color: '#172554',
    margin: 0,
    fontSize: '19px'
  },

  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: '4px 15px',
    color: '#475569',
    fontSize: '13px'
  },

  reasonBox: {
    background: '#eff6ff',
    padding: '13px 15px',
    borderRadius: '8px',
    color: '#475569',
    fontSize: '13px',
    lineHeight: '1.6',
    marginTop: '12px'
  },

  image: {
    width: '180px',
    height: '130px',
    objectFit: 'cover',
    borderRadius: '9px',
    marginBottom: '12px'
  },

  actionGroup: {
    display: 'flex',
    gap: '9px',
    flexWrap: 'wrap',
    alignItems: 'flex-start'
  },

  approveButton: {
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    padding: '12px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '13px'
  },

  rejectButton: {
    background: '#dc2626',
    color: '#ffffff',
    border: 'none',
    padding: '12px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '13px'
  },

  successMessage: {
    color: '#15803d',
    background: '#dcfce7',
    padding: '11px 14px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '13px'
  },

  empty: {
    textAlign: 'center',
    color: '#64748b',
    padding: '25px'
  },

  footer: {
    background: '#172554',
    color: '#bfdbfe',
    textAlign: 'center',
    padding: '28px 15px',
    fontSize: '13px'
  }
};

export default Admin;
