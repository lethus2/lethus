"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";


export default function GlobalHomeButton(){

  const pathname = usePathname();


  if(pathname === "/"){
    return null;
  }


  return (

    <Link

      href="/"

      className="
        fixed
        top-24
        left-6
        z-50
        inline-flex
        items-center
        gap-2
        text-zinc-400
        hover:text-white
        transition-all
        duration-300
        hover:-translate-x-1
        glass
        px-4
        py-2
        rounded-full
      "

    >

      <ArrowLeft size={18}/>

      Home

    </Link>

  );

}