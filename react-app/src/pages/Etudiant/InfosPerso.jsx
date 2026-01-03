import React, { useEffect, useState } from "react";
import { getCurrentEtudiant } from "./getCurrentEtudiant";
import { User, GraduationCap, Users, ShieldCheck, Mail, Calendar, AlertCircle } from "lucide-react";

export default function InfosPerso() {
  const [etudiant, setEtudiant] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCurrentEtudiant()
      .then((data) => setEtudiant(data))
      .catch((err) => {
        console.error(err);
        setError("Erreur de chargement");
      });
  }, []);

  // Fonction pour formater la date de naissance
  const formatDate = (dateString) => {
    if (!dateString) return "Non renseignée";
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (error) return <div className="p-10 text-red-500 text-center">{error}</div>;
  if (!etudiant) return <div className="p-10 text-center">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25"></div>
        
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="h-32 bg-gradient-to-br from-blue-500 to-indigo-700 p-6 flex items-end">
            <div className="flex items-center space-x-4 translate-y-10">
              <div className="h-20 w-20 rounded-2xl bg-white p-1 shadow-xl transform transition-transform duration-300">
                <div className="h-full w-full rounded-xl bg-gray-50 flex items-center justify-center text-indigo-600 text-3xl font-black uppercase">
                  {etudiant.prenom?.[0]}{etudiant.nom?.[0]}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-14 pb-8 px-8">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-gray-900 capitalize">
                  {etudiant.prenom} {etudiant.nom}
                </h1>
                <div className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase flex items-center">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  Étudiant
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-1">Matricule: #ETU-{etudiant.idEtudiant}</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {/* EMAIL */}
              <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-blue-100 transition-all">
                <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="ml-4">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Email Professionnel</p>
                  <p className="text-gray-900 font-medium truncate w-48">{etudiant.email}</p>
                </div>
              </div>

              {/* DATE DE NAISSANCE */}
              <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-blue-100 transition-all">
                <div className="p-2 bg-white rounded-lg shadow-sm text-orange-500">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="ml-4">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Date de naissance</p>
                  <p className="text-gray-900 font-medium">{formatDate(etudiant.dateNaissance)}</p>
                </div>
              </div>

              {/* CLASSE */}
              <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-blue-100 transition-all">
                <div className="p-2 bg-white rounded-lg shadow-sm text-green-600">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="ml-4">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Classe</p>
                  <p className="text-gray-900 font-medium">{etudiant.classe?.nomClasse || "Niveau " + etudiant.classeId}</p>
                </div>
              </div>

              {/* PARENT */}
              <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-blue-100 transition-all">
                <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600">
                  <Users className="w-5 h-5" />
                </div>
                <div className="ml-4">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Référent Parent</p>
                  <p className="text-gray-900 font-medium">
                    {etudiant.parent ? `${etudiant.parent.nom} ${etudiant.parent.prenom}` : "Non rattaché"}
                  </p>
                </div>
              </div>
            </div>

            <button className="w-full mt-8 bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-all shadow-lg active:scale-[0.98]">
              Modifier mes informations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}