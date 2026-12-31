import { useParams } from "react-router";
import { FiCalendar } from "react-icons/fi";
import SEO from "../components/SEO";
import products from "../data/products";
import "../styles/ProductDetails.css";

function ProductDetails() {


    const { id } = useParams();

    const product = products.find(item => item.id === id);

    if (!product) {
        return <h2>Product Not Found</h2>;
    }


    return (
        <>
            <SEO
                title={`${product.name} | Urfi Shoe Care`}
                description={`${product.description} Buy ${product.name} from Urfi Shoe Care.`}
                path={`/product/${product.id}`}
            />

            <main className="product-details-page">

                {/* BREADCRUMB */}
                <div className="product-breadcrumb">
                    <a href="/">Home</a>
                    <span>/</span>
                    <a href="/products">Products</a>
                    <span>/</span>
                    <span>{product.name}</span>
                </div>

                {/* PRODUCT DETAILS */}
                <section className="product-details">

                    {/* PRODUCT GALLERY */}
                    <div className="product-gallery">

                        <div className="product-main-image">
                            <span className="product-sale-tag">BEST SELLER</span>

                            <img
                                src={product.image}
                                alt={product.name}
                            />
                        </div>

                    </div>

                    {/* PRODUCT INFORMATION */}
                    <div className="product-details-info">

                        <div className="product-eyebrow">
                            <span></span>
                            URFI PREMIUM COLLECTION
                        </div>

                        <h1>{product.name}</h1>

                        <p className="product-description">
                            {product.description}
                        </p>

                        <div className="product-rating">
                            <span>★★★★★</span>
                            <small>Customer favourite</small>
                        </div>

                        <div className="product-price">
                            <strong>Rs. {product.price}</strong>
                            <del>Rs. {product.oldPrice}</del>
                        </div>
                        <div className="price-updated">
                            <FiCalendar size={14} />
                            <span>Price last updated: {product.updatedAt}</span>
                        </div>

                        <div className="product-divider"></div>

                        {/* WHATSAPP ORDER BUTTON */}
                        <div className="product-actions">
                            <a
                                href="https://wa.me/923131070322"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="whatsapp-order-button"
                            >
                                ORDER ON WHATSAPP
                                <span>↗</span>
                            </a>
                        </div>

                        <div className="product-delivery">
                            <span>✓</span>
                            Quality you can trust. Care that lasts.
                        </div>

                    </div>

                </section>

                {/* PRODUCT INFORMATION */}
                <section className="product-extra-info">

                    <div className="extra-info-heading">
                        <div className="product-eyebrow">
                            <span></span>
                            PRODUCT INFORMATION
                        </div>

                        <h2>Details That <span>Matter.</span></h2>
                    </div>

                    <div className="extra-info-grid">

                        <div>
                            <span>01</span>
                            <h3>Description</h3>
                            <p>{product.description}</p>
                        </div>

                        <div>
                            <span>02</span>
                            <h3>How To Use</h3>
                            <p>
                                Apply a small amount using a clean cloth.
                                Spread evenly and polish gently for a smooth
                                finish.
                            </p>
                        </div>

                        <div>
                            <span>03</span>
                            <h3>Product Quality</h3>
                            <p>
                                Carefully formulated to provide consistent
                                colour and a beautiful polished appearance.
                            </p>
                        </div>

                    </div>

                </section>

            </main>
        </>
    );
}

export default ProductDetails;
