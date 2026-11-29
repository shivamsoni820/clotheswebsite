import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import {
  FiSmartphone,
  FiCreditCard,
  FiDollarSign,
  FiHome,
  FiLock,
  FiCheckCircle,
  FiShoppingBag,
  FiArrowRight,
  FiTruck
} from "react-icons/fi";

import useCart from "../hooks/useCart";
import ProductImage from "../components/ProductImage";

const paymentMethods = [
  {
    id: "upi",
    name: "UPI Payment",
    description: "Google Pay, PhonePe, Paytm",
    icon: FiSmartphone
  },
  {
    id: "card",
    name: "Credit / Debit Card",
    description: "Visa, Mastercard, RuPay",
    icon: FiCreditCard
  },
  {
    id: "netbanking",
    name: "Net Banking",
    description: "Pay using online banking",
    icon: FiHome
  },
  {
    id: "cod",
    name: "Cash on Delivery",
    description: "Pay when your order arrives",
    icon: FiDollarSign
  }
];

export default function Checkout() {

  const {
    cart,
    cartTotal,
    cartCount,
    totalSavings,
    clearCart
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [order, setOrder] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const shippingCharge =
    cart.length === 0 || cartTotal > 1999 ? 0 : 99;

  const totalAmount = cartTotal + shippingCharge;

  function handleChange(e) {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

  }

  function handlePlaceOrder(e) {

    e.preventDefault();

    if (cart.length === 0) {
      toast.error("Your shopping bag is empty");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      toast.error("Enter a valid mobile number");
      return;
    }

    if (!/^[1-9]\d{5}$/.test(formData.pincode)) {
      toast.error("Enter a valid PIN code");
      return;
    }

    const newOrder = {
      orderId: `UX-${crypto.randomUUID()}`,
      products: cart,
      totalItems: cartCount,
      subtotal: cartTotal,
      shippingCharge,
      totalAmount,
      paymentMethod,
      paymentStatus:
        paymentMethod === "cod"
          ? "Pending"
          : "Demo Payment Successful",
      orderStatus: "Demo Order Placed",
      isDemo: true,
      createdAt: new Date().toISOString()
    };

    try {

      const savedOrders = JSON.parse(
        localStorage.getItem("urbanx_orders") || "[]"
      );

      const previousOrders = Array.isArray(savedOrders)
        ? savedOrders
        : [];

      localStorage.setItem(
        "urbanx_orders",
        JSON.stringify([...previousOrders, newOrder])
      );

      setOrder(newOrder);

      clearCart();

      toast.success("Demo order placed successfully");

    } catch {

      toast.error("Unable to save order");

    }

  }

  const inputClass =
    "w-full bg-[#202020] border border-white/15 px-4 py-4 text-sm outline-none focus:border-[#F1EADC] transition";

  // Order Success

  if (order) {

    return (

      <section className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#171717] text-[#F1EADC]">

        <div className="w-full max-w-lg bg-[#202020] border border-white/10 p-8 md:p-12 text-center">

          <FiCheckCircle
            size={70}
            className="mx-auto text-[#A9AD91] mb-6"
          />

          <p className="text-xs tracking-[4px] text-[#A9AD91]">
            THANK YOU FOR SHOPPING
          </p>

          <h1 className="text-3xl md:text-4xl mt-4">
            Order Confirmed.
          </h1>

          <p className="text-sm text-white/50 mt-4">
            Your demo order has been placed successfully.
          </p>

          <div className="bg-[#171717] p-5 mt-8 text-left space-y-4">

            <div>
              <p className="text-xs text-white/50">
                Order ID
              </p>

              <p className="text-xs break-all mt-1">
                {order.orderId}
              </p>
            </div>

            <div className="flex justify-between gap-3 text-sm">

              <span>Amount</span>

              <span>
                ₹{order.totalAmount.toLocaleString("en-IN")}
              </span>

            </div>

            <div className="flex justify-between gap-3 text-sm">

              <span>Payment</span>

              <span>
                {
                  paymentMethods.find(
                    (item) => item.id === order.paymentMethod
                  )?.name
                }
              </span>

            </div>

            <div className="flex justify-between gap-3 text-sm">

              <span>Status</span>

              <span className="text-[#A9AD91]">
                {order.paymentStatus}
              </span>

            </div>

          </div>

          <Link
            to="/products"
            className="flex items-center justify-center gap-3 w-full bg-[#F1EADC] text-black py-4 mt-8 text-sm hover:bg-white transition"
          >

            Continue Shopping

            <FiArrowRight size={18} />

          </Link>

          <p className="text-xs text-white/40 mt-5">
            No real payment or shipment has been initiated.
          </p>

        </div>

      </section>

    );

  }

  // Empty Cart

  if (cart.length === 0) {

    return (

      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">

        <FiShoppingBag
          size={60}
          className="text-white/30"
        />

        <h1 className="text-3xl mt-6">
          Your Bag Is Empty
        </h1>

        <p className="text-sm text-white/50 mt-3">
          Add products before checkout.
        </p>

        <Link
          to="/products"
          className="bg-[#F1EADC] text-black px-7 py-4 mt-6"
        >
          Explore Collection
        </Link>

      </section>

    );

  }

  return (

    <section className="min-h-screen bg-[#171717] text-[#F1EADC]">

      <div className="max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-16 py-10">

        {/* Header */}

        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">

          <div>

            <p className="text-xs tracking-[4px] text-[#A9AD91] mb-3">
              URBANX / CHECKOUT
            </p>

            <h1 className="text-4xl md:text-5xl font-normal">
              Checkout
            </h1>

          </div>

          <div className="flex items-center gap-2 text-xs text-white/50">

            <FiLock size={16} />

            Demo Checkout

          </div>

        </div>

        <form onSubmit={handlePlaceOrder}>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6 lg:gap-12 items-start">

            {/* Left Section */}

            <div className="space-y-6">

              {/* Delivery Information */}

              <div className="bg-[#1C1C1C] border border-white/10 p-5 md:p-8">

                <div className="flex items-center gap-3 mb-6">

                  <FiTruck size={22} />

                  <h2 className="text-2xl">
                    Delivery Information
                  </h2>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    aria-label="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    aria-label="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Mobile Number"
                    aria-label="Mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    required
                    className={inputClass}
                  />

                  <input
                    type="text"
                    name="pincode"
                    placeholder="PIN Code"
                    aria-label="PIN code"
                    inputMode="numeric"
                    value={formData.pincode}
                    onChange={handleChange}
                    maxLength={6}
                    required
                    className={inputClass}
                  />

                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    aria-label="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />

                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    aria-label="State"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />

                  <textarea
                    name="address"
                    placeholder="Complete Delivery Address"
                    aria-label="Delivery address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows={4}
                    className={`${inputClass} sm:col-span-2 resize-none`}
                  />

                </div>

              </div>

              {/* Payment Methods */}

              <div className="bg-[#1C1C1C] border border-white/10 p-5 md:p-8">

                <h2 className="text-2xl mb-2">
                  Payment Method
                </h2>

                <p className="text-sm text-white/50 mb-6">
                  Choose your preferred payment option.
                </p>

                <div className="flex flex-col gap-3">

                  {paymentMethods.map((method) => {

                    const Icon = method.icon;

                    return (

                      <label
                        key={method.id}
                        className={`flex items-center gap-4 p-4 md:p-5 cursor-pointer border transition-all ${
                          paymentMethod === method.id
                            ? "border-[#F1EADC] bg-[#303027]"
                            : "border-white/10 bg-[#202020] hover:border-white/40"
                        }`}
                      >

                        <Icon size={24} className="shrink-0" />

                        <div className="flex-1">

                          <h3 className="text-sm md:text-base">
                            {method.name}
                          </h3>

                          <p className="text-xs text-white/50 mt-1">
                            {method.description}
                          </p>

                        </div>

                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={(e) =>
                            setPaymentMethod(e.target.value)
                          }
                          className="w-4 h-4 accent-[#A9AD91]"
                        />

                      </label>

                    );

                  })}

                </div>

                {/* Payment Information */}

                <div className="bg-[#252525] border border-white/10 p-4 mt-5">

                  {paymentMethod === "upi" && (

                    <div>

                      <p className="text-sm">
                        UPI Payment
                      </p>

                      <div className="flex flex-wrap gap-2 mt-3">

                        {["Google Pay", "PhonePe", "Paytm"].map(
                          (app) => (

                            <span
                              key={app}
                              className="border border-white/15 px-3 py-2 text-xs"
                            >
                              {app}
                            </span>

                          )
                        )}

                      </div>

                    </div>

                  )}

                  {paymentMethod === "card" && (

                    <p className="text-sm">
                      Card payments will be handled by the
                      payment gateway.
                    </p>

                  )}

                  {paymentMethod === "netbanking" && (

                    <p className="text-sm">
                      Bank selection will be available
                      through the payment gateway.
                    </p>

                  )}

                  {paymentMethod === "cod" && (

                    <p className="text-sm">
                      Pay ₹{totalAmount.toLocaleString("en-IN")}
                      {" "}when your order is delivered.
                    </p>

                  )}

                  <p className="text-xs text-white/40 mt-3">

                    Frontend demo only. No real payment
                    will be processed.

                  </p>

                </div>

              </div>

            </div>

            {/* Right Section */}

            <div className="bg-[#1C1C1C] border border-white/10 p-5 md:p-7 lg:sticky lg:top-5">

              <h2 className="text-2xl mb-6">
                Order Summary
              </h2>

              {/* Cart Products */}

              <div className="max-h-[400px] overflow-y-auto">

                {cart.map((item) => (

                  <div
                    key={item.cartId}
                    className="flex items-start gap-3 py-4 border-b border-white/10"
                  >

                    <div className="w-20 aspect-[3/4] shrink-0">

                      <ProductImage
                        src={item.image}
                        alt={item.name}
                      />

                    </div>

                    <div className="flex-1 min-w-0">

                      <h3 className="text-sm">
                        {item.name}
                      </h3>

                      <p className="text-xs text-white/50 mt-2">
                        {item.size} / {item.color}
                      </p>

                      <p className="text-xs text-white/50 mt-1">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-sm mt-3">

                        ₹{(
                          item.price * item.quantity
                        ).toLocaleString("en-IN")}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

              {/* Price Calculation */}

              <div className="space-y-4 py-6 text-sm">

                <div className="flex justify-between">

                  <span className="text-white/60">
                    Subtotal ({cartCount} items)
                  </span>

                  <span>
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-white/60">
                    Shipping
                  </span>

                  <span>

                    {shippingCharge === 0
                      ? "FREE"
                      : `₹${shippingCharge}`}

                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-white/60">
                    Your Savings
                  </span>

                  <span className="text-[#A9AD91]">
                    ₹{totalSavings.toLocaleString("en-IN")}
                  </span>

                </div>

              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-6">

                <span className="text-lg">
                  Total Amount
                </span>

                <span className="text-2xl">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>

              </div>

              {/* Place Order Button */}

              <button
                type="submit"
                className="w-full bg-[#F1EADC] text-[#171717] py-4 mt-7 flex items-center justify-center gap-3 text-sm font-medium hover:bg-white transition"
              >

                {paymentMethod === "cod"
                  ? "PLACE DEMO ORDER"
                  : `DEMO PAY ₹${totalAmount.toLocaleString("en-IN")}`}

                <FiArrowRight size={18} />

              </button>

              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-white/40">

                <FiLock size={14} />

                No real money is charged

              </div>

              <Link
                to="/cart"
                className="block text-center text-xs underline text-white/60 mt-5"
              >

                Return to Shopping Bag

              </Link>

            </div>

          </div>

        </form>

      </div>

    </section>

  );

}