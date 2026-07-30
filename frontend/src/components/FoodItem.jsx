import React, { useContext, useState } from 'react'
import { assets } from '../photos/assets'
import { StoreContext } from '../context/StoreContext';

const FoodItem = ({id,name,price,description,image}) => {
    
    const {cartItems,addToCart,removeFromCart,url}=useContext(StoreContext)

  return (
    <div className='w-[100%] m-auto rounded-[15px] duration-[0.3s] '>
      <div className='relative'>
        <img className='w-[100%] rounded-[15px] ' src={url+"/images/"+image}></img>
        {
            !cartItems[id]?<img className='w-[35px] absolute bottom-[15px] right-[15px] cursor-pointer rounded-[50%]' onClick={()=>addToCart(id)} src={assets.add_icon_white}></img>:
            <div className='absolute bottom-[15px] right-[15px] flex items-center gap-[10px] p-[6px] rounded-[50px] bg-white '>
                <img src={assets.remove_icon_red} onClick={()=>removeFromCart(id)}></img>
                <p className='text-black '>{cartItems[id]}</p>
                <img src={assets.add_icon_green} onClick={()=>addToCart(id)}></img>
            </div>
        }
      </div>
      <div className='p-[20px]'>
            <div className='flex justify-between items-center mb-[10px]'>
                <p className='text-[20px] font-medium'>{name}</p>
                <img className='w-[70px]' src={assets.rating_starts}></img>
            </div>
            <p className='text-[#676767] text-[15px] text-[#cccccc]'>{description}</p>
            <p className='text-green-500 m-[10px] text-[30px]'>Rs {price}</p>
      </div>
    </div>
  )
}

export default FoodItem
