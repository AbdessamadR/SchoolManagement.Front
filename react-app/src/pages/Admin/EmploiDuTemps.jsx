import React, { useEffect, useState } from "react";
import axios from "axios";
import { 
  Clock, Calendar, MapPin, Loader2, BookOpen, 
  User, Plus, Trash2, Edit3, X, GraduationCap, 
  ChevronRight, Layout, Info
} from "lucide-react";

// URL de base de ton API ASP.NET
const API_BASE = "http://localhost:5070/api/admin";

export default function EmploiDuTemps() {
  // --- ÉTATS DES DONNÉES ---
  const [emplois, setEmplois] = useState([]);
  const [profs, setProfs] = useState([]);
  const [classes, setClasses] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- ÉTATS D'INTERACTION ---
  const [selectedClasse, setSelectedClasse] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    jour: "Lundi",
    heureDebut: "08:00",
    heureFin: "10:00",
    classeId: "",
    matiereId: "",
    professeurId: "",
    salle: ""
  });

  const jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const creneaux = ["08:00", "10:00", "14:00", "16:00"];

  // --- CHARGEMENT DES DONNÉES ---
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const [resE, resP, resC, resM] = await Promise.all([
        axios.get(`${API_BASE}/emploiDuTemps`),
        axios.get(`${API_BASE}/professeurs`),
        axios.get(`${API_BASE}/classes`),
        axios.get(`${API_BASE}/matieres`)
      ]);
      setEmplois(resE.data);
      setProfs(resP.data);
      setClasses(resC.data);
      setMatieres(resM.data);
      
      // Sélection par défaut de la première classe
      if (resC.data.length > 0 && !selectedClasse) {
        setSelectedClasse(resC.data[0].idClasse.toString());
      }
    } catch (err) {
      console.error("Erreur de chargement:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- LOGIQUE DE FILTRAGE ---
  const getCours = (jour, heure) => {
    return emplois.find(e => 
      e.jour === jour && 
      e.heureDebut.startsWith(heure) && 
      e.classeId.toString() === selectedClasse
    );
  };

  // --- ACTIONS ---
  const handleOpenAdd = (jour = "Lundi", heure = "08:00") => {
    setEditingId(null);
    setFormData({
      jour: jour,
      heureDebut: heure,
      heureFin: "10:00",
      classeId: selectedClasse,
      matiereId: "",
      professeurId: "",
      salle: ""
    });
    setShowModal(true);
  };

  const handleEdit = (cours) => {
    setEditingId(cours.idEmploi);
    setFormData({
      jour: cours.jour,
      heureDebut: cours.heureDebut.substring(0, 5),
      heureFin: cours.heureFin.substring(0, 5),
      classeId: cours.classeId.toString(),
      matiereId: cours.matiereId.toString(),
      professeurId: cours.professeurId.toString(),
      salle: cours.salle
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous supprimer ce créneau ?")) return;
    try {
      await axios.delete(`${API_BASE}/emploiDuTemps/${id}`);
      setEmplois(emplois.filter(e => e.idEmploi !== id));
    } catch (err) {
      alert("Erreur lors de la suppression");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      idEmploi: editingId || 0,
      classeId: parseInt(formData.classeId),
      matiereId: parseInt(formData.matiereId),
      professeurId: parseInt(formData.professeurId),
      heureDebut: `${formData.heureDebut}:00`,
      heureFin: `${formData.heureFin}:00`
    };

    try {
      if (editingId) {
        await axios.put(`${API_BASE}/emploiDuTemps/${editingId}`, payload);
      } else {
        await axios.post(`${API_BASE}/emploiDuTemps`, payload);
      }
      setShowModal(false);
      fetchInitialData();
    } catch (err) {
      alert(err.response?.data || "Une erreur est survenue");
    }
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="animate-spin text-indigo-600" size={40} />
        <span className="text-slate-400 font-medium text-sm tracking-widest uppercase">Synchronisation...</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans antialiased text-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* --- BARRE D'OUTILS SUPÉRIEURE --- */}
        <header className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between bg-white p-5 rounded-2xl border border-slate-200 shadow-sm gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <Layout size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Gestion des Plannings</h1>
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <span className="flex items-center gap-1"><Info size={12}/> Mode Administrateur</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* SÉLECTEUR DE CLASSE */}
            <div className="relative group">
              <GraduationCap className="absolute left-3 top-2.5 text-slate-400 group-hover:text-indigo-500 transition-colors" size={18} />
              <select 
                value={selectedClasse}
                onChange={(e) => setSelectedClasse(e.target.value)}
                className="pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all appearance-none cursor-pointer min-w-[220px]"
              >
                {classes.map(c => (
                  <option key={c.idClasse} value={c.idClasse}>Classe : {c.nomClasse}</option>
                ))}
              </select>
              <div className="absolute right-3 top-3 pointer-events-none text-slate-400">
                <ChevronRight size={16} className="rotate-90" />
              </div>
            </div>

            <button 
              onClick={() => handleOpenAdd()}
              className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-lg shadow-slate-200"
            >
              <Plus size={18} strokeWidth={3} /> Programmer
            </button>
          </div>
        </header>

        {/* --- GRILLE PRINCIPALE --- */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
          {/* Header Jours */}
          <div className="grid grid-cols-7 bg-slate-50/50 border-b border-slate-200">
            <div className="p-4 border-r border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <Clock size={14} />
            </div>
            {jours.map(j => (
              <div key={j} className="p-4 border-r border-slate-200 last:border-0 text-center text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                {j}
              </div>
            ))}
          </div>

          {/* Corps de la Grille */}
          {creneaux.map(heure => (
            <div key={heure} className="grid grid-cols-7 border-b border-slate-100 last:border-0">
              <div className="p-4 border-r border-slate-200 flex items-center justify-center font-bold text-slate-400 bg-slate-50/20 text-xs">
                {heure}
              </div>
              
              {jours.map(jour => {
                const cours = getCours(jour, heure);
                return (
                  <div key={jour} className="p-2 min-h-[160px] border-r border-slate-100 last:border-0 relative group transition-all hover:bg-slate-50/30">
                    {cours ? (
                      <div className="h-full bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex flex-col justify-between group-hover:border-indigo-400 group-hover:shadow-md transition-all animate-in fade-in zoom-in-95 duration-300">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                             <span className="text-[9px] font-black px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-md uppercase tracking-tighter border border-indigo-100">
                                {cours.matiere?.nomMatiere || "Matière"}
                             </span>
                             <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => handleEdit(cours)} className="p-1.5 hover:bg-slate-100 rounded-md text-slate-400 hover:text-indigo-600"><Edit3 size={13}/></button>
                                <button onClick={() => handleDelete(cours.idEmploi)} className="p-1.5 hover:bg-red-50 rounded-md text-slate-400 hover:text-red-600"><Trash2 size={13}/></button>
                             </div>
                          </div>
                          <h3 className="font-bold text-slate-800 text-sm mt-3 leading-snug">
                            {cours.classe?.nomClasse}
                          </h3>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-50 space-y-2">
                          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                            <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"><User size={10} /></div>
                            {cours.professeur?.nom}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-600 bg-indigo-50/50 w-fit px-2 py-1 rounded-md">
                            <MapPin size={10} /> {cours.salle}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button 
                        onClick={() => handleOpenAdd(jour, heure)} 
                        className="h-full w-full rounded-xl border-2 border-dashed border-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:border-slate-200 group-hover:bg-white text-slate-300 hover:text-indigo-500 transition-all"
                      >
                        <Plus size={24} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL FORMULAIRE COMPACT --- */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-6 bg-indigo-600 rounded-full" />
                <h2 className="font-bold text-slate-800 text-lg">{editingId ? "Modifier le cours" : "Programmer"}</h2>
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-200 rounded-full text-slate-400 transition-colors"><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Jour</label>
                  <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all"
                    value={formData.jour} onChange={e => setFormData({...formData, jour: e.target.value})} required>
                    {jours.map(j => <option key={j} value={j}>{j}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Heure début</label>
                  <input type="time" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-indigo-500 transition-all"
                    value={formData.heureDebut} onChange={e => setFormData({...formData, heureDebut: e.target.value})} required />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Classe</label>
                <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-indigo-500 transition-all"
                  value={formData.classeId} onChange={e => setFormData({...formData, classeId: e.target.value})} required>
                  <option value="">Choisir la classe...</option>
                  {classes.map(c => <option key={c.idClasse} value={c.idClasse}>{c.nomClasse}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Matière</label>
                <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-indigo-500 transition-all"
                  value={formData.matiereId} onChange={e => setFormData({...formData, matiereId: e.target.value})} required>
                  <option value="">Sélectionner la matière...</option>
                  {matieres.map(m => <option key={m.idMatiere} value={m.idMatiere}>{m.nomMatiere}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Enseignant</label>
                <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-indigo-500 transition-all"
                  value={formData.professeurId} onChange={e => setFormData({...formData, professeurId: e.target.value})} required>
                  <option value="">Assigner un professeur...</option>
                  {profs.map(p => <option key={p.idProf} value={p.idProf}>{p.nom} {p.prenom}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Salle</label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3.5 top-3.5 text-slate-400" />
                  <input className="w-full p-2.5 pl-10 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-indigo-500 transition-all"
                    placeholder="Ex: Salle A102" value={formData.salle} onChange={e => setFormData({...formData, salle: e.target.value})} required />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 text-sm font-bold text-slate-500 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
                  Annuler
                </button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95">
                  {editingId ? "Mettre à jour" : "Enregistrer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}