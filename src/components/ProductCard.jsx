import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const inCart = cartItems.find((i) => i.id === product.id);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
      {/* Image */}
      <div className="bg-gray-100 h-44 flex items-center justify-center text-5xl relative">
        {product.image}
        {product.badge && (
          <span
            className={`absolute top-2 left-2 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full ${
              product.badge === "Sale"
                ? "bg-red-500"
                : product.badge === "New"
                ? "bg-green-500"
                : "bg-blue-500"
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-semibold text-gray-800 text-sm">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <span className="text-yellow-400 text-xs">
            {"★".repeat(Math.round(product.rating))}
            {"☆".repeat(5 - Math.round(product.rating))}
          </span>
          <span className="text-gray-400 text-xs">({product.reviews})</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="font-bold text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 text-xs line-through ml-1.5">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <button
            onClick={() => dispatch(addToCart(product))}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg transition ${
              inCart
                ? "bg-green-100 text-green-700 border border-green-300"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {inCart ? `✓ In Cart (${inCart.quantity})` : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
