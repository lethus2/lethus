"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { products } from "../../../data/products";
import { useParams } from "next/navigation";
import { useCart } from "../../../context/CartContext";


export default function ProductDetails() {


  const params = useParams();


  const product = products.find(
    (item) => item.id === Number(params.id)
  );


  const { addToCart } = useCart();



  if (!product) {

    return (

      <div className="
        pt-32
        text-center
        text-xl
      ">

        Product not found

      </div>

    );

  }



  return (

    <main className="
      pt-32
      px-6
      max-w-6xl
      mx-auto
    ">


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
            duration-300
            hover:-translate-x-1
          "

        >

          <ArrowLeft size={18}/>


          <span>
            Back to Products
          </span>


        </Link>


      </div>




      <div className="
        grid
        md:grid-cols-2
        gap-12
        items-center
      ">




        <div className="
          glass
          rounded-3xl
          p-10
        ">


          <img

            src={product.image.src}

            alt={product.name}

            className="
              w-full
              h-96
              object-contain
            "

          />


        </div>





        <div>


          <h1 className="
            text-5xl
            font-bold
          ">

            {product.name}

          </h1>




          <p className="
            text-zinc-400
            mt-5
            text-lg
          ">

            {product.description}

          </p>





          <div className="
            mt-8
            space-y-3
          ">


            {
              product.specs.map((spec)=>(

                <div

                  key={spec}

                  className="
                    glass
                    rounded-xl
                    px-5
                    py-3
                  "

                >

                  {spec}

                </div>


              ))
            }


          </div>







          <div className="
            mt-10
            flex
            items-center
            justify-between
          ">



            <span className="
              text-3xl
              font-bold
              text-blue-400
            ">

              {product.price}₾

            </span>





            <button

              onClick={() => addToCart(product)}

              className="
                bg-white
                text-black
                px-8
                py-4
                rounded-full
                font-bold
                hover:scale-105
                transition
              "

            >

              კალათაში

            </button>



          </div>




        </div>



      </div>



    </main>


  );

}