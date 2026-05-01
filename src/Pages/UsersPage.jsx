import React from "react";
import { motion } from "framer-motion";
import { UserCheck, UserIcon, UserPlus, UserX } from "lucide-react";

import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import UsersTable from "../components/Users/UsersTable";
import UserGrowthChart from "../components/Users/UserGrowthChart";
import UserActivityHeatMap from "../components/Users/UserActivityHeatMap";
import UserDemographicChart from "../components/Users/UserDemographicChart";

const UserStats = {
  totalUsers: 152845,
  newUsersToday: 243,
  activeUsers: 98520,
  churnRate: "2.4%",
};

function UsersPage() {
  return (
    <div className=" flex-grow relative z-10 overflow-auto">
      <Header title="Users" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard
            name="Total Users"
            icon={UserIcon}
            value={UserStats.totalUsers.toLocaleString()}
            color="#6366f1"
          />
          <StatCard
            name="New Users Today"
            icon={UserPlus}
            value={UserStats.newUsersToday.toLocaleString()}
            color="#10b981"
          />
          <StatCard
            name="Active Users"
            icon={UserCheck}
            value={UserStats.activeUsers.toLocaleString()}
            color="#f59e0b"
          />
          <StatCard
            name="Churn Rate"
            icon={UserX}
            value={UserStats.churnRate}
            color="#ef4444"
          />
        </motion.div>
        <UsersTable />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <UserGrowthChart />
          <UserActivityHeatMap />
          <UserDemographicChart />
        </div>
      </main>
    </div>
  );
}

export default UsersPage;
