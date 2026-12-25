import React from "react";

function Footer() {
  return (
    <footer className="se-footer" id="footer">

      <div className="se-container se-footer-grid">

        {/* Brand Information */}
        <div className="se-footer-about">

          <a href="#home" className="se-footer-logo">
            Shop<span>Ease</span>
          </a>

          <p>
            Your one-stop destination for fashion, electronics,
            accessories and everyday essentials. Discover more,
            shop smarter and enjoy more.
          </p>

          <div className="se-social-links">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
            >
              YouTube
            </a>
          </div>

        </div>

        {/* Quick Links */}
        <div className="se-footer-column">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#featured">Products</a>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#deals">Today's Deals</a>

        </div>

        {/* Customer Support */}
        <div className="se-footer-column">

          <h3>Customer Support</h3>

          <a href="#footer">Contact Us</a>
          <a href="#footer">FAQs</a>
          <a href="#footer">Return Policy</a>
          <a href="#footer">Shipping Information</a>

        </div>

        {/* Contact Information */}
        <div className="se-footer-column">

          <h3>Contact Information</h3>

          <p>📧 support@shopease.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 India</p>

        </div>

      </div>

      {/* Footer Bottom */}
      <div className="se-footer-bottom">

        <div className="se-container se-footer-bottom-content">

          <p>© 2026 ShopEase. All Rights Reserved.</p>

          <div>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms & Conditions</a>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;