import React from "react";
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  User, 
  Bell, 
  LogOut,
  GraduationCap
} from "lucide-react";

export default function SidebarParent({ activeTab, setActiveTab, onLogout }) {
  const menuItems = [
    { id: "stats", label: "Vue d'ensemble", icon: LayoutDashboard },
    { id: "emploi", label: "Emploi du temps", icon: Calendar },
    { id: "absences", label: "Absences", icon: FileText },
    { id: "profil", label: "Profil Enfant", icon: User },
    { id: "notifs", label: "Notifications", icon: Bell },
  ];

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0">
      {/* Logo / Title */}
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <span className="font-black text-xl tracking-tight text-gray-800">ECOLE-PRO</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === item.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-500 font-bold hover:bg-red-50 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          Déconnexion
        </button>
      </div>
    </div>
  );
}