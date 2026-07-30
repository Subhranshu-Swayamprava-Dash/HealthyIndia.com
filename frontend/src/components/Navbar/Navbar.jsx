import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../photos/assets";
const Navbar = ({setShowLogin}) => {
  const navigate=useNavigate();
    const [toggle,setToggle]=useState(false)
    const [menu,setmenu]=useState("")
    const {getTotalCartAmount,token,setToken}=useContext(StoreContext)
    const logout=()=>{
      localStorage.removeItem("token");
      setToken("");
      navigate('/');
    }
  return (
    <div className="w-[100%] h-[65px] p-[15px]  flex items-center justify-between ">
      <div className="border-solid">
      <Link to='/'><h1 className=" text-[#ffc400] text-[36px] font-extrabold cursor-pointer ml-4" onClick={()=>setmenu("")}>Food Fleet</h1></Link>
      </div>
      <div className="flex items-center justify-between] gap-[40px] font-medium">
        <ul className="hidden md:flex items-center justify-between gap-[20px] text-[20px] cursor-pointer ">
            <Link to='/'><li className={menu==="home" ? " border-[1px] p-[5px] border-black rounded-[10px] bg-slate-300 text-black": "hover:text-[#ffc400] duration-[0.3s]"} onClick={()=>setmenu("home")}>Home</li></Link>
            <a href="#food-display" className={menu==="menu" ? " border-[1px] p-[5px] border-black rounded-[10px] bg-slate-300 text-black": "hover:text-[#ffc400] duration-[0.3s]"} onClick={()=>setmenu("menu")}>Menu</a>
            <a href="#footer-page" className={menu==="contact" ? "border-[1px] p-[5px] border-black rounded-[10px] bg-slate-300 text-black": "hover:text-[#ffc400] duration-[0.3s]"} onClick={()=>setmenu("contact")}>Conatct-Us</a>
            <a href="#findus" className={menu==="about" ? " border-[1px] p-[5px] border-black rounded-[10px] bg-slate-300 text-black": "hover:text-[#ffc400] duration-[0.3s]"} onClick={()=>setmenu("about")}>Find Us</a>
            
        </ul>
        <div className="hidden md:flex items-center gap-[20px] cursor-pointer">
            
            <div className="relative flex justify-around">
            <Link to="/cart"><img class="hover:text-white duration-[0.3s] w-[25px] mr-[20px]" src={assets.basket_icon}></img></Link>
            <div className={getTotalCartAmount()===0?"":"w-[12px] h-[12px] mr-[20px] rounded-[50px] p-[2px] bg-red-600 top-[-5px] right-[-9px] absolute"}></div>
            </div>
            {!token?<button className={menu==="search" ? " border-[1px] p-[5px] border-black rounded-[10px] bg-slate-300 text-black": "border-[1px] rounded-[10px] p-[5px] border-black hover:bg-slate-300 hover:text-black duration-[0.3s] "} onClick={()=>setShowLogin(true)}>Sign-In</button>:
            <div className="group relative">
              <img src={assets.profile_icon}/>
              <ul className="absolute w-[200px] hidden right-0 z-[1] group-hover:flex group-hover:flex-col group-hover:gap-[10px] group-hover:bg-[rgb(255,242,239)] group-hover:p-[12px] group-hover:rounded-[4px] group-hover:border-[1px] group-hover:border-solid group-hover:border-green-500 group-hover:outline-[2px] group-hover:outline-white group-hover:outline-solid group-hover:list-none">
                {/* <li className="flex items-center gap-[10px] cursor-pointer font-bold hover:text-green-500"><img className="w-[12px]" src={assets.bag_icon}/><p className="text-[15px]">Orders</p></li>
                <hr /> */}
                <li onClick={logout} className="flex items-center gap-[10px] font-bold cursor-pointer hover:text-green-500"><img  src={assets.logout_icon} className="w-[12px]"/><p className="text-[15px] text-black">Log-Out</p></li>
              </ul>
              </div>
            }
          
            </div>
            {
                toggle?
                <i class="fa-solid fa-xmark md:hidden block text-[23px] cursor-pointer" onClick={()=>setToggle(!toggle)}></i>:
                <i class="fa-solid fa-list md:hidden block text-[20px] cursor-pointer" onClick={()=>setToggle(!toggle)}></i>
            }
        
        
      </div>
      <ul className={`md:hidden w-full h-screen text-slate-200 z-10 bg-black fixed  top-[65px] 
      ${toggle?"left-[0] duration-[0.5s]":"left-[-100%] duration-[0.3s]"}
      `}>
        <Link to='/'><li className="p-5 cursor-pointer hover:border-[1px] hover:bg-slate-200 hover:text-black">Home</li></Link>
        <li className="p-5 cursor-pointer hover:border-[1px] hover:bg-slate-200 hover:text-black">Menu</li>
        <li className="p-5 cursor-pointer hover:border-[1px] hover:bg-slate-200 hover:text-black">Find Us</li>
        <li className="p-5 cursor-pointer hover:border-[1px] hover:bg-slate-200 hover:text-black">Contact</li>
        <button className="p-5 cursor-pointer hover:border-[1px] hover:bg-slate-200 hover:text-black "onClick={()=>setShowLogin(true)}>Sign-In</button>
      </ul>
    </div>
  );
};
 
export default Navbar;
