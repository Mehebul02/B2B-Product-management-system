
import SalesInformation from "@/components/dashboard/salesInfo/SalesInfo";
import SalesChart from "@/components/dashboard/salesChart/SalesChart";

import React from "react";
import StatsCards from "@/components/dashboard/statCard/StatCard";

const DashbaordPage = () => {
  return <div>
    <h1 className="text-2xl font-bold  px-2 py-2 font-roboto">Dashboard Overview</h1>
    <StatsCards/>
    <div className="p-2 max-w-8xl"> <SalesChart/></div>
    <div className="p-2 max-w-8xl"> <SalesInformation/></div> 
    
  </div>;
};

export default DashbaordPage;
