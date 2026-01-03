import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { 
  Users, UserCheck, GraduationCap, 
  BookOpen, Calendar, ShieldCheck, 
  LayoutDashboard, UserCircle, LogOut 
} from "lucide-react";

export default function SidebarAdmin() {
  const navigate = useNavigate();

  // Fonction de déconnexion
  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5070/api/auth/logout", {}, { withCredentials: true });
      navigate("/login"); // Redirection vers la page de login
    } catch (err) {
      console.error("Erreur lors de la déconnexion :", err);
      alert("Impossible de se déconnecter !");
    }
  };

  // Style dynamique pour les liens
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
      isActive 
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
        : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-100"
    }`;

  const navSection = (title) => (
    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[2px] mb-3 mt-6 px-2">
      {title}
    </p>
  );

  return (
    <div className="w-72 bg-[#0F172A] min-h-screen flex flex-col p-6 border-r border-slate-800">
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <ShieldCheck className="text-white" size={24} />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">
          Edu<span className="text-indigo-500">Admin</span>
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar">
        
        {/* {navSection("Général")}
        <NavLink to="/admin/dashboard" className={linkClass}>
          <LayoutDashboard size={20} />
          <span className="font-medium">Tableau de bord</span>
        </NavLink> */}

        {navSection("Utilisateurs")}
        <NavLink to="/admin/etudiants" className={linkClass}>
          <Users size={20} />
          <span className="font-medium">Étudiants</span>
        </NavLink>

        <NavLink to="/admin/professeurs" className={linkClass}>
          <UserCircle size={20} />
          <span className="font-medium">Professeurs</span>
        </NavLink>
        
        <NavLink to="/admin/parents" className={linkClass}>
          <UserCheck size={20} />
          <span className="font-medium">Parents</span>
        </NavLink>

        {navSection("Pédagogie")}
        <NavLink to="/admin/classes" className={linkClass}>
          <GraduationCap size={20} />
          <span className="font-medium">Classes</span>
        </NavLink>

        <NavLink to="/admin/matieres" className={linkClass}>
          <BookOpen size={20} />
          <span className="font-medium">Matières</span>
        </NavLink>

        <NavLink to="/admin/emploi" className={linkClass}>
          <Calendar size={20} />
          <span className="font-medium">Emploi du temps</span>
        </NavLink>

        <NavLink to="/admin/absences" className={linkClass}>
          <ShieldCheck size={20} />
          <span className="font-medium">Absences</span>
        </NavLink>
      </nav>

      {/* Footer / Logout */}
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
    