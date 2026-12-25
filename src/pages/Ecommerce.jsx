import React, { useState } from "react";

import Navbar from "../components/navbar.jsx";
import Footer from "../components/Footer.jsx";

import "../styles/Ecommerce.styles.css";

// =====================================
// PRODUCT DATA
// =====================================

const featuredProducts = [
  {
    id: 1,
    name: "Floral Summer Dress",
    category: "Women's Fashion",
    price: 1299,
    oldPrice: 1999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Casual Men's Shirt",
    category: "Men's Fashion",
    price: 899,
    oldPrice: 1499,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    badge: "Popular",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1599,
    oldPrice: 2499,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    badge: "Sale",
  },
  {
    id: 4,
    name: "Classic Sneakers",
    category: "Footwear",
    price: 1799,
    oldPrice: 2999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    badge: "Trending",
  },
  {
    id: 5,
    name: "Classic Wrist Watch",
    category: "Accessories",
    price: 1199,
    oldPrice: 1899,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    badge: "Popular",
  },
  {
    id: 6,
    name: "Modern Home Decor",
    category: "Home & Living",
    price: 999,
    oldPrice: 1599,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    badge: "New",
  },
  {
    id: 7,
    name: "Stylish Handbag",
    category: "Accessories",
    price: 1399,
    oldPrice: 2199,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    badge: "Trending",
  },
  {
    id: 8,
    name: "Smart Watch",
    category: "Electronics",
    price: 2199,
    oldPrice: 3499,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    badge: "Sale",
  },
];

const newArrivals = [
  {
    id: 9,
    name: "Men's Denim Jacket",
    category: "Men's Fashion",
    price: 1499,
    oldPrice: 2299,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    badge: "Just Arrived",
  },
  {
    id: 10,
    name: "Running Shoes",
    category: "Footwear",
    price: 1899,
    oldPrice: 2799,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
    badge: "New",
  },
  {
    id: 11,
    name: "Women's Fashion Outfit",
    category: "Women's Fashion",
    price: 1199,
    oldPrice: 1999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
    badge: "New",
  },
  {
    id: 12,
    name: "Stylish Sunglasses",
    category: "Accessories",
    price: 699,
    oldPrice: 1199,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    badge: "New",
  },
];

// =====================================
// CATEGORY DATA
// =====================================

const categories = [
  {
    name: "Women's Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
  },
  {
    name: "Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500",
  },
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
  },
  {
    name: "Footwear",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500",
  },
  {
    name: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500",
  },
];

const categoryFilters = [
  "All",
  "Women's Fashion",
  "Men's Fashion",
  "Electronics",
  "Footwear",
  "Accessories",
  "Home & Living",
];

// =====================================
// PRODUCT CARD COMPONENT
// =====================================

