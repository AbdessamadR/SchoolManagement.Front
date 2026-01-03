import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Notifications() {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5070/api/etudiant/notifications", { withCredentials: true })
      .then(res => setNotifs(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      {notifs.length === 0 ? <p>Aucune notification</p> :
        <ul>
          {notifs.map(n => (
            <li key={n.idNotification}>
              {new Date(n.date).toLocaleString()} - {n.message}
            </li>
          ))}
        </ul>
      }
    </div>
  );
}
