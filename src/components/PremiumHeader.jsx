"use client"
import { useTheme } from '@/app/context/ThemeContext';
import { Button } from '@mui/material'
import { useRouter } from 'next/navigation';
import React from 'react'
import { MdKeyboardArrowRight } from "react-icons/md";

function PremiumHeader() {

  const {darkmode} = useTheme();
  const router = useRouter();

  return (
     <>
      <div className={`flex items-center justify-between p-6 ${darkmode ? 'bg-[#171717]' : 'bg-[#ffff]'}`}>
     {
      darkmode ?  <h2 style={{fontWeight: "normal", color: "white"}}>
        Our Premium Products
      </h2> :
       <h2 style={{fontWeight: "normal"}}>
        Our Premium Products
      </h2>
     }
      <Button onClick={() => router.push('/allproducts')}
       className='flex! w-50! h-10! items-center! justify-between! p-3! bg-green-700! text-white!'>
        <span>View All</span>
        <MdKeyboardArrowRight className='font-extrabold text-2xl'/>
      </Button>
    </div>
     </>
  )
}

export default PremiumHeader
