import './App.css'
import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Shop from './Shop'
import Product from './Product'
import About from './About'
import Contact from './Contact'
import Cart from './Cart'
import products from './data/products.json'

function Home({ addToCart }) {
  const [quantities, setQuantities] = useState({
    gluegun: 1,
    staplegun: 1,
    kakidenim: 1
  })

  const featuredProducts = products.filter((product) =>
    ['gluegun', 'staplegun', 'kakidenim'].includes(product.id)
  )

  return (
    <>
      <main>
        <h2>REDEFINING MODERN UPHOLSTERY</h2>
      </main>

      <section className="featured">
        <div className="featured-heading">
          <h2>FEATURED PRODUCTS</h2>
          <Link to="/shop" className="shop-button">
            SHOP NOW
          </Link>
        </div>

        <div className="products">
          {featuredProducts.map((product) => (
            <div className="product" key={product.id}>
              <Link to={`/shop/${product.id}`}>
                <img src={product.image} alt={product.name} />
              </Link>

              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>

              <div className="product-actions">
                <input
                  type="number"
                  min="1"
                  value={quantities[product.id]}
                  aria-label={`${product.name} quantity`}
                  onChange={(event) =>
                    setQuantities({
                      ...quantities,
                      [product.id]: Math.max(1, Math.floor(Number(event.target.value)))
                    })
                  }
                />

                <button
                  type="button"
                  onClick={() => addToCart(product, quantities[product.id])}
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="questions">
        <div className="questions-text">
          <h2>ASK QUESTIONS<br />HERE!!!!!</h2>
          <p>Any issues or concerns please feel free to reach out</p>
        </div>

        <form className="contact-form">
          <p>Name</p>

          <div className="name-fields">
            <div>
              <label htmlFor="first-name">First Name</label>
              <input id="first-name" type="text" required />
            </div>

            <div>
              <label htmlFor="last-name">Last Name</label>
              <input id="last-name" type="text" required />
            </div>
          </div>

          <label htmlFor="email">Email</label>
          <input id="email" type="email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" required />

          <button type="button">SEND</button>
        </form>
      </section>
    </>
  )
}

function Header() {
  return (
    <header>
      <h1>UPHOLSTERY OUTLET</h1>

      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/cart">Cart</Link></li>
        </ul>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div>
        <h3>UPHOLSTERY OUTLET</h3>
        <p>347 - 696 - 5149</p>
      </div>

      <div>
        <h3>AWADSALICK1@GMAIL.COM</h3>
        <p>718-607-1541</p>
      </div>
    </footer>
  )
}

function App() {
  const [cart, setCart] = useState([])

  function addToCart(product, quantity) {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [...currentCart, { ...product, quantity }]
    })
  }

  function removeFromCart(id) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    )
  }

  function updateQuantity(id, quantity) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    )
  }

  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<Product addToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          }
        />
      </Routes>

      <Footer />
    </div>
  )
}

export default App