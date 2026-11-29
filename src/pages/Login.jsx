import { useState } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiEye, FiEyeOff } from "react-icons/fi";
import { toast } from "sonner";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [demoLogin, setDemoLogin] = useState(false);

  function handleLogin(e) {
    e.preventDefault();

    setDemoLogin(true);
    toast.success("Demo account opened");
  }

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md bg-[#25251F] border border-white/10 p-6 sm:p-10">

        <FiUser size={30} className="mb-5" />

        {demoLogin ? (

          <>
            <h1 className="text-3xl">My Account</h1>

            <p className="text-sm text-white/50 mt-3">
              You are viewing a demo account.
            </p>

            <Link
              to="/wishlist"
              className="block mt-6 border border-white/20 p-4"
            >
              My Wishlist
            </Link>

            <Link
              to="/cart"
              className="block mt-3 border border-white/20 p-4"
            >
              My Shopping Bag
            </Link>

            <button
              onClick={() => setDemoLogin(false)}
              className="w-full mt-6 bg-[#F1EADC] text-black py-4"
            >
              Logout
            </button>
          </>

        ) : (

          <>
            <p className="text-xs tracking-[3px] text-white/50">
              URBANX MEMBERS
            </p>

            <h1 className="text-3xl mt-3">
              Welcome Back.
            </h1>

            <p className="text-sm text-white/50 mt-3">
              Discover your personal style.
            </p>

            <form
              onSubmit={handleLogin}
              className="flex flex-col gap-4 mt-8"
            >

              <input
                type="email"
                placeholder="Demo email address"
                aria-label="Email address"
                required
                className="w-full bg-transparent border border-white/20 px-4 py-4 text-sm outline-none focus:border-white"
              />

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Demo password"
                  aria-label="Password"
                  minLength={6}
                  required
                  className="w-full bg-transparent border border-white/20 px-4 py-4 pr-12 text-sm outline-none focus:border-white"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>

              </div>

              <button className="w-full bg-[#F1EADC] text-black py-4 text-sm tracking-wider">
                SIGN IN
              </button>

            </form>

            <p className="text-xs text-white/40 mt-5 text-center">
              Frontend demo only. Do not use your real password.
            </p>

          </>

        )}

      </div>

    </section>
  );
}