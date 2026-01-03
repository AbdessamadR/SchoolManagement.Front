import React, { useEffect, useState } from "react";
import axios from "axios";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import frLocale from "@fullcalendar/core/locales/fr"; // Import local pour s'assurer du français

export default function Emploi() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5070/api/etudiant/emploi", { withCredentials: true })
      .then(res => {
        const formattedEvents = formatDataToEvents(res.data);
        setEvents(formattedEvents);
      })
      .catch(err => console.error(err));
  }, []);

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
      // Ajout d'une couleur aléatoire ou fixe par matière pour plus de clarté
      backgroundColor: '#3b82f6', 
      borderColor: '#2563eb',
      extendedProps: {
        salle: item.salle
      }
    }));
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-4 md:p-6">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">MON EMPLOI DU TEMPS</h2>
            <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Semaine de cours</p>
          </div>
        </div>

        <div className="calendar-container border rounded-xl overflow-hidden shadow-sm">
          <FullCalendar
            plugins={[timeGridPlugin, interactionPlugin]}
            initialView="timeGridWeek"
            locales={[frLocale]}
            locale="fr"
            headerToolbar={false} // On cache la toolbar pour un look plus "dashboard"
            
            // Configuration du temps
            allDaySlot={false}
            slotMinTime="08:00:00"
            slotMaxTime="19:00:00"
            slotLabelFormat={{
              hour: '2-digit',
              minute: '2-digit',
              omitZeroMinute: false,
              meridiem: false
            }}

            // Configuration des jours
            hiddenDays={[0]} // Cache le dimanche
            weekends={true}
            dayHeaderFormat={{ weekday: 'long' }}
            
            height="auto"
            events={events}
            nowIndicator={true} // Affiche une ligne rouge pour l'heure actuelle
            
            // Design de l'événement
            eventContent={(arg) => (
              <div className="p-1 px-2 h-full border-l-2 border-white/30">
                <div className="font-bold text-[11px] uppercase leading-tight truncate">
                  {arg.event.title}
                </div>
                {arg.event.extendedProps.salle && (
                  <div className="text-[10px] opacity-90 mt-1 font-medium italic">
                    📍 Salle: {arg.event.extendedProps.salle}
                  </div>
                )}
                <div className="text-[9px] opacity-80 mt-0.5">
                  {arg.timeText}
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}