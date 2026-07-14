"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { heroProducts } from "../data/heroProducts";


export default function Hero() {

  const [active, setActive] = useState(0);


  useEffect(() => {

    const interval = setInterval(() => {

      setActive((prev) =>
        (prev + 1) % heroProducts.length
      );

    }, 4000);


    return () => clearInterval(interval);

  }, []);



  const product = heroProducts[active];


  return (

    <section
      className="
        min-h-screen
        flex
        items-center
        px-6
        pt-32
        overflow-hidden
      "
    >


      <div
        className="
          max-w-7xl
          mx-auto
          w-full
          grid
          lg:grid-cols-2
          gap-16
          items-center
        "
      >



        {/* LEFT */}

        <div>


          <motion.p
            initial={{
              opacity:0,
              y:15
            }}

            animate={{
              opacity:1,
              y:0
            }}

            className="
              text-xs
              uppercase
              tracking-[0.35em]
              text-zinc-500
              mb-7
            "
          >
            Premium Tech Accessories
          </motion.p>



          <motion.h1

            initial={{
              opacity:0,
              y:25
            }}

            animate={{
              opacity:1,
              y:0
            }}

            className="
              text-5xl
              md:text-7xl
              font-bold
              leading-tight
            "

          >

            შექმენი

            <br />

            <span
              className="
                bg-gradient-to-r
                from-blue-400
                via-indigo-400
                to-purple-500
                bg-clip-text
                text-transparent
              "
            >
              იდეალური Setup
            </span>


          </motion.h1>



          <p
            className="
              mt-7
              max-w-lg
              text-zinc-400
              text-lg
            "
          >
            პრემიუმ ტექნოლოგიური აქსესუარები
            შენი სამუშაოსა და გეიმინგ სივრცისთვის.
          </p>



          <button
            className="
              mt-10
              px-8
              py-4
              rounded-full
              bg-white
              text-black
              font-medium
            "
          >
            პროდუქტების ნახვა
          </button>


        </div>




        {/* PRODUCT SHOWCASE */}


        <div
          className="
            relative
            flex
            justify-center
          "
        >


          <div
            className="
              absolute
              w-80
              h-80
              rounded-full
              bg-blue-600/30
              blur-[120px]
            "
          />



          <div
            className="
              relative
              glass
              neon-glow
              w-[360px]
              h-[420px]
              rounded-[40px]
              flex
              flex-col
              items-center
              justify-center
            "
          >



            <AnimatePresence mode="wait">


              <motion.img

                key={product.name}

                src={product.image.src}

                initial={{
                  opacity:0,
                  y:40,
                  scale:.8
                }}

                animate={{
                  opacity:1,
                  y:0,
                  scale:1
                }}

                exit={{
                  opacity:0,
                  y:-40,
                  scale:.8
                }}

                transition={{
                  duration:.5
                }}

                className="
                  w-64
                  h-64
                  object-contain
                  drop-shadow-2xl
                "

              />

            </AnimatePresence>



            <motion.div
              key={product.name + "text"}
              initial={{
                opacity:0
              }}
              animate={{
                opacity:1
              }}
              className="
                text-center
                mt-5
              "
            >

              <h2
                className="
                  text-2xl
                  font-bold
                "
              >
                {product.name}
              </h2>


              <p
                className="
                  text-zinc-400
                  mt-2
                "
              >
                {product.specs}
              </p>


              <p
                className="
                  text-blue-400
                  mt-2
                  font-bold
                "
              >
                {product.price}
              </p>


            </motion.div>



          </div>


        </div>


      </div>


    </section>

  );
}