// import React from 'react'

import { ShoppingCart, ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isCartPage = location.pathname === "/cart";

  return (
    <div className="h-[90px] bg-black text-white flex justify-between items-center px-[55px]">
      <h1
        className="text-4xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        E-commerce
      </h1>

      <div>
        {isCartPage ? (
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 hover:text-[#FFDE42] transition-colors"
          >
            <ArrowLeft size={30} />
            <span className="font-medium text-2xl">Back to Shop</span>
          </button>
        ) : (
          <button
            onClick={() => navigate("/cart")}
            className="hover:text-[#FFDE42] transition-colors font-bold flex items-center gap-3"
          >
            <ShoppingCart size={35} />
            <p className="text-xl font-bold">Cart</p>
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
