import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://onrender.com';

function LostItems() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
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

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`${API_URL}/api/lost-items`);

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
      const response = await fetch(`${API_URL}/api/lost-items`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: newItem
      });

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
                {item.image && (
                  <img
                    src={
                      item.image.startsWith('http')
                        ? item.image
                        : `${API_URL}${item.image.startsWith('/') ? '' : '/uploads/'}${item.image}`
                    }
                    alt={item.itemName}
                    style={styles.cardImage}
                  />
                )}

                <div style={styles.cardTop}>
                  <span style={styles.categoryBadge}>
                    {item.category || 'Other'}
                  </span>
                  <span style={styles.statusBadge}>
                    {item.status || 'Lost'}
                  </span>
                </div>

                <h3 style={styles.cardTitle}>{item.itemName}</h3>
                <p style={styles.cardDesc}>{item.description}</p>

                <div style={styles.meta}>
                  <span>📍 {item.location}</span>
                  <span>
                    📅{' '}
                    {item.dateLost
                      ? new Date(item.dateLost).toLocaleDateString('en-IN')
                      : 'N/A'}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p style={styles.emptyText}>No lost items found.</p>
          )}
        </div>
      </main>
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
  navLinks: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap'
  },
  navLink: {
    color: '#334155',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '14px'
  },
  hero: {
    background: 'linear-gradient(120deg, #172554, #1d4ed8)',
    color: '#ffffff',
    padding: '50px 7%',
    textAlign: 'center'
  },
  heroTag: {
    display: 'inline-block',
    color: '#bfdbfe',
    fontSize: '12px',
    letterSpacing: '2px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  reportButton: {
    marginTop: '20px',
    background: '#ffffff',
    color: '#1d4ed8',
    border: 'none',
    padding: '13px 22px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer'
  },
  form: {
    width: '86%',
    maxWidth: '900px',
    margin: '30px auto',
    background: '#ffffff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 8px 30px rgba(15,23,42,0.06)',
    boxSizing: 'border-box'
  },
  formHeading: {
    marginBottom: '20px'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px'
  },
  label: {
    display: 'block',
    color: '#334155',
    fontWeight: 'bold',
    fontSize: '13px',
    marginBottom: '6px'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '14px',
    boxSizing: 'border-box',
    marginBottom: '16px'
  },
  fileName: {
    fontSize: '13px',
    color: '#2563eb',
    marginTop: '-8px',
    marginBottom: '16px'
  },
  submitButton: {
    background: '#2563eb',
    color: '#ffffff',
    border: 'none',
    padding: '14px 22px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer'
  },
  content: {
    width: '86%',
    maxWidth: '1250px',
    margin: '35px auto 60px'
  },
  sectionHeading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    marginBottom: '20px'
  },
  sectionTag: {
    display: 'inline-block',
    color: '#2563eb',
    fontSize: '12px',
    letterSpacing: '1.5px',
    fontWeight: 'bold'
  },
  countBadge: {
    background: '#eff6ff',
    color: '#1d4ed8',
    padding: '8px 14px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '13px'
  },
  filterBar: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '25px'
  },
  searchInput: {
    flex: '1 1 260px',
    padding: '12px 14px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '14px'
  },
  filterSelect: {
    padding: '12px 14px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '14px',
    background: '#ffffff'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px'
  },
  card: {
    background: '#ffffff',
    borderRadius: '14px',
    padding: '20px',
    boxShadow: '0 6px 24px rgba(15,23,42,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  cardImage: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '10px'
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  categoryBadge: {
    background: '#eff6ff',
    color: '#1d4ed8',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  statusBadge: {
    background: '#fef3c7',
    color: '#b45309',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  cardTitle: {
    margin: 0,
    fontSize: '18px'
  },
  cardDesc: {
    margin: 0,
    color: '#475569',
    fontSize: '14px',
    lineHeight: 1.5
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '8px',
    color: '#64748b',
    fontSize: '12px',
    marginTop: 'auto',
    paddingTop: '8px',
    borderTop: '1px solid #f1f5f9'
  },
  emptyText: {
    color: '#64748b',
    fontSize: '15px'
  }
};

export default LostItems;

