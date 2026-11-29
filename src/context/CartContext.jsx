import {
  createContext,
  useState,
  useEffect
} from "react";

export const CartContext = createContext(null);

export default function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {

    try {

      const savedCart = localStorage.getItem("urbanx_cart");

      const data = savedCart ? JSON.parse(savedCart) : [];

      return Array.isArray(data) ? data : [];

    } catch {

      return [];

    }

  });

  // Save cart

  useEffect(() => {

    localStorage.setItem("urbanx_cart", JSON.stringify(cart));

  }, [cart]);

  // Add to cart

  function addToCart({ product, size, color, quantity = 1 }) {

    if (
      !product ||
      !product.sizes.includes(size) ||
      !product.colors.some((item) => item.name === color) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return false;
    }

    const productId = product._id;

    const cartId = `${productId}-${size}-${color}`;

    const totalQuantity = cart
      .filter((item) => item.productId === productId)
      .reduce((total, item) => total + item.quantity, 0);

    if (totalQuantity + quantity > product.stock) {
      return false;
    }

    const existingItem = cart.find(
      (item) => item.cartId === cartId
    );

    if (existingItem) {

      setCart((prev) =>

        prev.map((item) =>

          item.cartId === cartId

            ? {
                ...item,
                quantity: item.quantity + quantity
              }

            : item

        )

      );

    } else {

      const newItem = {
        cartId,
        productId,
        name: product.name,
        slug: product.slug,
        image: product.images[0],
        price: product.discountPrice ?? product.price,
        originalPrice: product.price,
        size,
        color,
        stock: product.stock,
        quantity
      };

      setCart((prev) => [...prev, newItem]);

    }

    return true;

  }

  // Remove product

  function removeFromCart(cartId) {

    setCart((prev) =>

      prev.filter((item) => item.cartId !== cartId)

    );

  }

  // Increase quantity

  function increaseQuantity(cartId) {

    setCart((prev) => {

      const selectedItem = prev.find(
        (item) => item.cartId === cartId
      );

      if (!selectedItem) return prev;

      const totalQuantity = prev
        .filter((item) =>
          item.productId === selectedItem.productId
        )
        .reduce((total, item) =>
          total + item.quantity, 0
        );

      if (totalQuantity >= selectedItem.stock) {
        return prev;
      }

      return prev.map((item) =>

        item.cartId === cartId

          ? {
              ...item,
              quantity: item.quantity + 1
            }

          : item

      );

    });

  }

  // Decrease quantity

  function decreaseQuantity(cartId) {

    setCart((prev) =>

      prev.map((item) =>

        item.cartId === cartId && item.quantity > 1

          ? {
              ...item,
              quantity: item.quantity - 1
            }

          : item

      )

    );

  }

  // Clear cart

  function clearCart() {

    setCart([]);

  }

  // Total items

  const cartCount = cart.reduce(

    (total, item) => total + item.quantity,

    0

  );

  // Total price

  const cartTotal = cart.reduce(

    (total, item) => total + item.price * item.quantity,

    0

  );

  // Total savings

  const totalSavings = cart.reduce(

    (total, item) =>
      total +
      (item.originalPrice - item.price) * item.quantity,

    0

  );

  return (

    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        totalSavings,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart
      }}
    >

      {children}

    </CartContext.Provider>

  );
}