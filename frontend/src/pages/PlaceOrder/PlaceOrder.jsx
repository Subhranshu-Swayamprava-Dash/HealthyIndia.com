import React, { useContext, useEffect, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
const PlaceOrder = () => {
  const { getTotalCartAmount,token,food_list,cartItems,url} = useContext(StoreContext);
  const [data,setData]=useState({
    firstname:"",
    lastname:"",
    email:"",
    phone:"",
    state:"",
    district:"",
    block:"",
    city:"",
    pin:"",
    country:""
  })
  const onChangeHandler=(event)=>{
    const name=event.target.name;
    const value=event.target.value;
    setData(data=>({...data,[name]:value}))
  }
  const placeOrder=async(event)=>{
    event.preventDefault();
    let orderItems=[];
    food_list.map((item)=>{
      if(cartItems[cartItems._id]>0){
        let itemInfo=item;
        itemInfo['quantity']=cartItems[item._id];
        orderItems.push(itemInfo)
      }
    })
    console.log(orderItems);
    
    
    let orderData={
      address:data,
      items:orderItems,
      amount:getTotalCartAmount()+40
    }
    let response=await axios.post(url+"/api/order/place",orderData,{headers:{token}})
    if(response.data.success){
      const {session_url}=response.data;
      window.location.replace(session_url)
    }
    else{
      alert("Error")
    }
  }
  return (
    <form onSubmit={placeOrder} className="flex justify-between items-start gap-[50px] m-[50px] ">
      <div className="w-[100%]">
        <p className="text-[25px] font-bold mb-[20px]">Delivery Information</p>
        <div>
          <h3>Enter Your First Name</h3>
          <input
            required
            name="firstname"
            onChange={onChangeHandler}
            value={data.firstname}
            type="text"
            placeholder="Enter Your First Name"
            className=" mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
          />
          <h3>Enter Your Last Name</h3>
          <input
            required
            name="lastname"
            onChange={onChangeHandler}
            value={data.lastname}
            type="text"
            placeholder="Enter Your Last Name"
            className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
          />
        </div>
        <h3>Enter Your Email</h3>
        <input
          required
          name="email"
          onChange={onChangeHandler}
          value={data.email}
          type="email"
          placeholder="Enter Your Email"
          className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
        />
        <h3>Enter Your Phone Number</h3>
        <input
          required
          name="phone"
          onChange={onChangeHandler}
          value={data.phone}
          type="text"
          placeholder="Enter Your Phone Number"
          className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
        />
        <h3>Enter Your State Name</h3>
        <input
          required
          name="state"
          onChange={onChangeHandler}
          value={data.state}
          type="text"
          placeholder="Enter Your Street Name"
          className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
        />
        <div>
          <h3>Enter Your District Name</h3>
          <input
            required
            name="district"
            onChange={onChangeHandler}
            value={data.district}
            type="text"
            placeholder="Enter Your City"
            className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
          />

          <h3>Enter Your Block Name</h3>
          <input
            required
            name="block"
            onChange={onChangeHandler}
            value={data.block}
            type="text"
            placeholder="Enter Your State"
            className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
          />
          <h3>Enter Your City/Steet/Village Name</h3>
          <input
            required
            name="city"
            onChange={onChangeHandler}
            value={data.city}
            type="text"
            placeholder="Enter Your State"
            className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
          />
        </div>
        <div>
          <h3>Enter Your Pin Number</h3>
          <input
            required
            name="pin"
            onChange={onChangeHandler}
            value={data.pin}
            type="text"
            placeholder="Enter Your Pin"
            className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
          />

          <h3>Enter Your Country Name</h3>
          <input
            required
            name="country"
            onChange={onChangeHandler}
            value={data.country}
            type="text"
            placeholder="Enter Your Country"
            className="mb-[15px] w-[500px] p-[10px] border-[1px] border-[#c5c4c5] border-solid rounded-[4px] outline-green-500"
          />
        </div>
      </div>
      <div>
        <div className="flex flex-col w-[500px] mb-[20px] gap-[30px]">
          <b className="text-[25px]">Cart Total</b>
          <div className="gap-[25px]">
            <div className="flex justify-between">
              <p>Sub-Total</p>
              <p>Rs. {getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="flex justify-between">
              <p>Delivery Fee</p>
              {/* <p>${40}</p> */}
              {getTotalCartAmount() > 0 ? <p>Rs. 40</p> : <p>Rs. 0</p>}
            </div>
            <hr />
            <div className="flex justify-between">
              <b>Total</b>
              <b>Rs. {getTotalCartAmount() + 40}</b>
            </div>
            <hr />
          </div>
          <button type="submit" className="bg-red-600 rounded-[10px] p-[10px] cursor-pointer text-white font-bold">
            Proceed
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
