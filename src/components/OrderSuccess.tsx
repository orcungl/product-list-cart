import { type Dispatch, type SetStateAction } from 'react'

type OrderSuccessProps = 
{
  setIsOrderCompleted: Dispatch<SetStateAction<boolean>>
}


function OrderSuccess({ setIsOrderCompleted }: OrderSuccessProps) {
    return (
        <div className="order-success">
            <h2>Order Successful!</h2>
            <p>Thank you for your purchase. Your order has been placed successfully.</p>

            <button onClick={() => setIsOrderCompleted(false)}>Back to Shopping</button>

        </div>
    )
}

export default OrderSuccess