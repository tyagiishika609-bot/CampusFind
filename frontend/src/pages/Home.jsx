
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={styles.page}>

      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>C</span>
          CampusFind
        </Link>

        <div style={styles.navLinks}>
          <a href="#home" style={styles.navLink}>Home</a>
          <a href="#features" style={styles.navLink}>Features</a>
          <a href="#about" style={styles.navLink}>About</a>
        </div>

        <div style={styles.navButtons}>
          <Link to="/login" style={styles.loginButton}>Login</Link>
          <Link to="/register" style={styles.registerButton}>Get Started →</Link>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.tag}>
            ✨ SMART CAMPUS LOST & FOUND PLATFORM
          </div>

          <h1 style={styles.heroTitle}>
            Lost Something?
            <br />
            <span style={{ color: '#2563eb' }}>
              Find It With CampusFind.
            </span>
          </h1>

          <p style={styles.heroText}>
            A smarter way to reconnect students with their lost belongings.
            Report missing items, explore found belongings and get them back
            with ease.
          </p>

          <div style={styles.heroButtons}>
            <Link to="/login" style={styles.primaryButton}>
              Get Started →
            </Link>

            <Link to="/found-items" style={styles.outlineButton}>
              Explore Found Items
            </Link>
          </div>

          <p style={styles.trustText}>
            ✓ Easy Reporting &nbsp; ✓ Secure Claims &nbsp; ✓ Student Friendly
          </p>
        </div>

        <div style={styles.heroVisual}>
          <div style={styles.visualCard}>
            <div style={styles.visualIcon}>🎒</div>
            <h2 style={{ color: '#172554', marginBottom: '8px' }}>
              Lost & Found
            </h2>
            <p style={{ color: '#64748b', margin: 0 }}>
              Your belongings deserve to come back home.
            </p>

            <div style={styles.miniItem}>
              <span style={styles.miniIcon}>⌚</span>
              <div>
                <strong>Wrist Watch</strong>
                <p style={styles.miniText}>Found on Campus</p>
              </div>
              <span style={styles.available}>Found</span>
            </div>

            <div style={styles.miniItem}>
              <span style={styles.miniIcon}>👛</span>
              <div>
                <strong>Wallet</strong>
                <p style={styles.miniText}>Reported Lost</p>
              </div>
              <span style={styles.pending}>Lost</span>
            </div>

            <div style={styles.miniItem}>
              <span style={styles.miniIcon}>📱</span>
              <div>
                <strong>Mobile Phone</strong>
                <p style={styles.miniText}>Claim Submitted</p>
              </div>
              <span style={styles.available}>Claim</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={styles.statsSection}>
        <div style={styles.statBox}>
          <h2>01</h2>
          <p>Report Lost Items</p>
        </div>
        <div style={styles.statBox}>
          <h2>02</h2>
          <p>Explore Found Items</p>
        </div>
        <div style={styles.statBox}>
          <h2>03</h2>
          <p>Reconnect With Owners</p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={styles.featuresSection}>
        <div style={styles.sectionTag}>OUR FEATURES</div>

        <h2 style={styles.sectionTitle}>
          Everything You Need,
          <span style={{ color: '#2563eb' }}> In One Place.</span>
        </h2>

        <p style={styles.sectionText}>
          CampusFind makes managing lost and found belongings simple,
          organized and convenient.
        </p>

        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🔍</div>
            <h3>Report Lost Items</h3>
            <p>
              Submit details and photos of your missing belongings
              so others can help you find them.
            </p>
            <Link to="/login" style={styles.cardLink}>
              Report an Item →
            </Link>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎒</div>
            <h3>Explore Found Items</h3>
            <p>
              Browse found belongings reported by students
              and discover whether your item is available.
            </p>
            <Link to="/found-items" style={styles.cardLink}>
              Explore Items →
            </Link>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🤝</div>
            <h3>Claim Your Belongings</h3>
            <p>
              Submit a claim request and track its progress
              until your belongings are returned.
            </p>
            <Link to="/login" style={styles.cardLink}>
              Submit a Claim →
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={styles.aboutSection}>
        <div style={styles.aboutIcon}>💙</div>

        <div>
          <h2>Making Campus Life Easier</h2>
          <p>
            CampusFind is a centralized campus lost and found portal
            designed to help students report, search and recover
            their belongings through a simple digital platform.
          </p>
          <Link to="/register" style={styles.aboutButton}>
            Join CampusFind →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2>Ready to Find What You Lost?</h2>
        <p>
          Join CampusFind and make your campus a better connected place.
        </p>
        <Link to="/register" style={styles.ctaButton}>
          Create Your Account →
        </Link>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerTop}>
          <div>
            <h2 style={{ marginTop: 0 }}>CampusFind</h2>
            <p style={{ color: '#cbd5e1', maxWidth: '350px' }}>
              Helping campus communities reconnect with their lost belongings.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <p><Link to="/" style={styles.footerLink}>Home</Link></p>
            <p><Link to="/login" style={styles.footerLink}>Login</Link></p>
            <p><Link to="/register" style={styles.footerLink}>Register</Link></p>
            <p><Link to="/found-items" style={styles.footerLink}>Found Items</Link></p>
          </div>
        </div>

        <div style={styles.footerBottom}>
          © 2026 CampusFind | Campus Lost & Found Portal
        </div>
      </footer>

    </div>
  );
}

