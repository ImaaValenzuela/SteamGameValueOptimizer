
import ExcelJS from 'exceljs';
import { GameData } from '../types';

export const exportToExcel = async (data: GameData[]) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Juegos');

  // Add headers
  worksheet.columns = [
    { header: 'Videojuegos Pendientes', key: 'name', width: 40 },
    { header: 'Puntuación', key: 'score', width: 15 },
    { header: 'Duración (Horas)', key: 'duration', width: 15 },
    { header: 'Indicador (Punt/Dur)', key: 'indicator', width: 15 },
  ];

  // Add data
  data.forEach(game => {
    worksheet.addRow({
      name: game.name,
      score: game.score,
      duration: game.duration,
      indicator: game.indicator,
    });
  });

  // Generate file name with date
  const date = new Date().toISOString().split('T')[0];
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Optimizacion_Steam_${date}.xlsx`;
  a.click();
  window.URL.revokeObjectURL(url);
};
