import './Cart.css'
import { Link } from 'react-router-dom'

function Cart({ cart, removeFromCart, updateQuantity }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <section className="cart-page">
      <h2>SHOPPING CART</h2>

      {cart.length === 0 ? (
        <p>You have nothing in your shopping cart.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>${item.price.toFixed(2)}</p>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <p>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
          </div>
        </>
      )}

      <Link to="/shop" className="continue-shopping">
        CONTINUE SHOPPING
      </Link>
    </section>
  )
}

export default Cart