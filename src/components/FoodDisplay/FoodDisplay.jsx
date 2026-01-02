
import React, { useContext } from "react";
import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";
import { StoreContext } from "../../Context/StoreContext";

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  return (
    <section className="food-display" id="food-display">
      <h2 className="food-display-title">
        Top dishes near you
      </h2>

      <div className="food-display-list">
        {Array.isArray(food_list) && food_list.length > 0 ? (
          food_list
            .filter(
              (item) =>
                category === "All" || category === item.category
            )
            .map((item) => (
              <FoodItem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                desc={item.description}
                price={item.price}
              />
            ))
        ) : (
          <p className="food-display-empty">
            No food items available
          </p>
        )}
      </div>
    </section>
  );
};

export default FoodDisplay;








// import React, { useContext } from 'react'
// import './FoodDisplay.css'
// import FoodItem from '../FoodItem/FoodItem'
// import { StoreContext } from '../../Context/StoreContext'

// const FoodDisplay = ({category}) => {

//   const {food_list} = useContext(StoreContext);

//   return (
//     <div className='food-display' id='food-display'>
//       <h2>Top dishes near you</h2>
//       <div className='food-display-list'>
//         {food_list.map((item)=>{
//           if (category==="All" || category===item.category) {
//             return <FoodItem key={item._id} image={item.image} name={item.name} desc={item.description} price={item.price} id={item._id}/>
//           }
//         })}
//       </div>
//     </div>
//   )
// }

// export default FoodDisplay
