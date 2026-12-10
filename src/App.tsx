import ProductList from './components/ProductList'
import Cart from './components/Cart'
import OrderConfirmation from './components/OrderConfirmation'
import { useState } from 'react'
import OrderSuccess from './components/OrderSuccess'
import './App.css'

type CartItem = {
  name: string
  price: number
  quantity: number
}

function App() {

  const[cart, setCart] = useState<CartItem[]>([])
  const[isModalOpen, setIsModalOpen] = useState(false)
  const[isOrderCompleted, setIsOrderCompleted] = useState(false)

  function addToCart(product: {name: string, price: number})
  {
    setCart((currentCart) =>
    {

      const existingItem = currentCart.find((item) => item.name === product.name)

       if (existingItem)
    {

      return currentCart.map((item) => item.name === product.name ? {...item, quantity: item.quantity + 1} : item)

    }

    else
    {
      return [...currentCart, {...product, quantity: 1}]
    }
    }
    )

    }
    function increaseQuantity(product: {name: string})
    {
      setCart(currentCart => 
        currentCart.map((item) => item.name === product.name ? {...item, quantity: item.quantity + 1} : item)
      )
    }

    function decreaseQuantity(product: {name: string})
    {

      setCart((currentCart) =>
      {

        const existingItem = currentCart.find((item) => item.name === product.name)
  
        if (existingItem && existingItem.quantity > 1)
        {
          return currentCart.map((item) => item.name === product.name ? {...item, quantity: item.quantity - 1} : item)
        }
        else
        {
          return currentCart.filter((item) => item.name !== product.name)
        }
      }
      )
      }
      const total = cart.reduce((total, item) =>
        { return total + (item.price * item.quantity) }, 0)

    
      
      


  return (
    <main  className="app-container">

      {isOrderCompleted === false ? <> 
      <h1 className="page-title">Desserts</h1>
      <ProductList onAddToCart={addToCart} />
      <Cart cart={cart}
      onIncrease={increaseQuantity}
      onDecrease={decreaseQuantity}
      total = {total} 
      setIsModalOpen={setIsModalOpen}
      />
      
      {isModalOpen === true && <OrderConfirmation 
      cart={cart} 
      total={total} 
      setIsModalOpen={setIsModalOpen} 
      setCart={setCart} 
      setIsOrderCompleted={setIsOrderCompleted}/>}
      </> : <OrderSuccess setIsOrderCompleted={setIsOrderCompleted} />}
    </main>
  )
}

export default App