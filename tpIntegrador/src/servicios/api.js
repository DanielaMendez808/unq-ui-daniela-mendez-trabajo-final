//mi comunicacion con la api, preguntar si la palabra existe 
/*export async function palabraExiste(palabra) {
  const res = await fetch(
    `https://word-api-pied.vercel.app/api/validate?word=${palabra}`
  );
  const datos = await res.json();
  return datos.exists;
}
*/
import axios from "axios";


export const api = axios.create({
  baseURL: "https://word-api-pied.vercel.app/",
});


;