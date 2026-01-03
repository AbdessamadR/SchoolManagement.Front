import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { 
  BookOpen, Plus, Trash2, Hash, Search, Loader2, 
  AlertCircle, CheckCircle2, Edit3, X, RotateCcw
} from "lucide-react";

export default function Matieres() {
  const [matieres, setMatieres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    nomMatiere: "",
    coefficient: 1
  });

  const API_BASE = "http://localhost:5070/api/admin/matieres";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_BASE, { withCredentials: true });
      setMatieres(res.data);
    } catch (err) {
      showAlert("error", "Erreur de chargement des matières");
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 4000);
  };

  const resetForm = () => {
    setForm({ nomMatiere: "", coefficient: 1 });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredMatieres = useMemo(() => {
    return matieres.filter(m => 
      m.nomMatiere.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [matieres, searchTerm]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_BASE}/${editingId}`, { idMatiere: editingId, ...form }, { withCredentials: true });
        showAlert("success", "Matière mise à jour ✅");
      } else {
        await axios.post(API_BASE, form, { withCredentials: true });
        showAlert("success", "Matière ajoutée ✅");
      }
      resetForm();
      fetchData();
    } catch (err) {
      showAlert("error", editingId ? "Erreur lors de la modification ❌" : "Erreur lors de l'ajout ❌");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette matière ?")) return;
    try {
      await axios.delete(`${API_BASE}/${id}`, { withCredentials: true });
      fetchData();
      showAlert("success", "Matière supprimée 🗑️");
    } catch (err) {
      showAlert("error", "Suppression impossible (dépendances existantes) ❌");
    }
  };

  const handleEdit = (matiere) => {
    setEditingId(matiere.idMatiere);
    setForm({
      nomMatiere: matiere.nomMatiere,
      coefficient: matiere.coefficient
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <div className="bg-violet-600 p-2 rounded-xl text-white shadow-lg shadow-violet-100">
                <BookOpen size={28} />
              </div>
              Gestion des Matières
            </h1>
            <p className="text-slate-500 mt-1 font-medium">Configurez les enseignements et leurs coefficients</p>
          </div>
          <button 
            onClick={() => { if(showForm) resetForm(); else setShowForm(true); }}
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95 ${
              showForm ? "bg-slate-200 text-slate-600" : "bg-violet-600 text-white hover:bg-violet-700"
            }`}
          >
            {showForm ? <X size={20} /> : <><Plus size={20} /> Nouvelle Matière</>}
          </button>
        </div>

        {/* Alert */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
            message.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-rose-50 border-rose-200 text-rose-800"
          }`}>
            {message.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            <span className="font-semibold">{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Formulaire */}
          {showForm && (
            <div className="lg:col-span-4 animate-in slide-in-from-left-4">
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 sticky top-8">
                <h3 className="text-lg font-bold mb-6 text-slate-800 flex items-center gap-2">
                  {editingId ? <Edit3 size={18} className="text-amber-500" /> : <Plus size={18} className="text-violet-600" />}
                  {editingId ? "Modifier la matière" : "Nouvelle discipline"}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Libellé du cours</label>
                    <input 
                      className="w-full bg-slate-50 border-slate-200 border p-3.5 rounded-xl focus:ring-2 focus:ring-violet-500 focus:bg-white outline-none transition-all"
                      placeholder="Ex: Mathématiques"
                      value={form.nomMatiere}
                      onChange={(e) => setForm({ ...form, nomMatiere: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Coefficient</label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input 
                        type="number"
                        min="1"
                        className="w-full bg-slate-50 border-slate-200 border pl-10 pr-4 py-3.5 rounded-xl focus:ring-2 focus:ring-violet-500 focus:bg-white outline-none transition-all"
                        value={form.coefficient}
                        onChange={(e) => setForm({ ...form, coefficient: parseInt(e.target.value) })}
                        required
                      />
                    </div>
                  </div>

                  <button className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg active:scale-[0.98] text-white ${
                    editingId ? "bg-amber-500 hover:bg-amber-600 shadow-amber-100" : "bg-violet-600 hover:bg-violet-700 shadow-violet-100"
                  }`}>
                    {editingId ? "Valider les modifications" : "Enregistrer la matière"}
                  </button>

                  {editingId && (
                    <button type="button" onClick={resetForm} className="w-full flex items-center justify-center gap-2 text-slate-400 text-sm font-bold hover:text-slate-600 transition-colors">
                      <RotateCcw size={14} /> Annuler
                    </button>
                  )}
                </form>
              </div>
            </div>
          )}

          {/* Liste */}
          <div className={`${showForm ? 'lg:col-span-8' : 'lg:col-span-12'} transition-all duration-300`}>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Chercher une matière..." 
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 outline-none transition-all text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="hidden sm:block text-[10px] font-black text-slate-400 uppercase bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
                  Total : {filteredMatieres.length}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 text-[10px] uppercase tracking-widest font-black border-b border-slate-100">
                      <th className="px-6 py-5">Nom de la Matière</th>
                      <th className="px-6 py-5">Coefficient</th>
                      <th className="px-6 py-5 text-right">Gestion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td colSpan="3" className="py-24 text-center">
                          <Loader2 className="animate-spin mx-auto text-violet-600 mb-3" size={40} />
                          <p className="text-slate-400 font-bold tracking-tight">Chargement de la base...</p>
                        </td>
                      </tr>
                    ) : filteredMatieres.length > 0 ? (
                      filteredMatieres.map((m) => (
                        <tr key={m.idMatiere} className="group hover:bg-violet-50/40 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-700">{m.nomMatiere}</td>
                          <td className="px-6 py-4">
                            <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg text-xs font-black font-mono">
                              x{m.coefficient}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-1">
                              <button 
                                onClick={() => handleEdit(m)}
                                className="p-2.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                                title="Modifier"
                              >
                                <Edit3 size={18} />
                              </button>
                              <button 
                                onClick={() => handleDelete(m.idMatiere)}
                                className="p-2.5 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                title="Supprimer"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="py-20 text-center text-slate-400 font-medium">
                          Aucune matière ne correspond à votre recherche.
                        </td>
                      </tr>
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