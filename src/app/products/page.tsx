"use client";

import { useState } from "react";
import { products } from "../../data/products";
import ProductCard from "../../components/ProductCard";


export default function ProductsPage(){


  const [search,setSearch] = useState("");

  const [category,setCategory] = useState("All");

  const [sort,setSort] = useState("default");



  const categories = [
    "All",
    "Mouse",
    "Keyboard",
    "Audio",
    "Accessories"
  ];



  let filteredProducts = products.filter((product)=>{


    const searchMatch =
      product.name
      .toLowerCase()
      .includes(
        search.toLowerCase()
      );



    const categoryMatch =
      category === "All" ||
      product.category === category;



    return searchMatch && categoryMatch;


  });



  if(sort==="low"){

    filteredProducts.sort(
      (a,b)=>a.price-b.price
    );

  }



  if(sort==="high"){

    filteredProducts.sort(
      (a,b)=>b.price-a.price
    );

  }





return (

<main

className="
min-h-screen
pt-32
px-6
max-w-7xl
mx-auto
"

>


<h1

className="
text-5xl
font-bold
text-center
mb-5
"

>

Products

</h1>



<p

className="
text-center
text-zinc-400
mb-10
"

>

{filteredProducts.length} products found

</p>





<div

className="
glass
rounded-3xl
p-6
mb-10
space-y-6
"

>


<input


value={search}


onChange={(e)=>
setSearch(e.target.value)
}


placeholder="Search products..."


className="
w-full
bg-transparent
border
border-white/10
rounded-xl
px-5
py-4
outline-none
focus:border-blue-400
transition
"


/>






<div

className="
flex
flex-wrap
gap-3
"

>


{

categories.map((cat)=>(


<button


key={cat}


onClick={()=>
setCategory(cat)
}


className={

`
px-5
py-2
rounded-full
transition
${
category===cat
?
"bg-white text-black"
:
"glass text-zinc-400 hover:text-white"
}
`

}


>


{cat}


</button>


))

}


</div>






<select


onChange={(e)=>
setSort(e.target.value)
}


className="
bg-black
border
border-white/10
rounded-xl
px-5
py-3
"


>


<option value="default">

Sort

</option>


<option value="low">

Price low → high

</option>



<option value="high">

Price high → low

</option>



</select>



</div>








<div

className="
grid
md:grid-cols-4
gap-6
"

>


{

filteredProducts.length > 0 ? (


filteredProducts.map((product)=>(


<ProductCard


key={product.id}


product={product}


/>


))


) : (


<div

className="
col-span-4
glass
rounded-3xl
p-10
text-center
text-zinc-400
"

>

No products found

</div>


)


}



</div>






</main>


);


}