import { Toaster } from "sonner";
import CustomCursor from "../components/CustomCursor";
import { ThemeProvider } from "../context/ThemeContext";
import TransitionProvider from "../components/TransitionProvider";
import type { Metadata } from "next";
import "./globals.css";
import GlobalHomeButton from "../components/GlobalHomeButton";
import { WishlistProvider } from "../context/WishlistContext";
import { CartProvider } from "../context/CartContext";


export const metadata: Metadata = {

  title: "Lethus",

  description:
    "Premium Tech Accessories",

};



export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {


return (

  <html lang="ka">

    <body>

      <CustomCursor />

      <ThemeProvider>

        <CartProvider>

          <WishlistProvider>

            <GlobalHomeButton />

            <TransitionProvider>

              {children}

            </TransitionProvider>

          </WishlistProvider>

        </CartProvider>

      </ThemeProvider>

    </body>

  </html>

)

}