"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";


export default function BackHome(){

  return (

    <Link

      href="/"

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

      Home

    </Link>

  );

}