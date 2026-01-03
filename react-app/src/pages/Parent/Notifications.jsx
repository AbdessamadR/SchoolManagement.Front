import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bell, BellOff, Circle, CheckCheck, Trash2 } from "lucide-react";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = () => {
    axios.get("http://localhost:5070/api/notifications", { withCredentials: true })
      .then(res => {
        setNotifications(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const markRead = (id) => {
    axios.put(`http://localhost:5070/api/notifications/${id}/read`, {}, { withCredentials: true })
      .then(() => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, estLu: true } : n));
      });
  };

  if (loading) return <div className="p-6 text-center text-gray-400 italic">Chargement des alertes...</div>;

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6 border-b pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Bell className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Centre de Notifications</h2>
        </div>
        <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded-full">
          {notifications.filter(n => !n.estLu).length} NOUVELLES
        </span>
      </div>

      {notifications.length === 0 ? (
        <div className="py-12 text-center">
          <BellOff className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">Aucune notification pour le moment.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div 
              key={n.id} 
              onClick={() => !n.estLu && markRead(n.id)}
              className={`group relative p-4 rounded-xl border transition-all cursor-pointer ${
                n.estLu ? 'bg-white border-gray-100 opacity-75' : 'bg-blue-50/30 border-blue-100 hover:bg-blue-50'
              }`}
            >
              <div className="flex gap-4">
                <div className={`mt-1 shrink-0 ${n.estLu ? 'text-gray-300' : 'text-blue-500'}`}>
                  {n.estLu ? <CheckCheck className="w-4 h-4" /> : <Circle className="w-4 h-4 fill-current" />}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`text-sm font-bold ${n.estLu ? 'text-gray-600' : 'text-gray-900'}`}>
                      {n.titre}
                    </h3>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {new Date(n.dateEnvoi).toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {n.message}
                  </p>
                </div>
              </div>

              {/* Action rapide au survol */}
              {!n.estLu && (
                <div className="absolute right-2 bottom-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-[10px] font-bold text-blue-600 underline">Marquer comme lu</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}