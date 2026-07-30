import React from 'react'
import { assets } from '../photos/assets'

const Footer = () => {
  return (
    <div className='text-[#d9d9d9] bg-[#323232] flex flex-col items-center gap-[20px] p-[20px 8vw] pt-[80px]' id="footer-page">
      <div className='w-[100%] grid grid-cols-4 gap-[80px] '>
            <div className='flex flex-col items-center gap-[20px]'>
            <h1 className="italic text-red-700 text-[28px] font-extrabold cursor-pointer" >Food Fleet</h1>
            <p className='ml-[40px]'>Food Fleet that lets users discover nearby restaurants, browse menus, place orders, and get fresh food delivered to their doorstep quickly and conveniently. It offers real-time order tracking, secure payments, and personalized recommendations for a smooth, hassle-free dining experience. 🍔📱
</p>
            <div className='flex'>
            <img className='w-[40px] mr-[15px] cursor-pointer' src={assets.twitter_icon}></img>
                <img className='w-[40px] mr-[15px] cursor-pointer' src={assets.facebook_icon}></img>
                <img className='w-[40px] mr-[15px] cursor-pointer' src={assets.linkedin_icon}></img>
            </div>
            </div>
            <div className='flex flex-col items-center gap-[20px]'>
                <h2 className='text-[25px] font-medium'>Company</h2>
                <ul>
                    <li className='list-none mb-[10px] cursor-pointer'>Home</li>
                    <li className='list-none mb-[10px] cursor-pointer'>About Us</li>
                    <li className='list-none mb-[10px] cursor-pointer'>Delivery</li>
                    <li className='list-none mb-[10px] cursor-pointer'>Privacy Policy</li>
                </ul>
            </div>
            <div className='flex flex-col items-center gap-[20px]'>
            <h2 className='text-[25px] font-medium'>Get In Touch</h2>
            <ul>
                <li className='list-none mb-[10px] cursor-pointer'>+91-9861405553</li>
                <li className='list-none mb-[10px] cursor-pointer'>foodfleet@gmail.com</li>
            </ul>
            
            </div>
            <div className="footer-image">
              <img src={assets.ftimg} />
            </div>
      </div>
      
      <p>Copyright 2025 Food Fleet - All Right Reserved</p>
    </div>
  )
}

export default Footer
