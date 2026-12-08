
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function LostItems() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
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

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/lost-items'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch lost items');
        }

        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error('Error:', error);
        alert('Unable to load lost items. Please check backend server.');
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login first to report a lost item.');
      return;
    }

    const newItem = new FormData();

    newItem.append('itemName', formData.name);
    newItem.append('category', formData.category);
    newItem.append('description', formData.description);
    newItem.append('location', formData.location);
    newItem.append('dateLost', formData.date);

    if (image) {
      newItem.append('image', image);
    }

    try {
      const response = await fetch(
        'http://localhost:5000/api/lost-items',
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

      alert('Lost item reported successfully!');

    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Something went wrong.');
    }
  };

  const filteredItems = items.filter((item) => {
    const itemName = item.itemName || '';

    return (
      itemName.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || item.category === category)
    );
  });

  return (
    <div style={styles.page}>

      <nav style={styles.navbar}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>C</span>
          CampusFind
        </Link>

        <div style={styles.navLinks}>
          <Link to="/dashboard" style={styles.navLink}>Dashboard</Link>
          <Link to="/found-items" style={styles.navLink}>Found Items</Link>
          <Link to="/my-claims" style={styles.navLink}>My Claims</Link>
        </div>
      </nav>

      <header style={styles.hero}>
        <span style={styles.heroTag}>CAMPUS LOST & FOUND</span>
        <h1>🔍 Lost Items</h1>
        <p>
          Lost something on campus? Search for it or report it here.
          Let's help your belongings find their way back.
        </p>

        <button
          onClick={() => setShowForm(!showForm)}
          style={styles.reportButton}
        >
          {showForm ? '✕ Close Form' : '+ Report Lost Item'}
        </button>
      </header>

      {showForm && (
        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.formHeading}>
            <h2>Report a Lost Item</h2>
            <p>Provide the details below to create your report.</p>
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
                placeholder="Where did you lose it?"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label style={styles.label}>Date Lost</label>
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
            placeholder="Describe your lost item..."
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
            Submit Lost Item Report →
          </button>
        </form>
      )}

      <main style={styles.content}>

        <div style={styles.sectionHeading}>
          <div>
            <span style={styles.sectionTag}>FIND YOUR BELONGINGS</span>
            <h2>Recently Reported Lost Items</h2>
            <p>Browse reports or use filters to find an item.</p>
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
            <p style={styles.emptyText}>Loading lost items...</p>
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
                      background: item.status === 'Resolved' ? '#dcfce7' : '#fee2e2',
                      color: item.status === 'Resolved' ? '#15803d' : '#dc2626'
                    }}>
                      {item.status || 'Lost'}
                    </span>
                  </div>

                  <h3 style={styles.itemTitle}>{item.itemName}</h3>

                  <p style={styles.description}>{item.description}</p>

                  <div style={styles.itemInfo}>
                    <p>📍 <strong>Location:</strong> {item.location}</p>
                    <p>📅 <strong>Date:</strong> {new Date(item.dateLost).toLocaleDateString('en-IN')}</p>
                  </div>

                  <button
                    style={styles.detailsButton}
                    onClick={() =>
                      alert(
                        `Item: ${item.itemName}\nContact: ${item.contactName}\nEmail: ${item.contactEmail}`
                      )
                    }
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div style={styles.emptyState}>
              <div style={{ fontSize: '45px' }}>🔎</div>
              <h3>No Lost Items Found</h3>
              <p>Try changing your search or category filter.</p>
            </div>
          )}
        </div>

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

  detailsButton: {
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

  footer: {
    background: '#172554',
    color: '#bfdbfe',
    textAlign: 'center',
    padding: '28px 15px',
    fontSize: '13px'
  }
};

export default LostItems;
