import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://campusfind-odc7.onrender.com';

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

  const [claimData, setClaimData] = useState({
    reason: ''
  });

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`${API_URL}/api/found-items`);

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
      const response = await fetch(`${API_URL}/api/found-items`, {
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
            <p>Browse availab
