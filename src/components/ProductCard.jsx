import React from "react";
import "./ProductCard.css";

const products = [
  {
    name: "SmartShoppy – Men's Casual Shirt",
    price: 799,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    category: "Fashion",
  },
   {
    name: "CoffeeTime – Premium Filter Coffee",
    price: 249,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
    category: "Beverages",
  },
  {
    name: "NaturePure – Honey 500g",
    price: 299,
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400",
    category: "Groceries",
  },
{
    name: "CoffeeTime – Premium Filter Coffee",
    price: 249,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
    category: "Beverages",
  },
 {
    name: "SmartShoppy – Men's Casual Shirt",
    price: 799,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    category: "Fashion",
  },
 {
    name: "NaturePure – Honey 500g",
    price: 299,
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400",
    category: "Groceries",
  },
 {
    name: "UrbanStyle – Trendy Sneakers",
    price: 1799,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "Footwear",
  },
  {
    name: "CoffeeTime – Premium Filter Coffee",
    price: 249,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
    category: "Beverages",
  },
  {
    name: "UrbanStyle – Trendy Sneakers",
    price: 1799,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "Footwear",
  },
  {
    name: "NaturePure – Honey 500g",
    price: 299,
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400",
    category: "Groceries",
  },
];

const ProductCard = () => {
  return (
    <section id="products" className="products">
      <h2>Featured Small Business Products</h2>
      <div className="product-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <div className="product-image-wrap">
              <img src={item.image} alt={item.name} className="product-image" />
            </div>
            <h3 className="product-title">{item.name}</h3>
            <p className="product-category">{item.category}</p>
            <p className="product-price">₹{item.price}</p>
            <button className="btn-add">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCard;
