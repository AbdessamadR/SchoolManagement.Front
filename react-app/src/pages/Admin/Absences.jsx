import { useEffect, useState } from "react";
import axios from "axios";
import { 
  Calendar, User, CheckCircle, XCircle, Search, Plus, 
  Trash2, Edit3, Filter, AlertCircle, Clock, GraduationCap, X
} from "lucide-react";

export default function Absences() {
  const [absences, setAbsences] = useState([]);
  const [etudiants, setEtudiants] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [form, setForm] = useState({ dateAbsence: "", heureAbsence: "", justifiee: false, etudiantId: "", matiereId: "" });
  const [message, setMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterJustifiee, setFilterJustifiee] = useState("all");

  const API = "http://localhost:5070/api/Absences";
  const API_ETU = "http://localhost:5070/api/admin/etudiants";
  const API_MATIERE = "http://localhost:5070/api/admin/matieres";

  useEffect(() => {
    fetchAbsences();
    fetchEtudiants();
    fetchMatieres();
  }, []);

  const fetchAbsences = async () => {
    try {
      const res = await axios.get(API);
      setAbsences(res.data);
    } catch (err) {
      showToast("Erreur de chargement des données", "error");
    }
  };

  const fetchEtudiants = async () => {
    try {
      const res = await axios.get(API_ETU);
      setEtudiants(res.data);
    } catch (err) {
      showToast("Erreur de chargement des étudiants", "error");
    }
  };

  const fetchMatieres = async () => {
    try {
      const res = await axios.get(API_MATIERE);
      setMatieres(res.data);
    } catch (err) {
      showToast("Erreur de chargement des matières", "error");
    }
  };

  const showToast = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!form.dateAbsence || !form.heureAbsence || !form.etudiantId || !form.matiereId) {
        showToast("Veuillez remplir tous les champs", "error");
        return;
      }

      const dateTime = new Date(`${form.dateAbsence}T${form.heureAbsence}`);
      const payload = { 
        ...form, 
        etudiantId: parseInt(form.etudiantId), 
        matiereId: parseInt(form.matiereId),
        dateAbsence: dateTime 
      };

      if (editingId) {
        await axios.put(`${API}/${editingId}`, { idAbsence: editingId, ...payload });
        showToast("Absence mise à jour avec succès");
      } else {
        await axios.post(API, payload);
        showToast("Absence enregistrée avec succès");
      }

      setForm({ dateAbsence: "", heureAbsence: "", justifiee: false, etudiantId: "", matiereId: "" });
      setEditingId(null);
      fetchAbsences();
    } catch (err) {
      showToast("Une erreur est survenue lors de l'enregistrement", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Voulez-vous vraiment supprimer cette absence ?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      showToast("Absence supprimée");
      fetchAbsences();
    } catch (err) {
      showToast("Erreur lors de la suppression", "error");
    }
  };

  const handleEdit = (a) => {
    const [date, time] = a.dateAbsence.split("T");
    setEditingId(a.idAbsence);
    setForm({
      dateAbsence: date,
      heureAbsence: time.slice(0, 5),
      justifiee: a.justifiee,
      etudiantId: a.etudiantId.toString(),
      matiereId: a.matiereId?.toString() || ""
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredAbsences = absences.filter((a) => {
    const etu = etudiants.find((et) => et.idEtudiant === a.etudiantId);
    const fullName = etu ? `${etu.nom} ${etu.prenom}`.toLowerCase() : "";
    const matchesSearch = fullName.includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterJustifiee === "all" ||
      (filterJustifiee === "yes" && a.justifiee) ||
      (filterJustifiee === "no" && !a.justifiee);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-10 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 flex items-center gap-3">
              <Calendar className="text-indigo-600 w-8 h-8" />
              Gestion des Absences
            </h1>
            <p className="text-slate-500 mt-1 font-medium">Suivi en temps réel des présences étudiantes</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-6">
             <div className="text-center">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total</p>
                <p className="text-xl font-black text-indigo-600">{absences.length}</p>
             </div>
             <div className="w-px h-8 bg-slate-200" />
             <div className="text-center">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Non Justifiées</p>
                <p className="text-xl font-black text-rose-500">{absences.filter(a => !a.justifiee).length}</p>
             </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column: Form */}
          <section className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 sticky top-8">
              <h2 className="text-xl font-bold flex items-center gap-3 mb-6">
                <span className={`p-2 rounded-lg ${editingId ? 'bg-amber-100 text-amber-600' : 'bg-indigo-100 text-indigo-600'}`}>
                  {editingId ? <Edit3 size={20} /> : <Plus size={20} />}
                </span>
                {editingId ? "Modifier l'entrée" : "Déclarer une absence"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Étudiant */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Étudiant</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 text-slate-400" size={18} />
                    <select
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                      value={form.etudiantId}
                      onChange={(e) => setForm({ ...form, etudiantId: e.target.value })}
                      required
                    >
                      <option value="">Choisir un étudiant...</option>
                      {etudiants.map((et) => (
                        <option key={et.idEtudiant} value={et.idEtudiant}>{et.nom} {et.prenom}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Matière */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Matière</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 text-slate-400" size={18} />
                    <select
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                      value={form.matiereId}
                      onChange={(e) => setForm({ ...form, matiereId: e.target.value })}
                      required
                    >
                      <option value="">Choisir une matière...</option>
                      {matieres.map((m) => (
                        <option key={m.idMatiere} value={m.idMatiere}>{m.nomMatiere}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Heure */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={form.dateAbsence}
                      onChange={(e) => setForm({ ...form, dateAbsence: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Heure</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 text-slate-400" size={18} />
                      <input
                        type="time"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                        value={form.heureAbsence}
                        onChange={(e) => setForm({ ...form, heureAbsence: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Justifiée */}
                <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer group hover:bg-slate-100 transition-colors">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all"
                    checked={form.justifiee}
                    onChange={(e) => setForm({ ...form, justifiee: e.target.checked })}
                  />
                  <span className="text-sm font-bold text-slate-700">Absence justifiée</span>
                </label>

                {/* Submit */}
                <button className={`w-full py-4 rounded-xl font-black text-white transition-all transform hover:-translate-y-1 shadow-lg active:scale-[0.98] ${editingId ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-200' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'}`}>
                  {editingId ? "Valider les modifications" : "Confirmer l'absence"}
                </button>

                {editingId && (
                  <button 
                    type="button" 
                    onClick={() => { setEditingId(null); setForm({ dateAbsence: "", heureAbsence: "", justifiee: false, etudiantId: "", matiereId: "" }); }} 
                    className="w-full text-sm text-slate-400 font-bold hover:text-slate-600 transition-colors"
                  >
                    Annuler l'édition
                  </button>
                )}
              </form>
            </div>
          </section>

          {/* Right Column: List */}
          <section className="lg:col-span-2 space-y-6">
            
            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Rechercher par nom d'étudiant..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
              <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
                {["all", "yes", "no"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterJustifiee(f)}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filterJustifiee === f ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {f === "all" ? "Tous" : f === "yes" ? "Justifiées" : "Injustifiées"}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of Absences */}
            <div className="grid md:grid-cols-2 gap-4">
              {filteredAbsences.length > 0 ? (
                filteredAbsences.map((a) => {
                  const etu = etudiants.find((et) => et.idEtudiant === a.etudiantId);
                  const matiere = matieres.find((m) => m.idMatiere === a.matiereId);
                  return (
                    <div key={a.idAbsence} className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
                          <User className="text-slate-400 group-hover:text-indigo-600" size={24} />
                        </div>
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${a.justifiee ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                          {a.justifiee ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                          {a.justifiee ? "Justifiée" : "Injustifiée"}
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-black text-slate-800 truncate">
                        {etu ? `${etu.nom} ${etu.prenom}` : "Étudiant Inconnu"}
                      </h3>

                      <p className="text-sm text-slate-500">Matière: {matiere?.nom || "Inconnue"}</p>
                      
                      <div className="mt-2 space-y-1">
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                          <Calendar size={14} className="text-slate-400" />
                          {new Date(a.dateAbsence).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' })}
                        </p>
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                          <Clock size={14} className="text-slate-400" />
                          {new Date(a.dateAbsence).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>

                      <div className="flex gap-2 mt-6 pt-4 border-t border-slate-50">
                        <button 
                          onClick={() => handleEdit(a)}
                          className="flex-grow flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 text-slate-600 font-bold text-sm hover:bg-amber-50 hover:text-amber-600 transition-colors"
                        >
                          <Edit3 size={16} /> Modifier
                        </button>
                        <button 
                          onClick={() => handleDelete(a.idAbsence)}
                          className="px-4 py-2.5 rounded-xl bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
                  <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-slate-300" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Aucune absence trouvée</h3>
                  <p className="text-slate-500">Essayez de modifier vos filtres ou lancez une nouvelle recherche.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Toast Notification */}
      {message && (
        <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 px-8 py-4 rounded-2xl shadow-2xl text-white font-bold flex items-center gap-3 animate-bounce-in ${message.type === 'error' ? 'bg-rose-500' : 'bg-indigo-600'}`}>
          {message.type === 'error' ? <XCircle size={20} /> : <CheckCircle size={20} />}
          {message.text}
          <button onClick={() => setMessage(null)} className="ml-4 opacity-70 hover:opacity-100">
             <X size={18} />
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes bounce-in {
          0% { transform: translate(-50%, 100px); opacity: 0; }
          70% { transform: translate(-50%, -10px); opacity: 1; }
          100% { transform: translate(-50%, 0); opacity: 1; }
        }
        .animate-bounce-in { animation: bounce-in 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
}
