
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const cards = [
    {
      icon: '🔍',
      title: 'Lost Items',
      description: 'Report missing belongings and search for items lost on campus.',
      link: '/lost-items',
      button: 'Explore Lost Items',
      number: '01'
    },
    {
      icon: '📦',
      title: 'Found Items',
      description: 'Browse items found by other students and help reunite them.',
      link: '/found-items',
      button: 'Explore Found Items',
      number: '02'
    },
    {
      icon: '🤝',
      title: 'My Claims',
      description: 'View your submitted claims and track their latest status.',
      link: '/my-claims',
      button: 'Track My Claims',
      number: '03'
    }
  ];

  return (
    <div style={styles.page}>

      <nav style={styles.navbar}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>C</span>
          CampusFind
        </Link>

        <div style={styles.navRight}>
          <span style={styles.studentBadge}>Student Portal</span>
          <button onClick={handleLogout} style={styles.logoutButton}>
            ↪ Logout
          </button>
        </div>
      </nav>

      <main style={styles.main}>

        <section style={styles.hero}>
          <div style={styles.heroContent}>
            <span style={styles.welcomeTag}>STUDENT DASHBOARD</span>

            <h1>
              Welcome back,
              <br />
              <span style={{ color: '#bfdbfe' }}>
                {user?.fullName || 'Student'}!
              </span>
              {' '}👋
            </h1>

            <p>
              Everything you need to report, discover and recover
              belongings on your campus — all in one place.
            </p>

            <div style={styles.heroActions}>
              <Link to="/lost-items" style={styles.heroButton}>
                + Report Lost Item
              </Link>

              <Link to="/found-items" style={styles.heroOutlineButton}>
                Explore Found Items →
              </Link>
            </div>
          </div>

          <div style={styles.heroIllustration}>
            <div style={styles.illustrationCircle}>
              <span>🎒</span>
            </div>
            <div style={styles.floatingCard}>
              <span>✓</span> Campus community helping each other
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.sectionHeading}>
            <div>
              <span style={styles.sectionTag}>YOUR WORKSPACE</span>
              <h2>Manage Your Activities</h2>
              <p>Choose what you want to do today.</p>
            </div>
          </div>

          <div style={styles.cardGrid}>
            {cards.map((card) => (
              <div key={card.number} style={styles.card}>
                <div style={styles.cardTop}>
                  <div style={styles.cardIcon}>{card.icon}</div>
                  <span style={styles.cardNumber}>{card.number}</span>
                </div>

                <h3>{card.title}</h3>
                <p>{card.description}</p>

                <Link to={card.link} style={styles.cardLink}>
                  {card.button} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.quickSection}>
          <div>
            <span style={styles.sectionTag}>GET STARTED</span>
            <h2>Quick Actions</h2>
            <p>Take a step towards finding or returning an item.</p>
          </div>

          <div style={styles.quickGrid}>
            <Link to="/lost-items" style={styles.quickCard}>
              <span style={styles.quickIcon}>🔎</span>
              <div>
                <h3>Report a Lost Item</h3>
                <p>Tell the campus about something you've lost.</p>
              </div>
              <span style={styles.arrow}>→</span>
            </Link>

            <Link to="/found-items" style={styles.quickCard}>
              <span style={styles.quickIcon}>📋</span>
              <div>
                <h3>Report a Found Item</h3>
                <p>Help someone get their belongings back.</p>
              </div>
              <span style={styles.arrow}>→</span>
            </Link>

            <Link to="/my-claims" style={styles.quickCard}>
              <span style={styles.quickIcon}>📑</span>
              <div>
                <h3>Track Your Claims</h3>
                <p>Check the progress of your claim requests.</p>
              </div>
              <span style={styles.arrow}>→</span>
            </Link>
          </div>
        </section>

      </main>

      <footer style={styles.footer}>
        <Link to="/" style={styles.footerLogo}>CampusFind</Link>
        <p>Making campus a better place, one returned item at a time.</p>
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
    padding: '17px 7%',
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

  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '18px'
  },

  studentBadge: {
    color: '#2563eb',
    background: '#eff6ff',
    padding: '9px 14px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: 'bold'
  },

  logoutButton: {
    background: '#fff1f2',
    color: '#e11d48',
    border: '1px solid #ffe4e6',
    padding: '10px 18px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },

  main: {
    width: '86%',
    maxWidth: '1250px',
    margin: '35px auto 60px'
  },

  hero: {
    background: 'linear-gradient(120deg, #172554, #1d4ed8)',
    borderRadius: '22px',
    padding: '50px',
    color: '#ffffff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '30px',
    flexWrap: 'wrap',
    boxSizing: 'border-box'
  },

  heroContent: {
    flex: '1 1 400px',
    maxWidth: '620px'
  },

  welcomeTag: {
    display: 'inline-block',
    color: '#bfdbfe',
    fontSize: '12px',
    letterSpacing: '2px',
    fontWeight: 'bold',
    marginBottom: '15px'
  },

  heroActions: {
    display: 'flex',
    gap: '13px',
    flexWrap: 'wrap',
    marginTop: '25px'
  },

  heroButton: {
    background: '#ffffff',
    color: '#1d4ed8',
    padding: '13px 19px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '14px'
  },

  heroOutlineButton: {
    color: '#ffffff',
    border: '1px solid rgba(255,255,255,0.5)',
    padding: '13px 19px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '14px'
  },

  heroIllustration: {
    flex: '1 1 220px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    minHeight: '190px'
  },

  illustrationCircle: {
    width: '175px',
    height: '175px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.13)',
    border: '1px solid rgba(255,255,255,0.2)',
    display: 'grid',
    placeItems: 'center',
    fontSize: '85px'
  },

  floatingCard: {
    position: 'absolute',
    bottom: '0',
    background: '#ffffff',
    color: '#1e40af',
    padding: '12px 15px',
    borderRadius: '10px',
    fontSize: '12px',
    fontWeight: 'bold',
    boxShadow: '0 5px 20px rgba(0,0,0,0.15)'
  },

  section: {
    marginTop: '55px'
  },

  sectionHeading: {
    marginBottom: '25px'
  },

  sectionTag: {
    color: '#2563eb',
    fontSize: '11px',
    letterSpacing: '2px',
    fontWeight: 'bold'
  },

  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '22px'
  },

  card: {
    background: '#ffffff',
    padding: '27px',
    borderRadius: '16px',
    border: '1px solid #e5edff',
    boxShadow: '0 5px 20px rgba(15,23,42,0.04)'
  },

  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  cardIcon: {
    width: '55px',
    height: '55px',
    background: '#eff6ff',
    borderRadius: '13px',
    display: 'grid',
    placeItems: 'center',
    fontSize: '27px'
  },

  cardNumber: {
    color: '#cbd5e1',
    fontSize: '22px',
    fontWeight: 'bold'
  },

  cardLink: {
    display: 'inline-block',
    color: '#2563eb',
    fontWeight: 'bold',
    textDecoration: 'none',
    marginTop: '12px',
    fontSize: '14px'
  },

  quickSection: {
    marginTop: '55px'
  },

  quickGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '15px',
    marginTop: '23px'
  },

  quickCard: {
    background: '#ffffff',
    border: '1px solid #e5edff',
    borderRadius: '13px',
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    textDecoration: 'none',
    color: '#172554'
  },

  quickIcon: {
    fontSize: '27px',
    background: '#eff6ff',
    padding: '12px',
    borderRadius: '10px'
  },

  arrow: {
    color: '#2563eb',
    fontSize: '22px',
    marginLeft: 'auto'
  },

  footer: {
    background: '#172554',
    color: '#bfdbfe',
    textAlign: 'center',
    padding: '28px 15px',
    fontSize: '13px'
  },

  footerLogo: {
    color: '#ffffff',
    fontSize: '20px',
    fontWeight: 'bold',
    textDecoration: 'none'
  }
};

export default Dashboard;
