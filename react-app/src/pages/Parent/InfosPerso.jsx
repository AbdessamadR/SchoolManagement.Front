import React, { useEffect, useState } from "react";
import axios from "axios";
import { User, GraduationCap, Users, ShieldCheck, Mail, Calendar, AlertCircle } from "lucide-react";

export default function InfosPerso({ enfantId }) {
  const [etudiant, setEtudiant] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si enfantId existe, on appelle l'API parent, sinon l'API étudiant classique
    const url = enfantId 
      ? `http://localhost:5070/api/parent/enfant/${enfantId}/infos` 
      : "http://localhost:5070/api/etudiant/me";

    axios.get(url, { withCredentials: true })
      .then((res) => setEtudiant(res.data))
      .catch((err) => {
        console.error(err);
        setError("Erreur de chargement du profil");
      });
  }, [enfantId]); // Recharge si on change d'enfant

  const formatDate = (dateString) => {
    if (!dateString) return "Non renseignée";
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (error) return <div className="p-10 text-red-500 text-center font-bold">{error}</div>;
  if (!etudiant) return <div className="p-10 text-center animate-pulse text-gray-400">Chargement du profil...</div>;

  return (
    <div className="py-6 px-4">
      <div className="max-w-md mx-auto relative group">
        {/* Effet de Halo */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25"></div>
        
        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header Dégradé */}
          <div className="h-28 bg-gradient-to-br from-blue-500 to-indigo-700 p-6 flex items-end">
            <div className="flex items-center space-x-4 translate-y-10">
              <div className="h-20 w-20 rounded-2xl bg-white p-1 shadow-xl">
                <div className="h-full w-full rounded-xl bg-gray-50 flex items-center justify-center text-indigo-600 text-3xl font-black uppercase">
                  {etudiant.prenom?.[0]}{etudiant.nom?.[0]}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-12 pb-8 px-8">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-gray-900 capitalize">
                  {etudiant.prenom} {etudiant.nom}
                </h1>
                <div className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase flex items-center">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  Profil {enfantId ? "Enfant" : "Étudiant"}
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-1 font-medium">Matricule: #ETU-{etudiant.idEtudiant || etudiant.id}</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {/* EMAIL */}
              <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-blue-100 transition-all">
                <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="ml-4">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Email</p>
                  <p className="text-gray-900 font-semibold truncate w-48">{etudiant.email}</p>
                </div>
              </div>

              {/* DATE NAISSANCE */}
              <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-orange-100 transition-all">
                <div className="p-2 bg-white rounded-lg shadow-sm text-orange-500">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="ml-4">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Date de naissance</p>
                  <p className="text-gray-900 font-semibold">{formatDate(etudiant.dateNaissance)}</p>
                </div>
              </div>

              {/* CLASSE */}
              <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-green-100 transition-all">
                <div className="p-2 bg-white rounded-lg shadow-sm text-green-600">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="ml-4">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Classe</p>
                  <p className="text-gray-900 font-semibold">
                    {etudiant.nomClasse || etudiant.classe?.nomClasse || "Non assignée"}
                  </p>
                </div>
              </div>

              {/* PARENT (Affiché seulement si vue Étudiant) */}
              {!enfantId && (
                <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-indigo-100 transition-all">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Référent Parent</p>
                    <p className="text-gray-900 font-semibold">
                      {etudiant.parent ? `${etudiant.parent.nom} ${etudiant.parent.prenom}` : "Non rattaché"}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8">
                <div className="p-3 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 text-xs text-center font-medium">
                    {enfantId ? "Vue en lecture seule (Parent)" : "Vous pouvez modifier vos infos via le secrétariat"}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}