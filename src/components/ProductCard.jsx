import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <Link className="shop-item" to={`/shop/${product.id}`}>
      <img
        src={product.image}
        srcSet={`/responsive/${product.id}-320.png 320w, /responsive/${product.id}-640.png 640w`}
        sizes="(max-width: 768px) 92vw, 46vw"
        alt={product.name}
      />
      <h2>{product.name}</h2>
      <p>${product.price.toFixed(2)}</p>
    </Link>
  )
}

export default ProductCard