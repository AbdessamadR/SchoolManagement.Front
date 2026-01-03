import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import DashboardAdmin from "./pages/Admin/DashboardAdmin";
import DashboardProf from "./pages/DashboardProf";
import DashboardParent from "./pages/Parent/DashboardParent";
import DashboardEtudiant from "./pages/Etudiant/DashboardEtudiant";

function App() {
  return (
    <Router>
      <Routes>
        {/* Page d’accueil */}
        <Route path="/" element={<Home />} />

        {/* Page de login */}
        <Route path="/login" element={<Login />} />

        {/* Dashboards selon les rôles */}
        <Route path="/admin/*" element={<DashboardAdmin />} />
        <Route path="/prof" element={<DashboardProf />} />
        <Route path="/parent*" element={<DashboardParent />} />
       <Route path="/etudiant/*" element={<DashboardEtudiant />} />
      </Routes>
    </Router>
  );
}

export default App;
