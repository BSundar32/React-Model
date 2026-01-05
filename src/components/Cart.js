export const Cart = ({ isOpen, cartProducts, onClose, onRemove, getTotalPrice }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                {/* Modal Header */}
                <div className="modal-header">
                    <h2>🛒 Shopping Cart</h2>
                </div>

                {/* Modal Body */}
                <div className="modal-body">
                    {cartProducts.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your cart is empty</p>
                            <p>Start shopping to add items to your cart!</p>
                        </div>
                    ) : (
                        <div>
                            <ul className="cart-items-list">
                                {cartProducts.map(product => (
                                    <li key={product.id} className="cart-item">
                                        <div className="cart-item-info">
                                            <p className="cart-item-title">{product.title}</p>
                                            <p className="cart-item-price">${product.price}</p>
                                        </div>
                                        <button
                                            className="remove-btn"
                                            onClick={() => onRemove(product)}
                                        >
                                            Remove
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            {/* Total */}
                            <div className="cart-total">
                                <p className="cart-total-label">Total:</p>
                                <p className="cart-total-price">${getTotalPrice()}</p>
                            </div>

                            {/* Checkout Button */}
                            <button className="checkout-btn">Proceed to Checkout</button>
                        </div>
                    )}
                </div>

                {/* Modal Footer */}
                <div className="modal-footer">
                    <button className="close-btn" onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};
