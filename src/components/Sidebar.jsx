"use client"
import { useTheme } from '@/app/context/ThemeContext'
import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaCircleArrowDown } from "react-icons/fa6";
import BlackScreen from './BlackScreen';
import clientaxios from './axiosinstance';
import Image from 'next/image';
import { useRouter } from 'next/navigation';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Sidebar() {

    const {darkmode, loading,setloading ,newcategoryid, setnewcategoryid , setsubcategoryid ,subcategoryid} = useTheme();
    const router = useRouter();
     const [open, setOpen] = useState(false);
  const handleOpen = () => {

    setOpen(true);
    router.push('/allproducts');
   
  }
  const handleClose = () => setOpen(false);
  const [active , setactive] = useState(null);
const [categorydropdown , setcategorydropdown] = useState([]);
const [toggle , settoggle] = useState(false);


      const CategoryDropDown = async () => {

        setloading(true)
      
         try {
      
           const res = await clientaxios.get(`/api/admin/category/category-custom`);

      
          if (res.data.success) {

        
             const groupdata = res.data.Data.reduce((accu , item) => {
              
              const existingdata = accu.find((data) => (data.categoryname === item.CategoryName))

              if (existingdata) {

                existingdata.subcategories.push({subname: item.SubCategory , id : item.subcategoryid})
              }

             else {

               accu.push({
                categoryimgurl: item.CategoryImgUrl,
                categoryid: item.categoryid,
                subcategoryid: item.subcategoryid,
                categoryname: item.CategoryName,
                subcategories: [{subname: item.SubCategory , id : item.subcategoryid}]
              })

             }
              return accu
              
             },[])

             setcategorydropdown(groupdata)
      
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

const handleDropDown = (id) => {

  setactive((prev) => (prev === id ? null : id));
  setnewcategoryid(id);
}



const handleSubcatID = (id) => {

  setsubcategoryid(id)

}

console.log(subcategoryid)

      useEffect(() => {

CategoryDropDown();
      },[])

console.log('categorydropdown' , categorydropdown)

  return (
   <>

    {
    loading && <BlackScreen/>
  }
   <div>
      <Button className='mt-48'
       onClick={handleOpen}>All Categories</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        className='flex items-start justify-start'
        
      >
        <Box className='boxmodel'>   


      {
        categorydropdown?.length !== 0 && categorydropdown?.map((data, index) => (
           <div key={index}
        className='mainbutton mt-1'>
         <Button onClick={() => handleDropDown(data.categoryid)}>
          <div className='flex items-center gap-1'>
           <div className='border-0 rounded p-2 bg-white'>
             <Image src={`${process.env.NEXT_PUBLIC_IMAGE_LINK}${data.categoryimgurl}`} alt='headphone' width={15} height={15}/>
           </div>
             <div>
              <span>{data.categoryname}</span>
             </div>
          </div>
         
          <FaCircleArrowDown className={`navbararrow ${active === data.categoryid ? 'active' : ''}`}/>
        </Button>


       {
        data?.subcategories.map((sub, index) => (
           <div 
            key={index}
            className={`listbutton ${active === data.categoryid ? 'active' : ''}`}>
            <Button onClick={() => handleSubcatID(sub.id)}>
          <span>{sub.subname}</span>          
        </Button>
        </div>
        ))
       }
        
        
       </div>

        ))
      }

      
          
        </Box>
      </Modal>
    </div>
   </>
  )
}

export default Sidebar
