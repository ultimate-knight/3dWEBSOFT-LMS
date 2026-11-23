"use client"
import { useState,useEffect,useRef } from "react";
// import { useRouter } from "next/router";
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


export default function Editer() {

    const {id}=useParams()
    const router=useRouter()

    // const [state,setFormdata]=useState("")
    const [loading,setLoading]=useState(false)
    const [formdata,setFormdata]=useState({name:"",gender:"",parent:"",issue_date:"",joining_date:"",leaving_date:"",grade:"",photo_url:null,exam_label:"",course_name:"",mother:"",DOB:""})

  function handleLogout() {
    clearAuthSession()
    router.replace("/Adminlogin")
  }

  async function handledit(id){
    setLoading(true)
    let res=await axios.put(`/api/certificate/${id}`,{
        name:formdata.name,
        gender:formdata.gender,
        parent:formdata.parent,
        issue_date:formdata.issue_date,
        joining_date:formdata.joining_date,
        leaving_date:formdata.leaving_date,
        grade:formdata.grade,
        photo_url:formdata.photo_url,
        exam_label:formdata.exam_label,
        course_name:formdata.course_name,
        mother:formdata.mother,
        DOB:formdata.DOB
    })

    console.log("res",res.data.data[0])

    setTimeout(()=>{
        setLoading(false)
        router.replace("/Admincertificate")
    },4000)

  }

  useEffect(()=>{
    async function editor(){

        let res=await axios.get(`/api/certificate/${id}`)
        console.log("data",res.data.data[0])
        console.log("data",res.data.data[0].photo_url)

        setFormdata(res.data.data[0])
    }
    editor()
  },[])
  

  
 
  

  

  
  return (
    <div className="flex  bg-white text-black  z-20 min-w-screen overflow-hidden min-h-screen font-sans ">
        
          <AdminSidebar/>
          <div className="flex z-50 pt-10 flex-col flex-1 min-w-0 w-full bg-gray-200  min-h-screen items-start justify-start  ">
            {/* <div className="flex justify-between"> */}
            
            <div className="ml-auto p-5"> 
            {/* </div>          */}
                <button
          type="button"
          onClick={handleLogout}
          className="px-3 py-3 cursor-pointer w-full max-w-[100px] bg-blue-500 text-center rounded-xl font-bold text-white"
        >
          Logout
        </button>
        </div>

          
            {/* <Overheadbar/> */}
            <div className="flex flex-col w-full justify-start p-12 gap-7">
                <p className="text-3xl font-bold text-gray-500">Update Student Details</p>
                <div className="w-full flex flex-col border-1 border-black  rounded-lg">
                        <div className="w-full text-left p-3  h-[50px] rounded-lg bg-pink-900">
                            <p className="font-bold text-2xl text-white">Update Student details</p>
                        </div>
                        <div className="flex justify-between">
                        <div className=" grid grid-cols-[1fr_3fr] gap-y-10  w-full p-5 rounded-lg">
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">Student Photo</p>
                                    <img className="w-full max-w-[120px] h-auto" src={formdata.photo_url}/>
                                {/* </div> */}
                                 {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">Student name</p>
                                    <input value={formdata?.name || ""} className="text-black border-1 border-black rounded-lg p-1"  onChange={(e)=>setFormdata({...formdata,name:e.target.value})}/>
                                     <p className="font-extrabold">DOB</p>
                                    <input type="date" value={formdata?.DOB.slice(0,10) || ""}  onChange={(e)=>setFormdata({...formdata,DOB:e.target.value})} className="text-black border-1 border-black rounded-lg p-1"/>
                                {/* </div> */}
                                  {/* <div className="flex gap-[50vw] gap-[50vw] "> */}
                                    <p className="font-extrabold">Student father</p>
                                    <input value={formdata?.parent} className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,parent:e.target.value})}/>
                                {/* </div> */}
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">Gender</p>
                                    <select value={formdata?.gender} className="border-1 border-black p-1 rounded-lg" onChange={(e)=>setFormdata({...formdata,gender:e.target.value})}>
                                        <option value="male">male</option>
                                        <option value="female">female</option>
                                    </select>
                                      <p className="font-extrabold">roll_no</p>
                                    {/* <p>{formdata.roll_no}</p> */}
                                    <input value={formdata?.roll_no || ""} className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,roll_no:e.target.value})}/>
                                     <p className="font-extrabold">certificate_no</p>
                                     <input value={formdata?.certificate_no || ""} className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,certificate_no:e.target.value})}/>
                                    <p className="font-extrabold">Marksheet_No.</p>
                                    {/* <p>{formdata.Marksheet_no}</p> */}
                                    <input value={formdata?.Marksheet_no || ""} className="text-black border-1 border-black rounded-lg p-0.5" onChange={(e)=>setFormdata({...formdata,Marksheet_no:e.target.value})}/>
                                {/* </div> */}
                        </div>
                        <div className="grid grid-cols-[1fr_3fr] gap-y-10  w-full p-5 rounded-lg">
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">issue_date</p>
                                    {/* <p className="">{formdata.issue_date?.slice(0,10)}</p> */}
                                    <input value={formdata.issue_date?.slice(0,10) || ""} type="date" className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,issue_date:e.target.value})}/>
    
                                {/* </div> */}
                                 {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">joining_date</p>
                                    {/* <p>{formdata.joining_date?.slice(0,10)}</p> */}
                                    <input value={formdata.joining_date?.slice(0,10) || ""} type="date" className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,joining_date:e.target.value})}/>
                                {/* </div> */}
                                  {/* <div className="flex gap-[50vw] gap-[50vw] "> */}
                                    <p className="font-extrabold">leaving_date</p>
                                    {/* <p>{formdata.leaving_date?.slice(0,10)}</p> */}
                                    <input value={formdata.leaving_date?.slice(0,10) || ""} type="date" className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,leaving_date:e.target.value})}/>
                                       <p className="font-extrabold">Student Mother</p>
                                    {/* <p>{formdata.mother}</p> */}
                                    <input value={formdata?.mother || ""}  className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,mother:e.target.value})}/>
                                {/* </div> */}
                                {/* <div className="flex gap-[50vw] "> */}
                                    <p className="font-extrabold">grade</p>
                                    {/* <p>{formdata.grade}</p> */}
                                    <input value={formdata?.grade || ""}  className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,grade:e.target.value})}/>
                                      <p className="font-extrabold">role</p>
                                    {/* <p>{formdata.course_name}</p> */}
                                    <input value={formdata?.course_name || ""}  className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,role:e.target.value})}/>
                                     <p className="font-extrabold word-break">enrollment_id</p>
                                    {/* <p>{formdata.enrollment_id}</p> */}
                                    <input value={formdata?.enrollment_id || ""}  className="text-black border-1 border-black rounded-lg p-1" onChange={(e)=>setFormdata({...formdata,enrollment_id:e.target.value})}/>
                                {/* </div> */}
                        </div>
                        
                        </div>
                        
                </div>
                <button onClick={()=>handledit(formdata.id)} className="border-1 border-black p-2 cursor-pointer rounded-lg bg-blue-500 text-white font-bold">{loading===true?"Updating Profile...":"Update Profile"}</button>

                </div>
              
                        </div>

         </div>
  );
}
  