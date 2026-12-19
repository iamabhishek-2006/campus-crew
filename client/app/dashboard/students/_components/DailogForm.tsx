"use client";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app.store";
import React from "react";

const DailogForm = () => {
  const { openDailog, setOpenDailog } = useAppStore();
  console.log(openDailog);
  return (
    <div  className="">
      <Button onClick={()=>setOpenDailog(true)}>+Add Student</Button>
      <Dailog  open={openDailog} close={setOpenDailog}/>
    </div>
  );
};

const Dailog=({open,close}:{open:boolean,close:(value:boolean)=>void})=>{
  if (!open) return null;
  console.log(open);
  return (
    <div
      onClick={() => close(false)}
      className="bg-black/50 fixed inset-0 z-10 flex items-center justify-center "
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex item-center justify-between">
          <h2>Add Student</h2>
          <Button type="button" onClick={() => close(false)}>
            X
          </Button>
        </div>

        {/* form content */}

        
      </div>
    </div>
  );
}

export default DailogForm;