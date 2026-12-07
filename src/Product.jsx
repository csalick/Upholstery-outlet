
import { useState } from 'react'
import { products } from './Shop'
import './Product.css'

const descriptions = {
  adhesive: 'An upholstery adhesive for fabric and foam bonding projects.',
  gluegun: 'An upholstery tool designed for professional furniture restoration and bonding projects.',
  staplegun: 'A professional upholstery tool for furniture restoration and fabric projects.',
  kakidenim: 'A durable, tightly woven khaki fabric with a modern appearance. Ideal for upholstery, slipcovers and home decor.',
  scissors: 'Professional fabric scissors designed for upholstery and textile projects.',
  nails: 'French Natural decorative nails that provide a classic finish to furniture, chairs and headboards.',
  muslin: 'A lightweight and durable fabric for furniture lining, cushions and upholstery projects.'
}

function Product() {
  const id = window.location.pathname.split('/').filter(Boolean).pop()
  const product = products.find((item) => item.id === id)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <section className="product-page">
        <h2>Product not found</h2>
        <a href="/shop">Return to Shop</a>
      </section>
    )
  }

  return (
    <section className="product-page">

      <div className="breadcrumb">
        <a href="/shop">Shop</a> &gt; {product.name}
      </div>

      <div className="product-detail">

        <img
          className="detail-image"
          src={product.image}
          alt={product.name}
        />

        <div className="detail-info">
          <h2>{product.name}</h2>

          <h3>${product.price.toFixed(2)}</h3>

          <p>{descriptions[product.id]}</p>

          <div className="detail-actions">

            <div className="quantity-selector">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>

            <button className="detail-cart" type="button">
              ADD TO CART
            </button>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Product
