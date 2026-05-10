import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeCategory, setActiveCategory] = useState('semua')
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState([])
  const [notification, setNotification] = useState('')

  const menuItems = [
    { id: 1, name: 'Siomai Udang', price: 'Rp 20.000', availability: 20, category: 'dimsum', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 2, name: 'Siomai Ayam', price: 'Rp 20.000', availability: 20, category: 'dimsum', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 3, name: 'Siomai Kepiting', price: 'Rp 20.000', availability: 20, category: 'dimsum', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 4, name: 'Hakau (Har Gou)', price: 'Rp 20.000', availability: 20, category: 'dimsum', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 5, name: 'Xiao Long Bao', price: 'Rp 20.000', availability: 20, category: 'dimsum', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 6, name: 'Dumpling Ayam', price: 'Rp 20.000', availability: 20, category: 'dimsum', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 7, name: 'Cakwe', price: 'Rp 15.000', availability: 20, category: 'goreng', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 8, name: 'Es Teh Manis', price: 'Rp 8.000', availability: 20, category: 'minuman', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 9, name: 'Es Jeruk', price: 'Rp 10.000', availability: 20, category: 'minuman', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' },
    { id: 10, name: 'Puding', price: 'Rp 12.000', availability: 20, category: 'dessert', image: 'https://akcdn.detik.net.id/visual/2025/09/24/ilustrasi-dimsum-1758702894858_11.jpeg?w=720&q=90' }
  ]

  const categories = [
    { id: 'semua', name: 'Semua' },
    { id: 'dimsum', name: 'Dimsum' },
    { id: 'goreng', name: 'Goreng' },
    { id: 'minuman', name: 'Minuman' },
    { id: 'dessert', name: 'Dessert' }
  ]

  const categoryMap = {
    'semua': ['all'],
    'dimsum': ['siomai', 'hakau', 'xiao long bao', 'dumpling'],
    'goreng': ['cakwe'],
    'minuman': ['es teh', 'es jeruk'],
    'dessert': ['puding']
  }

  const filteredMenu = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'semua' || 
      categoryMap[activeCategory].some(keyword => 
        item.name.toLowerCase().includes(keyword)
      )
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = (item) => {
    setCart([...cart, item])
    showNotification(`${item.name} ditambahkan ke keranjang`)
  }

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(''), 3000)
  }

  return (
    <div className="app">
      {/* Notification */}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo-container">
            <div className="logo">
              <span>QR</span>
            </div>
            <div className="brand">
              <div className="brand-name">QR SmartOrder</div>
              <div className="restaurant-name">AYCE Dimsum Restaurant</div>
            </div>
          </div>
        </div>
        <div className="nav-right">
          <div className="search-bar">
            <span className="material-icons">search</span>
            <input 
              type="text" 
              placeholder="mau makan apa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="table-indicator">
            <span className="material-icons">table_restaurant</span>
            <span>Meja 12</span>
          </div>
          <div className="cart-icon" onClick={() => showNotification('Keranjang belanja Anda kosong')}>
            <span className="material-icons">shopping_cart</span>
          </div>
        </div>
      </nav>

      {/* Category Menu */}
      <div className="category-menu">
        {categories.map(category => (
          <button 
            key={category.id}
            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="main-content">
        <div className="menu-header">
          <h2>Semua Menu</h2>
          <span className="menu-count">{filteredMenu.length} menu tersedia.</span>
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {filteredMenu.map(item => (
            <div key={item.id} className="menu-card">
              <img 
                src={item.image} 
                alt={item.name} 
                className="menu-image"
              />
              <div className="menu-info">
                <div className="menu-price">{item.price}</div>
                <div className="menu-name">{item.name}</div>
                <div className="menu-availability">Tersedia : {item.availability}</div>
                <button className="order-btn" onClick={() => addToCart(item)}>
                  <span className="material-icons">add</span>
                  Pesan
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
