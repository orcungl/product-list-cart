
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
        <article>   
            <img src={image} alt={name} />
            <p>{category}</p>
            <h3>{name}</h3>
            <p>${price.toFixed(2)}</p>

            <button onClick ={() => onAddToCart({name, price})}>
                Add to Cart

            </button>

        </article>

    )

}
export default ProductCard