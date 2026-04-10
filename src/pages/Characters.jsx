import { useEffect } from 'react';
import { getAllCharacters, getAllVillages, getAllTeams, getAllClans, getAllBijus } from '../services/NarutoAPI';

function Characters() {
  useEffect(() => {
    const testData = async () => {
      const characters = await getAllCharacters();
      console.log("Personajes de Jikan:", characters.slice(0, 5)); // muestra los primeros 5

      console.log("Aldeas:", getAllVillages());
      console.log("Equipos:", getAllTeams());
      console.log("Clanes:", getAllClans());
      console.log("Bijus:", getAllBijus());
    };

    testData();
  }, []);

  return <h1>Probando API - mira la consola (F12)</h1>;
}

export default Characters;

