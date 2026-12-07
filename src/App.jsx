import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Shop from './Shop'
import Product from './Product'
import About from './About'
import Contact from './Contact'

function Home() {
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
          <div className="product">
            <Link to="/shop/gluegun">
              <img src="/gluegun.png" alt="K Grip Glue Gun" />
            </Link>
            <h3>K Grip Glue Gun</h3>
            <p>$50.00</p>

            <div className="product-actions">
              <input type="number" min="1" defaultValue="1" aria-label="Glue gun quantity" />
              <button type="button">ADD TO CART</button>
            </div>
          </div>

          <div className="product">
            <Link to="/shop/staplegun">
              <img src="/staplegun.png" alt="Rainco Staple Gun" />
            </Link>
            <h3>Rainco Staple Gun</h3>
            <p>$175.00</p>

            <div className="product-actions">
              <input type="number" min="1" defaultValue="1" aria-label="Staple gun quantity" />
              <button type="button">ADD TO CART</button>
            </div>
          </div>

          <div className="product">
            <Link to="/shop/kakidenim">
              <img src="/kakidenim.png" alt="Kaki Denim" />
            </Link>
            <h3>Kaki denim</h3>
            <p>$222.00</p>

            <div className="product-actions">
              <input type="number" min="1" defaultValue="1" aria-label="Denim quantity" />
              <button type="button">ADD TO CART</button>
            </div>
          </div>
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
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<section><h2>Shopping Cart</h2><p>Coming soon</p></section>} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App