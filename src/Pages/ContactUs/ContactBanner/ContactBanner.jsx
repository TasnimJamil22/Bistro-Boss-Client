  import img1 from '../../../assets/contact/banner.jpg'

export default function ContactBanner() {
  return (
    <div className="relative w-full h-[800px]">
  
  <img src={img1} alt="" className="w-full h-full object-cover" />

  
  <div className="absolute top-[240px] left-1/2 -translate-x-1/2 w-full max-w-[920px] h-[350px] bg-black/50 flex flex-col items-center justify-center text-white px-4">
    <h1 className="text-5xl font-bold">CONTACT US</h1>
    <p className="pt-2 text-lg">WOULD YOU LIKE TO TRY A DISH?</p>
  </div>
</div>
 
    // <div className='relative'>
    //   <img src={img1} alt="" className='w-full h-[500px] object-cover' />
    //   <div className='absolute text-white'>
    //     <h1>Contact Us</h1>
    //   </div>
    // </div>
  )
}
