import React, { useEffect, useState } from "react";
import axios from "axios";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import frLocale from "@fullcalendar/core/locales/fr";

export default function Emploi({ enfantId }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    // Si enfantId est fourni, on utilise l'API parent, sinon l'API étudiant
    const url = enfantId 
      ? `http://localhost:5070/api/parent/enfant/${enfantId}/emploi` 
      : "http://localhost:5070/api/etudiant/emploi";

    axios.get(url, { withCredentials: true })
      .then(res => {
        const formattedEvents = formatDataToEvents(res.data);
        setEvents(formattedEvents);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur emploi du temps:", err);
        setLoading(false);
      });
  }, [enfantId]); // Recharge quand on change d'enfant (pour le parent)

  const formatDataToEvents = (data) => {
    const joursMap = {
      "Lundi": 1, "Mardi": 2, "Mercredi": 3, 
      "Jeudi": 4, "Vendredi": 5, "Samedi": 6, "Dimanche": 0
    };

    return data.map(item => ({
      title: item.matiere?.nomMatiere || "Cours",
      daysOfWeek: [joursMap[item.jour]], 
      startTime: item.heureDebut,
      endTime: item.heureFin,
      backgroundColor: '#3b82f6', 
      borderColor: '#2563eb',
      extendedProps: {
        salle: item.salle || "N/A"
      }
    }));
  };

  if (loading) return <div className="p-10 text-center text-gray-500 font-medium">Chargement du calendrier...</div>;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
        <h3 className="font-bold text-gray-700 uppercase text-sm tracking-wider">
          {enfantId ? "Planning de l'enfant" : "Mon Planning Hebdomadaire"}
        </h3>
        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase">
          Vue Temps Réel
        </span>
      </div>

      <div className="p-2 md:p-4">
        <FullCalendar
          plugins={[timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          locales={[frLocale]}
          locale="fr"
          headerToolbar={false}
          allDaySlot={false}
          slotMinTime="08:00:00"
          slotMaxTime="18:30:00"
          slotLabelFormat={{
            hour: '2-digit',
            minute: '2-digit',
            omitZeroMinute: false
          }}
          hiddenDays={[0]} // Cache le Dimanche
          dayHeaderFormat={{ weekday: 'long' }}
          height="auto"
          events={events}
          nowIndicator={true}
          eventContent={(arg) => (
            <div className="p-1 h-full flex flex-col justify-center border-l-2 border-white/20">
              <div className="font-bold text-[10px] md:text-[11px] leading-tight truncate">
                {arg.event.title}
              </div>
              <div className="text-[9px] opacity-90 mt-1 flex items-center">
                <span className="mr-1">📍</span> {arg.event.extendedProps.salle}
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}