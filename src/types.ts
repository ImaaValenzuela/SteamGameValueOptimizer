
export interface GameData {
  name: string;
  score: number;
  duration: number;
  indicator?: number;
}

export interface ApiResponse {
  games: GameData[];
}
