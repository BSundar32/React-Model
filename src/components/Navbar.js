export const Navbar = ({ cartCount, onCartClick }) => {
    return (
        <nav>
            <div className="nav-container">
                <h1>🛍️ SK Shopping</h1>
                <button className="cart-btn" onClick={onCartClick}>
                    <span>🛒 Cart</span>
                    {cartCount > 0 && (
                        <span className="cart-badge">{cartCount}</span>
                    )}
                </button>
            </div>
        </nav>
    );
};
