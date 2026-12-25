import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("ecom-cart")) || []
        } catch {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem("ecom-cart", JSON.stringify(cartItems))
    }, [cartItems])

    const AddToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.cartId === product.cartId)

            if (existingItem) {
                return prevItems.map(item =>
                    item.cartId === product.cartId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }

            return [...prevItems, { ...product, quantity: 1 }]
        })
    }

    const removeFromCart = (cartId) => {
        setCartItems(prevItems => prevItems.filter(item => item.cartId !== cartId))
    }

    const updateQuantity = (cartId, quantity) => {
        if (quantity < 1) {
            removeFromCart(cartId)
            return
        }

        setCartItems(prevItems =>
            prevItems.map(item =>
                item.cartId === cartId ? { ...item, quantity } : item
            )
        )
    }

    return (
        <CartContext.Provider value={{ cartItems, AddToCart, removeFromCart, updateQuantity }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext)

    if (!context) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context;
}