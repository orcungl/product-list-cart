import products from '../data/products.json'
import ProductCard from './ProductCard'

type ProductListProps =
{
    onAddToCart: (product: {name: string, price: number}) => void
}


function ProductList({ onAddToCart }: ProductListProps) 
{
    return (

    <section className="product-list">
        <h2 >Products ({products.length})</h2> 
        


        <div className="product-grid">
        {products.map((product) => (
            <ProductCard
            key = {product.name}
            name = {product.name}
            category = {product.category}
            price = {product.price}
            image = {product.image.desktop}
            onAddToCart = {onAddToCart}
            />


        ))}
        </div>

    </section>
            )
    
}
export default ProductList