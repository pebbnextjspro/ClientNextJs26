"use client";

import clientaxios from "@/components/axiosinstance";
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkmode, setdarkmode] = useState(false);
    const [dropdownactive , setdropdownactive] = useState(false);
    const [loading , setloading] = useState(false)
    const [search , setsearch] = useState('')
    const [catload , setcatload] = useState(false)
    const [categoryid ,setcategoryid ] = useState(0)
     const [categorylist , setcategorylist] = useState([]);
     const [productcolor , setproductcolor] = useState('Select Color')
     const [productmaxprice , setproductmaxprice] = useState(0);
     const [activecontext , setactivecontext] = useState(false);
     const [cartcounter , setcartcounter] = useState(0);
     const [cartserverqty , setcartserverqty] = useState()
     const [cartserverprice , setcartserverprice] = useState()
     const [contextsingleitemqty , setcontextsingleitemqty] = useState(1);
     const [userid , setuserid] = useState(0);
     const [popupuseractive , setpopupuseractive] = useState(false)
     const [headeractive , setheaderactive] = useState(true)
     const [cartshipcharges , setcartshipcharges] = useState()
     const [grandtotal , setgrandtotal] = useState();
     const [wishlistqty , setwishlistqty] = useState();
     const [invoicetotal , setinvoicetotal] = useState([]);
     const [wishlistdata , setwishlistdata] = useState([]);
     const [newcategoryid , setnewcategoryid] = useState(null)
      const [subcategoryid , setsubcategoryid] = useState(null)

      
     
         const GetWishData = async () => {
           
              try {
           
                const res = await clientaxios.get(`/api/admin/wishlist/wishlist-listnext/${localStorage.getItem('userid')}`);
     
           
               if (res.data.success) {
     
                 // const sorteddata = [...res.data.Data].sort((a , b) => {
     
                 //   return a.CategoryName.localeCompare(b.CategoryName)
                 // })
     
               setwishlistdata(res.data.Data)
               }
           
               
              } catch (error) {
           
               if(error.response) {
           
                   alert(error.response.data.msg)
               } else {
           
                   alert('Server is not responding')
               }
               
              }
           }


       const GetInvoiceTotal = async () => {
           
              try {
           
                const res = await clientaxios.get(`/api/admin/invoice/invoice-total/${localStorage.getItem('userid')}`);
     
           
               if (res.data.success) {
     
                 // const sorteddata = [...res.data.Data].sort((a , b) => {
     
                 //   return a.CategoryName.localeCompare(b.CategoryName)
                 // })
     
               setinvoicetotal(res.data.Data)
               }
           
               
              } catch (error) {
           
               if(error.response) {
           
                   alert(error.response.data.msg)
               } else {
           
                   alert('Server is not responding')
               }
               
              }
           }


      const GetWishListQty = async () => {
           
              try {
           
                const res = await clientaxios.get(`/api/admin/wishlist/wishlist-qty/${localStorage.getItem('userid')}`);
     
           
               if (res.data.success) {
     
                 // const sorteddata = [...res.data.Data].sort((a , b) => {
     
                 //   return a.CategoryName.localeCompare(b.CategoryName)
                 // })
     
                 const getqty = (res.data.Data[0].ProductQty)
           
                   setwishlistqty(Number(getqty));
           
               }
           
               
              } catch (error) {
           
               if(error.response) {
           
                   alert(error.response.data.msg)
               } else {
           
                   alert('Server is not responding')
               }
               
              }
           }


      const GeCategoryData = async () => {
      
         try {
      
           const res = await clientaxios.get(`/api/admin/category/category-list`);

      
          if (res.data.success) {

            // const sorteddata = [...res.data.Data].sort((a , b) => {

            //   return a.CategoryName.localeCompare(b.CategoryName)
            // })
      
              setcategorylist(res.data.Data);
      
          }
      
          
         } catch (error) {
      
          if(error.response) {
      
              alert(error.response.data.msg)
          } else {
      
              alert('Server is not responding')
          }
          
         }
      }

        useEffect(() => {
            
                GeCategoryData();
                GetWishListQty();
                GetInvoiceTotal();
                GetWishData();
            
            },[])

           
            

  return (
    <ThemeContext.Provider value={{ darkmode, setdarkmode,dropdownactive , setdropdownactive,loading , setloading,
      search , setsearch,catload , setcatload,categoryid ,setcategoryid,categorylist , setcategorylist,
      productcolor , setproductcolor,productmaxprice , setproductmaxprice,activecontext , setactivecontext,
      cartcounter , setcartcounter,cartserverqty , setcartserverqty,cartserverprice , setcartserverprice,
      contextsingleitemqty , setcontextsingleitemqty,userid , setuserid,popupuseractive , setpopupuseractive,
      headeractive , setheaderactive,cartshipcharges , setcartshipcharges,grandtotal , setgrandtotal,
      wishlistqty , setwishlistqty,GetWishListQty,invoicetotal , setinvoicetotal,GetInvoiceTotal,GeCategoryData,
      wishlistdata , setwishlistdata , GetWishData ,newcategoryid , setnewcategoryid,
      subcategoryid , setsubcategoryid   }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}