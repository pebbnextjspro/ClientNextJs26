"use client";

import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { Button, Rating } from "@mui/material";
import { IoIosHeart } from "react-icons/io";
import { useTheme } from "@/app/context/ThemeContext";
import BlackScreen from "../BlackScreen";
import clientaxios from "../axiosinstance";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify/unstyled";


export default function CustomerReview() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [, setInit] = useState(false);
    const [listdata, setlistdata] = useState([]);
const {darkmode, setdarkmode, catload, setcatload, categoryid, categorylist, setcategoryid,
    productmaxprice, setproductmaxprice, setproductcolor, productcolor, setactivecontext, setcartcounter, cartcounter,
    loading, setloading, cartserverqty, setcartserverqty, cartserverprice, setcartserverprice,
    cartshipcharges, setcartshipcharges,GetWishListQty} = useTheme();
const router = useRouter();

 const GetData = async () => {

  setloading(true)

    try {

      const res = await clientaxios.get(`/api/admin/review/review-listcomplete`);


      if (res.data.success) {

        // const sorteddata = [...res.data.Data].sort((a , b) => {

        //   return a.CategoryName.localeCompare(b.CategoryName)
        // })

        setlistdata(res.data.Data);

      }


    } catch (error) {

      if (error.response) {

        alert(error.response.data.msg)
      } else {

        alert('Server is not responding')
      }

    } finally {

setloading(false)
    }
  }

  useEffect(() => {
    
    GetData();
  },[])

  return (

    
 <>
  {
    darkmode ? <div className="w-full h-20 bg-[#171717] flex items-center justify-center text-white">
    <h2 className="opacity-80">Top Customer Reviews</h2>
  </div> :

  <div className="w-full h-20 bg-white flex items-center justify-center text-black">
    <h2 className="opacity-80">Top Customer Reviews</h2>
  </div>
  }
    <div className="relative">
      {
        loading && <BlackScreen/>
      }
      <button
        ref={prevRef}
        type="button"
        className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-black/70 text-white
        border-amber-50 border px-3 py-2 rounded cursor-pointer"
      >
        Prev
      </button>

      <button
        ref={nextRef}
        type="button"
        className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-black/70 text-white px-3 py-2 rounded
        border-amber-50 border cursor-pointer"
      >
        Next
      </button>

     <div className="reviewcontainer">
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
        className={`mySwiper flex! items-center! justify-center! ${darkmode ? 'bg-[#171717]!' : ''}` }
      >
   
           {
            listdata?.length !== 0 && listdata?.map((data) => (
                 <SwiperSlide key={data.ReviewId}
                  className={`${darkmode ? 'border! border-[#ffffff5d]!' : ''}`}>       
            <div className="flex items-center justify-between">
            <Rating name="read-only" value={data.ReviewRating} readOnly size='small' />
            <span className={`${darkmode ? 'text-white' : ''}`}>{data.ReviewRating} out of 5</span>
        </div>
        <div className="flex gap-3 items-center">
            <div className="userwrapper">
<Image src={`${process.env.NEXT_PUBLIC_IMAGE_LINK}${data.CustomerImage}`} alt="client" width={50} height={50}/>
            </div>
            <div>
                <span className={`${darkmode ? 'text-white font-bold' : 'font-bold'}`}>{data.CustomerName}</span>
            </div>
        </div>
        <div className="flex items-center justify-center productwrapper">
            <Image src={`${process.env.NEXT_PUBLIC_IMAGE_LINK}${data.ProductImage}`} alt="headphone" width={200} height={200}/>
        </div>
        <p className={`${darkmode ? 'text-white line-clamp-5' : 'line-clamp-5'}`}>{data.ProductReview}</p>
        </SwiperSlide>
            ))
           }
      </Swiper>
     </div>
    </div>
 </>
  );
}