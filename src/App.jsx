import React from "react";

import { Route, Routes } from "react-router-dom";

import OverviewPage from "./Pages/OverviewPage";
import Products from "./Pages/Products";
import SideBar from "./components/SideBar";
import UsersPage from "./Pages/UsersPage";
import SalesPage from "./Pages/SalesPage";
import Order from "./Pages/Order";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";

function App() {
  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 overflow-hidden">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 opacity-80" />
        <div className="absolute inset-0 backdrop-blur-sm" />
      </div>
      <SideBar />
      <Routes>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}

export default App;
