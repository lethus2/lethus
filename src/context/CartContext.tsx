"use client";

import { toast } from "sonner";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode
} from "react";

import { Product } from "../types/Product";


type CartContextType = {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
};


const CartContext = createContext<CartContextType | undefined>(
  undefined
);



export function CartProvider({
  children
}: {
  children: ReactNode;
}) {


  const [cart, setCart] = useState<Product[]>([]);



  useEffect(() => {

    const savedCart = localStorage.getItem("lethus-cart");

    if (savedCart) {

      setCart(JSON.parse(savedCart));

    }

  }, []);




  useEffect(() => {

    localStorage.setItem(
      "lethus-cart",
      JSON.stringify(cart)
    );

  }, [cart]);





  function addToCart(product: Product) {


    setCart((prev) => [
      ...prev,
      product
    ]);


    toast.success(
      `${product.name} დაემატა თქვენს კალათაში`
    );

  }






  function removeFromCart(id: number) {


    const removed = cart.find(
      item => item.id === id
    );



    setCart((prev) =>
      prev.filter(
        item => item.id !== id
      )
    );



    if (removed) {

      toast.error(
        `${removed.name} აღარ არის შენს კალათაში`
      );

    }

  }






  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart
      }}
    >

      {children}

    </CartContext.Provider>

  );

}






export function useCart() {


  const context = useContext(CartContext);



  if (!context) {

    throw new Error(
      "useCart must be inside CartProvider"
    );

  }



  return context;

}