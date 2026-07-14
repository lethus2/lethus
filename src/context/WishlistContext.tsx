"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode
} from "react";


type Product = {

  id:number;

  name:string;

  image:any;

  price:number;

  category?:string;

  description?:string;

  specs?:string[];

};



type WishlistContextType = {

  wishlist:Product[];

  addToWishlist:(product:Product)=>void;

  removeFromWishlist:(id:number)=>void;

  isWishlisted:(id:number)=>boolean;

};



const WishlistContext = createContext<
WishlistContextType | undefined
>(undefined);





export function WishlistProvider({

children

}:{

children:ReactNode

}) {



const [wishlist,setWishlist] = useState<Product[]>([]);





useEffect(()=>{


const saved =
localStorage.getItem(
"lethus-wishlist"
);



if(saved){

setWishlist(
JSON.parse(saved)
);

}



},[]);







useEffect(()=>{


localStorage.setItem(

"lethus-wishlist",

JSON.stringify(wishlist)

);



},[wishlist]);








function addToWishlist(product:Product){


setWishlist(prev=>{


if(
prev.some(
item=>item.id===product.id
)

){

return prev;

}



return [
...prev,
product
];


});


}








function removeFromWishlist(id:number){


setWishlist(prev=>

prev.filter(
item=>item.id!==id
)

);


}








function isWishlisted(id:number){


return wishlist.some(

item=>item.id===id

);


}






return (


<WishlistContext.Provider


value={{

wishlist,

addToWishlist,

removeFromWishlist,

isWishlisted


}}



>


{children}



</WishlistContext.Provider>



);


}







export function useWishlist(){


const context =
useContext(WishlistContext);



if(!context){

throw new Error(
"useWishlist must be inside WishlistProvider"
);

}



return context;


}