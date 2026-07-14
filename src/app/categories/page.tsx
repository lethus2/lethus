export default function CategoriesPage(){

  const categories=[
        
    "რა შედის ჩვენს პროდუქციაში?",
    "მექანიკური კლავიატურა ",
    "მიკროფონი და მაუსი",
    "მაუს პადი "
    
  ];


  return (

    <main className="
      pt-32
      px-6
      max-w-6xl
      mx-auto
    ">

      <h1 className="
        text-5xl
        font-bold
        text-center
        mb-12
      ">
        Categories
      </h1>


      <div className="
        grid
        md:grid-cols-4
        gap-6
      ">


        {
          categories.map((item)=>(

            <div
              key={item}
              className="
                glass
                rounded-3xl
                p-8
                text-center
              "
            >

              {item}

            </div>

          ))
        }


      </div>


    </main>

  );

}