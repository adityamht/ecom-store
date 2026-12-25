import { useNavigate } from 'react-router-dom'
import { useCart } from '../Components/CreateCart'
import './Cart.css'

function Cart() {
    const navigate = useNavigate()
    const { cartItems = [], removeFromCart, updateQuantity } = useCart()

    const handleBuyNow = (product) => {
        navigate('/checkout', { state: { product } })
    }

    if (cartItems.length === 0) {
        return (
            <main className="empty-cart">
                <div className="empty-bag" aria-hidden="true">Bag</div>
                <span className="eyebrow">YOUR BAG</span>
                <h1>It’s quiet in here.</h1>
                <p>Your bag is empty. Discover pieces made for everyday life.</p>
                <button className="primary-button" onClick={() => navigate('/products')}>Explore the collection</button>
            </main>
        )
    }

    const subtotal = cartItems.reduce(
        (sum, product) => sum + Number(product.price) * product.quantity,
        0
    )

    return (
        <main className="cart-page">
            <div className="cart-heading">
                <span className="eyebrow">YOUR SELECTION</span>
                <h1>Shopping bag <span>({cartItems.length})</span></h1>
            </div>
            <div className="cart-layout">
                <section className="cart-list">
                    {cartItems.map((product) => (
                        <article className="cart-item" key={product.cartId}>
                            <div className="cart-image">
                                <img
                                    src={product.image || product.thumbnail}
                                    alt={product.title}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            <div className="cart-details">
                                <small>{product.category}</small>
                                <h3>{product.title}</h3>
                                <p>Quantity: {product.quantity}</p>
                                <button
                                    className="remove-button desktop-remove-button"
                                    onClick={() => removeFromCart(product.cartId)}
                                >
                                    Remove
                                </button>
                            </div>
                            <div className="cart-summary">
                                <strong>${(Number(product.price) * product.quantity).toFixed(2)}</strong>
                                <div className="quantity-control">
                                    <button onClick={() => updateQuantity(product.cartId, product.quantity - 1)} aria-label="Decrease quantity">−</button>
                                    <span>{product.quantity}</span>
                                    <button onClick={() => updateQuantity(product.cartId, product.quantity + 1)} aria-label="Increase quantity">+</button>
                                </div>
                                <div className="cart-actions">
                                    <button
                                        className="remove-button mobile-remove-button"
                                        onClick={() => removeFromCart(product.cartId)}
                                    >
                                        Remove
                                    </button>
                                    <button className="text-button" onClick={() => handleBuyNow(product)}>Buy now</button>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
                <aside className="order-summary">
                    <h2>Order summary</h2>
                    <div><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
                    <div className="summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div>
                    <button
                        className="checkout-button"
                        onClick={() => navigate('/checkout', { state: { products: cartItems } })}
                    >
                        Proceed to checkout
                    </button>
                    <p>Taxes calculated at checkout</p>
                </aside>
            </div>
        </main>
    )
}

export default Cart