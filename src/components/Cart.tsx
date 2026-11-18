type CartItem = {
  name: string
  price: number
  quantity: number
}

type CartProps = {
  cart: CartItem[]
  onIncrease: (product: {name: string}) => void
  onDecrease: (product: {name: string}) => void
  total: number
}

function Cart({ cart, onIncrease, onDecrease }: CartProps) {
  return (
    <section>
        {cart.map((item) => (
          <p key = {item.name}> 
          {item.name} - Quantity: {item.quantity} - Price: ${(item.price * item.quantity).toFixed(2)}  
          <button onClick={() => onIncrease(item)}>+</button>
          <button onClick={() => onDecrease(item)}>-</button>
          </p>
        ))}


    </section>
  )

}

export default Cart