function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) {
  return (
    <div className="se-product-card">

      <div className="se-product-image">

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span className="se-product-badge">
          {product.badge}
        </span>

        <button
          type="button"
          className={`se-wishlist-button ${
            isWishlisted ? "active" : ""
          }`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          aria-pressed={isWishlisted}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

      </div>

      <div className="se-product-info">

        <p className="se-product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <div className="se-product-rating">
          ⭐ {product.rating} / 5
        </div>

        <div className="se-product-price">

          <strong>
            ₹{product.price.toLocaleString("en-IN")}
          </strong>

          <del>
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </del>

        </div>

        <button
          type="button"
          className="se-add-cart-button"
          onClick={() => onAddToCart(product)}
        >
          + Add to Cart
        </button>

      </div>

    </div>
  );
}

// =====================================
// MAIN ECOMMERCE COMPONENT
// =====================================

function Ecommerce() {

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [cartItems, setCartItems] = useState([]);

  const [wishlist, setWishlist] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");

  const [subscribeMessage, setSubscribeMessage] = useState("");

  // ADD TO CART
  const addToCart = (product) => {
    setCartItems((previousItems) => [
      ...previousItems,
      product,
    ]);
  };

  // REMOVE FROM CART
  const removeFromCart = (indexToRemove) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (_, index) => index !== indexToRemove
      )
    );
  };

  // WISHLIST
  const toggleWishlist = (productId) => {
    setWishlist((previousWishlist) =>
      previousWishlist.includes(productId)
        ? previousWishlist.filter(
            (id) => id !== productId
          )
        : [...previousWishlist, productId]
    );
  };

  // SEARCH AND CATEGORY FILTER
  const filterProducts = (products) => {
    return products.filter((product) => {

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  };

  const filteredFeatured = filterProducts(featuredProducts);

  const filteredNewArrivals = filterProducts(newArrivals);

  // CART TOTAL
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  // CATEGORY SELECT
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);

    document.getElementById("featured")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // NEWSLETTER
  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!newsletterEmail.trim()) return;

    setSubscribeMessage(
      "Thank you for subscribing to ShopEase!"
    );

    setNewsletterEmail("");
  };

  return (
    <>

      {/* NAVBAR */}
      <Navbar
        cartCount={cartItems.length}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onCartClick={() => setIsCartOpen(true)}
      />

      {/* HERO SECTION */}
      <section className="se-hero-section" id="home">

        <div className="se-container se-hero-content">

          <div className="se-hero-text">

            <span className="se-hero-tag">
              WELCOME TO SHOPEASE
            </span>

            <h1>
              Discover Your
              <span> Perfect Style</span>
            </h1>

            <p>
              Explore amazing products, discover exciting deals
              and enjoy a better shopping experience with ShopEase.
            </p>

            <div className="se-hero-buttons">

              <a
                href="#featured"
                className="se-primary-button"
              >
                Shop Now →
              </a>

              <a
                href="#categories"
                className="se-secondary-button"
              >
                Explore Categories
              </a>

            </div>

          </div>

          <div className="se-hero-image">

            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
              alt="ShopEase shopping collection"
            />

          </div>

        </div>

      </section>

      {/* CATEGORIES */}
      <section
        className="se-section-padding"
        id="categories"
      >

        <div className="se-container">

          <div className="se-section-heading">

            <span>EXPLORE COLLECTIONS</span>

            <h2>Shop by Categories</h2>

            <p>
              Find everything you need in one place.
            </p>

          </div>

          <div className="se-category-grid">

            {categories.map((category) => (

              <button
                type="button"
                className="se-category-card"
                key={category.name}
                onClick={() =>
                  handleCategorySelect(category.name)
                }
              >

                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />

                <div className="se-category-overlay">

                  <h3>{category.name}</h3>

                  <span>Explore →</span>

                </div>

              </button>

            ))}

          </div>

          <div className="se-category-reset">

            <button
              type="button"
              onClick={() => handleCategorySelect("All")}
            >
              View All Products
            </button>

          </div>

        </div>

      </section>

      {/* TODAY'S DEALS */}
      <section className="se-deals-section" id="deals">

        <div className="se-container se-deals-content">

          <div>

            <span>LIMITED TIME OFFERS</span>

            <h2>Today's Best Deals!</h2>

            <p>
              Shop your favourite products and enjoy amazing discounts.
            </p>

          </div>

          <a
            href="#featured"
            className="se-deal-button"
          >
            Grab Your Deal →
          </a>

        </div>

      </section>

      {/* FEATURED PRODUCTS */}
      <section
        className="se-section-padding"
        id="featured"
      >

        <div className="se-container">

          <div className="se-section-heading">

            <span>HANDPICKED FOR YOU</span>

            <h2>Featured Products</h2>

            <p>
              Explore our popular products and customer favourites.
            </p>

          </div>

          <div className="se-filter-buttons">

            {categoryFilters.map((category) => (

              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "se-filter-active"
                    : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>

            ))}

          </div>

          <div className="se-product-grid">

            {filteredFeatured.length > 0 ? (

              filteredFeatured.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />

              ))

            ) : (

              <p className="se-no-products">
                No products found. Try another search or category.
              </p>

            )}

          </div>

        </div>

      </section>

      {/* NEW ARRIVALS */}
      <section
        className="se-new-arrivals se-section-padding"
        id="new-arrivals"
      >

        <div className="se-container">

          <div className="se-section-heading">

            <span>JUST LANDED</span>

            <h2>New Arrivals</h2>

            <p>
              Check out the latest additions to our collection.
            </p>

          </div>

          <div className="se-product-grid">

            {filteredNewArrivals.length > 0 ? (

              filteredNewArrivals.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />

              ))

            ) : (

              <p className="se-no-products">
                No matching new arrivals found.
              </p>

            )}

          </div>

        </div>

      </section>

      {/* WHY CHOOSE SHOPEASE */}
      <section className="se-section-padding">

        <div className="se-container">

          <div className="se-section-heading">

            <span>THE SHOPEASE ADVANTAGE</span>

            <h2>Why Choose ShopEase?</h2>

            <p>
              Shopping made easier, safer and more convenient.
            </p>

          </div>

          <div className="se-benefits-grid">

            <div className="se-benefit-card">
              <div>🚚</div>
              <h3>Free Shipping</h3>
              <p>Enjoy free delivery on eligible orders.</p>
            </div>

            <div className="se-benefit-card">
              <div>🔒</div>
              <h3>Secure Payment</h3>
              <p>Shop confidently with secure payment options.</p>
            </div>

            <div className="se-benefit-card">
              <div>↩️</div>
              <h3>Easy Returns</h3>
              <p>Simple and convenient return experience.</p>
            </div>

            <div className="se-benefit-card">
              <div>🎧</div>
              <h3>Customer Support</h3>
              <p>We are here to help with your shopping queries.</p>
            </div>

          </div>

        </div>

      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="se-reviews-section se-section-padding">

        <div className="se-container">

          <div className="se-section-heading">

            <span>WHAT CUSTOMERS SAY</span>

            <h2>Customer Reviews</h2>

            <p>
              See what customers think about the ShopEase experience.
            </p>

          </div>

          <div className="se-reviews-grid">

            <div className="se-review-card">

              <div className="se-review-stars">
                ★★★★★
              </div>

              <p>
                "Amazing shopping experience! The website is easy
                to use and has a great collection."
              </p>

              <h3>Priya Sharma</h3>

              <span>Sample Customer</span>

            </div>

            <div className="se-review-card">

              <div className="se-review-stars">
                ★★★★★
              </div>

              <p>
                "I love the product variety and the simple shopping
                experience. Everything looks great."
              </p>

              <h3>Rahul Verma</h3>

              <span>Sample Customer</span>

            </div>

            <div className="se-review-card">

              <div className="se-review-stars">
                ★★★★★
              </div>

              <p>
                "A clean and attractive shopping website.
                Finding products is really simple."
              </p>

              <h3>Ananya Singh</h3>

              <span>Sample Customer</span>

            </div>

          </div>

        </div>

      </section>

      {/* NEWSLETTER */}
      <section className="se-newsletter-section">

        <div className="se-container se-newsletter-content">

          <div>

            <span>STAY UPDATED</span>

            <h2>Join the ShopEase Community!</h2>

            <p>
              Subscribe to receive updates about new products and offers.
            </p>

          </div>

          <form
            className="se-newsletter-form"
            onSubmit={handleSubscribe}
          >

            <input
              type="email"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) =>
                setNewsletterEmail(e.target.value)
              }
              required
            />

            <button type="submit">
              Subscribe
            </button>

          </form>

          {subscribeMessage && (

            <p className="se-subscribe-message">
              {subscribeMessage}
            </p>

          )}

        </div>

      </section>

      {/* FOOTER COMPONENT */}
      <Footer />

      {/* SHOPPING CART POPUP */}
      {isCartOpen && (

        <div
          className="se-cart-backdrop"
          onClick={() => setIsCartOpen(false)}
        >

          <div
            className="se-cart-panel"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="se-cart-header">

              <h2>
                Shopping Cart ({cartItems.length})
              </h2>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                ✕
              </button>

            </div>

            {cartItems.length === 0 ? (

              <div className="se-empty-cart">

                <div>🛒</div>

                <h3>Your cart is empty!</h3>

                <p>
                  Explore our products and add something you love.
                </p>

              </div>

            ) : (

              <>

                <div className="se-cart-products">

                  {cartItems.map((item, index) => (

                    <div
                      className="se-cart-item"
                      key={`${item.id}-${index}`}
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div>

                        <h4>{item.name}</h4>

                        <strong>
                          ₹{item.price.toLocaleString("en-IN")}
                        </strong>

                        <button
                          type="button"
                          onClick={() => removeFromCart(index)}
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  ))}

                </div>

                <div className="se-cart-total">

                  <h3>
                    Total: ₹{cartTotal.toLocaleString("en-IN")}
                  </h3>

                  <button
                    type="button"
                    onClick={() =>
                      alert("Checkout is a demo feature for now!")
                    }
                  >
                    Proceed to Checkout
                  </button>

                </div>

              </>

            )}

          </div>

        </div>

      )}

    </>
  );
}

export default Ecommerce;