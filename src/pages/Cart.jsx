import { Link } from "react-router-dom";
import {
  FiPlus,
  FiMinus,
  FiTrash2,
  FiShoppingBag
} from "react-icons/fi";

import useCart from "../hooks/useCart";
import ProductImage from "../components/ProductImage";

export default function Cart() {
  const {
    cart,
    cartCount,
    cartTotal,
    totalSavings,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  return (
    <section className="min-h-[80vh] max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-20 py-10">

      <p className="text-xs tracking-[3px] text-white/50">
        URBANX / SHOPPING BAG
      </p>

      <h1 className="text-4xl md:text-5xl mt-3 mb-8">
        Your Bag ({cartCount})
      </h1>

      {cart.length === 0 ? (

        <div className="py-20 flex flex-col items-center text-center">

          <FiShoppingBag size={50} className="text-white/30" />

          <h2 className="text-2xl mt-5">
            Your bag is empty
          </h2>

          <Link
            to="/products"
            className="bg-[#F1EADC] text-black px-6 py-3 mt-6"
          >
            Explore Collection
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">

          {/* Cart Products */}

          <div>

            {cart.map((item) => (

              <div
                key={item.cartId}
                className="flex gap-4 border-b border-white/10 py-5"
              >

                <div className="w-24 sm:w-36 aspect-[3/4] shrink-0">

                  <ProductImage
                    src={item.image}
                    alt={item.name}
                  />

                </div>

                <div className="flex-1 min-w-0">

                  <h2 className="text-sm sm:text-lg">
                    {item.name}
                  </h2>

                  <p className="text-xs text-white/50 mt-2">
                    Size: {item.size} / {item.color}
                  </p>

                  <p className="mt-3 text-sm">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>

                  <div className="flex items-center gap-4 mt-4">

                    <div className="flex items-center border border-white/20">

                      <button
                        onClick={() => decreaseQuantity(item.cartId)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="p-2 disabled:opacity-30"
                      >
                        <FiMinus />
                      </button>

                      <span className="px-3 text-sm">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.cartId)}
                        disabled={
                          cart.filter((row) =>
                            row.productId === item.productId
                          ).reduce((sum, row) =>
                            sum + row.quantity, 0
                          ) >= item.stock
                        }
                        aria-label="Increase quantity"
                        className="p-2 disabled:opacity-30"
                      >
                        <FiPlus />
                      </button>

                    </div>

                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-white/50 hover:text-red-400"
                    >
                      <FiTrash2 size={18} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

            <div className="flex justify-between mt-6 gap-4">

              <Link to="/products" className="text-xs underline">
                Continue Shopping
              </Link>

              <button
                onClick={clearCart}
                className="text-xs text-red-400"
              >
                Clear Bag
              </button>

            </div>

          </div>

          {/* Order Summary */}

          <div className="bg-[#25251F] border border-white/10 p-6 h-fit">

            <h2 className="text-2xl mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between text-sm mb-4">
              <span>Total Items</span>
              <span>{cartCount}</span>
            </div>

            <div className="flex justify-between text-sm mb-4">
              <span>Savings</span>
              <span className="text-[#A9AD91]">
                ₹{totalSavings.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="border-t border-white/15 pt-5 flex justify-between text-lg">

              <span>Subtotal</span>

              <span>
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>

            </div>

            <p className="text-xs text-white/50 mt-4">
              Shipping calculated at checkout.
            </p>

            <Link
              to="/checkout"
              className="block text-center w-full mt-6 bg-[#F1EADC] text-black py-4 text-sm"
            >
              PROCEED TO CHECKOUT
            </Link>

          </div>

        </div>

      )}

    </section>
  );
}