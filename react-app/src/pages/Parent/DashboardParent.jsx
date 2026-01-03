import React, { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom"; 
import SidebarParent from "./SidebarParent";
import Emploi from "./Emploi";
import Absences from "./Absences";
import InfosPerso from "./InfosPerso";
import { Users, LayoutDashboard, Loader2 } from "lucide-react";

export default function ParentDashboard() {
  const [enfants, setEnfants] = useState([]);
  const [selectedEnfant, setSelectedEnfant] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const location = useLocation();

  // On détermine l'onglet actif en regardant la fin de l'URL
  // Si l'URL est /parent/emploi, activeTab devient "emploi"
  const currentPath = location.pathname.split("/").pop();
  const activeTab = currentPath === "parent" ? "stats" : currentPath;

  useEffect(() => {
    setLoading(true);
    axios.get("http://localhost:5070/api/parent/enfants", { withCredentials: true })
      .then(res => {
        setEnfants(res.data);
        if (res.data.length > 0) setSelectedEnfant(res.data[0]);
      })
      .catch(err => console.error("Erreur:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    console.log("Déconnexion...");
    // Nettoyage local si nécessaire (localStorage.clear(), etc.)
    navigate("/login"); 
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar - On utilise navigate pour changer l'URL au clic */}
      <SidebarParent 
        activeTab={activeTab} 
        setActiveTab={(tab) => navigate(`/parent/${tab}`)} 
        onLogout={handleLogout} 
      />

      <main className="flex-1 ml-64 p-8">
        {/* Header avec sélecteur d'enfant */}
        <div className="flex justify-between items-center mb-8 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-blue-50 p-2 rounded-lg">
                <LayoutDashboard className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-lg font-bold text-gray-800 tracking-tight">Espace Parent</span>
          </div>

          {enfants.length > 0 && (
            <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200">
              <Users className="w-4 h-4 text-gray-400" />
              <select 
                className="bg-transparent font-bold text-blue-600 outline-none cursor-pointer text-sm"
                value={selectedEnfant?.idEtudiant || ""}
                onChange={(e) => {
                  const child = enfants.find(ef => ef.idEtudiant === parseInt(e.target.value));
                  setSelectedEnfant(child);
                }}
              >
                {enfants.map(e => (
                  <option key={e.idEtudiant} value={e.idEtudiant}>
                    {e.prenom} {e.nom}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Zone de rendu avec Routes */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 min-h-[600px]">
           {!selectedEnfant ? (
             <div className="text-center p-20 text-gray-400 font-medium">Aucun enfant trouvé.</div>
           ) : (
             <Routes>
               {/* Redirection automatique vers /stats si on arrive sur /parent */}
               <Route path="/" element={<Navigate to="stats" replace />} />
               
               <Route path="stats" element={
                 <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                   <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-10 rounded-3xl text-white shadow-lg">
                     <p className="text-3xl font-black">Ravi de vous revoir !</p>
                     <p className="mt-2 text-blue-100">Suivi actuel de : <strong>{selectedEnfant.prenom} {selectedEnfant.nom}</strong></p>
                   </div>
                 </div>
               } />

               <Route path="emploi" element={<Emploi enfantId={selectedEnfant.idEtudiant} />} />
               <Route path="absences" element={<Absences enfantId={selectedEnfant.idEtudiant} />} />
               <Route path="profil" element={<InfosPerso enfantId={selectedEnfant.idEtudiant} />} />
             </Routes>
           )}
        </div>
      </main>
    </div>
  );
}