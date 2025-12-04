import { useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { Inventory } from "./components/Inventory";
import { POS } from "./components/POS";
import { Orders } from "./components/Orders";
import { WhatsApp } from "./components/WhatsApp";
import { Reports } from "./components/Reports";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ListOrdered,
  MessageCircle,
  BarChart3,
} from "lucide-react";

type View =
  | "dashboard"
  | "inventory"
  | "pos"
  | "orders"
  | "whatsapp"
  | "reports";

export default function App() {
  const [currentView, setCurrentView] =
    useState<View>("dashboard");

  const navigationItems = [
    {
      id: "dashboard" as View,
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "inventory" as View,
      label: "Inventory",
      icon: Package,
    },
    { id: "pos" as View, label: "POS", icon: ShoppingCart },
    {
      id: "orders" as View,
      label: "Orders",
      icon: ListOrdered,
    },
    {
      id: "whatsapp" as View,
      label: "WhatsApp",
      icon: MessageCircle,
    },
    {
      id: "reports" as View,
      label: "Reports",
      icon: BarChart3,
    },
  ];

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "inventory":
        return <Inventory />;
      case "pos":
        return <POS />;
      case "orders":
        return <Orders />;
      case "whatsapp":
        return <WhatsApp />;
      case "reports":
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-blue-600">
            Shri Ram Electronics
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Electronics & Appliances
          </p>
        </div>
        <nav className="flex-1 p-4">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  currentView === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
              A
            </div>
            <div>
              <p className="text-gray-900">Admin User</p>
              <p className="text-gray-500 text-sm">
                admin@store.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">{renderView()}</div>
    </div>
  );
}