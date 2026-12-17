import { Link } from "react-router";
import products from "../data/products";
import SEO from "../components/SEO";
import Schema from "../components/Schema";
import "../styles/Home.css";

// const products = [
//     {
//         id: 1,
//         name: "Leather Cleaner",
//         description: "Deep cleans and restores leather.",
//         price: "$12.99",
//         image:
//             "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700",
//         category: "CLEANING",
//     },
//     {
//         id: 2,
//         name: "Premium Shoe Polish",
//         description: "Adds a lasting shine and protection.",
//         price: "$9.99",
//         image:
//             "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=700",
//         category: "POLISH",
//     },
//     {
//         id: 3,
//         name: "Water Repellent",
//         description: "Helps protect shoes from water and stains.",
//         price: "$14.99",
//         image:
//             "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
//         category: "PROTECTION",
//     },
// ];

function Home() {
    return (
        <>
            <SEO
                title="Urfi Show Care | Premium Shoe Care Products"
                description="Explore premium shoe care products to clean, protect and maintain your footwear. Discover quality shoe cleaners, polish and protection products."
                path="/"
            />
            <Schema />
            <div className="website">


                {/* HERO */}
                <main>
                    <section className="hero" id="home">
                        <div className="hero-content">
                            <div className="eyebrow">
                                <span></span>
                                PREMIUM SHOE CARE
                            </div>

                            <h1>
                                Care Today,
                                <br />
                                <span>Last Longer.</span>
                            </h1>

                            <p>
                                Keep your shoes looking their best.
                                Discover premium care products made
                                to clean, protect and maintain your footwear.
                            </p>

                            <div className="hero-actions">
                                <a href="#products" className="primary-button">
                                    Explore Products <span>→</span>
                                </a>
                                <a
                                    href="https://wa.me/923131070322"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-button"
                                >
                                    Contact Us
                                </a>
                            </div>

                            <div className="hero-note">
                                <span>01</span>
                                QUALITY PRODUCTS. EVERY STEP.
                            </div>
                        </div>

                        <div className="hero-visual">

                            <img
                                src="/hero.png"
                                alt="Premium leather footwear"
                                fetchPriority="high"
                                loading="eager"
                                decoding="async"
                            />

                            <div className="visual-caption">
                                <span>THE ART OF SHOE CARE</span>
                                <strong>Made for lasting quality.</strong>
                            </div>
                        </div>
                    </section>

                    {/* BRAND STRIP */}
                    <section className="brand-strip">
                        <span>QUALITY</span>
                        <i></i>
                        <span>CARE</span>
                        <i></i>
                        <span>PROTECTION</span>
                        <i></i>
                        <span>CONFIDENCE</span>
                    </section>

                    {/* PRODUCTS */}
                    <section className="products-section" id="products">
                        <div className="section-top">
                            <div>
                                <div className="eyebrow">
                                    <span></span>
                                    OUR COLLECTION
                                </div>
                                <h2>Products That Care.</h2>
                                <p>
                                    Thoughtfully selected essentials for
                                    keeping your footwear in great condition.
                                </p>
                            </div>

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


                </main>

            </div>
        </>
    );

}

export default Home;
