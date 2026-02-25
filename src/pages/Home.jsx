import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 129.99, originalPrice: 179.99, category: "Electronics", rating: 4.8, reviews: 312, badge: "Sale", image: "🎧" },
  { id: 2, name: "Minimal Watch",        price: 249.00, originalPrice: null,   category: "Accessories", rating: 4.9, reviews: 89,  badge: "New",  image: "⌚" },
  { id: 3, name: "Running Sneakers",     price: 89.99,  originalPrice: 120.00, category: "Footwear",    rating: 4.6, reviews: 540, badge: "Sale", image: "👟" },
  { id: 4, name: "Leather Backpack",     price: 179.00, originalPrice: null,   category: "Bags",        rating: 4.7, reviews: 203, badge: null,   image: "🎒" },
  { id: 5, name: "Sunglasses",           price: 59.99,  originalPrice: 89.99,  category: "Accessories", rating: 4.5, reviews: 178, badge: "Sale", image: "🕶️" },
  { id: 6, name: "Mechanical Keyboard",  price: 199.00, originalPrice: null,   category: "Electronics", rating: 4.9, reviews: 421, badge: null,   image: "⌨️" },
  { id: 7, name: "Yoga Mat",             price: 49.99,  originalPrice: 69.99,  category: "Sports",      rating: 4.7, reviews: 867, badge: "Sale", image: "🧘" },
  { id: 8, name: "Coffee Maker",         price: 139.00, originalPrice: null,   category: "Home",        rating: 4.6, reviews: 234, badge: "New",  image: "☕" },
];

const CATEGORIES = ["All", "Electronics", "Accessories", "Footwear", "Bags", "Sports", "Home"];

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch]       = useState("");
  const [category, setCategory]   = useState("All");
  const [sort, setSort]           = useState("default");
  const [cart, setCart]           = useState(new Set());

  const toggleCart = (id) => {
    setCart((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  let filtered = PRODUCTS
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  if (sort === "price-asc")  filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating")     filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-blue-600 shrink-0">ShopEasy</h1>

          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm w-full max-w-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          {/* Cart + Logout */}
          <div className="flex items-center gap-3 shrink-0">
            <button className="relative text-gray-600 hover:text-blue-600 transition">
              <span className="text-2xl">🛒</span>
              {cart.size > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cart.size}
                </span>
              )}
            </button>
            <button
              onClick={() => navigate("/login")}
              className="text-sm text-gray-500 hover:text-blue-600 transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800">Our Products</h2>
          <p className="text-gray-500 mt-1 text-sm">Find everything you need in one place</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                  category === cat
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-300 text-gray-600 hover:border-blue-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="default">Sort by: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Results */}
        <p className="text-sm text-gray-400 mb-4">
          Showing <span className="font-medium text-gray-700">{filtered.length}</span> products
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={toggleCart}
                inCart={cart.has(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-lg font-medium">No products found</p>
            <p className="text-sm mt-1">Try a different search or category</p>
          </div>
        )}
      </main>
    </div>
  );
}
