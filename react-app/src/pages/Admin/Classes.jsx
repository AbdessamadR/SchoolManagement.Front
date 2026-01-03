import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { 
  GraduationCap, Plus, Trash2, Calendar, 
  Layers, Search, Loader2, Edit3, 
  CheckCircle2, X, RotateCcw
} from "lucide-react";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null); // ID de la classe en cours de modification

  const [form, setForm] = useState({
    nomClasse: "",
    niveau: "",
    anneeScolaire: new Date().getFullYear() + "-" + (new Date().getFullYear() + 1),
    couleur: "#4F46E5"
  });

  const API_BASE = "http://localhost:5070/api/admin/classes";

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_BASE, { withCredentials: true });
      setClasses(res.data);
    } catch (err) {
      showAlert("error", "Erreur de synchronisation");
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 4000);
  };

  const resetForm = () => {
    setForm({ 
      nomClasse: "", 
      niveau: "", 
      anneeScolaire: new Date().getFullYear() + "-" + (new Date().getFullYear() + 1), 
      couleur: "#4F46E5" 
    });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredClasses = useMemo(() => {
    return classes.filter(c => 
      c.nomClasse.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.niveau.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [classes, searchTerm]);

  // Préparer la modification
  const handleEdit = (classe) => {
    setEditingId(classe.idClasse);
    setForm({
      nomClasse: classe.nomClasse,
      niveau: classe.niveau,
      anneeScolaire: classe.anneeScolaire,
      couleur: classe.couleur || "#4F46E5"
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Mode Modification
        await axios.put(`${API_BASE}/${editingId}`, { idClasse: editingId, ...form }, { withCredentials: true });
        showAlert("success", "Classe mise à jour !");
      } else {
        // Mode Création
        await axios.post(API_BASE, form, { withCredentials: true });
        showAlert("success", "Nouvelle classe enregistrée !");
      }
      resetForm();
      fetchClasses();
    } catch (err) {
      showAlert("error", editingId ? "Erreur de modification" : "Erreur de création");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette classe ? Cela désinscrira tous les élèves rattachés.")) return;
    try {
      await axios.delete(`${API_BASE}/${id}`, { withCredentials: true });
      fetchClasses();
      showAlert("success", "Classe archivée avec succès");
    } catch (err) {
      showAlert("error", "Action impossible (élèves ou cours liés)");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-100">
                <GraduationCap size={28} />
              </div>
              Gestion des Classes
            </h1>
            <p className="text-slate-500 mt-1">Structurez les groupes scolaires et les niveaux</p>
          </div>

          <button 
            onClick={() => { if(showForm) resetForm(); else setShowForm(true); }}
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95 ${
              showForm ? 'bg-slate-200 text-slate-600' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {showForm ? <X size={20} /> : <><Plus size={20} /> Nouvelle Classe</>}
          </button>
        </div>

        {/* Alerte */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 animate-in fade-in duration-300 ${
            message.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-800"
          }`}>
            <CheckCircle2 size={20} />
            <span className="font-semibold">{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Formulaire latéral */}
          {showForm && (
            <div className="lg:col-span-4 animate-in slide-in-from-left-4">
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 sticky top-8">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
                  {editingId ? <Edit3 size={18} className="text-amber-500" /> : <Layers size={18} className="text-indigo-600" />}
                  {editingId ? "Modifier la classe" : "Détails de la classe"}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 ml-1">Nom de la classe</label>
                    <input className="input-field" placeholder="Ex: Terminale A" value={form.nomClasse} onChange={e => setForm({...form, nomClasse: e.target.value})} required />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 ml-1">Cursus / Niveau</label>
                    <input className="input-field" placeholder="Ex: Lycée" value={form.niveau} onChange={e => setForm({...form, niveau: e.target.value})} required />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 ml-1">Année Scolaire</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input className="input-field pl-10" value={form.anneeScolaire} onChange={e => setForm({...form, anneeScolaire: e.target.value})} required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 ml-1 text-indigo-600">Couleur d'identification</label>
                    <input type="color" className="w-full h-10 rounded-lg cursor-pointer bg-slate-50 border-none" value={form.couleur} onChange={e => setForm({...form, couleur: e.target.value})} />
                  </div>
                  
                  <button className={`w-full text-white py-3.5 rounded-xl font-bold transition-all shadow-lg active:scale-95 ${
                    editingId ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-100' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100'
                  }`}>
                    {editingId ? "Mettre à jour" : "Enregistrer la classe"}
                  </button>

                  {editingId && (
                    <button type="button" onClick={resetForm} className="w-full flex items-center justify-center gap-2 text-slate-400 text-sm font-bold py-2 hover:text-slate-600 transition-colors">
                      <RotateCcw size={14} /> Annuler la modification
                    </button>
                  )}
                </form>
              </div>
            </div>
          )}

          {/* Liste des classes */}
          <div className={`${showForm ? 'lg:col-span-8' : 'lg:col-span-12'} transition-all`}>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div className="relative w-full max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" placeholder="Rechercher une classe..." 
                    className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="text-xs font-bold text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                  Total: {filteredClasses.length}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 text-[10px] uppercase tracking-widest font-black border-b border-slate-100">
                      <th className="px-6 py-4">Classe</th>
                      <th className="px-6 py-4">Niveau</th>
                      <th className="px-6 py-4">Année</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {loading ? (
                      <tr>
                        <td colSpan="4" className="py-20 text-center text-slate-400">
                          <Loader2 className="animate-spin mx-auto mb-2 text-indigo-500" size={32} />
                          Chargement des classes...
                        </td>
                      </tr>
                    ) : filteredClasses.map((c) => (
                      <tr key={c.idClasse} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-10 rounded-full shadow-sm" style={{ backgroundColor: c.couleur || '#E2E8F0' }}></div>
                            <div>
                              <div className="font-bold text-slate-800">{c.nomClasse}</div>
                              <div className="text-[10px] text-indigo-500 font-black tracking-tighter">ID-{c.idClasse}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-tight">
                            {c.niveau}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500 font-medium font-mono">
                          {c.anneeScolaire}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-1">
                            <button 
                              onClick={() => handleEdit(c)}
                              className="p-2 text-slate-300 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all"
                              title="Modifier"
                            >
                              <Edit3 size={18} />
                            </button>
                            <button 
                              onClick={() => handleDelete(c.idClasse)}
                              className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                              title="Supprimer"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .input-field {
          width: 100%;
          background-color: #F8FAFC;
          border: 1px solid #E2E8F0;
          padding: 0.75rem;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          outline: none;
          transition: all 0.2s;
        }
        .input-field:focus {
          border-color: #4F46E5;
          background-color: white;
          box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
        }
      `}</style>
    </div>
  );
}