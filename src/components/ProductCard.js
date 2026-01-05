export const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                <img
                    src={product.image}
                    alt={product.title}
                />
            </div>
            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-price">${product.price}</div>
                <button
                    className="add-to-cart-btn"
                    onClick={() => onAddToCart(product)}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};
