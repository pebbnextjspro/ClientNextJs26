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
import { IoMdCart } from "react-icons/io";



export default function PremProSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [, setInit] = useState(false);
    const [listdata, setlistdata] = useState([]);
const {darkmode, setdarkmode, catload, setcatload, categoryid, categorylist, setcategoryid,
    productmaxprice, setproductmaxprice, setproductcolor, productcolor, setactivecontext, setcartcounter, cartcounter,
    loading, setloading, cartserverqty, setcartserverqty, cartserverprice, setcartserverprice,
    cartshipcharges, setcartshipcharges,GetWishListQty, wishlistdata , setwishlistdata , GetWishData} = useTheme();
const router = useRouter();

 const GetData = async () => {

  setloading(true)

    try {

      const res = await clientaxios.get(`/api/admin/products/product-premlist/${localStorage.getItem('userid')}`);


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

    const handleSubmit = (id, ProductImages4, ProductCategory) => {

    localStorage.setItem("productid", id);
    localStorage.setItem("ProductImages4", ProductImages4);
    localStorage.setItem("ProductCategory", ProductCategory);

    router.push('/product')

  }

   const handleCartButton = async (ProductId, ProductName, ProductImages2, ProductColor,
      ProductNewPrice, ProductOldPrice, ProductQty, UserId, InvoiceNumber, ProductImages1, ProductShipCharges) => {
  
      setloading(true)
  
      try {
  
        if (!localStorage.getItem('userid')) {
  
          toast.error('Please Sign IN');
          return
        }
  
        const res = await clientaxios.post('/api/admin/cart/cart-create', {
          ProductId, ProductName, ProductImages2, ProductColor,
          ProductNewPrice, ProductOldPrice, ProductQty, UserId, InvoiceNumber, ProductImages1, ProductShipCharges
        });
  
        if (res.data.success) {
  
          toast.success(res.data.msg)
        } else {
  
          toast.error(res.data.msg)
        }
  
      } catch (error) {
  
        if (error.response) {
  
          toast.error(error.response.data.msg)
        } else {
  
          toast.error('Server is not responding')
        }
  
      } finally {
  
        setloading(false);
        GetCartQty();
        GetCartPrice();
        GetCartShipCharges();
      }
  
  
  
    }

   const GetCartQty = async () => {

    try {

      const res = await clientaxios.get(`/api/admin/cart/cart-qty/${localStorage.getItem('userid')}`);


      if (res.data.success) {

        // const sorteddata = [...res.data.Data].sort((a , b) => {

        //   return a.CategoryName.localeCompare(b.CategoryName)
        // })

        const getqty = (res.data.Data[0].ProductQty)

        setcartserverqty(Number(getqty));

      }


    } catch (error) {

      if (error.response) {

        alert(error.response.data.msg)
      } else {

        alert('Server is not responding')
      }

    }
  }

   const GetCartPrice = async () => {
  
      try {
  
        const res = await clientaxios.get(`/api/admin/cart/cart-qty/${localStorage.getItem('userid')}`);
  
  
        if (res.data.success) {
  
          // const sorteddata = [...res.data.Data].sort((a , b) => {
  
          //   return a.CategoryName.localeCompare(b.CategoryName)
          // })
  
          const getqty = (res.data.Data[0].ProductNewPrice)
  
          setcartserverprice(Number(getqty));
  
        }
  
  
      } catch (error) {
  
        if (error.response) {
  
          alert(error.response.data.msg)
        } else {
  
          alert('Server is not responding')
        }
  
      }
    }

     const GetCartShipCharges = async () => {

    try {

      const res = await clientaxios.get(`/api/admin/cart/cart-qty/${localStorage.getItem('userid')}`);


      if (res.data.success) {

        // const sorteddata = [...res.data.Data].sort((a , b) => {

        //   return a.CategoryName.localeCompare(b.CategoryName)
        // })

        const getqty = (res.data.Data[0].ProductShipCharges)

        setcartshipcharges(Number(getqty));

      }


    } catch (error) {

      if (error.response) {

        alert(error.response.data.msg)
      } else {

        alert('Server is not responding')
      }

    }
  }

   const handleWishButton = async (ProductId, ProductName, ProductImages2, ProductColor,
    ProductNewPrice, ProductOldPrice, ProductQty, UserId, InvoiceNumber, ProductImages1, ProductShipCharges) => {

    setloading(true)

    try {

      if (!localStorage.getItem('userid')) {

        toast.error('Please Sign IN');
        return
      }

      const res = await clientaxios.post('/api/admin/wishlist/wishlist-createnext', {
        ProductId, ProductName, ProductImages2, ProductColor,
        ProductNewPrice, ProductOldPrice, ProductQty, UserId, InvoiceNumber, ProductImages1, ProductShipCharges
      });

      if (res.data.success) {

        toast.success(res.data.msg)
      } else {

        toast.error(res.data.msg)
      }

    } catch (error) {

      if (error.response) {

        toast.error(error.response.data.msg)
      } else {

        toast.error('Server is not responding')
      }

    } finally {

      setloading(false);
      GetCartQty();
      GetCartPrice();
      GetCartShipCharges();
      GetWishListQty();
      GetData();
    }



  }
console.log('listdata' , listdata)
console.log('wishlistdata' , wishlistdata)

  useEffect(() => {

    GetData();
    GetWishData();
  },[])

  return (

    
   <>
   <div className="w-full min-w-0 overflow-hidden premcontainernew">
  <Swiper
    slidesPerView={2}
    slidesPerGroup={1} // change to 2 if you want Next to advance 2 slides at a time
    spaceBetween={16}
    watchOverflow={true}
    observer={true}
    observeParents={true}
    // pagination={{
    //   clickable: true,
    // }}
    
    breakpoints={{
      640: {
        slidesPerView: 3,
        slidesPerGroup: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        slidesPerGroup: 1,
        spaceBetween: 30,
      },
    }}
    navigation
    modules={[Navigation]}
    className={`mySwiper w-full ${darkmode ? 'bg-[#171717]!' : ''}`}
  >

    {

      listdata?.length !== 0 && listdata?.map((data) => (
  <SwiperSlide className={`${darkmode ? 'border! border-[#ffffff5d]!' : ''}`}>
  <div className="part1">
    <div className="banner">
    <span>Save Rs. {data.ProductOldPrice - data.ProductNewPrice}</span>
    </div>
     <div onClick={() => handleWishButton(data.id, data.ProductName, data.ProductImages2, data.ProductColor,
                  data.ProductNewPrice, data.ProductOldPrice, 1, localStorage.getItem('userid'), 1, data.ProductImages1,
                  data.ProductShipCharges)}

      className="wishbutton cursor-pointer">
        {/* <IoIosHeart className='text-red-500'/> */}
  {
    data.WishlitId && data.UserId === localStorage.getItem('userid') ? <IoIosHeart className='svggreen'/> :
    <IoIosHeart className='svgred'/>
   }
    </div>
     <Image  onClick={() => handleSubmit(data.id, data.ProductImages4, data.ProductCategory)}
 src={`${process.env.NEXT_PUBLIC_IMAGE_LINK}${data.ProductImages1}`} alt="headphone" width={400} height={400}/>
  </div>
  <div className="part2">
    <h6 className={`${darkmode ? 'line-clamp-1 text-white' : 'line-clamp-1'}`}>{data.ProductName}</h6>
    <Rating name="read-only" value={data.ProductRating} readOnly size='small' className="rating" />
    <span className={`${darkmode ? 'line-clamp-2 description text-white' : 'line-clamp-2 description'}`}>{data.ProductImages2}</span> 
    <div className="pricenewcont">
      <span className="pricenew">Rs. {Number(data.ProductNewPrice).toLocaleString("en-pk")}</span>
    <span className={`priceold ${darkmode ? 'text-white' : ''}`}>Rs. {Number(data.ProductOldPrice).toLocaleString("en-pk")}</span>
    </div>
  {/* <div className="pricecontainer">
      <span className="pricenew text-red-600">Rs. {Number(data.ProductNewPrice).toLocaleString("en-pk")} </span>
  <span className="priceold">Rs. {Number(data.ProductOldPrice).toLocaleString("en-pk")}</span>
  </div> */}
  {/* <Button>
   Add to Cart
    </Button>       */}
    <div onClick={() => handleCartButton(data.id, data.ProductName, data.ProductImages2, data.ProductColor,
                    data.ProductNewPrice, data.ProductOldPrice, 1, localStorage.getItem('userid'), 1, data.ProductImages1,
                    data.ProductShipCharges)}
     className="cartbutton">
<IoMdCart/>
    </div>
  </div>
    </SwiperSlide>

      ))
    }
  
  
  </Swiper>
</div>
   </>
  );
}