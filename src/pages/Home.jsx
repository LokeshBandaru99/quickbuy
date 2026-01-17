import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/products.css";

import banner1 from "../images/banner1.jpg";
import banner2 from "../images/banner2.jpg";
import banner3 from "../images/banner3.jpg";

const banners = [banner1, banner2, banner3];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.slice(0, 6));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIndex(i => (i + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <h3 style={{ textAlign: "center" }}>Loading...</h3>;

  return (
    <div className="products-page">
      <div className="banner">
        <img src={banners[bannerIndex]} alt="Deals Banner" />
      </div>

      <h2 className="section-title">Deals & Offers</h2>

      <div className="products-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
