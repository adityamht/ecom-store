import { QRCodeCanvas } from "qrcode.react";
import { useLocation, useNavigate } from "react-router-dom";
import './Checkout.css'

export function BuyNow() {
  const location = useLocation();
  const navigate = useNavigate();
  const products = location.state?.products ?? (location.state?.product ? [location.state.product] : []);

  if (products.length === 0) {
    return (
      <main className="state-page">
        <span className="eyebrow">CHECKOUT</span>
        <h1>No product selected</h1>
        <p>Choose an item before continuing to checkout.</p>
        <button className="primary-button" onClick={() => navigate("/products")}>Browse products</button>
      </main>
    );
  }

  const subtotal = products.reduce(
    (sum, product) => sum + Number(product.price) * (Number(product.quantity) || 1),
    0
  );
  const total = subtotal;
  const upiID = "9335833996@ptsbi";
  const upiAmount = total.toFixed(2);
  const upiPayeeName = "Aditya Sharma";
  const upiURL = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(upiPayeeName)}&am=${upiAmount}&cu=INR`;

  const handlePayment = () => {
    alert(`Payment of ₹${upiAmount} completed.`);
    navigate("/");
  };

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
        <span className="eyebrow">SECURE CHECKOUT</span>
        <h1>Complete your purchase</h1>
      </div>
      <div className="checkout-layout">
        <section className="checkout-order">
          <div className="checkout-items">
            {products.map((product, index) => {
              const quantity = Number(product.quantity) || 1;
              const itemTotal = Number(product.price) * quantity;

              return (
                <article className="checkout-item" key={product.cartId || product.id || index}>
                  <div className="checkout-item-image">
                    <img src={product.image || product.thumbnail} alt={product.title} />
                  </div>
                  <div className="checkout-item-details">
                    <small>{product.category}</small>
                    <h2>{product.title}</h2>
                    <p>₹{Number(product.price).toFixed(2)} × {quantity}</p>
                  </div>
                  <strong className="checkout-item-total">₹{itemTotal.toFixed(2)}</strong>
                </article>
              );
            })}
          </div>
          <section className="checkout-breakdown" aria-label="Order summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>₹{subtotal.toFixed(2)}</strong></div>
            <div className="checkout-grand-total"><span>Total</span><strong>₹{total.toFixed(2)}</strong></div>
          </section>
        </section>
        <section className="payment-panel">
          <span className="payment-lock">SECURE PAYMENT</span>
          <h2>Pay with UPI</h2>
          <p>Scan the QR code using any UPI application.</p>
          <div className="qr-frame">
            <QRCodeCanvas value={upiURL} size={190} />
          </div>
          <div className="upi-total">
            <span>Amount payable</span>
            <strong>₹{upiAmount}</strong>
          </div>
          <button className="checkout-button" onClick={handlePayment}>I've completed the payment</button>
        </section>
      </div>
    </main>
  );
}

export default BuyNow;
