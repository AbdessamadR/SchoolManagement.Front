import { useNavigate } from "react-router-dom";
import { LogIn, ShieldCheck, GraduationCap, School } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* 1. Navbar élégante */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <GraduationCap className="text-white" size={24} />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">
              SCHOOL<span className="text-indigo-600">MANAGER</span>
            </span>
          </div>
          
          <button
            onClick={() => navigate("/login")}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-all hover:shadow-lg active:scale-95"
          >
            Espace membre <LogIn size={18} />
          </button>
        </div>
      </nav>

      {/* 2. Hero Section avec effets visuels */}
      <main className="relative flex-1 flex flex-col justify-center items-center overflow-hidden pt-20">
        
        {/* Cercles de décoration en arrière-plan */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 -right-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-bold mb-8 animate-fade-in">
            <ShieldCheck size={16} />
            Système de Gestion Sécurisé
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8">
            Pilotez votre établissement <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
              en toute simplicité.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed italic">
            "L'excellence administrative au service de la réussite éducative."
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate("/login")}
              className="group relative px-10 py-4 bg-indigo-600 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-indigo-200 hover:bg-indigo-700 transition-all hover:-translate-y-1 active:scale-95 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Accéder au portail <LogIn size={20} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
            </button>
            
            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium border-l border-slate-200 pl-4 ml-0 sm:ml-4">
               Accès restreint à <br/> l'administration
            </div>
          </div>
        </div>

        {/* 3. Section Features rapides */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 mt-24 mb-12 relative z-10">
          {[
            { icon: <School />, title: "Gestion Totale", desc: "Contrôle complet des classes et des effectifs." },
            { icon: <User />, title: "Profils Étudiants", desc: "Suivi individuel et dossiers administratifs." },
            { icon: <Calendar />, title: "Absences", desc: "Monitoring en temps réel et justificatifs." }
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* 4. Footer discret et moderne */}
      <footer className="border-t border-slate-100 py-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium">
            © 2025 <span className="text-slate-900 font-bold">School Manager</span>. Tous droits réservés.
          </p>
          <div className="flex gap-8 text-slate-400 text-sm">
            <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Sécurité</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* Styles additionnels pour les animations (à mettre dans ton index.css idéalement) */}
      <style jsx>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
        @keyframes blob {
          0% { transform: scale(1); }
          33% { transform: scale(1.1); }
          66% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </div>
  );
}

// Pour les icônes manquantes dans l'import
import { Calendar, User } from "lucide-react";