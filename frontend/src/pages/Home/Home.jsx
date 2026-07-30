import React, { useState } from 'react'
import Header from '../../components/Navbar/Header/Header'
import Menu from '../../components/Navbar/Menu/Menu'
import FoodDisplay from '../../components/FoodDisplay';
import Findus from '../../components/Findus'

const Home = () => {
    const [catagory,setCatagory]=useState("All");

  return (
    <div className='p-[20px] scroll-smooth'>
      <Header/>
      <Menu catagory={catagory} setCatagory={setCatagory}/>
      <FoodDisplay catagory={catagory}/>
      <Findus/>
    </div>
  )
}

export default Home
