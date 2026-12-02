import { createContext, useState } from 'react'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const isInCart = (id) => cart.some((prod) => prod.id === id)

    const addItem = (item, quantity) => {
        if (isInCart(item.id)) {
        setCart(
            cart.map((prod) =>
            prod.id === item.id
                ? { ...prod, quantity: Math.min(prod.quantity + quantity, prod.stock) }
                : prod
            )
        )
        } else {
        setCart([...cart, { ...item, quantity }])
        }
    }

    const removeItem = (itemId) => {
        setCart(cart.filter((prod) => prod.id !== itemId))
    }

    const clear = () => {
        setCart([])
    }

    const totalItems = cart.reduce((acc, prod) => acc + prod.quantity, 0)
    const totalPrice = cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0)

    return (
        <CartContext.Provider
        value={{ cart, addItem, removeItem, clear, isInCart, totalItems, totalPrice }}
        >
        {children}
        </CartContext.Provider>
    )
}