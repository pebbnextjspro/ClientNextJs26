"use client";

import Hero from "@/components/Hero";
import { useEffect } from "react";
import { useTheme } from "./context/ThemeContext";
import { useRouter } from "next/navigation";
import clientaxios from "@/components/axiosinstance";
import Sidebar from "@/components/Sidebar";
import PremiumHeader from "@/components/PremiumHeader";
import PremProSlider from "@/components/PremiumProducts/PremProSlider";
import CategorySlider from "@/components/CategorySlider";
import CustomerReview from "@/components/CustomerReview";
import Products from "@/components/Products";

export default function Home() {

  const { headeractive , setheaderactive } = useTheme()
  const router = useRouter();



  const GetCookie = async () => {

    try {

      const res = await clientaxios.get('/api/admin/cookie/get-cookie');

      console.log('cookie response' , res);
      localStorage.setItem('userid' , res.data.visitorId)
      
    } catch (error) {

      console.log('coockie error' , error)
      
    }

  }

  useEffect(() => {


  setheaderactive(true)


//  fetch("http://192.168.1.109:4000/api/admin", {
//             method: "GET",
//             credentials: "include"
//         })
//         .then(res => res.json())
//         .then(data => {
//             console.log("Visitor Information:", data);
//         })
//         .catch(error => {
//             console.log("Visitor Error:", error);
//         });

GetCookie()
  },[])


  return (
    <main>
    <div className="sidebarmodal">
      {/* <Sidebar/> */}
    </div>
        <Hero/>
        <PremiumHeader/>
      
        <PremProSlider/>
        <CategorySlider/>
        <CustomerReview/>
      {/* <CategorySlider/>
      <Products/> */}
       <div style={{display: "none"}}>
        <Products/>
       </div>
    </main>
  );
}