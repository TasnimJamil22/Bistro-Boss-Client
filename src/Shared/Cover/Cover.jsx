 

export default function Cover({img,title}) {
  return (
    <div className="relative w-full h-[700px]  ">
      
      <img src={img} alt="" className="w-full h-full object-cover" />
    
      
      <div className="absolute top-[240px] left-1/2 -translate-x-1/2 w-full max-w-[920px] h-[350px] bg-black/50 flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-5xl font-bold uppercase">{title}</h1>
        <p className="pt-2 text-lg">WOULD YOU LIKE TO TRY A DISH?</p>
      </div>
    </div>

 
  )
}
