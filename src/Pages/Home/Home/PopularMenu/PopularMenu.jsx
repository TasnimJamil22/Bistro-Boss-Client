// import { useEffect, useState } from "react";
import SectionTitle from "../../../../Components/SectionTitle/SectionTitle";
import useMenu from "../../../../hooks/useMenu";
import MenuItem from "../../../../Shared/MenuItem/MenuItem";


const PopularMenu = () => {
    const [menu] = useMenu();
    const popular = menu.filter(item => item.category === "popular"  )
    // const [menu,setMenu] = useState([]);
    // useEffect(()=>{
    //     fetch('menu.json')
    //     .then(res => res.json())
    //     .then(data => {
    //         const popularItems = data.filter(item => item.category === 'popular');
    //         setMenu(popularItems);
    //     })
    // },[])
    return (
        <section className="mb-12">
            <SectionTitle
             subHeading="Popular Items"
             heading="From Our Menu"

            >

            </SectionTitle>
            <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-10">
                {
                    popular.map(item => <MenuItem
                    key={item._id}
                    item={item}
                    ></MenuItem>)
                }
                {/* {
                    menu.map(item => <MenuItem
                    key={item._id}
                    item={item}
                    ></MenuItem>)
                } */}
            </div>
        </section>
    );
};

export default PopularMenu;