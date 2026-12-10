
type ProductCardProps = 
{
    name: string
    category: string
    price: number
    image: string
    onAddToCart: (product: {name: string, price: number}) => void
}

function ProductCard({ name, category, price, image, onAddToCart }: ProductCardProps) 
{

    return (
        <article className="product-card"> 

            <div className ="product-image-wrapper"> 

                <button  className="add-to-cart-btn" onClick ={() => onAddToCart({name, price})}>
                Add to Cart
                </button>

                <img className="product-image" src={image} alt={name} />

            </div>
            
                <p className="product-category">{category}</p>
                <h3 className="product-name">{name}</h3>
                <p className="product-price">${price.toFixed(2)}</p>

                

        </article>

    )

}
export default ProductCard