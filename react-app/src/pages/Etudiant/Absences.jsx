import React, { useEffect, useState } from "react";
import axios from "axios";
import { AlertCircle, CheckCircle, Clock, FileText } from "lucide-react";

export default function Absences() {
  const [absences, setAbsences] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5070/api/etudiant/absences", { withCredentials: true })
      .then(res => setAbsences(res.data))
      .catch(err => console.error(err));
  }, []);

  // Calcul du résumé
  const totalNonJustifiees = absences.filter(a => !a.justifie).length;

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        
        {/* En-tête avec statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-blue-500">
            <div className="text-gray-500 text-sm font-medium uppercase">Total Absences</div>
            <div className="text-3xl font-bold text-gray-900">{absences.length}</div>
          </div>
          <div className={`bg-white p-6 rounded-2xl shadow-sm border-l-4 ${totalNonJustifiees > 0 ? 'border-red-500' : 'border-green-500'}`}>
            <div className="text-gray-500 text-sm font-medium uppercase">Non Justifiées</div>
            <div className="text-3xl font-bold text-gray-900">{totalNonJustifiees}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          <div className="p-6 border-b border-gray-50 flex items-center gap-2">
            <FileText className="text-gray-400 w-5 h-5" />
            <h2 className="text-xl font-bold text-gray-800">Historique des absences</h2>
          </div>

          {absences.length === 0 ? (
            <div className="p-10 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3 opacity-20" />
              <p className="text-gray-500 font-medium">Félicitations, aucune absence enregistrée !</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                    <th className="px-6 py-4">Date & Heure</th>
                    <th className="px-6 py-4">Matière</th>
                    <th className="px-6 py-4">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {absences.map((a) => (
                    <tr key={a.idAbsence} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700">
                            {new Date(a.dateAbsence || a.date).toLocaleDateString('fr-FR', { 
                              day: '2-digit', month: 'short', year: 'numeric' 
                            })}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-gray-900">
                          {a.matiere?.nomMatiere || "Matière"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {a.justifie ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">
                            Justifiée
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700 italic">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            À justifier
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
      </div>
    </div>
  );
}