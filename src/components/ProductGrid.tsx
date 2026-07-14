"use client";

import { products } from "../data/products";
import ProductCard from "./ProductCard";


export default function ProductGrid() {

  return (

    <section
      className="
        max-w-7xl
        mx-auto
        px-6
        py-24
      "
    >


      <div
        className="
          text-center
          mb-14
        "
      >

        <p
          className="
            text-xs
            uppercase
            tracking-[0.35em]
            text-zinc-500
          "
        >
          Featured Collection
        </p>


        <h2
          className="
            text-4xl
            md:text-5xl
            font-bold
            mt-4
          "
        >
          Gaming Setup
          <span
            className="
              text-blue-400
            "
          >
            {" "}Gear
          </span>
        </h2>


        <p
          className="
            text-zinc-400
            mt-5
            max-w-xl
            mx-auto
          "
        >
          შეარჩიე პრემიუმ აქსესუარები
          შენი სამუშაო და გეიმინგ სივრცისთვის.
        </p>


      </div>



      <div
        className="
          grid
          sm:grid-cols-2
          lg:grid-cols-4
          gap-6
        "
      >

        {products.map((product)=>(
          
          <ProductCard
            key={product.id}
            product={product}
          />

        ))}


      </div>


    </section>

  );
}