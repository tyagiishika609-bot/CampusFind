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
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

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
                      src={`${API_URL}${claim.foundItem.image}`}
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
