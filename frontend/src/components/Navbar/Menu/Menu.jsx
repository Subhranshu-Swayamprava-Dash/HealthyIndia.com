import React from "react";
import { menu_list } from "../../../photos/assets";

const Menu = ({ catagory, setCatagory }) => {
  return (
    <div className="flex flex-col gap-6 mt-14">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-white">
        Savour our{" "}
        <span className="text-orange-400">SOPHISTICATED ITEMS 😃</span>
      </h1>

      <p className="max-w-[60%] text-gray-400 text-lg">
        Minimize your taste, maximize your happiness
      </p>

      <div className="flex gap-12 items-center overflow-x-auto scrollbar-hide py-6">
        {menu_list.map((items, index) => {
          return (
            <div
              key={index}
              onClick={() =>
                setCatagory((prev) =>
                  prev === items.menu_name ? "All" : items.menu_name,
                )
              }
              className="flex flex-col items-center cursor-pointer group"
            >
              <div
                className={`
                  p-2 rounded-full transition-all duration-300
                  ${
                    catagory === items.menu_name
                      ? "border-4 border-red-600 shadow-[0_0_25px_rgba(255,0,0,0.55)]"
                      : "group-hover:shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                  }
                `}
              >
                <img
                  src={items.menu_image}
                  className="rounded-full object-cover"
                />
              </div>

              <p
                className={`
                  mt-3 text-lg font-medium tracking-wide
                  ${
                    catagory === items.menu_name
                      ? "text-red-400"
                      : "text-gray-300 group-hover:text-white"
                  }
                `}
              >
                {items.menu_name}
              </p>
            </div>
          );
        })}
      </div>

      <hr className="mt-6 h-[2px] bg-gradient-to-r from-transparent via-gray-500 to-transparent border-none" />
    </div>
  );
};

export default Menu;
