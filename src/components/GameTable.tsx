
import React, { useState, useMemo } from 'react';
import { GameData } from '../types';
import { Clock, Star, Calculator, ChevronUp, ChevronDown, Search } from 'lucide-react';

interface GameTableProps {
  games: GameData[];
}

const GameTable: React.FC<GameTableProps> = ({ games }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minIndicator, setMinIndicator] = useState<number>(0);
  const [sortConfig, setSortConfig] = useState<{ key: keyof GameData, direction: 'asc' | 'desc' } | null>(null);

  const requestSort = (key: keyof GameData) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedGames = useMemo(() => {
    let sortableGames = [...games];
    
    // Filter
    sortableGames = sortableGames.filter(game => 
      game.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (game.indicator || 0) >= minIndicator
    );

    // Sort
    if (sortConfig !== null) {
      sortableGames.sort((a, b) => {
        const aVal = a[sortConfig.key] ?? 0;
        const bVal = b[sortConfig.key] ?? 0;
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableGames;
  }, [games, sortConfig, searchTerm, minIndicator]);

  const SortIcon = ({ column }: { column: keyof GameData }) => {
    if (sortConfig?.key !== column) return <ChevronUp className="w-3 h-3 opacity-20" />;
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3 text-cyan-400" /> : <ChevronDown className="w-3 h-3 text-cyan-400" />;
  };

  return (
    <div className="mt-6 space-y-4">
      {/* Search and Quick Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search game name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/40 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 focus:border-cyan-500 outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">Min Indicator:</label>
          <input 
            type="range" 
            min="0" 
            max="10" 
            step="0.5"
            value={minIndicator}
            onChange={(e) => setMinIndicator(parseFloat(e.target.value))}
            className="flex-grow accent-cyan-500"
          />
          <span className="text-sm font-bold text-cyan-400 w-8">{minIndicator}</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-800 bg-black/20 backdrop-blur-md shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-widest">
                <th 
                  className="px-6 py-4 font-bold cursor-pointer hover:text-cyan-400 transition-colors"
                  onClick={() => requestSort('name')}
                >
                  <div className="flex items-center gap-2">
                    <span>Game Title</span>
                    <SortIcon column="name" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 font-bold cursor-pointer hover:text-cyan-400 transition-colors"
                  onClick={() => requestSort('score')}
                >
                  <div className="flex items-center gap-2">
                    <Star className="w-3 h-3" />
                    <span>Score</span>
                    <SortIcon column="score" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 font-bold cursor-pointer hover:text-cyan-400 transition-colors"
                  onClick={() => requestSort('duration')}
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    <span>Duration</span>
                    <SortIcon column="duration" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 font-bold cursor-pointer hover:text-cyan-400 transition-colors"
                  onClick={() => requestSort('indicator')}
                >
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Calculator className="w-3 h-3" />
                    <span>Indicator</span>
                    <SortIcon column="indicator" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredAndSortedGames.map((game, idx) => (
                <tr key={idx} className="hover:bg-cyan-500/5 transition-colors group">
                  <td className="px-6 py-4 text-sm font-medium text-slate-300 group-hover:text-white">{game.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{game.score}/10</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{game.duration}h</td>
                  <td className="px-6 py-4 text-sm font-bold text-cyan-400">
                    <div className="flex items-center gap-2">
                      <span className="w-8">{game.indicator?.toFixed(2)}</span>
                      <div className="hidden sm:block flex-grow h-1.5 bg-slate-800 rounded-full overflow-hidden w-24">
                        <div 
                          className="h-full bg-cyan-500 shadow-[0_0_8px_rgba(0,243,255,0.8)]" 
                          style={{ width: `${Math.min((game.indicator || 0) * 10, 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredAndSortedGames.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-600 italic">
                    No data matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GameTable;
