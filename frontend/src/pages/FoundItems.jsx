
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function FoundItems() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    location: '',
    date: '',
    description: ''
  });

  const [claimData, setClaimData] = useState({
    reason: ''
  });

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/found-items'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch found items');
        }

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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // REPORT FOUND ITEM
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

    if (image) {
      newItem.append('image', image);
    }

    try {
      const response = await fetch(
        'http://localhost:5000/api/found-items',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: newItem
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit report');
      }

      setItems((previousItems) => [data.item, ...previousItems]);

      setFormData({
        name: '',
        category: '',
        location: '',
        date: '',
        description: ''
      });

      setImage(null);
      setShowForm(false);

      alert('Found item reported successfully!');

    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Something went wrong.');
    }
  };

  // SUBMIT CLAIM
  const handleClaimSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login first to claim an item.');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch(
        'http://localhost:5000/api/claims',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            foundItem: selectedItem._id,
            reason: claimData.reason
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Claim submission failed');
      }

      alert('Claim request submitted successfully!');

      setClaimData({ reason: '' });
      setSelectedItem(null);

    } catch (error) {
      console.error('Claim Error:', error);
      alert(error.message || 'Unable to submit claim.');
    }
  };

  const filteredItems = items.filter((item) =>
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
        <p>
          Found something on campus? Report it here and help
          someone reconnect with their belongings.
        </p>

        <button
          style={styles.reportButton}
          onClick={() => setShowForm(!showForm)}
        >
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
              <input
                style={styles.input}
                name="name"
                placeholder="e.g. Black wallet"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label style={styles.label}>Category</label>
              <select
                style={styles.input}
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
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
              <input
                style={styles.input}
                name="location"
                placeholder="Where did you find it?"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label style={styles.label}>Date Found</label>
              <input
                style={styles.input}
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <label style={styles.label}>Description</label>
          <textarea
            style={{ ...styles.input, minHeight: '100px', resize: 'vertical' }}
            name="description"
            placeholder="Describe the found item..."
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Upload Item Image (Optional)</label>
          <input
            style={styles.input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setImage(e.target.files[0] || null)}
          />

          {image && (
            <p style={styles.fileName}>Selected: {image.name}</p>
          )}

          <button type="submit" style={styles.submitButton}>
            Submit Found Item Report →
          </button>
        </form>
      )}

      <main style={styles.content}>

        <div style={styles.sectionHeading}>
          <div>
            <span style={styles.sectionTag}>DISCOVER FOUND BELONGINGS</span>
            <h2>Recently Found Items</h2>
            <p>Browse available items and submit a claim if you recognize yours.</p>
          </div>

          <span style={styles.countBadge}>
            {filteredItems.length} Items
          </span>
        </div>

        <div style={styles.filterBar}>
          <input
            style={styles.searchInput}
            type="text"
            placeholder="🔍 Search by item name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            style={styles.filterSelect}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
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

                {item.image ? (
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.itemName}
                    style={styles.itemImage}
                  />
                ) : (
                  <div style={styles.noImage}>
                    <span>📦</span>
                    <p>No Image Available</p>
                  </div>
                )}

                <div style={styles.cardBody}>
                  <div style={styles.cardTop}>
                    <span style={styles.categoryBadge}>
                      {item.category}
                    </span>

                    <span style={{
                      ...styles.statusBadge,
                      background: item.status === 'Returned' ? '#dcfce7' : '#dbeafe',
                      color: item.status === 'Returned' ? '#15803d' : '#1d4ed8'
                    }}>
                      {item.status || 'Found'}
                    </span>
                  </div>

                  <h3 style={styles.itemTitle}>{item.itemName}</h3>

                  <p style={styles.description}>{item.description}</p>

                  <div style={styles.itemInfo}>
                    <p>📍 <strong>Location:</strong> {item.location}</p>
                    <p>📅 <strong>Date:</strong> {new Date(item.dateFound).toLocaleDateString('en-IN')}</p>
                  </div>

                  {item.status !== 'Returned' ? (
                    <button
                      type="button"
                      style={styles.claimButton}
                      onClick={() => {
                        if (!localStorage.getItem('token')) {
                          alert('Please login first to claim an item.');
                          navigate('/login');
                          return;
                        }

                        setSelectedItem(item);
                      }}
                    >
                      Claim This Item →
                    </button>
                  ) : (
                    <p style={styles.returnedStyle}>
                      ✓ This item has been returned.
                    </p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div style={styles.emptyState}>
              <div style={{ fontSize: '45px' }}>🔎</div>
              <h3>No Found Items Available</h3>
              <p>Try changing your search or category filter.</p>
            </div>
          )}
        </div>

      </main>

      {selectedItem && (
        <div style={styles.overlay}>
          <div style={styles.claimForm}>
            <div style={styles.popupIcon}>🤝</div>

            <h2>Claim Found Item</h2>

            <p style={styles.popupDescription}>
              You are submitting a claim for:
              <strong> {selectedItem.itemName}</strong>
            </p>

            <form onSubmit={handleClaimSubmit}>
              <label style={styles.label}>
                Why does this item belong to you?
              </label>

              <textarea
                style={{ ...styles.input, minHeight: '120px', resize: 'vertical' }}
                name="reason"
                placeholder="Give identification details to help verify your claim..."
                value={claimData.reason}
                onChange={(e) =>
                  setClaimData({ reason: e.target.value })
                }
                required
              />

              <button type="submit" style={styles.claimSubmit}>
                Submit Claim →
              </button>

              <button
                type="button"
                style={styles.cancelButton}
                onClick={() => {
                  setSelectedItem(null);
                  setClaimData({ reason: '' });
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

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

  reportButton: {
    background: '#ffffff',
    color: '#2563eb',
    border: 'none',
    padding: '14px 23px',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '15px'
  },

  form: {
    maxWidth: '760px',
    margin: '30px auto',
    padding: '30px',
    background: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 8px 30px rgba(15,23,42,0.07)',
    boxSizing: 'border-box',
    width: '90%'
  },

  formHeading: {
    marginBottom: '25px'
  },

  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '0 18px'
  },

  label: {
    display: 'block',
    marginBottom: '8px',
    color: '#334155',
    fontSize: '14px',
    fontWeight: 'bold'
  },

  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '18px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    boxSizing: 'border-box',
    fontSize: '14px',
    outlineColor: '#2563eb'
  },

  fileName: {
    color: '#2563eb',
    fontSize: '13px'
  },

  submitButton: {
    width: '100%',
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    padding: '14px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '15px',
    cursor: 'pointer'
  },

  content: {
    width: '90%',
    maxWidth: '1250px',
    margin: '45px auto 65px'
  },

  sectionHeading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    marginBottom: '25px'
  },

  sectionTag: {
    color: '#2563eb',
    fontSize: '11px',
    letterSpacing: '2px',
    fontWeight: 'bold'
  },

  countBadge: {
    background: '#dbeafe',
    color: '#1d4ed8',
    padding: '10px 16px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '13px'
  },

  filterBar: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    marginBottom: '30px'
  },

  searchInput: {
    flex: '1 1 250px',
    padding: '14px',
    border: '1px solid #dbe3f0',
    borderRadius: '9px',
    fontSize: '14px',
    boxSizing: 'border-box',
    background: '#ffffff'
  },

  filterSelect: {
    width: '220px',
    maxWidth: '100%',
    padding: '14px',
    border: '1px solid #dbe3f0',
    borderRadius: '9px',
    fontSize: '14px',
    background: '#ffffff'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px'
  },

  card: {
    background: '#ffffff',
    borderRadius: '15px',
    overflow: 'hidden',
    border: '1px solid #e5edff',
    boxShadow: '0 5px 20px rgba(15,23,42,0.05)'
  },

  itemImage: {
    width: '100%',
    height: '210px',
    objectFit: 'cover'
  },

  noImage: {
    height: '210px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eff6ff',
    color: '#64748b',
    fontSize: '14px'
  },

  cardBody: {
    padding: '20px'
  },

  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px'
  },

  categoryBadge: {
    background: '#dbeafe',
    color: '#1d4ed8',
    padding: '6px 11px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 'bold'
  },

  statusBadge: {
    padding: '6px 11px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 'bold'
  },

  itemTitle: {
    color: '#172554',
    margin: '17px 0 10px',
    fontSize: '20px'
  },

  description: {
    color: '#64748b',
    fontSize: '14px',
    lineHeight: '1.6',
    minHeight: '45px'
  },

  itemInfo: {
    color: '#475569',
    fontSize: '13px',
    lineHeight: '1.5',
    marginTop: '15px'
  },

  claimButton: {
    width: '100%',
    padding: '12px',
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '10px'
  },

  returnedStyle: {
    background: '#dcfce7',
    color: '#15803d',
    padding: '12px',
    borderRadius: '8px',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: '13px'
  },

  emptyText: {
    textAlign: 'center',
    gridColumn: '1 / -1'
  },

  emptyState: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    background: '#ffffff',
    padding: '45px 20px',
    borderRadius: '15px',
    color: '#64748b'
  },

  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,23,42,0.65)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    zIndex: 1000
  },

  claimForm: {
    background: '#ffffff',
    padding: '30px',
    borderRadius: '16px',
    width: '100%',
    maxWidth: '450px',
    boxShadow: '0 10px 35px rgba(0,0,0,0.2)',
    boxSizing: 'border-box'
  },

  popupIcon: {
    fontSize: '38px',
    textAlign: 'center'
  },

  popupDescription: {
    color: '#64748b',
    lineHeight: '1.6',
    marginBottom: '22px'
  },

  claimSubmit: {
    width: '100%',
    padding: '13px',
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },

  cancelButton: {
    width: '100%',
    padding: '12px',
    background: '#eff6ff',
    color: '#334155',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '10px'
  },

  footer: {
    background: '#172554',
    color: '#bfdbfe',
    textAlign: 'center',
    padding: '28px 15px',
    fontSize: '13px'
  }
};

export default FoundItems;
