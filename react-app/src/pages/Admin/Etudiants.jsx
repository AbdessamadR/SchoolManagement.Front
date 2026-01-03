import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { 
  Plus, Edit2, Trash2, GraduationCap, 
  Loader2, X, Search, Mail, Calendar, 
  Filter, CheckCircle2, AlertCircle 
} from "lucide-react";

export default function Etudiants() {
  // États des données
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // États de l'UI
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClassFilter, setSelectedClassFilter] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [showForm, setShowForm] = useState(false);
  
  // État du formulaire
  const [form, setForm] = useState({
    nom: "", prenom: "", email: "", password: "", 
    dateNaissance: "", classeId: "", parentId: ""
  });
  const [editingStudent, setEditingStudent] = useState(null);

  const API_BASE = "http://localhost:5070/api/admin/etudiants";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resStudents, resClasses] = await Promise.all([
        axios.get(API_BASE),
        axios.get("http://localhost:5070/api/admin/classes")
      ]);
      setStudents(resStudents.data);
      setClasses(resClasses.data);
    } catch (err) {
      showAlert("error", "Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 4000);
  };

  // Filtrage intelligent
  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const matchesSearch = (s.nom + " " + s.prenom).toLowerCase().includes(searchTerm.toLowerCase());
      const matchesClass = selectedClassFilter === "" || s.classeId?.toString() === selectedClassFilter;
      return matchesSearch && matchesClass;
    });
  }, [students, searchTerm, selectedClassFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      classeId: parseInt(form.classeId),
      parentId: form.parentId ? parseInt(form.parentId) : null,
      dateNaissance: new Date(form.dateNaissance).toISOString()
    };

    try {
      if (editingStudent?.idEtudiant) {
        await axios.put(`${API_BASE}/${editingStudent.idEtudiant}`, payload);
        showAlert("success", "Profil étudiant mis à jour !");
      } else {
        await axios.post(API_BASE, payload);
        showAlert("success", "Nouvel étudiant ajouté !");
      }
      resetForm();
      fetchData();
    } catch (err) {
      showAlert("error", "Une erreur est survenue lors de l'enregistrement");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet étudiant ?")) return;
    try {
      await axios.delete(`${API_BASE}/${id}`);
      showAlert("success", "Étudiant retiré de la base");
      fetchData();
    } catch (err) {
      showAlert("error", "Erreur lors de la suppression");
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setForm({
      nom: student.nom,
      prenom: student.prenom,
      email: student.email,
      password: "",
      dateNaissance: student.dateNaissance?.split("T")[0] || "",
      classeId: student.classeId || "",
      parentId: student.parentId || ""
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setForm({ nom: "", prenom: "", email: "", password: "", dateNaissance: "", classeId: "", parentId: "" });
    setEditingStudent(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-200">
                <GraduationCap size={28} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800">Portail Étudiants</h1>
            </div>
            <p className="text-slate-500 mt-1 ml-11 text-sm font-medium">Administration des effectifs scolaires</p>
          </div>
          
          <button 
            onClick={() => { editingStudent ? resetForm() : setShowForm(!showForm) }}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition-all duration-200 shadow-sm ${
              showForm ? 'bg-slate-200 text-slate-700 hover:bg-slate-300' : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
            }`}
          >
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? "Annuler" : "Ajouter un étudiant"}
          </button>
        </header>

        {/* Notifications */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
            message.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-800"
          }`}>
            {message.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            <span className="text-sm font-medium">{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Form Card */}
          {showForm && (
            <div className="lg:col-span-4 animate-in zoom-in-95 duration-200">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold mb-6 text-slate-800 flex items-center gap-2">
                  {editingStudent ? <Edit2 size={18} /> : <Plus size={18} />}
                  {editingStudent ? "Modifier la fiche" : "Nouveau Profil"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nom</label>
                      <input className="w-full bg-slate-50 border-slate-200 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={form.nom} onChange={(e) => setForm({...form, nom: e.target.value})} required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Prénom</label>
                      <input className="w-full bg-slate-50 border-slate-200 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={form.prenom} onChange={(e) => setForm({...form, prenom: e.target.value})} required />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                      <Mail size={14} /> Email
                    </label>
                    <input type="email" className="w-full bg-slate-50 border-slate-200 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required />
                  </div>

                  {!editingStudent && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mot de passe</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border-slate-200 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                      <Calendar size={14} /> Date de Naissance
                    </label>
                    <input type="date" className="w-full bg-slate-50 border-slate-200 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={form.dateNaissance} onChange={(e) => setForm({...form, dateNaissance: e.target.value})} required />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                      <Filter size={14} /> Classe Affectée
                    </label>
                    <select className="w-full bg-slate-50 border-slate-200 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer" value={form.classeId} onChange={(e) => setForm({...form, classeId: e.target.value})} required>
                      <option value="">Sélectionner une classe</option>
                      {classes.map((c) => (
                        <option key={c.idClasse} value={c.idClasse}>{c.nomClasse} - {c.niveau}</option>
                      ))}
                    </select>
                  </div>

                  <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 mt-4 active:scale-95">
                    {editingStudent ? "Sauvegarder les modifications" : "Valider l'inscription"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Table Card */}
          <div className={`${showForm ? 'lg:col-span-8' : 'lg:col-span-12'} transition-all duration-300`}>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              
              {/* Table Toolbar */}
              <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Rechercher un étudiant..." 
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select 
                  className="w-full sm:w-48 p-2 rounded-xl border border-slate-200 text-sm outline-none bg-white cursor-pointer"
                  value={selectedClassFilter}
                  onChange={(e) => setSelectedClassFilter(e.target.value)}
                >
                  <option value="">Toutes les classes</option>
                  {classes.map(c => <option key={c.idClasse} value={c.idClasse}>{c.nomClasse}</option>)}
                </select>
              </div>

              {/* Table Body */}
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 text-xs uppercase tracking-widest font-bold">
                      <th className="px-6 py-4">Nom & Prénom</th>
                      <th className="px-6 py-4 hidden md:table-cell">Contact</th>
                      <th className="px-6 py-4">Classe</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td colSpan="4" className="py-20 text-center">
                          <Loader2 className="animate-spin mx-auto text-blue-600 mb-4" size={40} />
                          <p className="text-slate-500 font-medium">Synchronisation des données...</p>
                        </td>
                      </tr>
                    ) : filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="py-20 text-center text-slate-400">
                          Aucun résultat ne correspond à votre recherche.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((s) => (
                        <tr key={s.idEtudiant} className="group hover:bg-blue-50/40 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-700">{s.nom} {s.prenom}</div>
                            <div className="text-[11px] text-slate-400 font-medium mt-1 uppercase tracking-tighter italic">Né(e) le {s.dateNaissance?.split("T")[0]}</div>
                          </td>
                          <td className="px-6 py-4 hidden md:table-cell">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-white transition-colors">
                                <Mail size={14} />
                              </div>
                              {s.email}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                              {s.classe?.nomClasse || "Sans classe"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => handleEdit(s)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors" title="Modifier">
                                <Edit2 size={18} />
                              </button>
                              <button onClick={() => handleDelete(s.idEtudiant)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer">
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
              
              {/* Table Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-400 font-bold uppercase tracking-widest text-center">
                Total : {filteredStudents.length} étudiant(s) affiché(s)
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}