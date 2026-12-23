"use client"
import { useTheme } from '@/app/context/ThemeContext'
import React, { useEffect, useRef, useState } from 'react'
import BlackScreen from '../BlackScreen';
import { IoIosHeart } from "react-icons/io";
import Image from 'next/image';
import { Button, Rating } from '@mui/material';
import { toast } from 'react-toastify/unstyled';
import clientaxios from '../axiosinstance';
import { useRouter } from 'next/navigation';
import { IoMdCart } from "react-icons/io";
import Products from '../Products';
import SortList from '../SortList';



function AllProducts() {
     


  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [, setInit] = useState(false);
    const [listdata, setlistdata] = useState([]);
const {darkmode, setdarkmode, catload, setcatload, categoryid, categorylist, setcategoryid,
    productmaxprice, setproductmaxprice, setproductcolor, productcolor, setactivecontext, setcartcounter, cartcounter,
    loading, setloading, cartserverqty, setcartserverqty, cartserverprice, setcartserverprice,
    cartshipcharges, setcartshipcharges,GetWishListQty, wishlistdata , setwishlistdata , 
    GetWishData,newcategoryid ,setnewcategoryid,
      subcategoryid , setsubcategoryid} = useTheme();

        const [listallproducts , setlistallproducts] = useState([]);
            const [listprobycatid , setlistprobycatid] =  useState([]);
const [datalength , setdatalength] = useState(null)

      const router = useRouter();

          const GetDataByLowPrice = async () => {
           
              try {
           
  const res = await clientaxios.get(`/api/admin/products/product-bypricenext/${localStorage.getItem('userid')}/
  ${newcategoryid}`);
     
           
               if (res.data.success) {
     
                 // const sorteddata = [...res.data.Data].sort((a , b) => {
     
                 //   return a.CategoryName.localeCompare(b.CategoryName)
                 // })
     
               setlistallproducts(res.data.Data);
               setdatalength(res.data.Data.length)
               }
           
               
              } catch (error) {
           
               if(error.response) {
           
                   alert(error.response.data.msg)
               } else {
           
                   alert('Server is not responding')
               }
               
              }
           }

           const handleGetLowPrice = () => {

            GetDataByLowPrice();
           }

       const GetDataBySubCat = async () => {
           
              try {
           
  const res = await clientaxios.get(`/api/admin/products/product-bysubcatnext/${localStorage.getItem('userid')}/
  ${subcategoryid}`);
     
           
               if (res.data.success) {
     
                 // const sorteddata = [...res.data.Data].sort((a , b) => {
     
                 //   return a.CategoryName.localeCompare(b.CategoryName)
                 // })
     
               setlistallproducts(res.data.Data);
               setdatalength(res.data.Data.length)
               }
           
               
              } catch (error) {
           
               if(error.response) {
           
                   alert(error.response.data.msg)
               } else {
           
                   alert('Server is not responding')
               }
               
              }
           }


       const GetProByID = async () => {
           
              try {
           
  const res = await clientaxios.get(`/api/admin/products/product-bycatsubcat/${localStorage.getItem('userid')}/
  ${newcategoryid}`);
     
           
               if (res.data.success) {
     
                 // const sorteddata = [...res.data.Data].sort((a , b) => {
     
                 //   return a.CategoryName.localeCompare(b.CategoryName)
                 // })
     
               setlistallproducts(res.data.Data);
                setdatalength(res.data.Data.length)
               }
           
               
              } catch (error) {
           
               if(error.response) {
           
                   alert(error.response.data.msg)
               } else {
           
                   alert('Server is not responding')
               }
               
              }
           }



        const GetAllProducts = async () => {

          setloading(true)
           
              try {
           
  const res = await clientaxios.get(`/api/admin/products/product-allproducts/${localStorage.getItem('userid')}`);
     
           
               if (res.data.success) {
     
                 // const sorteddata = [...res.data.Data].sort((a , b) => {
     
                 //   return a.CategoryName.localeCompare(b.CategoryName)
                 // })
     
               setlistallproducts(res.data.Data)
               setdatalength(res.data.Data.length)
               }
           
               
              } catch (error) {
           
               if(error.response) {
           
                   alert(error.response.data.msg)
               } else {
           
                   alert('Server is not responding')
               }
               
              } finally {

                setloading(false)
              }
           }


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
    }  }

    const handleClearAll = () => {

      setnewcategoryid(null);
      setsubcategoryid(null);
      GetAllProducts();
    }

  useEffect(() => {

            if (subcategoryid) {

              GetDataBySubCat();
            }
           },[subcategoryid])


    useEffect(() => {

            if (newcategoryid) {

              GetProByID();
            }
           },[newcategoryid])




  useEffect(() => {

    GetData();
    GetWishData();
   if(!newcategoryid) {

     GetAllProducts();
   } else {

    GetProByID();
   }

  //  () => {
  //   return setnewcategoryid(null);
  //  }
   
  },[])

  console.log(newcategoryid , subcategoryid)

  return (
   <>
    {darkmode ? <div className='bg-[#171717] h-18'>
      
    </div> : 
    <div className='bg-white h-18'>
      
    </div>}

  {
    loading && <BlackScreen/>
  }


<div className='flex flex-col gap-3'>

<div className='w-full h-auto bg-white border rounded p-2.5 flex flex-col gap-3 justify-center items-center'>
<div className='flex gap-2 items-center'>
  <span className='font-bold'>{datalength}</span> 
  <span>Products</span>
  <Button onClick={handleClearAll}
   className='w-[200px]! h-[30px]! p-3! bg-green-600! text-white! rounded! capitalize!'>
    Clear All
  </Button>
</div>
{
  newcategoryid || subcategoryid ? <SortList handleGetLowPrice={handleGetLowPrice}/> :
  ''
}
</div>


  <div className='allproductscontainer'>
    {
    listallproducts?.length && listallproducts.map((data) => (
      <div key={data.id}
       className='allproducts'>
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
         </div>
    ))
}
</div>

  </div>    
    
   
  <div style={{display: "none"}}>
    <Products/>
  </div>
   </>
  )
}

export default AllProducts
