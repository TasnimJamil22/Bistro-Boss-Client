import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Cover from "../../../../Shared/Cover/Cover";
import orderCoverImage from "../../../../assets/shop/banner2.jpg"
import { useState } from 'react';
import useMenu from '../../../../hooks/useMenu';
 
import OrderTab from '../OrderTab/OrderTab';
import { useParams } from 'react-router-dom';

 

export default function Order() {
  const categories = ['salad','pizza','soup','dessert','drinks'];
  const {category} = useParams();
  console.log(category);
  const [tabIndex, setTabIndex] = useState(0);
  const [menu] = useMenu();

   
      
      const desserts = menu.filter(item => item.category === "dessert"  )
      const pizzas = menu.filter(item => item.category === "pizza"  )
      const salad = menu.filter(item => item.category === "salad"  )
      const soups = menu.filter(item => item.category === "soup"  )
      const drinks = menu.filter(item => item.category === "drinks"  )
  return (
    <div>
      <Cover img={orderCoverImage} title="Our Shop"></Cover>



<Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
      <TabList>
      <Tab>SALAD</Tab>
      <Tab>PIZZA</Tab>
      <Tab>SOUPS</Tab>
      <Tab>DESSERTS</Tab>
      <Tab>DRINKS</Tab>
      </TabList>
      <TabPanel>
        <OrderTab items={salad}></OrderTab>
      </TabPanel>
      <TabPanel>
         <OrderTab items={pizzas}></OrderTab>
      </TabPanel>
      <TabPanel>
         <OrderTab items={soups}></OrderTab>
      </TabPanel>
      <TabPanel>
         <OrderTab items={desserts}></OrderTab>
      </TabPanel>
      <TabPanel>
         <OrderTab items={drinks}></OrderTab>
      </TabPanel>
    </Tabs>
    
    </div>
  )
}
