import React from "react";
import bgimage from "../../../photos/offers1.jpg";
import TypeText from "../../TypeText";

const Header = () => {
  return (
    <div
      className="h-[34vw] bg-cover bg-contain relative text-white rounded-[20px]"
      style={{ backgroundImage: `url(${bgimage})` }}
    >
      <div className="absolute flex flex-col items-start gap-1.5vw max-w-[60%] bottom-[10%] left-[6vw]">
        {/* Typing Effect */}
        <TypeText
          text="Find Your Most Delicious Food Here"
          speed={70}
          className="font-extrabold text-white text-[30px] md:text-[45px]"
        />

        <p className="text-white text-[18px] font-medium md:text-[25px]">
          Satisfy Your Cravings Of Healthy Food From Our Listed Items
        </p>

        <a
          href="#food-display" className=" inline-flex items-center justify-center px-6 py-2 md:px-10 md:py-4 bg-white text-black rounded-full font-semibold text-[14px] md:text-[18px] shadow-md transition-all duration-300 hover:bg-[#ffc400] hover:scale-105 hover:shadow-lg cursor-pointer"
        >
          View Menu
        </a>
      </div>
    </div>
  );
};

export default Header;
