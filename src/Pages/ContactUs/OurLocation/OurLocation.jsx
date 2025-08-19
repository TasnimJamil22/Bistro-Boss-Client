import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
 import { PhoneIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/solid'
 

export default function OurLocation() {
  return (
    <div className="mb-10">
       <SectionTitle subHeading="Visit Us" heading="Our Location"></SectionTitle>

 
  <div className="  grid lg:grid-cols-3 grid-cols-1  gap-6  ">
    
      {/* div1 */}
       <div className="card bg-base-100  shadow-sm    sm:w-80 sm:mx-auto ">
  <div className=" text-center">
    <h2 className="card-title bg-orange-400 p-3 "> <PhoneIcon className="size-6 text-white mx-auto " /></h2>
    
    <div className=" bg-gray-100 mx-3 py-10">
      <p className="text-2xl text-bold">PHONE</p>
      <p className="text-gray-400">+38 (012) 34 56 789</p>
    </div>
  </div>
</div>
{/* div2 */}
<div className="card bg-base-100   shadow-sm   sm:w-80 sm:mx-auto ">
  <div className=" text-center">
    <h2 className="card-title bg-orange-400 p-3"> <MapPinIcon className="size-6 text-white mx-auto" /></h2>
    
    <div className="bg-gray-100 mx-5 py-10">
      <p className="text-2xl text-bold">ADDRESS</p>
      <p className="text-gray-400">SANTA STREET,345 </p>
    </div>
  </div>
</div>
{/* div3 */}
<div className="card bg-base-100    shadow-sm   sm:w-80 sm:mx-auto  ">
  <div className=" text-center">
    <h2 className="card-title bg-orange-400 p-3"> <ClockIcon className="size-6 text-white mx-auto" /></h2>
    
    <div className="bg-gray-100 mx-5 py-10">
      <p className="text-2xl text-bold">WORKING HOURS</p>
      <span className="text-gray-400">Monday-Friday</span>
    </div>
  </div>
</div>
  </div>
</div>
    
  )
}
 