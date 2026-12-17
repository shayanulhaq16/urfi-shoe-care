
import "../styles/ProductDetails.css";

function ProductDetails() {
    return (
        <main className="product-details-page">

            {/* BREADCRUMB */}
            <div className="product-breadcrumb">
                <a href="/">Home</a>
                <span>/</span>
                <a href="/products">Products</a>
                <span>/</span>
                <span>Premium Shoe Polish</span>
            </div>

            {/* PRODUCT DETAILS */}
            <section className="product-details">

                {/* PRODUCT GALLERY */}
                <div className="product-gallery">

                    <div className="product-main-image">
                        <span className="product-sale-tag">BEST SELLER</span>

                        <img
                            src="/images/product-1.jpg"
                            alt="Premium Shoe Polish"
                        />
                        {/* // asal image aye gi */}
                    </div>

                </div>

                {/* PRODUCT INFORMATION */}
                <div className="product-details-info">

                    <div className="product-eyebrow">
                        <span></span>
                        URFI PREMIUM COLLECTION
                    </div>

                    <h1>
                        Premium <span>Shoe Polish</span>
                    </h1>

                    <p className="product-description">
                        Give your shoes the care they deserve. Our premium
                        shoe polish restores natural shine, enhances colour,
                        and keeps your leather looking elegant.
                    </p>

                    <div className="product-rating">
                        <span>★★★★★</span>
                        <small>Customer favourite</small>
                    </div>

                    <div className="product-price">
                        <strong>Rs. 450</strong>
                        <del>Rs. 550</del>
                        <span>18% OFF</span>
                    </div>

                    <div className="product-divider"></div>

                    {/* PRODUCT FEATURES */}
                    {/* <div className="product-features">

                        <div>
                            <span>01</span>
                            <p>Rich Colour Restoration</p>
                        </div>

                        <div>
                            <span>02</span>
                            <p>Long-Lasting Shine</p>
                        </div>

                        <div>
                            <span>03</span>
                            <p>Leather Protection</p>
                        </div>

                    </div> */}


                    {/* WHATSAPP ORDER BUTTON */}
                    <div className="product-actions">
                        <a
                            href="YOUR_WHATSAPP_LINK"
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
                        <p>
                            Specially designed to restore the appearance
                            of leather shoes and maintain their natural
                            beauty.
                        </p>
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
    );
}

export default ProductDetails;
