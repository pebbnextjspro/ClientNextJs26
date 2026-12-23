"use client"

import { useTheme } from '@/app/context/ThemeContext';
import React, { useState } from 'react'
import { IoIosArrowDown } from "react-icons/io";


function SortList({handleGetLowPrice}) {

    const { activecontext , setactivecontext} = useTheme();
    const [productcolor , setproductcolor] = useState('Sort By')
   
  return (


   <>
   
   <div className='relative z-10 w-1/2'
   onClick={() => setactivecontext(!activecontext)}>
      <input type="text" value={productcolor} onChange={(e) => setproductcolor(e.target.value)}
      className='className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border rounded
  border-default-medium text-heading text-sm outline-0 shadow-xs placeholder:text-body cursor-pointer
  caret-amber-50 capitalize'/>
    <IoIosArrowDown className='absolute right-2 bottom-3 '/>
 {
    activecontext &&  <div className='absolute border w-full bg-white py-2  h-auto'>
    <ul className='flex flex-col gap-2 px-2!'>
        {/* <li className='text-[18px] !w-full h-[35px] hover:bg-blue-600 hover:text-white'>Data</li>
      <li className='text-[18px] !w-full h-[35px] hover:bg-blue-600 hover:text-white'>Data</li> */}
     <div className='flex flex-col gap-2'>
                <li onClick={() => setproductcolor('Featured')}
                 className='text-[18px] font-semibold capitalize cursor-pointer'>Featured</li>
                 <li onClick={() => {
                    setproductcolor('Price Low to High');
                    handleGetLowPrice();
                 }}
                 className='text-[18px] font-semibold capitalize cursor-pointer'>Price Low to High</li>
            </div>
    </ul>
  </div>
 }
   </div>
    
   </>
  )
}

export default SortList
