import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext.jsx";
import FoodItem from "./FoodItem";

const FoodDisplay = ({ catagory }) => {
  const { food_list } = useContext(StoreContext);

  return (
    <div className="mt-16 px-6" id="food-display">
    
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
          Highly Rated Food Near You 🍽️
        </h2>
        <p className="text-gray-400 mt-2">
          Discover hand-picked meals loved by foodies
        </p>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 mt-10 gap-10">
        {food_list.map((item, index) => {
          if (catagory === "All" || catagory === item.category) {
            return (
              <div
                key={index}
                className="
                  group
                  rounded-2xl
                  border border-white/20
                  bg-white/5
                  backdrop-blur-lg
                  shadow-[0_0_20px_rgba(255,255,255,0.15)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_15px_35px_rgba(255,120,60,0.45)]
                "
              >
                <FoodItem
                  id={item._id}
                  name={item.name}
                  description={item.description}
                  price={item.price}
                  image={item.image}
                />
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
