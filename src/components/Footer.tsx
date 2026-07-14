export default function Footer() {

  return (

    <footer
      className="
        border-t
        border-white/10
        mt-20
        py-10
        text-center
        text-zinc-500
      "
    >

      © {new Date().getFullYear()} Lethus. All rights reserved.

    </footer>

  );

}