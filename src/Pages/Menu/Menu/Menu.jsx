import { Helmet } from "react-helmet-async";
import Cover from "../../../Shared/Cover/Cover";
import menuImage from "../../../assets/menu/banner3.jpg";
import dessertImage from "../../../assets/menu/dessert-bg.jpeg";
import pizzaImage from "../../../assets/menu/pizza-bg.jpg";
import saladImage from "../../../assets/menu/salad-bg.jpg"
import soupImage from "../../../assets/menu/soup-bg.jpg";

import MenuCategory from "../MenuCategory/MenuCategory";
import useMenu from "../../../hooks/useMenu";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";


const Menu = () => {
   const [menu] = useMenu();
      const offered = menu.filter(item => item.category === "offered"  )
      const desserts = menu.filter(item => item.category === "dessert"  )
      const pizzas = menu.filter(item => item.category === "pizza"  )
      const salads = menu.filter(item => item.category === "salad"  )
      const soups = menu.filter(item => item.category === "soup"  )
  return (
    <div>
      <Helmet>
        <title>Bistro | Menu</title>
      </Helmet>
      {/* main cover */}
      <Cover img={menuImage} title="our menu"></Cover>
      <SectionTitle
             subHeading="Don't miss"
             heading="Today's offer">

            </SectionTitle>
            {/* offered menu items */}
      <MenuCategory items={offered}></MenuCategory>
      
      {/* desserts menu items */}
      <MenuCategory items={desserts} title="desserts" img={dessertImage}></MenuCategory>
      {/* pizzas menu items */}
      <MenuCategory items={pizzas} title="pizzas" img={pizzaImage}></MenuCategory>
      {/* salads menu items */}
      <MenuCategory items={salads} title="salads" img={saladImage}></MenuCategory>
      {/* soups menu items */}
      <MenuCategory items={soups} title="soups" img={soupImage}></MenuCategory>
    </div>
  );
};

export default Menu;
