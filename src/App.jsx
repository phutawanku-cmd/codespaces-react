import './App.css'

import { useState, useEffect } from 'react'

function App() {

  const [books, setBooks] = useState([])

  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")

  const [cartItems, setCartItems] = useState([])

  const [isCartOpen, setIsCartOpen] = useState(false)

  const [selectedBook, setSelectedBook] = useState(null)

  useEffect(() => {

    const fetchData = async () => {

      try {

        const response = await fetch("https://urban-space-funicular-7vqp7jvj7p99c7xr-5000.app.github.dev/books")

        const result = await response.json()

        setBooks(result.books)

      } catch (err) {

        console.log(err.message)

      } finally {

        setLoading(false)

      }

    }

    fetchData()

  }, [])

  // Filter Search

  const filteredBooks = books.filter(book =>

    book.title.toLowerCase().includes(search.toLowerCase())

  )

  // Add to cart (store items with qty)

  const handleAddToCart = (book) => {

    setCartItems(prev => {

      const found = prev.find(i => i.id === book.id)

      if (found) return prev.map(i => i.id === book.id ? {...i, qty: i.qty + 1} : i)

      return [{ id: book.id, title: book.title, price: book.price, qty: 1 }, ...prev]

    })

    alert(`${book.title} added to cart!`)

  }
 
  // Remove one quantity from cart (or remove item if qty becomes 0)

  const handleRemoveFromCart = (id) => {

    setCartItems(prev => {

      const found = prev.find(i => i.id === id)

      if (!found) return prev

      if (found.qty > 1) return prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i)

      return prev.filter(i => i.id !== id)

    })

  }
 
  // Remove item entirely from cart

  const handleRemoveItemCompletely = (id) => {

    setCartItems(prev => prev.filter(i => i.id !== id))

  }
 
  // derived cart count

  const derivedCartCount = cartItems.reduce((s, it) => s + it.qty, 0)
 
  // View detail in modal

  const handleViewDetail = (book) => {

    setSelectedBook(book)

  }
 
  const handleCloseDetail = () => setSelectedBook(null)
 
  

return (
  <div className="app-wrapper">

    {/* ===== Navbar ===== */}
    <header className="navbar">
      <h1 className="logo">🎬 Movie Ebook</h1>

      <div className="nav-right">
        <div 
          className="cart-badge"
          onClick={() => setIsCartOpen(true)}
        >
          🛒 Cart <span>({derivedCartCount})</span>
        </div>
      </div>
    </header>


    {/* ===== Search ===== */}
    <section className="search-section">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search collections..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button 
            className="clear-btn"
            onClick={() => setSearch('')}
          >
            ✕
          </button>
        )}
      </div>
    </section>


    {/* ===== Content ===== */}
    {loading ? (
      <div className="loading-wrapper">
        <p className="loading">Loading Collection...</p>
      </div>
    ) : (
      <section className="book-container">
        {filteredBooks.map(b => (
          <div className="book-card" key={b.id}>
            
            <div className="img-wrapper">
              <img src={b.image_url} alt={b.title} />
            </div>

            <div className="book-info">
              <h3>{b.title}</h3>
              <p className="author">{b.author}</p>
              <p className="price">${b.price}</p>
            </div>

            <div className="button-group">
              <button
                className="detail-btn"
                onClick={() => handleViewDetail(b)}
              >
                View
              </button>

              <button
                className="cart-btn"
                onClick={() => handleAddToCart(b)}
              >
                Add
              </button>

              {cartItems.some(i => i.id === b.id) && (
                <button
                  className="delete-btn"
                  onClick={() => handleRemoveFromCart(b.id)}
                >
                  Remove
                </button>
              )}
            </div>

          </div>
        ))}
      </section>
    )}


    {/* ===== Detail Modal ===== */}
    {selectedBook && (
      <div className="modal-overlay" onClick={handleCloseDetail}>
        <div 
          className="modal detail-modal"
          onClick={e => e.stopPropagation()}
        >
          <button 
            className="modal-close"
            onClick={handleCloseDetail}
          >
            ×
          </button>

          <img 
            className="modal-book-img"
            src={selectedBook.image_url}
            alt={selectedBook.title}
          />

          <div className="modal-content">
            <h2>{selectedBook.title}</h2>
            <p className="modal-author">{selectedBook.author}</p>
            <p className="modal-price">${selectedBook.price}</p>
            <p className="modal-description">
              {selectedBook.description}
            </p>
          </div>
        </div>
      </div>
    )}


    {/* ===== Cart Modal ===== */}
    {isCartOpen && (
      <div 
        className="modal-overlay"
        onClick={() => setIsCartOpen(false)}
      >
        <div 
          className="modal cart-modal"
          onClick={e => e.stopPropagation()}
        >
          <button 
            className="modal-close"
            onClick={() => setIsCartOpen(false)}
          >
            ×
          </button>

          <h2 className="cart-title">🛍 Shopping Bag</h2>

          {cartItems.length === 0 ? (
            <p className="cart-empty">
              Your bag is empty
            </p>
          ) : (
            <>
              <div className="cart-list">
                {cartItems.map(item => (
                  <div className="cart-item" key={item.id}>

                    <div className="cart-left">
                      <strong>{item.title}</strong>
                      <span className="qty">
                        Qty: {item.qty}
                      </span>
                    </div>

                    <div className="cart-right">
                      <div className="item-price">
                        ${item.price}
                      </div>

                      <div className="cart-actions">
                        <button 
                          onClick={() =>
                            handleAddToCart({
                              id: item.id,
                              title: item.title,
                              price: item.price
                            })
                          }
                        >+</button>

                        <button 
                          onClick={() =>
                            handleRemoveFromCart(item.id)
                          }
                        >-</button>

                        <button 
                          className="delete-btn"
                          onClick={() =>
                            handleRemoveItemCompletely(item.id)
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <strong>
                  Total: $
                  {cartItems
                    .reduce((s,i) =>
                      s + (parseFloat(i.price)||0) * i.qty
                    , 0)
                    .toFixed(2)}
                </strong>
              </div>
            </>
          )}
        </div>
      </div>
    )}

  </div>
)

}

export default App
 