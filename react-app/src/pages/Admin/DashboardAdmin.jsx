import { Routes, Route, Navigate } from "react-router-dom";
import SidebarAdmin from "./SidebarAdmin";
import Etudiants from "./Etudiants";
import Classes from "./Classes";
import Professeurs from "./Professeurs";
import EmploiDuTemps from "./Emploidutemps";
import Matieres from "./Matières";
import Absences from "./Absences";
import Parents from "./Parents";


export default function DashboardAdmin() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />

      <div className="flex-1 p-6 overflow-auto">
        <Routes>
          <Route path="/" element={<Navigate to="etudiants" />} />
          <Route path="etudiants" element={<Etudiants />} />
          <Route path="professeurs" element={<Professeurs/>} />
          <Route path="parents" element={<Parents/>} /> 
          <Route path="classes" element={<Classes />} />
          <Route path="matieres" element={<Matieres />} />
          <Route path="emploi" element={<EmploiDuTemps/>} />
          <Route path="absences" element={<Absences />} />
        </Routes>
      </div>
    </div>
  );
}
