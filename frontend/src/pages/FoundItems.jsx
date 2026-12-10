import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://onrender.com';

function FoundItems() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const imageState = useState(null);
  const image = imageState.at(0);
  const setImage = imageState.at(1);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    location: '',
    date: '',
    description: ''
  });
  const [claimData, setClaimData] = useState({ reason: '' });

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`${API_URL}/api/found-items`);
        if (!response.ok) throw new Error('Failed to fetch found items');
        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error('Error:', error);
        alert('Unable to load found items. Please check backend server.');
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login first to report a found item.');
      navigate('/login');
      return;
    }

    const newItem = new FormData();
    newItem.append('itemName', formData.name);
    newItem.append('category', formData.category);
    newItem.append('location', formData.location);
    newItem.append('dateFound', formData.date);
    newItem.append('description', formData.description);
    if (image) newItem.append('image', image);

    try {
      const response = await fetch(`${API_URL}/api/found-items`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: newItem
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to submit report');

      setItems((prev) => [data.item, ...prev]);
      setFormData({ name: '', category: '', location: '', date: '', description: '' });
      setImage(null);
      setShowForm(false);
      alert('Found item reported successfully!');
    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Something went wrong.');
    }
  };

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login first to claim an item.');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/claims`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          foundItem: selectedItem._id,
          reason: claimData.reason
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Claim submission failed');

      alert('Claim request submitted successfully!');
      setClaimData({ reason: '' });
      setSelectedItem(null);
    } catch (error) {
      console.error('Claim Error:', error);
      alert(error.message || 'Unable to submit claim.');
    }
  };

  const filteredItems = items.filter(
    (item) =>
      (item.itemName || '').toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || item.category === category)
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
          <Link to="/my-claims" style={styles.navLink}>My Claims</Link>
        </div>
      </nav>

      <header style={styles.hero}>
        <span style={styles.heroTag}>CAMPUS LOST & FOUND</span>
        <h1>📦 Found Items</h1>
        <p>Found something on campus? Report it here and help someone reconnect.</p>
        <button style={styles.reportButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Close Form' : '+ Report Found Item'}
        </button>
      </header>

      {showForm && (
        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.formHeading}>
            <h2>Report a Found Item</h2>
            <p>Share the details of the item you found.</p>
          </div>
          <div style={styles.formGrid}>
            <div>
              <label style={styles.label}>Item Name</label>
              <input style={styles.input} name="name" placeholder="e.g. Black wallet" value={formData.name} onChange={handleChange} required />
            </div>
            <div>
              <label style={styles.label}>Category</label>
              <select style={styles.input} name="category" value={formData.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                <option value="Accessories">Accessories</option>
                <option value="Bags">Bags</option>
                <option value="Books">Books</option>
                <option value="Electronics">Electronics</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={styles.label}>Location</label>
              <input style={styles.input} name="location" placeholder="Where did you find it?" value={formData.location} onChange={handleChange} required />
            </div>
            <div>
              <label style={styles.label}>Date Found</label>
              <input style={styles.input} type="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
          </div>

          <label style={styles.label}>Description</label>
          <textarea style={{ ...styles.input, minHeight: '100px', resize: 'vertical' }} name="description" placeholder="Describe the found item..." value={formData.description} onChange={handleChange} required />

          <label style={styles.label}>Upload Item Image (Optional)</label>
          <input style={styles.input} type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImage(e.target.files[0] || null)} />
          {image && <p style={styles.fileName}>Selected: {image.name}</p>}

          <button type="submit" style={styles.submitButton}>Submit Found Item Report →</button>
        </form>
      )}

      <main style={styles.content}>
        <div style={styles.sectionHeading}>
          <div>
            <span style={styles.sectionTag}>DISCOVER FOUND BELONGINGS</span>
            <h2>Recently Found Items</h2>
            <p>Browse available items or submit a claim.</p>
          </div>
          <span style={styles.countBadge}>{filteredItems.length} Items</span>
        </div>

        <div style={styles.filterBar}>
          <input style={styles.searchInput} type="text" placeholder="🔍 Search by item name..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select style={styles.filterSelect} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Accessories">Accessories</option>
            <option value="Bags">Bags</option>
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={styles.grid}>
          {loading ? (
            <p style={styles.emptyText}>Loading found items...</p>
          ) : filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div style={styles.card} key={item._id}>
                {item.image && (
                  <img
                    src={item.image.startsWith('http') ? item.image : `${API_URL}${item.image.startsWith('/') ? '' : '/uploads/'}${item.image}`}
                    alt={item.itemName}
                    style={styles.cardImage}
                  />
                )}
                <div style={styles.cardTop}>
                  <span style={styles.categoryBadge}>{item.category || 'Other'}</span>
                  <span style={styles.statusBadge}>{item.status || 'Found'}</span>
                </div>
                <h3 style={styles.cardTitle}>{item.itemName}</h3>
                <p style={styles.cardDesc}>{item.description}</p>
                <div style={styles.meta}>
                  <span>📍 {item.location}</span>
                  <span>📅 {item.dateFound ? new Date(item.dateFound).toLocaleDateString('en-IN') : 'N/A'}</span>
                </div>
                {item.status !== 'Returned' && (
                  <button style={styles.claimButton} onClick={() => setSelectedItem(item)}>
                    Claim This Item
                  </button>
                )}
              </div>
            ))
          ) : (
            <p style={styles.emptyText}>No found items available.</p>
          )}
        </div>
      </main>

      {selectedItem && (
        <div style={styles.modalOverlay}>
          <form style={styles.modalCard} onSubmit={handleClaimSubmit}>
            <h3>Claim: {selectedItem.itemName}</h3>
            <label style={styles.label}>Why is this yours?</label>
            <textarea
              style={{ ...styles.input, minHeight: '90px' }}
                            placeholder="Describe unique marks, contents, or where you lost it..."
              value={claimData.reason}
              onChange={(e) => setClaimData({ reason: e.target.value })}
              required
            />
            <div style={styles.modalActions}>
              <button
                type="button"
                style={styles.cancelButton}
                onClick={() => setSelectedItem(null)}
              >
                Cancel
              </button>
              <button type="submit" style={styles.submitButton}>
                Submit Claim
              </button>
            </div>
          </form>
        </div>
      )}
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
  hero: { background: 'linear-gradient(120deg, #172554, #1d4ed8)', color: '#ffffff', padding: '50px 7%', textAlign: 'center' },
  heroTag: { display: 'inline-block', color: '#bfdbfe', fontSize: '12px', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '10px' },
  reportButton: { marginTop: '20px', background: '#ffffff', color: '#1d4ed8', border: 'none', padding: '13px 22px', borderRadius: '8px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' },
  form: { width: '86%', maxWidth: '900px', margin: '30px auto', background: '#ffffff', padding: '30px', borderRadius: '16px', boxShadow: '0 8px 30px rgba(15,23,42,0.06)', boxSizing: 'border-box' },
  formHeading: { marginBottom: '20px' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' },
  label: { display: 'block', color: '#334155', fontWeight: 'bold', fontSize: '13px', marginBottom: '6px' },
  input: { width: '100%', padding: '12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box', marginBottom: '16px' },
  fileName: { fontSize: '13px', color: '#2563eb', marginTop: '-8px', marginBottom: '16px' },
  submitButton: { background: '#2563eb', color: '#ffffff', border: 'none', padding: '14px 22px', borderRadius: '8px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' },
  content: { width: '86%', maxWidth: '1250px', margin: '35px auto 60px' },
  sectionHeading: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', marginBottom: '20px' },
  sectionTag: { display: 'inline-block', color: '#2563eb', fontSize: '12px', letterSpacing: '1.5px', fontWeight: 'bold' },
  countBadge: { background: '#eff6ff', color: '#1d4ed8', padding: '8px 14px', borderRadius: '20px', fontWeight: 'bold', fontSize: '13px' },
  filterBar: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '25px' },
  searchInput: { flex: '1 1 260px', padding: '12px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px' },
  filterSelect: { padding: '12px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', background: '#ffffff' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
  card: { background: '#ffffff', borderRadius: '14px', padding: '20px', boxShadow: '0 6px 24px rgba(15,23,42,0.06)', display: 'flex', flexDirection: 'column', gap: '10px' },
  cardImage: { width: '100%', height: '180px', objectFit: 'cover', borderRadius: '10px' },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  categoryBadge: { background: '#eff6ff', color: '#1d4ed8', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' },
  statusBadge: { background: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' },
  cardTitle: { margin: 0, fontSize: '18px' },
  cardDesc: { margin: 0, color: '#475569', fontSize: '14px', lineHeight: 1.5 },
  meta: { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', color: '#64748b', fontSize: '12px', marginTop: 'auto', paddingTop: '8px', borderTop: '1px solid #f1f5f9' },
  claimButton: { marginTop: '8px', background: '#2563eb', color: '#ffffff', border: 'none', padding: '11px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)', display: 'grid', placeItems: 'center', padding: '20px', zIndex: 50 },
  modalCard: { width: '100%', maxWidth: '460px', background: '#ffffff', padding: '26px', borderRadius: '14px', boxSizing: 'border-box' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px' },
  cancelButton: { background: '#e2e8f0', color: '#1e293b', border: 'none', padding: '12px 18px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  emptyText: { color: '#64748b', fontSize: '15px' }
};

export default FoundItems;

