"use client";

import { useState } from "react";
import { useCart } from "../../context/CartContext";


export default function CheckoutPage() {


  const { cart } = useCart();


  const [form,setForm] = useState({

    name:"",
    phone:"",
    address:"",
    district:""

  });



  const total = cart.reduce(
    (sum,item)=>sum + item.price,
    0
  );



  function handleSubmit(e:any){

    e.preventDefault();

    alert(
      "შეკვეთა მიღებულია 🚀"
    );

  }



  return (

    <main
      className="
        min-h-screen
        pt-32
        px-6
        max-w-5xl
        mx-auto
      "
    >


      <h1
        className="
          text-5xl
          font-bold
          mb-12
        "
      >
        შეკვეთის გაფორმება
      </h1>



      <form

        onSubmit={handleSubmit}

        className="
          grid
          md:grid-cols-2
          gap-8
        "

      >



        <div
          className="
            glass
            rounded-3xl
            p-8
            space-y-5
          "
        >


          <input

            placeholder="სახელი და გვარი"

            value={form.name}

            onChange={(e)=>
              setForm({
                ...form,
                name:e.target.value
              })
            }

            className="
              w-full
              bg-black/30
              rounded-xl
              px-4
              py-3
            "

          />



          <input

            placeholder="ტელეფონი"

            value={form.phone}

            onChange={(e)=>
              setForm({
                ...form,
                phone:e.target.value
              })
            }

            className="
              w-full
              bg-black/30
              rounded-xl
              px-4
              py-3
            "

          />



          <select

            value={form.district}

            onChange={(e)=>
              setForm({
                ...form,
                district:e.target.value
              })
            }

            className="
              w-full
              bg-black/30
              rounded-xl
              px-4
              py-3
            "

          >

            <option>
              აირჩიე უბანი
            </option>

            <option>
              საბურთალო
            </option>

            <option>
              ვაკე
            </option>

            <option>
              დიღომი
            </option>

            <option>
              გლდანი
            </option>

            <option>
              ისანი
            </option>

          </select>




          <textarea

            placeholder="მისამართი"

            value={form.address}

            onChange={(e)=>
              setForm({
                ...form,
                address:e.target.value
              })
            }

            className="
              w-full
              bg-black/30
              rounded-xl
              px-4
              py-3
              h-32
            "

          />


        </div>





        <div
          className="
            glass
            rounded-3xl
            p-8
            h-fit
          "
        >

          <h2
            className="
              text-2xl
              font-bold
              mb-6
            "
          >
            შეკვეთა
          </h2>


          {
            cart.map((item,index)=>(

              <div
                key={index}
                className="
                  flex
                  justify-between
                  mb-3
                  text-zinc-400
                "
              >

                <span>
                  {item.name}
                </span>

                <span>
                  {item.price}₾
                </span>

              </div>

            ))
          }



          <hr className="my-6 border-white/10"/>



          <div
            className="
              flex
              justify-between
              text-xl
              font-bold
            "
          >

            <span>
              სულ
            </span>

            <span
              className="
                text-blue-400
              "
            >
              {total}₾
            </span>


          </div>



          <button

            className="
              w-full
              mt-8
              py-4
              rounded-full
              bg-white
              text-black
              font-bold
            "

          >

            შეკვეთის გაგზავნა

          </button>


        </div>



      </form>


    </main>

  );

}