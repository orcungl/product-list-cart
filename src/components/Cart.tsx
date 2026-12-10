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
  setIsModalOpen: (isOpen: boolean) => void
}

function Cart({ cart, onIncrease, onDecrease, total, setIsModalOpen }: CartProps) {

  return (
    <section className="cart-panel">
      <p>Your Cart: {cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
        {cart.map((item) => (
          <p key={item.name} className="cart-item">
            <span className="cart-item-description">
            {item.name} - Quantity: {item.quantity}
            </span>

            <span className="cart-item-price">
            Price: ${(item.price * item.quantity).toFixed(2)}
            </span>

            <button onClick={() => onIncrease(item)}>+</button>
            <button onClick={() => onDecrease(item)}>-</button>
      </p>
        ))}

        <p className="cart-total">
          Total : ${total.toFixed(2)}
        </p>

        {cart.length === 0 ? <p>Your cart is empty</p> : null}
        
        
          <button disabled={cart.length === 0} onClick={() => setIsModalOpen(true)}>
          Confirm Order
          </button>
        
    </section>
  )

}

export default Cart