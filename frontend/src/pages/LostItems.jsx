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
  const = useState(null);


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
              <div style={styles.card} k
