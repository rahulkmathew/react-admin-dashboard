import React from "react";
import { motion } from "framer-motion";
import { BarChart2, ShoppingBag, Users, Zap } from "lucide-react";


import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import ProductTable from "../components/products/ProductTable";
import CategoryDistributionChart from "../components/OverviewPage/CategoryDistributionChart";
import SalesTrendChart from "../components/products/SalesTrendChart";

function Products() {
  return (
    <div className=" flex-grow relative z-10 overflow-auto">
      <Header title="Products" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard
            name="Total Sales"
            icon={Zap}
            value="$12,358"
            color="#6366f1"
          />
          <StatCard
            name="New Users"
            icon={Users}
            value="1236"
            color="#8b5cf6"
          />
          <StatCard
            name="Total Products"
            icon={ShoppingBag}
            value="567"
            color="#ec4895"
          />
          <StatCard
            name="Conversion Rate"
            icon={BarChart2}
            value="12.5%"
            color="#10b981"
          />
        </motion.div>

        <ProductTable />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <SalesTrendChart />
          <CategoryDistributionChart />
        </div>
      </main>
    </div>
  );
}

export default Products;
