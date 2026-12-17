import { Link } from "react-router";
import SEO from "../components/SEO";
import products from "../data/products";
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
                            {products.map((product) => (
                                <article className="product-card" key={product.id}>
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name} />

                                        <span className="product-category">
                                            {product.category}
                                        </span>
                                    </div>

                                    <div className="product-info">
                                        <div>
                                            <h3>{product.name}</h3>
                                            <p>{product.description}</p>
                                        </div>

                                        <div className="product-bottom">
                                            <strong>{product.price}</strong>
                                            <Link to={`/product/${product.id}`} aria-label={`Inquire about ${product.name}`}>
                                                View Details <span>↗</span>
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
      </section>
    </>
  );
}