const styles = {
  page: {
    fontFamily: 'Arial, sans-serif',
    color: '#172554',
    background: '#ffffff',
    overflowX: 'hidden'
  },

  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '18px',
    padding: '18px 7%',
    background: '#ffffff',
    boxShadow: '0 3px 18px rgba(15,23,42,0.07)',
    position: 'relative',
    zIndex: 2
  },

  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#172554',
    fontSize: '23px',
    fontWeight: 'bold',
    textDecoration: 'none'
  },

  logoIcon: {
    background: '#2563eb',
    color: '#ffffff',
    padding: '9px 13px',
    borderRadius: '10px'
  },

  navLinks: {
    display: 'flex',
    gap: '28px',
    flexWrap: 'wrap'
  },

  navLink: {
    color: '#475569',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '14px'
  },

  navButtons: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },

  loginButton: {
    textDecoration: 'none',
    color: '#2563eb',
    fontWeight: 'bold',
    padding: '11px 16px'
  },

  registerButton: {
    background: '#2563eb',
    color: '#ffffff',
    padding: '12px 19px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold'
  },

  hero: {
    background: 'linear-gradient(120deg, #eff6ff, #ffffff 65%, #dbeafe)',
    padding: '85px 8%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '45px'
  },

  heroContent: {
    flex: '1 1 380px',
    maxWidth: '620px'
  },

  tag: {
    display: 'inline-block',
    background: '#dbeafe',
    color: '#1d4ed8',
    padding: '10px 16px',
    borderRadius: '30px',
    fontWeight: 'bold',
    fontSize: '12px',
    letterSpacing: '0.5px'
  },

  heroTitle: {
    fontSize: 'clamp(38px, 5vw, 58px)',
    lineHeight: '1.2',
    margin: '25px 0 18px',
    fontWeight: '800'
  },

  heroText: {
    color: '#64748b',
    fontSize: '17px',
    lineHeight: '1.8',
    maxWidth: '550px'
  },

  heroButtons: {
    display: 'flex',
    gap: '14px',
    flexWrap: 'wrap',
    marginTop: '30px'
  },

  primaryButton: {
    background: '#2563eb',
    color: '#ffffff',
    textDecoration: 'none',
    padding: '15px 24px',
    borderRadius: '8px',
    fontWeight: 'bold'
  },

  outlineButton: {
    background: '#ffffff',
    color: '#2563eb',
    textDecoration: 'none',
    padding: '15px 24px',
    borderRadius: '8px',
    border: '1px solid #2563eb',
    fontWeight: 'bold'
  },

  trustText: {
    color: '#64748b',
    fontSize: '13px',
    marginTop: '25px'
  },

  heroVisual: {
    flex: '1 1 300px',
    maxWidth: '430px',
    margin: 'auto'
  },

  visualCard: {
    background: '#ffffff',
    padding: '30px',
    borderRadius: '20px',
    boxShadow: '0 18px 50px rgba(37,99,235,0.13)',
    textAlign: 'center'
  },

  visualIcon: {
    fontSize: '55px',
    background: '#eff6ff',
    width: '95px',
    height: '95px',
    lineHeight: '95px',
    borderRadius: '50%',
    margin: 'auto'
  },

  miniItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'left',
    padding: '13px',
    background: '#f8fafc',
    borderRadius: '10px',
    marginTop: '13px'
  },

  miniIcon: {
    fontSize: '27px'
  },

  miniText: {
    color: '#64748b',
    fontSize: '12px',
    margin: '5px 0 0'
  },

  available: {
    marginLeft: 'auto',
    color: '#15803d',
    background: '#dcfce7',
    padding: '5px 9px',
    borderRadius: '15px',
    fontSize: '11px',
    fontWeight: 'bold'
  },

  pending: {
    marginLeft: 'auto',
    color: '#b45309',
    background: '#fef3c7',
    padding: '5px 9px',
    borderRadius: '15px',
    fontSize: '11px',
    fontWeight: 'bold'
  },

  statsSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '20px',
    padding: '35px 8%',
    background: '#ffffff'
  },

  statBox: {
    textAlign: 'center',
    padding: '15px'
  },

  featuresSection: {
    padding: '85px 8%',
    background: '#f8fafc',
    textAlign: 'center'
  },

  sectionTag: {
    color: '#2563eb',
    fontWeight: 'bold',
    fontSize: '13px',
    letterSpacing: '2px'
  },

  sectionTitle: {
    fontSize: 'clamp(28px, 4vw, 40px)',
    margin: '15px 0'
  },

  sectionText: {
    color: '#64748b',
    maxWidth: '600px',
    margin: '0 auto 40px',
    lineHeight: '1.7'
  },

  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '25px',
    textAlign: 'left'
  },

  featureCard: {
    background: '#ffffff',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 8px 25px rgba(15,23,42,0.04)'
  },

  featureIcon: {
    fontSize: '35px',
    background: '#eff6ff',
    width: '65px',
    height: '65px',
    lineHeight: '65px',
    textAlign: 'center',
    borderRadius: '12px'
  },

  cardLink: {
    display: 'inline-block',
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: 'bold',
    marginTop: '10px'
  },

  aboutSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    flexWrap: 'wrap',
    padding: '75px 9%',
    background: '#ffffff'
  },

  aboutIcon: {
    fontSize: '65px',
    background: '#eff6ff',
    padding: '25px',
    borderRadius: '20px'
  },

  aboutButton: {
    display: 'inline-block',
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: 'bold',
    marginTop: '10px'
  },

  ctaSection: {
    background: 'linear-gradient(120deg, #1d4ed8, #172554)',
    color: '#ffffff',
    textAlign: 'center',
    padding: '65px 20px'
  },

  ctaButton: {
    display: 'inline-block',
    background: '#ffffff',
    color: '#1d4ed8',
    padding: '14px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    marginTop: '15px'
  },

  footer: {
    background: '#0f172a',
    color: '#ffffff',
    padding: '40px 8% 15px'
  },

  footerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '30px'
  },

  footerLink: {
    color: '#cbd5e1',
    textDecoration: 'none'
  },

  footerBottom: {
    textAlign: 'center',
    borderTop: '1px solid #334155',
    marginTop: '30px',
    paddingTop: '18px',
    color: '#94a3b8',
    fontSize: '13px'
  }
};

export default Home;
