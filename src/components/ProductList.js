import React, { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { ProductCard } from "./ProductCard";
import { Cart } from "./Cart";

export const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [cartProducts, setCartProducts] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(data => setProducts(data))
    }, []);

    const addToCart = (product) => {
        if (cartProducts.includes(product)) {
            alert("Item already added to the cart");
            return;
        }
        setCartProducts([...cartProducts, product]);
    }

    const removeFromCart = (product) => {
        setCartProducts(cartProducts.filter(p => p.id !== product.id));
    }

    const getTotalPrice = () => {
        return cartProducts.reduce((total, product) => total + product.price, 0).toFixed(2);
    }

    return (
        <div>
            <Navbar cartCount={cartProducts.length} onCartClick={() => setIsOpen(true)} />

            {/* Product List */}
            <div className="main-container">
                <h2>Featured Products</h2>
                <div className="products-grid">
                    {products.map((product) => (
                        <ProductCard 
                            key={product.id} 
                            product={product} 
                            onAddToCart={addToCart}
                        />
                    ))}
                </div>
            </div>

            <Cart 
                isOpen={isOpen} 
                cartProducts={cartProducts} 
                onClose={() => setIsOpen(false)} 
                onRemove={removeFromCart}
                getTotalPrice={getTotalPrice}
            />
        </div>
    )
}