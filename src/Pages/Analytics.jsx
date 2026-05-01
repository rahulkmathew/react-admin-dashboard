import React from "react";
import Header from "../components/common/Header";
import OverViewCards from "../components/analytics/OverViewCards";
import RevenueChart from "../components/analytics/RevenueChart";
import ChannelPerformance from "../components/analytics/ChannelPerformance";
import ProductPerformance from "../components/analytics/ProductPerformance";
import UserPerformance from "../components/analytics/UserPerformance";
import CustomerSegmentation from "../components/analytics/CustomerSegmentation";
import AiPoweredScripts from "../components/analytics/AiPoweredScripts";

function Analytics() {
  return (
    <div className="flex-1 overflow-auto relative z-10 bg-gray-900">
      <Header title={"Analytics"} />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <OverViewCards />
        <RevenueChart />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="w-full">
            <ChannelPerformance />
          </div>
          <div className="w-full">
            <ProductPerformance />
          </div>
          <div className="w-full">
            <UserPerformance />
          </div>
          <div className="w-full">
            <CustomerSegmentation />
          </div>
        </div>
        <AiPoweredScripts />
      </main>
    </div>
  );
}

export default Analytics;
