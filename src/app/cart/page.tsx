"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useCart } from "../../context/CartContext";
import BackButton from "../../components/BackButton";


export default function CartPage() {

  const {
    cart,
    removeFromCart
  } = useCart();



  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );



  return (

    <main
      className="
        min-h-screen
        px-6
        pt-32
        max-w-5xl
        mx-auto
      "
    >


      <div className="mb-8">

        <Link

          href="/products"

          className="
            inline-flex
            items-center
            gap-2
            text-zinc-400
            hover:text-white
            transition-all
            hover:-translate-x-1
          "

        >

          <ArrowLeft size={18}/>

          Continue Shopping

        </Link>


      </div>





      <h1
        className="
          text-5xl
          font-bold
          mb-12
        "
      >
        შენი კალათა
      </h1>





      {
        cart.length === 0 ? (

          <div
            className="
              glass
              rounded-3xl
              p-10
              text-center
              text-zinc-400
            "
          >

            <p>
              კალათა ცარიელია
            </p>


            <Link

              href="/products"

              className="
                inline-block
                mt-6
                px-7
                py-3
                rounded-full
                bg-white
                text-black
                font-bold
              "

            >

              პროდუქტების ნახვა

            </Link>


          </div>


        ) : (


          <div
            className="
              space-y-6
            "
          >


            {
              cart.map((product,index)=>(

                <div

                  key={index}

                  className="
                    glass
                    rounded-3xl
                    p-6
                    flex
                    items-center
                    justify-between
                  "

                >


                  <div

                    className="
                      flex
                      items-center
                      gap-6
                    "

                  >


                    <img

                      src={product.image.src}

                      alt={product.name}

                      className="
                        w-24
                        h-24
                        object-contain
                      "

                    />



                    <div>


                      <h2
                        className="
                          text-xl
                          font-bold
                        "
                      >

                        {product.name}

                      </h2>



                      <p
                        className="
                          text-zinc-400
                        "
                      >

                        {product.price}₾

                      </p>


                    </div>


                  </div>




                  <button

                    onClick={() =>
                      removeFromCart(product.id)
                    }

                    className="
                      px-4
                      py-2
                      rounded-full
                      bg-red-500/20
                      text-red-400
                      hover:bg-red-500/30
                      transition
                    "

                  >

                    წაშლა

                  </button>



                </div>


              ))
            }





            <div

              className="
                glass
                rounded-3xl
                p-8
                mt-10
                flex
                justify-between
                items-center
              "

            >


              <span
                className="
                  text-xl
                  text-zinc-400
                "
              >

                სულ:

              </span>




              <span
                className="
                  text-3xl
                  font-bold
                  text-blue-400
                "
              >

                {total}₾

              </span>



            </div>





            <button

              className="
                w-full
                mt-6
                py-4
                rounded-full
                bg-white
                text-black
                font-bold
                hover:scale-[1.02]
                transition
              "

            >

              შეკვეთის გაფორმება

            </button>




          </div>


        )

      }


    </main>

  );

}