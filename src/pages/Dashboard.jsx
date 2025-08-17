
import React, { useEffect } from "react";
import { useState } from "react";
import { dummyCreationData } from "../assets/assets";
import { Gem, Sparkles } from "lucide-react";
import { Protect, useAuth } from "@clerk/clerk-react";
import CreationItem from "../components/CreationItem";
import axios from 'axios'
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Dashboard = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true)

  const { getToken } = useAuth();

  const getDashboardData = async ()=>{
 try {
  const { data } = await axios.get('/api/user/get-user-creations', {
    headers : {Authorization : `Bearer ${await getToken()}`}
  })
  if(data.success){
    setCreations(data.Creations)
  }else{
    toast.error(data.message)
  }
 } catch (error) {
  toast.error(error.message)
 }
 setLoading(false)
  }

  useEffect(() => {
   getDashboardData()
  }, []);

  return (
    <div className="h-full overflow-y-auto p-1.5">
      {/* Stats Cards Row */}
      <div className="flex justify-start gap-1.5 flex-wrap mb-1.5">
        {/* Total Creations Card */}
        <div className="flex justify-between items-center w-24 p-1.5 bg-white rounded-sm border border-gray-200">
          <div className="text-slate-600">
            <p className="text-[9px]">Total</p>
            <h2 className="text-xs font-semibold">{creations.length}</h2>
          </div>
          <div className="w-3 h-3 rounded-xs bg-gradient-to-br from-[#3588F2] to-[#0BB0D7] flex items-center justify-center">
            <Sparkles className="w-2 h-2 text-white" />
          </div>
        </div>

        {/* Active Plan Card */}
        <div className="flex justify-between items-center w-24 p-1.5 bg-white rounded-sm border border-gray-200">
          <div className="text-slate-600">
            <p className="text-[9px]">Plan</p>
            <h2 className="text-xs font-semibold">
              <Protect plan="premium" fallback="Free">
                Premium
              </Protect>
            </h2>
          </div>
          <div className="w-3 h-3 rounded-xs bg-gradient-to-br from-[#FF61C5] to-[#9E53EE] flex items-center justify-center">
            <Gem className="w-2 h-2 text-white" />
          </div>
        </div>
      </div>

{
  loading ?
  (
<div>
  <div className="animate-spin rounded-full h-11 w-11 border-3 border-purple-500 border-t-transparent"></div>
</div>
  )
  :
  (
    <div className="space-y-1">
        <p className="text-[10px] font-medium text-gray-600 mb-1">Recent</p>
        <div className="space-y-1">
          {creations.map((item) => (
            <CreationItem key={item.id} item={item} />
          ))}
        </div>
      </div>
  )
}
      {/* Recent Creations Section */}
      
    </div>
  );
};

export default Dashboard;