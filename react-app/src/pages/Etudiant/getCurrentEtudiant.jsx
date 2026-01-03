import axios from "axios";

// Important pour que le cookie JWT soit envoyé automatiquement
axios.defaults.withCredentials = true;

// Récupérer les infos de l'étudiant connecté
export const getCurrentEtudiant = async () => {
  try {
    const res = await axios.get("http://localhost:5070/api/etudiant/me");
    return res.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
