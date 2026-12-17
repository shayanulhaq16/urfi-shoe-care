import SEO from "../components/SEO";
import "../styles/Products.css";

export default function Products() {
  return (
    <>
      <SEO
        title="Our Products | Urfi Show Care"
        description="Explore the Urfi Show Care product collection, including footwear, accessories, bags, electronics and fragrances."
        path="/products"
      />
      <section className="products-section" id="products">

        <div className="section-top">
          <div>
            <div className="eyebrow">
              <span></span>
              OUR COLLECTION
            </div>

            <h2>Explore Our Products</h2>

            <p>
              Discover our carefully selected collection
              of premium products.
            </p>
          </div>

          <span className="collection-number">
            01 — 06
          </span>
        </div>

        <div className="product-grid">

          {/* Product 1 */}
          <div className="product-card">
            <div className="product-image">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
                alt="Red sneakers"
              />
              <span className="product-category">FOOTWEAR</span>
            </div>

            <div className="product-info">
              <h3>Classic Sneakers</h3>
              <p>
                Comfortable and stylish sneakers for everyday wear.
              </p>

              <div className="product-bottom">
                <strong>$89.00</strong>
                <a href="#contact">
                  View Product <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Product 2 */}
          <div className="product-card">
            <div className="product-image">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
                alt="Watch"
              />
              <span className="product-category">ACCESSORIES</span>
            </div>

            <div className="product-info">
              <h3>Classic Watch</h3>
              <p>
                A timeless watch designed for a modern lifestyle.
              </p>

              <div className="product-bottom">
                <strong>$120.00</strong>
                <a href="#contact">
                  View Product <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Product 3 */}
          <div className="product-card">
            <div className="product-image">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
                alt="Leather bag"
              />
              <span className="product-category">BAGS</span>
            </div>

            <div className="product-info">
              <h3>Leather Handbag</h3>
              <p>
                Elegant handbag with a beautiful premium finish.
              </p>

              <div className="product-bottom">
                <strong>$150.00</strong>
                <a href="#contact">
                  View Product <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Product 4 */}
          <div className="product-card">
            <div className="product-image">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
                alt="Headphones"
              />
              <span className="product-category">ELECTRONICS</span>
            </div>

            <div className="product-info">
              <h3>Premium Headphones</h3>
              <p>
                Enjoy clear sound and comfortable listening.
              </p>

              <div className="product-bottom">
                <strong>$99.00</strong>
                <a href="#contact">
                  View Product <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Product 5 */}
          <div className="product-card">
            <div className="product-image">
              <img
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600"
                alt="Camera"
              />
              <span className="product-category">ELECTRONICS</span>
            </div>

            <div className="product-info">
              <h3>Vintage Camera</h3>
              <p>
                Capture your special moments with style.
              </p>

              <div className="product-bottom">
                <strong>$199.00</strong>
                <a href="#contact">
                  View Product <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Product 6 */}
          <div className="product-card">
            <div className="product-image">
              <img
                src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
                alt="Perfume"
              />
              <span className="product-category">FRAGRANCE</span>
            </div>

            <div className="product-info">
              <h3>Luxury Perfume</h3>
              <p>
                A beautiful fragrance for every occasion.
              </p>

              <div className="product-bottom">
                <strong>$75.00</strong>
                <a href="#contact">
                  View Product <span>↗</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
