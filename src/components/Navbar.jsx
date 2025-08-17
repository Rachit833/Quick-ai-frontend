import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const Navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();

  return (
    <div className="fixed z-50  top-0 w-full backdrop-blur-2xl flex justify-between items-center py-1 px-7 sm:px-15 xl:px-3 mt-0 ">
      <img
        src={assets.logo}
        alt="logo"
        className="w-20 sm:w-40 cursor-pointer"
        onClick={() => Navigate("/")}
      />

      {
      user ? <UserButton />
      : 
      (
        <button onClick={openSignIn} className="flex items-center gap-1 rounded-full text-sm cursor-pointer bg-primary text-white px-1 py-0">
          Get started <ArrowRight className="w-3 h-3" />
        </button>
      )
      }
    </div>
  );
};

export default Navbar;
