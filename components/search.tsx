import { FaAngleDown } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";

export default function Search(){
     return (
       <div className="bg-white dark:bg-slate-900 shadow-lg p-5  rounded-lg relative ">
         <div className="flex items-center justify-between">
           <div className="flex items-center gap-3">
             <button className="bg-[#5edd5b] px-3 py-2 rounded-[10px] cursor-pointer hover:bg-[#70f46d] text-[13px] font-medium  dark:text-gray-100">
              All cars
             </button>
             <button className="text-black dark:text-gray-100 px-3 py-2 rounded-[10px] cursor-pointer hover:bg-[#70f46d] hover:text-black text-[13px] font-medium">
              New cars
             </button>
             <button className="text-black px-3 py-2 rounded-[10px] cursor-pointer hover:bg-[#70f46d] hover:text-black text-[13px] font-medium  dark:text-gray-100">
               Used cars
             </button>
           </div>
           <div>
             <p className="text-[#737373]  dark:text-gray-100 hover:text-[#11ab59] cursor-pointer text-[13px] font-medium">
               Need help?
             </p>
           </div>
         </div>
         <div className="border border-[#808080] rounded-[20px] p-5 mt-5 flex gap-5 justify-evenly">
           <div>
             <p className="text-[#737373]  dark:text-gray-100 text-[13px] font-medium mb-2">
               Pick Up Location
             </p>
             <p className="text-black  dark:text-gray-100 font-bold text-[14px] flex items-center gap-1">
               New York, USA
               <FaAngleDown />
             </p>
           </div>{" "}
           <hr className="bg-[#808080] w-[0.5px] h-[50px]" />
           <div>
             <p className="text-[#737373]  dark:text-gray-100 text-[13px] font-medium mb-2">
               Drop Off Location
             </p>
             <p className="text-black  dark:text-gray-100 font-bold text-[14px]">
               Dalas Texas, USA
             </p>
           </div>{" "}
           <hr className="bg-[#808080] w-[0.5px] h-[50px]" />
           <div>
             <p className="text-[#737373]  dark:text-gray-100 text-[13px] font-medium mb-2">
               Pick Up Date & Time
             </p>
             <p className="text-black  dark:text-gray-100 font-bold text-[14px] border border-[#808080] px-1">
               Thu, Oct 01 2024
             </p>
           </div>{" "}
           <hr className="bg-[#808080] w-[0.5px] h-[50px]" />
           <div>
             <p className="text-[#737373]  dark:text-gray-100 text-[13px] font-medium mb-2">
               Return Date & Time
             </p>
             <p className="text-black dark:text-gray-100 font-bold text-[14px] border border-[#808080] px-1">
               Mon, Oct 07 2024
             </p>
           </div>
           <div className="flex item-center">
             <button className="px-4 py-2 gap-1 cursor-pointer bg-[#5edd5b] hover:bg-[#70f46d] rounded-[10px] font-medium text-[14px] flex items-center">
               <IoIosSearch className="size-7" />
               Find a Vehicle
             </button>
           </div>
         </div>
       </div>
     );
}
{/*"use client";

import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaSearch,
  FaUser,
  FaChevronDown,
} from "react-icons/fa";

export default function Search() {
  const [activeTab, setActiveTab] = useState("All cars");
  return (
    <div className="max-w-6xl mx-auto px-4 -mt-24 bottom-[600px] relative z-20">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between border-b pb-4 mb-5">
          <div className="flex items-center gap-2">
            {["All cars", "New cars", "Used cars"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  px-4 py-1.5
                  rounded-full
                  text-sm
                  font-medium
                  transition
                  ${
                    activeTab === tab
                      ? "bg-green-400 text-black"
                      : "text-gray-600 hover:text-black"
                  }`}>
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500 cursor-pointer hover:text-black">
            <FaUser size={12} />
            <span>Need help?</span>
          </div>
        </div>
        <div className="border border-gray-100 rounded-xl p-4 bg-gray-50/50 mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
              <div className="space-y-0.5">
                <label className="text-[11px] text-gray-400 block">
                  Pick Up Location
                </label>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  <FaMapMarkerAlt
                    className="text-gray-300"
                    size={12}/>
                  <span>New York, USA</span>
                </div>
              </div>
              <FaChevronDown
                size={10}
                className="text-gray-400"/>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
              <div className="space-y-0.5">
                <label className="text-[11px] text-gray-400 block">
                  Drop Off Location
                </label>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  <FaMapMarkerAlt
                    className="text-gray-300"
                    size={12}/>
                <span>Delaware, USA</span>
                </div>
              </div>
              <FaChevronDown
                size={10}
                className="text-gray-400"/>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
              <div className="space-y-0.5">
                <label className="text-[11px] text-gray-400 block">
                  Pick Up Date & Time
                </label>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  <FaCalendarAlt
                    className="text-gray-300"
                    size={12}/>   
                  <span>Thu, Oct 01 2024</span>
                </div>
              </div>
              <FaChevronDown
                size={10}
                className="text-gray-400" />
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
              <div className="space-y-0.5">
                <label className="text-[11px] text-gray-400 block">
                  Return Date & Time
                </label>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  <FaCalendarAlt
                    className="text-gray-300"
                    size={12}/>
                  <span>Mon, Oct 07 2024</span>
                </div>
              </div>
              <FaChevronDown
                size={10}
                className="text-gray-400"/>
            </div>
          </div>
        </div>
        <button className="w-full bg-green-400 hover:bg-green-500 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-sm">
          <FaSearch size={14} />
          <span>Find a Vehicle</span>
        </button>
      </div>
    </div>
  );
} */}