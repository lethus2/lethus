"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";


export default function Navbar() {


  const { cart } = useCart();

  const { theme, setTheme } = useTheme();



  function changeTheme(){

    if(theme === "dark"){

      setTheme("light");

    } else if(theme === "light"){

      setTheme("black");

    } else {

      setTheme("dark");

    }

  }



  return (

    <motion.nav

      initial={{
        y:-50,
        opacity:0
      }}

      animate={{
        y:0,
        opacity:1
      }}

      transition={{
        duration:.5
      }}

      className="
        fixed
        top-0
        w-full
        z-50
        px-6
        py-5
      "

    >


      <div

        className="
          max-w-7xl
          mx-auto
          glass
          rounded-full
          px-6
          py-3
          flex
          items-center
          justify-between
        "

      >



        <Link

          href="/"

          className="
            text-xl
            font-bold
            tracking-widest
          "

        >

          LETHUS

        </Link>





        <div

          className="
            hidden
            md:flex
            gap-8
            text-sm
            text-zinc-400
          "

        >


          <Link href="/products">
            Products
          </Link>


          <Link href="/categories">
            Categories
          </Link>


          <Link href="/about">
            About
          </Link>


          <Link href="/explore">
            Explore
          </Link>


        </div>





        <div

          className="
            flex
            items-center
            gap-3
          "

        >



          <button

            onClick={changeTheme}

            className="
              w-10
              h-10
              rounded-full
              glass
            "

          >

            {theme==="dark" && "🌙"}

            {theme==="light" && "☀️"}

            {theme==="black" && "⚫"}


          </button>




          <Link

            href="/cart"

            className="
              relative
              bg-white
              text-black
              px-5
              py-2
              rounded-full
              text-sm
              font-medium
            "

          >

            🛒 Cart


            {
              cart.length > 0 && (

                <motion.span

  initial={{
    scale:0
  }}

  animate={{
    scale:1
  }}

  className="
    absolute
    -top-2
    -right-2
    bg-blue-500
    text-white
    w-6
    h-6
    rounded-full
    flex
    items-center
    justify-center
    text-xs
  "

>

{cart.length}

</motion.span>

              )
            }


          </Link>



        </div>


      </div>


    </motion.nav>

  );

}