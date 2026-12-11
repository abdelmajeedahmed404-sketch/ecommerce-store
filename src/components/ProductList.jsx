
import ProductCard from './ProductCard'

function ProductList({ products, addToCart }) {
  return (
    <main id="products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
          addToCart={() => addToCart(product)}
        />
      ))}
    </main>
  )
}

export default ProductList
