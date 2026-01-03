import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Sidebar
import SidebarEtudiant from "./SidebarEtudiant";

// Pages internes
import InfosPerso from "./InfosPerso";
import Absences from "./Absences";
import Emploi from "./Emploi";
import Notifications from "./Notifications";

export default function DashboardEtudiant() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <SidebarEtudiant />

      {/* Contenu principal */}
      <div className="flex-1 p-8">
        <Routes>
          <Route path="/" element={<Navigate to="infos" />} />
          <Route path="infos" element={<InfosPerso />} />
          <Route path="absences" element={<Absences />} />
          <Route path="emploi" element={<Emploi />} />
          <Route path="notifications" element={<Notifications />} />
        </Routes>
      </div>
    </div>
  );
}
