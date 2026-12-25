import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">NEW SEASON / 2026</span>
          <h1>Objects for a<br /><em>considered life.</em></h1>
          <p>Explore an edit of everyday essentials, thoughtfully selected for quality, function and style.</p>
          <Link className="primary-button" to="/products">
            Shop the collection <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div
          className="hero-visual"
          role="img"
          aria-label="Illustration of a Luma botanical essence bottle"
        >
          <span className="hero-visual-label">THE EDIT <strong>01</strong></span>
          <span className="hero-visual-orbit hero-visual-orbit-one" aria-hidden="true"></span>
          <span className="hero-visual-orbit hero-visual-orbit-two" aria-hidden="true"></span>
          <div className="hero-product-card" aria-hidden="true">
            <div className="hero-bottle">
              <span>LUMA</span>
              <small>BOTANICAL<br />ESSENCE</small>
            </div>
          </div>
          <span className="hero-visual-caption">MADE FOR EVERYDAY</span>
        </div>
      </section>

      <section className="benefits" aria-label="Store benefits">
        <div><strong>Free delivery</strong><span>On orders over $100</span></div>
        <div><strong>Easy returns</strong><span>30-day return window</span></div>
        <div><strong>Secure payment</strong><span>Protected checkout</span></div>
        <div><strong>Curated quality</strong><span>Selected with care</span></div>
      </section>

      <section className="home-categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE</span>
            <h2>Shop by category</h2>
          </div>
          <Link to="/products">View all products →</Link>
        </div>
        <div className="category-grid">
          <Link className="category-card category-fashion" to="/products">
            <span>01</span><div><small>Collection</small><h3>Fashion</h3></div>
          </Link>
          <Link className="category-card category-living" to="/products">
            <span>02</span><div><small>Collection</small><h3>Everyday</h3></div>
          </Link>
          <Link className="category-card category-accessories" to="/products">
            <span>03</span><div><small>Collection</small><h3>Accessories</h3></div>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home