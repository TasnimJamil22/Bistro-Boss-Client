 
import { Link } from "react-router-dom";
import Cover from "../../../Shared/Cover/Cover";
import MenuItem from "../../../Shared/MenuItem/MenuItem";

 

export default function MenuCategory({items,title,  img}) {
   
  return (
    <section className="mb-12 pt-8">
            {title && <Cover img={img} title={title}></Cover>}
            <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-10 my-16">
                {
                  items.map(item => <MenuItem
                    key={item._id}
                    item={item}
                    ></MenuItem>)
                }
                 
            </div>
            <Link to={`/order/${title}`} className="flex justify-center">
               <button className="btn btn-outline px-8 py-3">Order Now</button>
               
            </Link>
            
        </section>
  )
}
