import axios from 'axios';
import { GameData } from '../types';

const IGDB_BASE_URL = 'https://api.igdb.com/v4';

export const fetchGameData = async (gameList: string): Promise<GameData[]> => {
  const clientId = import.meta.env.VITE_IGDB_CLIENT_ID;
  const accessToken = import.meta.env.VITE_IGDB_ACCESS_TOKEN;

  if (!clientId || !accessToken) {
    throw new Error('IGDB API credentials not configured. Please set IGDB_CLIENT_ID and IGDB_ACCESS_TOKEN in your environment variables.');
  }

  const gameNames = gameList.split('\n').map(name => name.trim()).filter(name => name);

  const results: GameData[] = [];

  for (const gameName of gameNames) {
    try {
      const response = await axios.post(`${IGDB_BASE_URL}/games`, {
        fields: 'name,rating,time_to_beat',
        where: `name ~ "${gameName}"*`,
        limit: 1,
      }, {
        headers: {
          'Client-ID': clientId,
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      const game = response.data[0];
      if (game) {
        const score = game.rating ? Math.round((game.rating / 10) * 10) / 10 : 0; // Convertir de 0-100 a 0-10
        const duration = game.time_to_beat ? Math.round(game.time_to_beat.main * 10) / 10 : 0; // En horas, redondear a 1 decimal
        results.push({
          name: game.name,
          score,
          duration,
          indicator: duration > 0 ? Number((score / duration).toFixed(2)) : 0,
        });
      } else {
        // Si no encuentra, agregar con valores por defecto
        results.push({
          name: gameName,
          score: 0,
          duration: 0,
          indicator: 0,
        });
      }
    } catch (error) {
      console.error(`Error fetching data for ${gameName}:`, error);
      results.push({
        name: gameName,
        score: 0,
        duration: 0,
        indicator: 0,
      });
    }
  }

  return results;
};
