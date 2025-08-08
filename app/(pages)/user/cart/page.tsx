'use client'

import Image from 'next/image'
import { Button } from '@/app/components/ui/button'
import { Trash2 } from 'lucide-react'
import Link from 'next/link'
import { Avatar, AvatarImage } from '@/app/components/ui/avatar'

interface CartItem {
  id: string
  name: string
  image: string
  price: number
  quantity: number
}

const cartItems: CartItem[] = [
  {
    id: '1',
    name: 'Smart Watch Series 6',
    image: 'https://i.pravatar.cc/100?img=3',
    price: 999,
    quantity: 1,
  },
  {
    id: '2',
    name: 'Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1616612903311-7faed5549c11',
    price: 349,
    quantity: 2,
  },
]

export default function CartPage() {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
//   const handleIncrease = (id: string) => dispatch(increaseQuantity(id));
//   const handleDecrease = (id: string) => dispatch(decreaseQuantity(id));
  return (
    <section className="max-w-5xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 p-4 bg-white shadow rounded-lg border border-gray-200">
              <Avatar className="w-16 h-16 border border-gray-200 rounded-lg">
                <AvatarImage src={item.image} alt={item.name} className="object-cover" />
              </Avatar>
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.name}</h2>
                <p className="text-gray-500 text-sm">
                  Quantity: {item.quantity} × ${item.price.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-gray-200 text-black w-8 h-8 hover:bg-gray-300"
                //   onClick={() => handleDecrease(item.id)}
                >
                  -
                </Button>

                <span className="text-md font-semibold">{item.quantity}</span>

                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-gray-200 text-black w-8 h-8 hover:bg-gray-300"
                //   onClick={() => handleIncrease(item.id)}
                >
                  +
                </Button>

              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
                <Button variant="destructive" size="icon">
                  <Trash2 size={20} />
                </Button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-6 border-t pt-4">
            <p className="text-xl font-semibold text-gray-800">
              Total: ${total.toFixed(2)}
            </p>
            <Link href="/checkout">
              <Button className="bg-yellow-500 text-black hover:bg-yellow-600 text-md font-semibold px-6 py-2 rounded-md">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}
