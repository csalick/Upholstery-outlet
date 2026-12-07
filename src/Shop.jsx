import './Shop.css'
import products from './data/products.json'
import ProductCard from './components/ProductCard'

function Shop() {
  return (
    <section className="shop-page">
      <div className="shop-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export { products }
export default Shop