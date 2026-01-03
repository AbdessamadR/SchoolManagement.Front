import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { User, Calendar, BookOpen, Bell, LogOut } from "lucide-react";

export default function SidebarEtudiant() {
  const navigate = useNavigate();

  // Déconnexion
  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5070/api/auth/logout", {}, { withCredentials: true });
      navigate("/login");
    } catch (err) {
      console.error("Erreur lors de la déconnexion :", err);
      alert("Impossible de se déconnecter !");
    }
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
      isActive 
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
        : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-100"
    }`;

  return (
    <div className="w-72 bg-[#0F172A] min-h-screen flex flex-col p-6 border-r border-slate-800">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <User className="text-white" size={24} />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">
          Edu<span className="text-indigo-500">Student</span>
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto custom-scrollbar">
        <NavLink to="/etudiant/infos" className={linkClass}>
          <User size={20} />
          <span className="font-medium">Infos personnelles</span>
        </NavLink>

        <NavLink to="/etudiant/emploi" className={linkClass}>
          <Calendar size={20} />
          <span className="font-medium">Emploi du temps</span>
        </NavLink>

        <NavLink to="/etudiant/absences" className={linkClass}>
          <BookOpen size={20} />
          <span className="font-medium">Absences</span>
        </NavLink>

        <NavLink to="/etudiant/notifications" className={linkClass}>
          <Bell size={20} />
          <span className="font-medium">Notifications</span>
        </NavLink>
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 w-full p-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all font-medium"
        >
          <LogOut size={20} />
          Déconnexion
        </button>
      </div>
    </div>
  );
}
