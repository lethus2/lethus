"use client";
import { Product } from "../types/Product";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";






export default function ProductCard({

product

}:{

product:Product;

}) {


const { addToCart } = useCart();


const {

addToWishlist,

removeFromWishlist,

isWishlisted

}=useWishlist();



const liked = isWishlisted(product.id);




function toggleWishlist(){


if(liked){

removeFromWishlist(product.id);

}else{

addToWishlist(product);

}


}




return (


<motion.div


whileHover={{

y:-14,

scale:1.04

}}



transition={{

duration:.35

}}



className="

relative

glass

rounded-3xl

p-6

overflow-hidden

group

hover:shadow-[0_0_60px_rgba(37,99,255,0.35)]

transition-all

duration-500

"



>


<div

className="

absolute

inset-0

bg-gradient-to-br

from-blue-500/20

via-transparent

to-purple-500/20

opacity-0

group-hover:opacity-100

transition

duration-500

"

/>





<button


onClick={toggleWishlist}


className="

absolute

top-5

right-5

z-20

w-11

h-11

rounded-full

glass

flex

items-center

justify-center

hover:scale-110

transition

"

>


<motion.div

whileTap={{

scale:.7

}}

>


<Heart

size={21}

className={

liked

?

"fill-red-500 text-red-500"

:

"text-white"

}

/>


</motion.div>



</button>







<div

className="

relative

z-10

"

>




<div

className="

h-56

flex

items-center

justify-center

mb-6

"

>



<motion.img


src={product.image.src}


alt={product.name}



animate={{

y:[0,-6,0]

}}



transition={{

duration:3,

repeat:Infinity,

ease:"easeInOut"

}}



whileHover={{

scale:1.15,

rotate:3

}}



className="

max-h-full

object-contain

drop-shadow-2xl

"

/>



</div>








{
product.category && (

<p

className="

text-xs

uppercase

tracking-[0.25em]

text-zinc-500

mb-3

"

>

{product.category}

</p>

)

}







<h3

className="

text-xl

font-bold

"

>

{product.name}

</h3>







<div

className="

flex

items-center

justify-between

mt-6

"

>



<span

className="

text-blue-400

font-bold

text-xl

"

>

{product.price}₾

</span>





<Link

href={`/products/${product.id}`}

className="

text-zinc-400

hover:text-white

transition

"

>

View →

</Link>



</div>








<button


onClick={()=>addToCart(product)}


className="

relative

mt-6

w-full

py-3.5

rounded-full

bg-white

text-black

font-bold

hover:scale-[1.05]

active:scale-95

transition-all

duration-300

"

>


Add to Cart


</button>






</div>



</motion.div>


);


}