
import React, { useState } from 'react';
import { Gamepad2, FileSpreadsheet, Send, Loader2, Trash2, Info, Terminal, Zap, Calculator, HelpCircle, X, Copy, Check } from 'lucide-react';
import { fetchGameData } from './services/gameService';
import { exportToExcel } from './utils/excelUtils';
import { GameData } from './types';
import GameTable from './components/GameTable';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<GameData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const jsSnippet = `const games = document.querySelectorAll('td.text-left a');
const list = Array.from(games).map(g => g.innerText).join('\\n');
console.log(list);
copy(list);
alert("¡Lista copiada! Ya puedes ir a Steam Optimizer y pegar.");`;

  const handleProcess = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchGameData(inputText);
      setResults(data);
    } catch (err: any) {
      setError(err.message || 'System override failed. Connection lost.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setResults([]);
    setError(null);
  };

  const copySnippet = () => {
    navigator.clipboard.writeText(jsSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-cyan-500/30">
      {/* Cyber Header */}
      <header className="glass border-b border-cyan-500/30 sticky top-0 z-50 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500 blur-lg opacity-40 animate-pulse"></div>
              <div className="relative bg-black border border-cyan-500 p-2 rounded-sm rotate-45">
                <Gamepad2 className="text-cyan-400 w-7 h-7 -rotate-45" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black neon-text-cyan">
                Steam <span className="text-pink-500">Optimizer</span>
              </h1>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                <Terminal className="w-3 h-3 text-cyan-500" />
                <span>Protocol: Backlog_Eliminator_v3.1</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden sm:flex items-center gap-2 border border-cyan-500/50 text-cyan-400 px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-cyan-500/10 transition-all rounded-sm"
            >
              <HelpCircle className="w-4 h-4" />
              Extract_Guide
            </button>
            <div className="hidden md:block text-right">
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">System Status</div>
              <div className="text-xs text-emerald-500 flex items-center gap-1 justify-end font-bold">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div>
                ONLINE
              </div>
            </div>
          </div>
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-12">
        {/* Help Button for Mobile */}
        <div className="sm:hidden mb-6">
           <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 border border-cyan-500/50 text-cyan-400 py-3 text-[10px] font-black uppercase tracking-widest bg-cyan-500/5"
            >
              <HelpCircle className="w-4 h-4" />
              How to get my games?
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Input Section */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass p-8 rounded-sm neon-border relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2">
                <Zap className="w-4 h-4 text-cyan-500/30" />
              </div>
              
              <div className="flex items-center justify-between mb-6">
                <label className="text-xs font-black text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400"></div>
                  Input Game Grid
                </label>
                <button 
                  onClick={handleClear}
                  className="text-slate-500 hover:text-pink-500 transition-colors uppercase text-[10px] font-bold"
                  title="Wipe data"
                >
                  [ Clear_Buffer ]
                </button>
              </div>
              
              <div className="relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="The Witcher 3&#10;Hades&#10;Celeste&#10;Portal 2..."
                  className="w-full h-80 p-5 text-sm font-mono border border-slate-800 rounded-sm focus:border-pink-500 outline-none transition-all resize-none bg-black/60 text-cyan-50 placeholder:text-slate-700"
                />
                <div className="absolute bottom-3 right-3 text-[10px] font-mono text-slate-600">
                  LN: {inputText.split('\n').filter(l => l.trim()).length}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <button
                  onClick={handleProcess}
                  disabled={isLoading || !inputText.trim()}
                  className="cyber-btn w-full flex items-center justify-center gap-3 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 text-black font-black py-4 px-6 shadow-[0_0_20px_rgba(0,243,255,0.3)] disabled:shadow-none transition-all uppercase tracking-widest text-sm"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Decrypting DB...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Execute Scan
                    </>
                  )}
                </button>

                <div className="flex items-start gap-4 p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-sm cursor-pointer" onClick={() => setIsModalOpen(true)}>
                  <Info className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <p className="text-[11px] text-slate-400 leading-relaxed font-bold">
                    Need your game list? Click here to learn how to extract it from <span className="text-cyan-400">SteamDB</span> in seconds.
                  </p>
                </div>
              </div>

              {error && (
                <div className="mt-6 p-4 bg-pink-500/10 text-pink-500 text-[11px] font-bold rounded-sm border border-pink-500/30 animate-pulse">
                  CRITICAL_ERROR: {error}
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7">
            {results.length > 0 ? (
              <div className="space-y-6 animate-in fade-in zoom-in-95 duration-700">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      Scan Results
                      <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-mono uppercase tracking-tighter">
                        {results.length} Nodes Found
                      </span>
                    </h2>
                  </div>
                  <button
                    onClick={() => exportToExcel(results)}
                    className="cyber-btn flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-black font-black py-2 px-5 transition-all text-[11px] uppercase tracking-widest shadow-[0_0_15px_rgba(255,0,255,0.3)]"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    Export_XLSX
                  </button>
                </div>
                
                <GameTable games={results} />
                
                <div className="mt-10 p-6 glass neon-border-pink rounded-sm relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-pink-500"></div>
                  <div className="flex items-center gap-3 mb-3">
                    <Calculator className="w-5 h-5 text-pink-500" />
                    <h3 className="text-sm font-black text-pink-500 tracking-widest">Efficiency Algorithm</h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    <span className="text-white font-bold">Indicator = (Score / Hours)</span>. 
                    Targeting high values minimizes time-waste. <br/><br/>
                    <span className="text-cyan-400">High (&gt;1.5):</span> Explosive density. Perfect for limited schedules.<br/>
                    <span className="text-pink-400">Low (&lt;0.5):</span> Massive epics or filler content. Proceed with caution.
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 glass neon-border-pink/20 rounded-sm group">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-pink-500 blur-2xl opacity-10 group-hover:opacity-30 transition-opacity"></div>
                  <div className="bg-slate-900 border border-slate-800 p-8 rounded-sm relative">
                    <Terminal className="w-16 h-16 text-slate-700 animate-pulse" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Awaiting Matrix Input</h3>
                <p className="text-xs text-slate-600 max-w-[320px] mt-4 font-bold uppercase tracking-tighter leading-relaxed">
                  The data stream is currently empty. Initializing sequence... Please provide game titles to populate the optimization grid.
                </p>
                <div className="mt-8 flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-800 animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-800 animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-800 animate-bounce"></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Guide Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative glass neon-border max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-sm animate-in fade-in zoom-in duration-300">
            <div className="sticky top-0 bg-black/80 backdrop-blur-md p-6 border-b border-slate-800 flex items-center justify-between z-10">
              <h2 className="text-xl font-black text-cyan-400 flex items-center gap-3">
                <Terminal className="w-6 h-6" />
                EXTRACT_PROTOCOL
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-8">
              {/* Step 1 */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-pink-500 flex items-center gap-2">
                  <span className="bg-pink-500 text-black px-2 py-0.5 rounded-sm font-black">01</span>
                  NAVEGAR A STEAMDB
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-bold">
                  Entra en la pestaña de SteamDB donde se ve la lista de tus juegos. 
                  La URL debe ser: <span className="text-cyan-400">steamdb.info/calculator/tu_id/</span>. 
                  Asegúrate de ver la tabla "Owned Games".
                </p>
              </div>

              {/* Step 2 */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-pink-500 flex items-center gap-2">
                  <span className="bg-pink-500 text-black px-2 py-0.5 rounded-sm font-black">02</span>
                  ABRIR CONSOLA
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-bold">
                  Presiona <kbd className="bg-slate-800 px-2 py-1 rounded text-cyan-400 border border-slate-700">F12</kbd> o <kbd className="bg-slate-800 px-2 py-1 rounded text-cyan-400 border border-slate-700">Ctrl + Shift + I</kbd>. 
                  Haz clic en la pestaña <span className="text-cyan-400">"Console"</span>.
                </p>
              </div>

              {/* Step 3 */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-pink-500 flex items-center gap-2">
                  <span className="bg-pink-500 text-black px-2 py-0.5 rounded-sm font-black">03</span>
                  INYECTAR CÓDIGO
                </h3>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-cyan-500/20 rounded-sm blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative bg-black border border-slate-800 p-4 rounded-sm">
                    <pre className="text-[10px] text-cyan-300 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {jsSnippet}
                    </pre>
                    <button 
                      onClick={copySnippet}
                      className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-slate-300 p-2 rounded transition-all"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-500 italic">Pégalo en la consola y presiona Enter. Se copiará tu lista automáticamente.</p>
              </div>

              {/* Step 4 */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-pink-500 flex items-center gap-2">
                  <span className="bg-pink-500 text-black px-2 py-0.5 rounded-sm font-black">04</span>
                  READY TO OPTIMIZE
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-bold">
                  Vuelve a esta App y pega la lista en el cuadro de texto. Presiona <span className="text-cyan-400">"Execute Scan"</span> y deja que la IA haga el resto.
                </p>
              </div>
              
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-full bg-cyan-600 hover:bg-cyan-500 text-black font-black py-4 uppercase tracking-[0.2em] text-xs transition-all shadow-[0_0_20px_rgba(0,243,255,0.2)]"
              >
                ENTENDIDO_CERRAR_PROTOCOLO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button for Mobile Export */}
      {results.length > 0 && (
        <div className="fixed bottom-8 right-8 lg:hidden z-50">
          <button
            onClick={() => exportToExcel(results)}
            className="bg-pink-600 text-black p-5 rounded-sm shadow-[0_0_20px_rgba(255,0,255,0.5)] active:scale-95 transition-all flex items-center justify-center neon-border-pink"
          >
            <FileSpreadsheet className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Footer Decoration */}
      <footer className="mt-20 py-10 border-t border-slate-900 text-center">
        <p className="text-[10px] text-slate-700 font-bold uppercase tracking-[0.3em]">
          &copy; 2024 Neural-Net Steam Logic // All Rights Reserved
        </p>
      </footer>
    </div>
  );
};

export default App;
