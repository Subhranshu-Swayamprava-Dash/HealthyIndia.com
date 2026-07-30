import React from "react";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, food_list, removeFromCart,getTotalCartAmount,url } = useContext(StoreContext);
  const navigate=useNavigate();
  return (
    <div className="mt-[30px] pl-[30px]">
      <div className="">
        <div className="grid grid-cols-6 items-center text-grey text-[12px]">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />

        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div>
                <div className="m-[10px] text-white grid grid-cols-6 items-center text-grey text-[12px]">
                  <img className="w-[50px]" src={url+"/images/"+item.image}></img>
                  <p>{item.name}</p>
                  <p>{item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>Rs. {item.price * cartItems[item._id]}</p>
                  <div className="w-[30px] h-[30px] bg-red-600 text-white rounded-[20px] relative pt-[5px] pl-[11px]">
                    <p
                      className="cursor-pointer font-bold absolute "
                      onClick={() => removeFromCart(item._id)}
                    >
                      X
                    </p>
                  </div>
                </div>
                <hr className="h-[1px] bg-[#e2e2e2]" />
              </div>
            );
          }
        })}
      </div>

      
        <div className="flex flex-col w-[1150px] mb-[30px] gap-[30px]">
          <b className="text-[25px]">Cart Total</b>
          <div className="gap-[25px]">
            <div className="flex justify-between">
              <p>Sub-Total</p>
              <p>Rs. {getTotalCartAmount()}</p>
            </div>
            <hr/>
            <div className="flex justify-between">
              <p>Delivery Fee</p>
              {/* <p>${40}</p> */}
              {getTotalCartAmount()>0?<p>Rs. 40</p>:<p>0</p>}
            </div>
            <hr/>
            <div className="flex justify-between">
              <b>Total</b>
              <b>Rs. {getTotalCartAmount()>0?getTotalCartAmount()+40:0}</b>
            </div>
            <hr/>
          </div>
          <button onClick={()=>navigate('/order')} className="bg-red-600 rounded-[10px] p-[10px] cursor-pointer text-white font-bold">Proceed</button>
        </div>
      
    </div>
  );
};

export default Cart;
