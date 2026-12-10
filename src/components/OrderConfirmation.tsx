import { useState } from 'react'
import {type Dispatch, type SetStateAction } from 'react'

type CartItem = {
  name: string
  price: number
  quantity: number
}

type OrderConfirmationProps = {
  cart: CartItem[]
  total: number
  setIsModalOpen: (isOpen: boolean) => void
  setCart: Dispatch<SetStateAction<CartItem[]>>
  setIsOrderCompleted: Dispatch<SetStateAction<boolean>>
}

function OrderConfirmation({ cart, total, setIsModalOpen, setCart, setIsOrderCompleted }: OrderConfirmationProps) {

    type PaymentMethod = 'Credit Card' | 'Cash on Delivery' | 'Wallet'
    const[paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit Card')


    function confirmOrder()
    {
        setCart([])
        setIsModalOpen(false)
        setIsOrderCompleted(true)
    }

    return (
        
        <section className="order-modal">
            <div className="modal-overlay">
                
            <h2>Order Confirmation</h2>
            <p>Thank you for your order! Here are the details:</p>
            {cart.map((item) => (
                <p key={item.name}>
                    {item.name} - ${(item.price * item.quantity).toFixed(2)}
                </p>
            ))}
            <p>Total: ${total.toFixed(2)}</p>

            <p>Choose your payment method:</p>
            
            <input type='radio' name='payment' value ='Credit Card' onChange={() => setPaymentMethod('Credit Card')} checked={paymentMethod === 'Credit Card'}/>Credit Card / Debit Card
            <p></p>
            <input type='radio' name='payment' value ='Cash' onChange={() => setPaymentMethod('Cash on Delivery')} checked={paymentMethod === 'Cash on Delivery'} />Cash on Delivery
            <p></p>
            <input type='radio' name='payment' value ='Wallet' onChange={() => setPaymentMethod('Wallet')} checked={paymentMethod === 'Wallet'} />Wallet
            <p></p>
            <p>Selected Payment: {paymentMethod}</p>
            <button onClick={() => setIsModalOpen(false)}>Close</button>
            <button onClick={() => confirmOrder()}>Confirm Payment</button>

            </div>
        </section>


    )
}

export default OrderConfirmation