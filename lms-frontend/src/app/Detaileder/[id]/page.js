// "use client"
// import { useState,useEffect,useRef} from "react";
// import Image from "next/image";
// import AdminSidebar from "@/Components/AdminSidebar";
// import api from "@/lib/page";
// import Overheadbar from "@/Components/Overheadbar";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useParams } from "next/navigation";
// import axios from "axios";

// import student from "@/data/mock-certificate.json"

// import {
//   LayoutDashboard,
//   Users,
//   UserCog,
//   BookOpen,
//   CalendarCheck,
//   ClipboardList,
//   BarChart3,
//   TrendingUp,
//   Brain,
//   Bot,
//   Target,
//   Briefcase,
//   Download
// } from "lucide-react";


// export default function Detailder() {

//     const [state,setState]=useState("")

//   const {id}=useParams()

//   useEffect( ()=>{
//     async function getdetails(){
//     const res=await axios.get(`/api/certificate/${id}`)
//     console.log("data",res.data.data)
//     setState(res.data.data[0])
//     }

//     getdetails()
//   },[])


  
//   return (
//     <div className="flex flex-col p-10 gap-5  bg-white text-black z-20 min-w-screen overflow-hidden min-h-screen font-sans ">
//         <p className="font-bold text-gray-400 text-4xl">Student Details</p>
//         <div className=""></div>
//          </div>
//   );
// }
  











"use client"
import { useState,useEffect,useRef } from "react";
import axios from "axios";
import Image from "next/image";
import AdminSidebar from "@/Components/AdminSidebar";
import api from "@/lib/page";
import Overheadbar from "@/Components/Overheadbar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";

import student from "@/data/mock-certificate.json"

import {
  LayoutDashboard,
  Users,
  UserCog,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  BarChart3,
  TrendingUp,
  Brain,
  Bot,
  Target,
  Briefcase,
  Download
} from "lucide-react";


export default function Detaileder() {

    const {id}=useParams()

    const [state,setState]=useState("")

  function handleLogout() {
    clearAuthSession()
    router.replace("/Adminlogin")
  }

  useEffect(()=>{
    async function editor(){

        let res=await axios.get(`/api/certificate/${id}`)
        console.log("data",res.data.data[0])
        console.log("data",res.data.data[0].photo_url)

        setState(res.data.data[0])
    }
    editor()
  },[])
  

  
 
  

  

  
  return (
    <div className="flex  bg-white text-black z-20 min-w-screen overflow-hidden min-h-screen font-sans ">
        
          <AdminSidebar/>
          <div className="flex z-50 pt-10 flex-col flex-1 min-w-0 w-full bg-gray-200  min-h-screen items-start justify-start  ">
            <div className="ml-auto p-5">          
                <button
          type="button"
          onClick={handleLogout}
          className="px-3 py-3 cursor-pointer w-full max-w-[100px] bg-blue-500 text-center rounded-xl font-bold text-white"
        >
          Logout
        </button>
        </div>

          
            {/* <Overheadbar/> */}
            <div className="flex flex-col w-full justify-start p-7 gap-7">
                <p className="text-3xl font-bold text-gray-500">Student Details</p>
                <div className="w-full flex flex-col border-1 border-black  rounded-lg">
                        <div className="w-full text-left p-3  h-[50px] rounded-lg bg-pink-900">
                            <p className="font-bold text-2xl text-white">Student details</p>
                        </div>
                        <div className="flex justify-between">
                        <div className="border-1 grid grid-cols-[1fr_3fr] gap-y-10  w-full p-5 rounded-lg">
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">Student Photo</p>
                                    <img className="w-full max-w-[120px] h-auto" src={state.photo_url}/>
                                {/* </div> */}
                                 {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">Student name</p>
                                    <p>{state.name}</p>
                                     <p className="font-extrabold">DOB</p>
                                    <p>{state.DOB?.slice(0,10)}</p>
                                {/* </div> */}
                                  {/* <div className="flex gap-[50vw] gap-[50vw] "> */}
                                    <p className="font-extrabold">Student father</p>
                                    <p>{state.parent}</p>
                                {/* </div> */}
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">Gender</p>
                                    <p>{state.gender}</p>
                                      <p className="font-extrabold">roll_no</p>
                                    <p>{state.roll_no}</p>
                                     <p className="font-extrabold">certificate_no</p>
                                    <p>{state.certificate_no}</p>
                                    <p className="font-extrabold">Marksheet_No.</p>
                                    <p>{state.Marksheet_no}</p>
                                {/* </div> */}
                        </div>
                        <div className="grid grid-cols-[1fr_3fr] gap-y-10  w-full p-5 rounded-lg">
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">issue_date</p>
                                    <p className="">{state.issue_date?.slice(0,10)}</p>
    
                                {/* </div> */}
                                 {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">joining_date</p>
                                    <p>{state.joining_date?.slice(0,10)}</p>
                                {/* </div> */}
                                  {/* <div className="flex gap-[50vw] gap-[50vw] "> */}
                                    <p className="font-extrabold">leaving_date</p>
                                    <p>{state.leaving_date?.slice(0,10)}</p>
                                       <p className="font-extrabold">Student Mother</p>
                                    <p>{state.mother}</p>
                                {/* </div> */}
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">grade</p>
                                    <p>{state.grade}</p>
                                      <p className="font-extrabold">role</p>
                                    <p>{state.course_name}</p>
                                     <p className="font-extrabold word-break">enrollment_id</p>
                                    <p>{state.enrollment_id}</p>
                                {/* </div> */}
                        </div>
                        </div>
                </div>
                </div>
                        </div>

         </div>
  );
}
  