import React, { useEffect, useState } from "react";
import axios from "axios";
import { AlertCircle, CheckCircle, Clock, FileText, Info } from "lucide-react";

export default function Absences({ enfantId }) {
  const [absences, setAbsences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    // Si enfantId est présent, on interroge l'API Parent, sinon l'API Étudiant
    const url = enfantId 
      ? `http://localhost:5070/api/parent/enfant/${enfantId}/absences` 
      : "http://localhost:5070/api/etudiant/absences";

    axios.get(url, { withCredentials: true })
      .then(res => {
        setAbsences(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur lors du chargement des absences:", err);
        setLoading(false);
      });
  }, [enfantId]);

  // Calcul rapide des statistiques
  const nonJustifiees = absences.filter(a => !a.justifie).length;

  if (loading) return <div className="p-10 text-center animate-pulse text-gray-400 font-medium">Analyse des présences...</div>;

  return (
    <div className="space-y-6">
      {/* RÉSUMÉ DES ABSENCES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Absences</p>
            <p className="text-3xl font-black text-gray-900">{absences.length}</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className={`bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between ${nonJustifiees > 0 ? 'ring-2 ring-red-500/10' : ''}`}>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Non Justifiées</p>
            <p className={`text-3xl font-black ${nonJustifiees > 0 ? 'text-red-600' : 'text-green-600'}`}>
              {nonJustifiees}
            </p>
          </div>
          <div className={`p-3 rounded-xl ${nonJustifiees > 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* TABLEAU DÉTAILLÉ */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
          <h3 className="font-bold text-gray-700 uppercase text-xs tracking-wider">Historique détaillé</h3>
          <span className="text-[10px] text-gray-400 font-medium italic">Dernière mise à jour : Aujourd'hui</span>
        </div>

        {absences.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
            </div>
            <p className="text-gray-500 font-bold">Assiduité parfaite !</p>
            <p className="text-gray-400 text-sm italic">Aucune absence enregistrée pour cet étudiant.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold text-gray-400 uppercase border-b border-gray-50">
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Matière</th>
                  <th className="px-6 py-4 text-center">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {absences.map((a) => (
                  <tr key={a.idAbsence} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-gray-300" />
                        {new Date(a.dateAbsence || a.date).toLocaleDateString('fr-FR', {
                          day: '2-digit', month: 'short'
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-gray-800">{a.matiere?.nomMatiere || "Matière"}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {a.justifie ? (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-black uppercase">
                          Justifiée
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-[10px] font-black uppercase animate-pulse">
                          Non Justifiée
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* FOOTER INFO */}
      <div className="flex items-start gap-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
        <Info className="w-5 h-5 text-blue-500 shrink-0" />
        <p className="text-xs text-blue-700 leading-relaxed">
            Pour justifier une absence, veuillez faire parvenir le certificat médical ou le justificatif écrit au surveillant général dans un délai de 48h.
        </p>
      </div>
    </div>
  );
}