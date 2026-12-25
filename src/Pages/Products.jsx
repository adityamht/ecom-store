import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../Components/CreateCart'
import './Products.css'

function FetchData() {
    const [productData, setProductData] = useState([])
    const [dummyData, setDummyData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')
    const [sort, setSort] = useState('featured')
    const navigate = useNavigate()
    const { AddToCart } = useCart()

    useEffect(() => {
        const controller = new AbortController()

        Promise.all([
            fetch('https://fakestoreapi.com/products', { signal: controller.signal }).then((res) => {
                if (!res.ok) throw new Error('Could not load Fake Store products')
                return res.json()
            }),
            fetch('https://dummyjson.com/products', { signal: controller.signal }).then((res) => {
                if (!res.ok) throw new Error('Could not load DummyJSON products')
                return res.json()
            }),
        ])
            .then(([fakeStoreProducts, dummyJsonResult]) => {
                setProductData(fakeStoreProducts.map((product) => ({
                    ...product,
                    cartId: `fake-${product.id}`,
                })))
                setDummyData(dummyJsonResult.products.map((product) => ({
                    ...product,
                    cartId: `dummy-${product.id}`,
                })))
            })
            .catch((fetchError) => {
                if (fetchError.name !== 'AbortError') setError(fetchError.message)
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })

        return () => controller.abort()
    }, [])

    const handleAddToCart = (product) => {
        AddToCart(product)
        navigate('/cart')
    }

    const handleBuyNow = (product) => {
        navigate('/checkout', { state: { product } })
    }

    const products = useMemo(() => [...productData, ...dummyData], [productData, dummyData])
    const categories = useMemo(
        () => ['All', ...new Set(products.map((product) => product.category).filter(Boolean))],
        [products]
    )
    const categoryCounts = useMemo(() => {
        const counts = new Map([['All', products.length]])

        products.forEach((product) => {
            counts.set(product.category, (counts.get(product.category) || 0) + 1)
        })

        return counts
    }, [products])
    const visibleProducts = useMemo(() => {
        const searchTerm = search.trim().toLowerCase()

        return products
            .filter((product) => category === 'All' || product.category === category)
            .filter((product) => (
                `${product.title} ${product.category} ${product.description || ''}`
                    .toLowerCase()
                    .includes(searchTerm)
            ))
            .sort((a, b) => {
                if (sort === 'low') return Number(a.price) - Number(b.price)
                if (sort === 'high') return Number(b.price) - Number(a.price)
                const ratingA = Number(typeof a.rating === 'object' ? a.rating?.rate : a.rating) || 0
                const ratingB = Number(typeof b.rating === 'object' ? b.rating?.rate : b.rating) || 0
                return ratingB - ratingA
            })
    }, [products, category, search, sort])
    if (loading) {
        return (
            <main className="products-page">
                <div className="page-heading"><span className="eyebrow">THE COLLECTION</span><h1>All Products</h1></div>
                <div className="products-grid" aria-label="Loading products">
                    {[1, 2, 3, 4, 5, 6].map((item) => <div className="product-skeleton" key={item}></div>)}
                </div>
            </main>
        )
    }
    if (error) return <main className="state-page"><h1>We couldn't load the collection</h1><p>{error}</p></main>

    return (
        <main className="products-page">
            <div className="page-heading">
                <span className="eyebrow">THE COLLECTION</span>
                <h1>All Products</h1>
                <p>Purposeful pieces for every day.</p>
            </div>
            <div className="catalog-toolbar">
                <div className="search-field">
                    <label className="search-box">
                        <span aria-hidden="true">⌕</span>
                        <input
                            aria-label="Search products"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search products"
                        />
                    </label>
                    {search && (
                        <button
                            className="search-clear"
                            type="button"
                            aria-label="Clear product search"
                            onClick={() => setSearch('')}
                        >
                            ×
                        </button>
                    )}
                </div>
                <label
                    className={`catalog-select sort-select${sort !== 'featured' ? ' is-active' : ''}`}
                    title={`Sort: ${sort === 'low' ? 'Price low to high' : sort === 'high' ? 'Price high to low' : 'Featured'}`}
                >
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                        <path d="M7 3v13m0 0-3-3m3 3 3-3M14 17V4m0 0-3 3m3-3 3 3" />
                    </svg>
                    <select
                        value={sort}
                        onChange={(event) => setSort(event.target.value)}
                        aria-label="Sort products"
                    >
                        <option value="featured">Featured</option>
                        <option value="low">Price: low to high</option>
                        <option value="high">Price: high to low</option>
                    </select>
                    <svg className="select-chevron" aria-hidden="true" viewBox="0 0 12 12" fill="none">
                        <path d="m2 4 4 4 4-4" />
                    </svg>
                </label>
                <label
                    className={`catalog-select category-select${category !== 'All' ? ' is-active' : ''}`}
                    title={`Category: ${category}`}
                >
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                        <path d="M3 4h14l-5.5 6.2v5.2l-3 1.6v-6.8L3 4Z" />
                    </svg>
                    <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        aria-label="Filter by category"
                    >
                        {categories.map((item) => (
                            <option value={item} key={item}>
                                {item} ({categoryCounts.get(item) || 0})
                            </option>
                        ))}
                    </select>
                    <svg className="select-chevron" aria-hidden="true" viewBox="0 0 12 12" fill="none">
                        <path d="m2 4 4 4 4-4" />
                    </svg>
                </label>
            </div>
            <p className="product-count" aria-live="polite">
                {visibleProducts.length} products found
            </p>
            <div className="products-grid">
                {visibleProducts.length === 0 ? (
                    <div className="empty-products" role="status">
                        <h2>No products found</h2>
                        <p>Try changing your search or category.</p>
                        <button
                            className="clear-filters"
                            onClick={() => {
                                setSearch('')
                                setCategory('All')
                                setSort('featured')
                            }}
                        >
                            Clear filters
                        </button>
                    </div>
                ) : visibleProducts.map((product) => (
                    <div className="product-card" key={product.cartId}>
                        <div className="product-image">
                            <span className="product-tag">NEW</span>
                            <img
                                src={product.image || product.thumbnail}
                                alt={product.title}
                                loading="lazy"
                                decoding="async"
                            />
                            <button className="quick-add" onClick={() => handleAddToCart(product)} aria-label={`Add ${product.title} to cart`}>+</button>
                        </div>
                        <div className="product-info">
                            <div>
                                <small>{product.category}</small>
                                {/* <h4>{product.title}</h4> */}
                            </div>
                            <strong>${Number(product.price).toFixed(2)}</strong>
                        </div>
                        <div className="product-actions">
                            <button onClick={() => handleAddToCart(product)} aria-label={`Add ${product.title} to cart`}>Add to Cart</button>
                            <button onClick={() => handleBuyNow(product)} aria-label={`Buy ${product.title} now`}>Buy Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    )
}

export default FetchData
