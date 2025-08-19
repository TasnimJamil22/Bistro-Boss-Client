import SectionTitle from "../../../../Components/SectionTitle/SectionTitle";
import featuredImage from "../../../../assets/home/featured.jpg";
import './Featured.css';

const Featured = () => {
    return ( 
        <div>
            <SectionTitle
              subHeading="Check it Out" heading="Featured Item"
            ></SectionTitle>
            
            <div className="relative w-full text-white bg-fixed">
            <div className="featured-style">
                <img className='w-full rounded-xl sm:h-96'src={featuredImage} alt="" />
                </div> 
                <div className="absolute   justify-end transform -translate-y-1/2 left-24 top-2/4 lg:flex md:flex sm:flex justify-center items-center lg:px-16 lg:pt-12 lg:pb-20 sm:py-20  sm:x-auto">
                <div className="sm:mr-5">
                    <img className="rounded lg:w-full" src={featuredImage} alt="" />
                </div>
                <div className="lg:ml-10 md:ml-10 sm:py-10 ">
                    <p>16.Jan.2024</p>
                    <p className="uppercase">Where can i get some?</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.Magni excepturi inventore dolores ab ratione quasi pariatur, nesciunt labore a repellendus mollitia omnis distinctio assumenda expedita odio numquam voluptas veritatis? Et voluptate vitae</p>
                    <button className="btn btn-outline  ">Order Now</button>
                </div>
            </div>
            </div>
            
            
            
        </div>
    );
};

export default Featured;