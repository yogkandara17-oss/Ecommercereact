import React from "react";

function Navbar({
  cartCount,
  searchTerm,
  onSearchChange,
  onCartClick,
}) {
  return (
    <nav className="se-navbar">
      <div className="se-container se-nav-inner">

        {/* Logo */}
        <a href="#home" className="se-logo">
          Shop<span>Ease</span>
        </a>

        {/* Search Bar */}
        <div className="se-search">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <span>⌕</span>
        </div>

        {/* Navigation Links */}
        <div className="se-nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#featured">Products</a>
          <a href="#deals">Deals</a>

          <button
            type="button"
            className="se-cart-button"
            onClick={onCartClick}
          >
            🛒 Cart <span>{cartCount}</span>
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;