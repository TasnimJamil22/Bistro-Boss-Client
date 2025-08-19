import { Helmet } from "react-helmet-async";
import Banner from "../Banner/Banner";
import Categories from "../Categories/Categories";
import Featured from "./Featured/Featured";
import PopularMenu from "./PopularMenu/PopularMenu";

 const Home = () => {
    return (
        <div>
             <Helmet>
               <title>Bistro | Home</title>
             </Helmet>
            <Banner></Banner>
            <Categories></Categories>
            <PopularMenu></PopularMenu>
            <Featured></Featured>
        </div>
    );
};

export default Home;