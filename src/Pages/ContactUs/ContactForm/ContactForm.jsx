import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";

 

export default function ContactForm() {
  return (
    <div>
        <SectionTitle subHeading="Send us a message" heading="Contact Form"></SectionTitle>
        
        <fieldset className="fieldset bg-base-200 border-base-300   w-xs border py-10 px-24">
  

  <div className=" grid lg:grid-cols-2 sm:grid-cols-1 gap-6    ">
   <div className="   ">
     <label className="label">Name</label>
  <input type="text" className="input  w-full" placeholder="Name" />

   </div>
  <div>
    <label className="label">Email</label>
  <input type="email" className="input w-full" placeholder="Email" />
  </div>
  
  </div>



 <div>
     <label className="label">Phone</label>
  <input type="text" className="input w-full" placeholder="Phone" />
 </div>

  <div>
    <label className="label">Message</label>
  <textarea className="textarea w-full" placeholder="Message"></textarea>
  
  </div>
 
 
<div className="flex justify-center">
  <button type="submit" className="btn mt-4 bg-orange-400 border border-orange-400 px-8 text-white flex items-center justify-center gap-2 w-full lg:w-1/2">
    Send Message 
    <PaperAirplaneIcon className="size-5 text-white" />
  </button>
</div>


</fieldset>
        
    </div>
  )
}
