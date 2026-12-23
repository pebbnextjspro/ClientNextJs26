"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { useTheme } from "@/app/context/ThemeContext";

import clientaxios from "./axiosinstance";
import { useRouter } from "next/navigation";

function CategorySlider() {
  
    const {darkmode  ,setcategoryid, categorylist,setproductcolor,newcategoryid , setnewcategoryid,
       setactivecontext,GeCategoryData } = useTheme();
       const router = useRouter();
   

    const handleSubmit = (id) => {

      setnewcategoryid(id);
      router.push('/allproducts');

    //setactivecontext(false);
    }

    console.log(newcategoryid)

    useEffect(() => {

      GeCategoryData();

    },[])
      
      

  return (
   <>
  {
    darkmode ? <div className="w-full h-20 bg-[#171717] flex items-center justify-center text-white">
    <h2 className="opacity-80">Categories</h2>
  </div> :

  <div className="w-full h-20 bg-white flex items-center justify-center text-black">
    <h2 className="opacity-80">Categories</h2>
  </div>
  }
    <section className="category-section">
    
       
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={2}
          navigation
        //   pagination={{ clickable: true }}
          breakpoints={{
            576: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            992: {
              slidesPerView: 5,
            },
            1200: {
              slidesPerView: 6,
            },
          }}
          className={`categorySwiper  ${darkmode ? 'dark' : ''}`}
        >
 

 {
  categorylist?.length !== 0 && categorylist?.map((data) => (
    <SwiperSlide
    onClick={() => handleSubmit(data.id)}
    key={data.id} className={`categoryslider  ${darkmode ? 'dark' : ''}`}>
          <div className="imagewrapper flex items-center justify-center">
<Image
                  src={`${process.env.NEXT_PUBLIC_IMAGE_LINK}${data.CategoryImgUrl}`}
                  alt='headphone'
                  width={80}
                  height={80}
                />                

          </div>
          <div className={`contentwrapper flex items-center justify-center ${darkmode ? 'dark' : ''}`}>
      <span>{data.CategoryName}</span>
          </div>
              
            </SwiperSlide>
  ))
 }
 

 
        </Swiper>
    </section>
   </>
  );
}

export default CategorySlider;