import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { 
  Plus, Trash2, UserCheck, Search, BookOpen, 
  Loader2, X, Edit3, AlertCircle, CheckCircle2, ChevronRight
} from "lucide-react";

const API_BASE = "http://localhost:5070/api/admin";

export default function Professeurs() {
  // --- États pour les données ---
  const [professeurs, setProfesseurs] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // --- États pour l'interface ---
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  // --- État du formulaire ---
  const [form, setForm] = useState({
    nom: "",
    email: "",
    specialite: "", // ID stocké (ex: "5")
    password: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resP, resM] = await Promise.all([
        axios.get(`${API_BASE}/professeurs`, { withCredentials: true }),
        axios.get(`${API_BASE}/matieres`, { withCredentials: true })
      ]);
      setProfesseurs(resP.data);
      setMatieres(resM.data);
    } catch (err) {
      showAlert("error", "Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const resetForm = () => {
    setForm({ nom: "", email: "", specialite: "", password: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (p) => {
    setEditingId(p.idProf);
    setForm({
      nom: p.nom,
      email: p.email,
      specialite: p.specialiteId || "",
      password: "" 
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_BASE}/professeurs/${editingId}`, { ...form, idProf: editingId }, { withCredentials: true });
        showAlert("success", "Profil mis à jour");
      } else {
        await axios.post(`${API_BASE}/professeurs`, form, { withCredentials: true });
        showAlert("success", "Enseignant ajouté");
      }
      resetForm();
      fetchData();
    } catch {
      showAlert("error", "Erreur lors de l'enregistrement");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet enseignant ?")) return;
    try {
      await axios.delete(`${API_BASE}/professeurs/${id}`, { withCredentials: true });
      showAlert("success", "Supprimé avec succès");
      fetchData();
    } catch {
      showAlert("error", "Erreur de suppression");
    }
  };

  const filtered = useMemo(() => {
    return professeurs.filter(p => 
      p.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.specialiteNom.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [professeurs, searchTerm]);

  return (
    <div className="min-h-screen bg-[#F1F5F9] p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200">
              <UserCheck size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Gestion des Professeurs</h1>
          </div>
          <button 
            onClick={() => showForm ? resetForm() : setShowForm(true)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
              showForm ? 'bg-white text-slate-500 border border-slate-200' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-100'
            }`}
          >
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? "Fermer" : "Nouvel Enseignant"}
          </button>
        </div>

        {/* MESSAGES */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-2xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
            message.type === "success" ? "bg-emerald-50 border-emerald-100 text-emerald-700" : "bg-rose-50 border-rose-100 text-rose-700"
          }`}>
            {message.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            <p className="font-bold text-sm">{message.text}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* FORMULAIRE */}
          {showForm && (
            <div className="lg:col-span-4 animate-in slide-in-from-left duration-300">
              <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 sticky top-10">
                <h2 className="text-lg font-black mb-6 text-slate-800">{editingId ? "Modifier" : "Ajouter"} un profil</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Nom Complet</label>
                    <input className="w-full mt-1.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
                      value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} required />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Email professionnel</label>
                    <input type="email" className="w-full mt-1.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
                      value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Matière enseignée</label>
                    <select className="w-full mt-1.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500" 
                      value={form.specialite} onChange={e => setForm({...form, specialite: e.target.value})} required>
                      <option value="">Sélectionner une matière...</option>
                      {matieres.map(m => <option key={m.idMatiere} value={m.idMatiere.toString()}>{m.nomMatiere}</option>)}
                    </select>
                  </div>
                  {!editingId && (
                    <div>
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Mot de passe par défaut</label>
                      <input type="password" className="w-full mt-1.5 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" 
                        value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
                    </div>
                  )}
                  <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg">
                    {editingId ? "Mettre à jour" : "Enregistrer"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* LISTE / TABLEAU */}
          <div className={showForm ? "lg:col-span-8" : "lg:col-span-12"}>
            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-50 flex items-center gap-3">
                <Search className="text-slate-300" size={20} />
                <input placeholder="Rechercher par nom ou discipline..." className="w-full outline-none text-slate-600 font-medium" 
                  value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-50 bg-slate-50/30">
                      <th className="px-8 py-5">Identité</th>
                      <th className="px-8 py-5">Discipline</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {loading ? (
                      <tr><td colSpan="3" className="py-20 text-center"><Loader2 className="animate-spin inline-block text-indigo-600" size={32} /></td></tr>
                    ) : filtered.length === 0 ? (
                      <tr><td colSpan="3" className="py-20 text-center text-slate-400">Aucun professeur trouvé</td></tr>
                    ) : (
                      filtered.map(p => (
                        <tr key={p.idProf} className="group hover:bg-slate-50/50 transition-all">
                          <td className="px-8 py-6">
                            <div className="flex flex-col">
                              <span className="font-black text-slate-800">{p.nom}</span>
                              <span className="text-xs font-bold text-indigo-500/80">{p.email}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-xl text-[10px] font-black uppercase border border-indigo-100">
                              <BookOpen size={12} /> {p.specialiteNom || "N/A"}
                            </div>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                              <button onClick={() => handleEdit(p)} className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-indigo-600 hover:shadow-md">
                                <Edit3 size={18} />
                              </button>
                              <button onClick={() => handleDelete(p.idProf)} className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-rose-600 hover:shadow-md">
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}