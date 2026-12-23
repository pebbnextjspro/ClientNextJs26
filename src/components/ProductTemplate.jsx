"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { Button, Rating } from "@mui/material";
import { IoIosHeart } from "react-icons/io";


export default function ProductTemplate() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [, setInit] = useState(false);

  return (
    <div className="relative">
      <button
        ref={prevRef}
        type="button"
        className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-black/70 text-white px-3 py-2 rounded cursor-pointer"
      >
        Prev
      </button>

      <button
        ref={nextRef}
        type="button"
        className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-black/70 text-white px-3 py-2 rounded cursor-pointer"
      >
        Next
      </button>

     <div className="premiumcontainer">
       <Swiper
        modules={[Pagination, Navigation]}
        slidesPerView={3}
        spaceBetween={30}
        pagination={{ clickable: true }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        onInit={() => setInit(true)}
        className="mySwiper !p-10 flex! items-center! justify-center!"
      >
        <SwiperSlide>
          <div className="imagewrapper relative">
<Image src={'./headphone.png'} alt="headphone" width={400} height={400}/>
<div className="w-[100px] h-[30px] p-2 rounded bg-green-700 text-white absolute flex items-center justify-center
top-2 left-2">
<span className="text-[12px]">Save Rs. 51</span>
</div>

<div className="absolute top-2 right-2">
  <IoIosHeart className="text-[22px]! cursor-pointer text-red-700"/>
</div>
          </div>
          <hr/>
          <div className="contentwrapper">
<h6>Product Name</h6>
<Rating name="read-only" value={5} readOnly size='small' />
<span className="line-clamp-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo commodi adipisci itaque ipsa 
  quo eaque suscipit rerum ea, iusto fugiat voluptatum sed perspiciatis unde esse aperiam. Natus, aut culpa? Molestiae?</span>
  <div className="flex gap-2 items-center">
    <span className="newprice">Rs. 450 </span>
  <span className="oldprice">Rs. 600</span>
  </div>
  <Button>
    <span className="capitalize font-semibold">Add to cart</span>
  </Button>
          </div>
        </SwiperSlide>
       
      </Swiper>
     </div>
    </div>
  );
}