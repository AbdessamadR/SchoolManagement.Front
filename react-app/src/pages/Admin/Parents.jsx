import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import Select from "react-select";
import { 
  Users, Plus, Edit2, Trash2, Mail, Phone, 
  MapPin, Search, Loader2, X, Baby, CheckCircle2 
} from "lucide-react";

const Parents = () => {
  const [parents, setParents] = useState([]);
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingParent, setEditingParent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const [parentForm, setParentForm] = useState({
    nom: "", prenom: "", email: "", telephone: "",
    adresse: "", motDePasse: "", etudiantsIds: []
  });

  const API_BASE = "http://localhost:5070/api/admin";

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const [resParents, resEtudiants] = await Promise.all([
        axios.get(`${API_BASE}/parents`),
        axios.get(`${API_BASE}/etudiants`)
      ]);
      setParents(resParents.data);
      setEtudiants(resEtudiants.data);
    } catch (error) {
      showAlert("error", "Erreur de chargement des données");
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 4000);
  };

  const filteredParents = useMemo(() => {
    return parents.filter(p => 
      `${p.nom} ${p.prenom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [parents, searchTerm]);

  const handleSaveParent = async (e) => {
    e.preventDefault();
    try {
      if (editingParent) {
        await axios.put(`${API_BASE}/parents/${editingParent.idParent}`, parentForm);
        showAlert("success", "Parent mis à jour");
      } else {
        await axios.post(`${API_BASE}/parents`, parentForm);
        showAlert("success", "Parent créé avec succès");
      }
      closeModal();
      fetchInitialData();
    } catch (error) {
      showAlert("error", "Une erreur est survenue");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce parent ?")) return;
    try {
      await axios.delete(`${API_BASE}/parents/${id}`);
      showAlert("success", "Parent supprimé");
      fetchInitialData();
    } catch (error) {
      showAlert("error", "Action impossible");
    }
  };

  const handleEdit = (parent) => {
    setEditingParent(parent);
    setParentForm({
      nom: parent.nom,
      prenom: parent.prenom || "",
      email: parent.email,
      telephone: parent.telephone,
      adresse: parent.adresse,
      motDePasse: "",
      etudiantsIds: parent.enfants ? parent.enfants.map(e => e.idEtudiant) : []
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingParent(null);
    setParentForm({ nom: "", prenom: "", email: "", telephone: "", adresse: "", motDePasse: "", etudiantsIds: [] });
  };

  // Styles personnalisés pour React-Select pour coller à Tailwind
  const selectStyles = {
    control: (base) => ({
      ...base,
      borderRadius: '0.75rem',
      padding: '2px',
      borderColor: '#E2E8F0',
      backgroundColor: '#F8FAFC',
      '&:hover': { borderColor: '#3B82F6' }
    })
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-lg shadow-emerald-100">
                <Users size={28} />
              </div>
              Gestion des Parents
            </h1>
            <p className="text-slate-500 mt-1 ml-1">Administration des tuteurs et liens familiaux</p>
          </div>
          
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95"
          >
            <Plus size={20} />
            Inscrire un Parent
          </button>
        </div>

        {/* Alerte */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 animate-in slide-in-from-top-4 ${
            message.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-800"
          }`}>
            <CheckCircle2 size={20} />
            <span className="font-medium">{message.text}</span>
          </div>
        )}

        {/* Barre de recherche */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Chercher un parent (nom, email...)" 
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table des parents */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr className="text-slate-400 text-xs uppercase tracking-[0.1em] font-black">
                  <th className="px-6 py-4 font-bold">Parent</th>
                  <th className="px-6 py-4 font-bold">Contact & Adresse</th>
                  <th className="px-6 py-4 font-bold">Enfants rattachés</th>
                  <th className="px-6 py-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="py-20 text-center">
                      <Loader2 className="animate-spin mx-auto text-emerald-600 mb-4" size={40} />
                      <p className="text-slate-400 font-medium tracking-wide">Chargement de la base...</p>
                    </td>
                  </tr>
                ) : filteredParents.map((p) => (
                  <tr key={p.idParent} className="group hover:bg-emerald-50/30 transition-colors">
                    <td className="px-6 py-5">
                      <div className="font-bold text-slate-800 text-base">{p.nom} {p.prenom}</div>
                      <div className="text-xs text-emerald-600 font-bold mt-0.5">ID: #PR-{p.idParent}</div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Mail size={14} className="text-slate-400" /> {p.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Phone size={14} className="text-slate-400" /> {p.telephone}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 italic">
                          <MapPin size={14} /> {p.adresse}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap gap-2">
                        {p.enfants?.length > 0 ? p.enfants.map(e => (
                          <span key={e.idEtudiant} className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 shadow-sm">
                            <Baby size={12} className="text-emerald-500" />
                            {e.nom} {e.prenom}
                          </span>
                        )) : <span className="text-slate-300 text-xs italic">Aucun élève</span>}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleEdit(p)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(p.idParent)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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

        {/* Modal Ajout / Modification */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={closeModal}></div>
            
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="bg-emerald-600 p-6 text-white flex justify-between items-center">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  {editingParent ? <Edit2 size={20}/> : <Plus size={20}/>}
                  {editingParent ? "Édition du Tuteur" : "Nouveau Tuteur"}
                </h3>
                <button onClick={closeModal} className="hover:rotate-90 transition-transform"><X size={24}/></button>
              </div>

              <form onSubmit={handleSaveParent} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Nom</label>
                    <input className="w-full bg-slate-50 border-slate-200 border p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" value={parentForm.nom} onChange={(e) => setParentForm({ ...parentForm, nom: e.target.value })} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Prénom</label>
                    <input className="w-full bg-slate-50 border-slate-200 border p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" value={parentForm.prenom} onChange={(e) => setParentForm({ ...parentForm, prenom: e.target.value })} required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Email</label>
                    <input type="email" className="w-full bg-slate-50 border-slate-200 border p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" value={parentForm.email} onChange={(e) => setParentForm({ ...parentForm, email: e.target.value })} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Téléphone</label>
                    <input className="w-full bg-slate-50 border-slate-200 border p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" value={parentForm.telephone} onChange={(e) => setParentForm({ ...parentForm, telephone: e.target.value })} required />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Adresse complète</label>
                  <input className="w-full bg-slate-50 border-slate-200 border p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" value={parentForm.adresse} onChange={(e) => setParentForm({ ...parentForm, adresse: e.target.value })} required />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Mot de passe {!editingParent && "*"}</label>
                  <input type="password" placeholder={editingParent ? "Laisser vide pour garder l'ancien" : "••••••••"} className="w-full bg-slate-50 border-slate-200 border p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" value={parentForm.motDePasse} onChange={(e) => setParentForm({ ...parentForm, motDePasse: e.target.value })} required={!editingParent} />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Enfants scolarisés</label>
                  <Select
                    isMulti
                    styles={selectStyles}
                    options={etudiants.map(et => ({ value: et.idEtudiant, label: `${et.nom} ${et.prenom}` }))}
                    value={etudiants
                      .filter(et => parentForm.etudiantsIds.includes(et.idEtudiant))
                      .map(et => ({ value: et.idEtudiant, label: `${et.nom} ${et.prenom}` }))}
                    onChange={(selected) => setParentForm({ ...parentForm, etudiantsIds: selected ? selected.map(s => s.value) : [] })}
                    placeholder="Rechercher un élève..."
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={closeModal} className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors">Annuler</button>
                  <button type="submit" className="flex-[2] bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all">
                    {editingParent ? "Mettre à jour" : "Enregistrer le Tuteur"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Parents;